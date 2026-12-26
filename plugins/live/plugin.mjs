// MyST document transform. Leave the notebook nodes available for static rendering.
const widget = decodeURIComponent(new URL('./widget.mjs', import.meta.url).pathname)
  .replace(/^\/(?=[A-Za-z]:)/, '');
function relative(file, target) {
  const from = file.replaceAll('\\', '/').split('/').slice(0, -1);
  const to = target.split('/');
  while (from.length && from[0] === to[0]) { from.shift(); to.shift(); }
  return [...from.map(() => '..'), ...to].join('/');
}
const enablePythonFences = true;
function transform(tree, file) {
  const markdown = enablePythonFences && /\.(md|markdown|myst)$/i.test(file.path);
  const excluded = new Set(['disable-execution-cell','remove-input','remove-cell','no-live']);
  let index = 0;
  function visit(parent) {
    if (!parent.children || parent.type === 'outputs') return;
    parent.children = parent.children.flatMap(block => {
      const fence = markdown && block.type === 'code' && !block.executable && block.position;
      if (!fence && block.kind !== 'notebook-code') { visit(block); return [block]; }
      const code = fence ? block : block.children.find(n => n.type === 'code' && n.executable);
      if (!code || !/^python3?$/i.test(code.lang) || !code.value.trim()) return [block];
      const tags = [...(block.data?.tags ?? []), ...(block.tags ?? []), ...(code.tags ?? [])];
      if (tags.some(t => excluded.has(t)) || /\b(no-live|disable-execution-cell)\b/.test(code.meta || '')) return [block];
      if (fence && /^\s*#\s*no-live[ \t]*(?:\r?\n|$)/i.test(code.value)) return [block];
      if (fence) block = {type:'block', children:[code]};
      const id = 'live-python-' + (++index);
      block.class = [block.class,id].filter(Boolean).join(' ');
      return [{type:'anywidget', esm:relative(file.path,widget), id,
        model:{code:code.value, id, index, hideInput:tags.includes('hide-input')}}, block];
    });
  }
  visit(tree);
}
export default { name:'Live Python', transforms:[
  { name:'live-python', stage:'document', plugin:() => transform }
]};
