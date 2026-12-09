---
jupytext:
  text_representation:
    extension: .md
    format_name: myst
    format_version: 0.13
    jupytext_version: 1.19.7
---

# Show the Physics

This book presents a selection of the 99 best, most beautiful physics demonstrations from the Dutch book series "Show*de*Fysica" {cite:p}`showdefysica1,showdefysica2,showdefysica3` as published by the <a href="https://nvon.nl" target="_blank">Dutch Association for Science Education</a>. The three original volumes are cherished in the Netherlands by physics teachers and are used as a useful resource for many lectures. We hope that this translated and updated open access book will be just as valuable to a wider range of physics teachers. Where most physics demonstration books cover a large range of demonstrations, we included  strategies to make the most of these - making the demonstrations both magical and educational! Moreover, we included videos and opportunities to live code and use python simulations without the need for any software installation.

```{figure} Figures/olivelaser.jpg
---
figclass: margin
width: 100%
alt: three cans with olive oil and a green laser that turns red in the middle can.
---
One of the updated demonstrations: [Fluorescent olive oil](../demos/demo87/demo87.md)
```


The demonstrations are structured using the four categories:
* Demonstrations on [nature of science](../demos/NOSdemos.md)
* Demonstrations on [scientific inquiry](../demos/Inquirydemos.md)
* Demonstrations for [conceptual development](../demos/Conceptdemos1.md)
* Demonstrations for [special occasions](../demos/Specialdemos.md)

So, whether you want to deepen students' understanding of a specific topic, want to engage them in thorough thinking, or if you were asked to demonstrate physics on a festive occasion, you can find demonstrations and inspiration in this book. 

```{tip}
:class: dropdown
Your name can be amongst the list of contributors. If you have suggestions, you can open an issue using the git button <i class="fa-brands fa-github"></i> at the top right of this page.
```

## About this book

This book originated in the collaboration between physics teachers and physics teacher educators, united in the <a href="https://nvon.nl" target="_blank">Dutch Association for Science Education(NVON)</a>. The three Dutch volumes of Show*de*Fysica cover over a 200 demonstrations for secondary school physics, along with additional text on the pedagogy of physics demonstrations. Each demonstration has been tested by various secondary school physics teachers and their technicians. The process of developing, writing, and checking ensures that all demonstrations are effective and accessible.

```{figure} Figures/metalballs.jpeg
---
name: fig:metalballs
width: 60%
alt: two metal balls of different size and an infra red camera
---
The cooling of [two heated metal balls](../demos/demo75/demo75.md). Which one cools down fastest, the big or the small ball?
```

Are our demonstrations original? Don't expect them to be so. Most demonstrations were inspired by earlier versions of the experiments - where possible referenced to earlier descriptions - and edited by the [authors](Authors). For several demonstration we included questions to check students' understanding of the phenomenon at hand! 

```{tip}
:class: dropdown
This book is published under the CC-BY-NC, what means that you are allowed to use and adapt the materials for non-commercial use and under the condition that you refer to the original work. 
```

## How to use the book
Demonstrations are fantastic. They offer so many wonderful possibilities to show the beauty of physics and amaze pupils, that we really should do at least one in every physics class. That may not always be feasible, but the objection "which demo then?" no longer applies. After all, this book provides 99 examples!

Surely you can read this book from cover to cover, but that was not our intention. Our main idea was to help provide teachers with ample demonstrations that could be readily used in the classroom, thereby helping students to grasp physics. Therefore, we choose and developed the demonstrations that really add value to the physics lessons. Hence, rather than reading the whole book, you can use the search function of the book and look for the topic that you are teaching next week to find a demonstration that suits well.

```{tip}
:class: dropdown
The different chapters on the pedagogy of physics demonstrations provide an excellent start as well!
```

```{figure} Figures/soapbells.jpg
---
name: fig:soapbells
width: 60%
alt: soapbells above a Van der Graaf generator, which is a charged metal ball
---
Why do soap bells behave strangely in the surrounding of a [vanderGraaf](../demos/demo10/demo10.md) generator?
```

```{warning}
We have carefully conceived, developed, described and tested each of the experiments. Moreover, we specified safety issues where necessary. However, we are not responsible for whatever accidents, or injuries when doing a demonstration described in this book. We want to emphasize as well the requirement to test a demonstration before doing it with public. 
```

## Python
In this online book you will find Python coding cells that you can run in your browser without the need for any additional materials. Our colleagues from <a href="http://teachbooks.tudelft.nl/" target="_blank">Teachbooks</a> contributed to this feature.

Even on this page we have made a code-cell that you can run and play with. The start of running a code-cell is always to click the {icon}`rocket` at the top of the page. After loading the packages (![](Figures/pythonready.JPG)) you are good to go. Go to the cell and click run!

```{pyodide}
print('Hello World')
```

Some contain more advanced code, we try to keep it as simple as possible. Below we have executable code. Its output is a plot. You can run the cell, see the output, and alter anything inside to see how it functions...

```{pyodide}
# import libraries
import numpy as np
import matplotlib.pyplot as plt

# some data
x = np.array([1, 2, 3, 4, 5])   # some values for x
y = 3.14*x**2                   # some values for y

# create graph
plt.figure()
plt.plot(x, y, 'k.')            # plot data points as black (k) dots (.)
plt.plot(x,y, 'r--')            # plot data points as red (r) dottedline (--)

plt.xlabel('$x$[m]')            # add labels
plt.ylabel('$y$[s]')

plt.grid()                      # add grid           
plt.savefig('plot.png')         # save plot
plt.show()                      # show plot
```

Do you need more explanation? See our chapter on [Python](./Python%20summary.ipynb).

+++

## Your contribution?
An absolute advantages of Jupyter Online Books is the ability to have readers contribute. If you see a typo, if something is not clear, or anything needs to be adjusted, click the <i class="fa-brands fa-github"></i> button at the top of the screen and open an issue ({fa}`lightbulb`) (you need to have a github account though). 

## Two hundred backpocket demos

Interested in smaller demo's? We now have [200 backpocket demos available](../200demos.pdf).

+++

## Licenses

This book is licensed under a Creative Commons Attribution 4.0 International License (CC BY) NC, except the following.

CC BY NC conditions are not applicable to the figures in the [Foreword](./Foreword.md) and [Authors](./Authors.md) chapter.

