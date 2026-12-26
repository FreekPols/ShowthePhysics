// One dedicated worker per page. Termination also interrupts synchronous loops.
function kernel() {
  let py;
  self.onmessage = async ({data:code}) => {
    const lines = [];
    try {
      if (!py) {
        const indexURL = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
        importScripts(indexURL+'pyodide.js');
        py = await loadPyodide({indexURL});
        py.runPython("import os; os.environ['MPLBACKEND']='Agg'");
      }
      py.setStdout({batched:s=>lines.push(s)});
      py.setStderr({batched:s=>lines.push(s)});
      await py.loadPackagesFromImports(code);
      py.globals.set('__live_source',code);
      await py.runPythonAsync(`
async def __live_execute(source):
    from pyodide.code import eval_code_async
    import sys, io, base64, json
    value = await eval_code_async(source, globals=globals())
    images = []
    if 'matplotlib.pyplot' in sys.modules:
        import matplotlib.pyplot as plt
        for num in plt.get_fignums():
            buf = io.BytesIO()
            plt.figure(num).savefig(buf, format='png', bbox_inches='tight')
            images.append(base64.b64encode(buf.getvalue()).decode())
            plt.close(num)
    return json.dumps([repr(value) if value is not None and not images else '', images])
__live_result = await __live_execute(__live_source)
`);
      const [value, images] = JSON.parse(py.globals.get('__live_result'));
      if (value) lines.push(value);
      self.postMessage({lines,images});
    } catch (e) { self.postMessage({lines,error:String(e)}); }
  };
}

function session() {
  const cells = new Set();
  let worker, pending, active=false, busy=false, epoch=0;
  function refresh() { cells.forEach(c=>c.draw(active,busy)); }
  function stop() {
    epoch++;
    worker?.terminate();
    worker=null;
    pending?.({cancelled:true});
    pending=null;
    busy=false;
    cells.forEach(c=>c.clear());
    refresh();
  }
  function execute(source) {
    if (!worker) {
      const url=URL.createObjectURL(new Blob(['('+kernel.toString()+')()'],{type:'text/javascript'}));
      try { worker=new Worker(url); } finally { URL.revokeObjectURL(url); }
    }
    return new Promise(resolve=>{
      pending=resolve;
      worker.onmessage=e=>resolve(e.data);
      worker.onerror=e=>{
        worker?.terminate(); worker=null;
        resolve({error:e.message || 'Pyodide coult not load. Check the connection.'});
      };
      worker.postMessage(source);
    });
  }
  async function run(one) {
    if (busy || !active) return;
    const generation=epoch;
    busy=true; refresh();
    try {
      for (const cell of one?[one]:[...cells].sort((a,b)=>a.index-b.index)) {
        cell.status.textContent=worker?'Bezig…':'Loading Python…';
        let result;
        try { result=await execute(cell.input.value); }
        catch(e) { result={error:String(e)}; }
        if (generation!==epoch) return;
        pending=null;
        cell.show(result);
        if (result.error) break;
      }
    } finally { if (generation===epoch) { busy=false; refresh(); } }
  }
  return {cells,refresh,run,stop,toggle(){active=!active;stop();}};
}

const key=Symbol.for('live-python.sessions.v1');
const pages=globalThis[key]??=new WeakMap();
function render({model,el}) {
  const host=el.getRootNode().host || el;
  const block=host.nextElementSibling;
  const folded=model.get('hideInput');
  const source=block?.querySelector('.myst-code');
  const code=folded ? (block?.querySelector(':scope > details') || source) : source;
  if (!block?.classList.contains(model.get('id')) || !code) return;
  const page=host.closest('article,main') || document.body;
  if (!pages.has(page)) pages.set(page,session());
  const s=pages.get(page);
  const index=model.get('index'), original=model.get('code');
  el.innerHTML=`<style>
  [hidden]{display:none!important}
  section{margin:14px 0;font:14px/1.5 system-ui;color:inherit}
  nav,header{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}
  button{font:inherit;font-weight:550;cursor:pointer;background:transparent;color:inherit;border:1px solid #8295a6;border-radius:6px;padding:5px 11px}
  button:first-child{background:#08665d;border-color:#08665d;color:white}
  button:hover{box-shadow:0 0 0 2px #38b2ac77}button:disabled{opacity:.55;cursor:wait}
  textarea,pre{font:14px/1.55 ui-monospace,monospace;width:100%;padding:12px;box-sizing:border-box;tab-size:4;overflow:auto}
  textarea{background:#112438;color:#f1f8ff;border:0;border-radius:7px;resize:vertical;display:block}
  pre{white-space:pre-wrap;margin:0;border-left:3px solid #159483;overflow-wrap:anywhere}
  aside{color:#bc4330;white-space:pre-wrap;overflow-wrap:anywhere}
  img{max-width:100%}small{font-size:13px}
  </style><section><nav><button>Live Code</button><button>Execute All</button><button>Restart Python</button></nav>
  <div><header><button>▶ Execute</button><button>Reset Cell</button><small role="status"></small></header>
  <textarea spellcheck="false" wrap="off"></textarea><aside></aside><output></output></div></section>`;
  const get=q=>el.querySelector(q);
  const [toggle,all,restart,run,reset]=el.querySelectorAll('button');
  const input=get('textarea'), status=get('small'), out=get('output'), error=get('aside');
  // Keep the run controls and the result outside the folded editor.
  let disclosure;
  if (folded) {
    disclosure=document.createElement('details');
    const summary=document.createElement('summary');
    summary.textContent='Sourcecode';
    summary.style.cursor='pointer';
    input.replaceWith(disclosure);
    disclosure.append(summary,input);
  }
  input.value=original;
  input.rows=Math.min(24,Math.max(3,original.split('\n').length+1));
  input.setAttribute('aria-label','Python cel '+index);
  const oldBlock=block.style.display, oldCode=code.style.display;
  function clear(){
    out.replaceChildren(); error.textContent=''; status.textContent='';
    block.style.display=oldBlock;
  }
  const cell={index,input,status,clear,
    draw(active,busy){
      if (!active && disclosure) disclosure.open=false;
      get('nav').hidden=index!==1;
      get('section').hidden=!active && index!==1;
      toggle.textContent=active?'Close Live Code':'Live Code';
      restart.hidden=all.hidden=get('section > div').hidden=!active;
      restart.textContent=busy?'Stop and restart':'Restart Python';
      input.readOnly=run.disabled=reset.disabled=all.disabled=busy;
      code.style.display=active?'none':oldCode;
    },
    show({lines=[],images=[],error:message}){
      if(message){
        status.textContent='Error · previous output retained';
        error.textContent=[...lines,message].join('\n'); return;
      }
      clear();
      block.style.display='none';
      status.textContent='Executed';
      if(lines.length){
        const pre=document.createElement('pre');pre.textContent=lines.join('\n');out.append(pre);
      }
      images.forEach(data=>{
        const img=new Image();img.alt='Python-figuur';img.src='data:image/png;base64,'+data;out.append(img);
      });
    }
  };
  toggle.onclick=s.toggle; all.onclick=()=>s.run(); restart.onclick=s.stop;
  run.onclick=()=>s.run(cell);
  reset.onclick=()=>{input.value=original;clear();};
  input.oninput=()=>{status.textContent='Changed';};
  input.onkeydown=e=>{
    if(e.shiftKey && e.key==='Enter'){e.preventDefault();s.run(cell);}
  };
  s.cells.add(cell); s.refresh();
  return ()=>{
    s.cells.delete(cell); clear(); code.style.display=oldCode;
    if(!s.cells.size){s.stop();pages.delete(page);}
    el.replaceChildren();
  };
}
export default {render};
