---
jupyter:
  jupytext:
    text_representation:
      extension: .md
      format_name: markdown
      format_version: '1.3'
      jupytext_version: 1.19.6
  kernelspec:
    display_name: Python 3 (ipykernel)
    language: python
    name: python3
---

# Physics of the panflute
<span style="font-size: 25px; color: gray;">Determination of the speed of sound</span>

<table style="width: 100%; border-collapse: collapse; border: none;">
    <tr style="background-color: var(--background-color);"> 
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Author:</td>
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Freek Pols</td>
    </tr>
    <tr style="background-color: var(--background-color);">
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Time:</td>
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">15-20 minutes</td>
    </tr>
    <tr style="background-color: var(--background-color);">
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Age group:</td>
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">16 - 18</td>
    </tr>
    <tr style="background-color: var(--background-color);">
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Concepts:</td>
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Standing waves, sound, frequency</td>
    </tr>
</table>

## Introduction
In this demonstration, we use a homemade panflute and take measurements of the lengths of the tubes and the corresponding frequency using the Phyphox app. The theory of standing waves in an open and closed tube then provides an accurate determination of the speed of sound.

```{figure} demo79_figure1.jpg
---
width: 50%
align: center
---
The demonstration requires minimal equipment: a few PVC tubes of different lengths and your phone.
```

## Equipment
- 5 PVC tubes of different lengths but with the same diameter
- Phone with Phyphox app

## Preparation
Start the Phyphox app and load the Python in browser tool by clicking the rocket ({icon}`rocket`) at the top of this page. You can now use the [code-cell](#code-cell-79) at the bottom of this page.

## Procedure
1. Blow over the top end of a long tube with your thumb on the bottom end of the tube.

    Question: *Is the pitch higher/lower or equal to the pitch you get when blowing over a short tube? Why?*

    Blow over the short tube to confirm.
2. Explain that you want to determine the relationship between the length of the tube and the pitch (resonant frequency). Then measure the corresponding frequencies for all tube lengths using the Phyphox app for frequency measurements.
3. Record the data in the code-cell at the bottom of this page. You can ask the students to determine the speed of sound themselves, assuming $L = \frac{\lambda}{4}$. They will then see that the calculated wave speed increases each time. This is strange! You can exploit this experience of 'strangeness' to make it plausible that it is useful to analyze the results with the computer/graphically. Then run the code-cells so that you see the graphs. 

    Question: *Is it true that the frequency decreases as the tube length increases?*
4. During the explanation pay attention to the linear relationship between the frequency of the fundamental tone $f$ and the reciprocal of the tube length $l$. From the slope coefficient find the speed of sound.

    Question: *Does the value actually match when using only one measurement? Why not?*
5. Blow hard over the tube. You will clearly hear an overtone that you can measure. 

    A question to check students' understanding: *Make a sketch showing how the waves of possible overtones can fit in the tube. Calculate the resonant frequency based on that drawing.*\
Verify this frequency with a measurement.

```{figure} demo79_figure2.jpg
---
width: 80%
align: center
---
The data presented with coordinate transformation. Based on the function fit, the speed of sound in air is determined.
```

## Physics background
In the open-closed tube, the fundamental frequency is equal to:
$f=\frac{v}{\lambda}=\frac{v}{4 l^{\prime}}$

Here, we note $l^{\prime}$ because the node does not lie exactly at the opening of the tube but just outside it. So:
$l^{\prime}=l+\Delta l$

Where $\Delta l$ is a systematic deviation. It is because of this deviation that you need measurements at multiple lengths.

```{tip}
* When blowing hard on the tube, you clearly hear one of the overtones. 
* A <a href="https://newsroom.nvon.nl/files/default/nah172vb.pdf" target="_blank">Dutch national exam question</a> also addresses this demonstration and can be used for further practice. 
* Instead of using tubes of different lengths, you can also submerge one end in a tall measuring cylinder. The effective length of the tube is then easily adjustable. An interesting variant of this demonstration can be seen here: <a href="https://youtu.be/eaeyIJAYsvo" target="_blank">https://youtu.be/eaeyIJAYsvo</a>.
* {cite:t}`kok2021acoustic` have described this experiment in <a href="https://doi.org/10.1119/10.0003659" target="_blank">The Physics Teacher</a>.
```

## References
```{bibliography}
:filter: docname in docnames
```

(code-cell-79)=
## Code-cells

```python
#Loading libraries
import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import curve_fit

#Measurements 
L = np.array([9.9, 19.8, 25.0, 29.9, 37.3])*1e-2 #input in cm
u_L = np.ones(len(L))*0.001 #m
f_0 = np.array([860, 439, 352, 293, 233]) #Hz
u_f_0 = np.ones(len(f_0))*3 #Hz 5, 2, 1, 3

lambda_f_0 = 4*L
u_lambda_f_0 = 4*u_L
print("Successfully loaded the data")
```

```python
#Plotting the data
plt.figure()
plt.errorbar(L,f_0,xerr=u_L,yerr=u_f_0,linestyle='none')
plt.plot(L,f_0,'k.')
plt.xlabel('$L$ (m)')
plt.ylabel('$f$ (Hz)')
plt.show()
```

```python
#functionfit
def funcfit(x,v,dL):
    return v/(x+dL)

var, cov = curve_fit(funcfit,lambda_f_0,f_0,p0=[343,2e-2])
print(var)
print()
print('The velocity of sound in air is:', round(var[0],0),'+/-',round(np.sqrt(cov[0,0]),1),'m/s')
```

```python
#plotting the data and the fitfunction
x = np.linspace(0.9*min(lambda_f_0),1.1*max(lambda_f_0))
y = funcfit(x,var[0],var[1])

plt.figure()
plt.plot(x,y,'r-')
plt.plot(lambda_f_0,f_0,'k.')
plt.xlabel('$\lambda$ (m)')
plt.ylabel('$f$ (Hz)')
plt.xlim([0.95*min(lambda_f_0),1.05*max(lambda_f_0)])
plt.show()
```
