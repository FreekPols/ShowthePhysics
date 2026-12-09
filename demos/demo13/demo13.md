---
jupyter:
  jupytext:
    text_representation:
      extension: .md
      format_name: markdown
      format_version: '1.3'
      jupytext_version: 1.19.6
  kernelspec:
    display_name: base
    language: python
    name: python3
---

# Tug-of-War
<span style="font-size: 25px; color: gray;">Can one girl be stronger than four boys?</span>
<table style="width: 100%; border-collapse: collapse; border: none;">
    <tr style="background-color: var(--background-color);">  
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Author:</td>
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Freek Pols</td>
    </tr>
    <tr style="background-color: var(--background-color);"> 
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Time:</td>
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">5 minutes</td>
    </tr>
    <tr style="background-color: var(--background-color);"> 
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Age group:</td>
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">15 - 18</td>
    </tr>
    <tr style="background-color: var(--background-color);"> 
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Concepts:</td>
        <td style="text-align: left; padding: 3px; border: none; color: var(--text-color)">Forces, components of forces, analyzing forces</td>
    </tr>
</table>

## Introduction
Can one girl be stronger than four boys? Sure! if she is clever…

## Equipment
* 4 boys 
* 1 girl
* 1 strong rope

```{figure} demo13_figure1.jpg
---
width: 70%
align: center
name: demo13_fig1
alt: two person pulling a string horizontal, one girl in middle using one finger to push the string down
---
The young lady will always be stronger
```

## Preparation
Ask four strong boys and one girl as volunteers.

## Procedure
Ask the four boys whether they are, together, stronger than the girl. Let the four boys take up the rope, two on each end and encourage them to pull hard and keep the rope stretched horizontal. Then ask the young lady to use her finger to push the rope downward in the middle (see {numref}`Figure {number}<demo13_fig1>`). The boys will not succeed in keeping the rope tight and horizontal. 

Ask the students in the class to explain why the boys cannot keep the rope tight and horizontal. Make a simple drawing on the board and demonstrate that a vertical force of 50 N exerted by the girl requires each boy to exert a force of more than 700 N when the angle between the rope and horizontal is 1°. This is a surprisingly large force to compensate the small vertical force exerted by the finger.

```{tip}
Another version of this demonstration was published by {cite:t}`Vollebregt`. They connected two ropes on either side of a crate of beer and told the boys to pull so hard that the ropes would be horizontal. Impossible! 

```{figure} demo13_figure2.jpg
---
width: 70%
align: center
alt: two people trying to pull string with crate of bear in the middle horizontally
---
The rope cannot be pulled horizontal in this case.
```

## Physics background
The boys exert a horizontal force. While the rope is horizontal, this force does not have a vertical component. When the rope is pressed downward by the finger, there will be a vertical component of the force of the boys, however, it is small:

$$2\cdot F_{\mathrm{boys on rope}} \cdot sin(\theta) = -F_{\mathrm{lady on rope}}$$

$$\Rightarrow  F_{\mathrm{boys on rope}} = \frac{-F_{\mathrm{lady on rope}}}{2·sin(\theta)} $$

Angle $\theta$ is the angle between rope and the horizontal and is very small, thus the vertical component of the force of the boys is very small. Therefore, minimal force is needed to bend the rope downwards. 


```python
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
from matplotlib.transforms import Affine2D
from ipywidgets import interact
import ipywidgets as widgets

# Constants
def update(theta,F_girl):
    # Compute arrow end coordinates
    F_boys_y = F_girl / 2
    F_boys_x = F_girl*np.tan(theta)/2
    
    # Clear figure
    plt.clf()
    fig, ax = plt.subplots()
    ax.set_xlim(-20, 20)
    ax.set_ylim(-20, 20)
    ax.set_aspect('equal')
    ax.grid(True)

    # Draw arrow
    
    # rope
    ax.arrow(0, 0, -20*np.sin(theta), 20*np.cos(theta),
             head_width=0, head_length=0, fc='black', ec='black')
    
    ax.arrow(0, 0, 20*np.sin(theta), 20*np.cos(theta),
             head_width=0, head_length=0, fc='black', ec='black')
    
    #Forces
    ax.arrow(0, 0, 0, -F_girl,
             head_width=1, head_length=1, fc='green', ec='green')

    ax.arrow(0, 0, F_boys_x, F_boys_y,
             head_width=1, head_length=1, fc='red', ec='red')
    
    ax.arrow(0, 0, -F_boys_x, F_boys_y,
             head_width=1, head_length=1, fc='red', ec='red')

    
    plt.show()

# Use FloatSlider for smooth interaction
interact(update, theta=widgets.FloatSlider(min=0.1, max=np.pi/2, step=np.pi/16, value=np.pi/4),
         F_girl=widgets.FloatSlider(min=3, max=10, step=1, value=3))

```


## Follow-up
Use photographs of cable car and power line set-ups to calculate the tension in the cables. See for instance this <a href="https://newsroom.nvon.nl/files/default/nah151vb.pdf" target="_blank">Dutch national exam question</a>.

## References

```{bibliography}
:filter: docname in docnames
```
