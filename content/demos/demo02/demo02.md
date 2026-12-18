---
authors:
  - Frits Hidden
  - Jorn Boomsma
  - Anton Schins
  - Ed van den Berg
title: Making a perfect cappuccino
subtitle: Specific heat versus heat of vaporization
---
(demo02)=
# Making a perfect cappuccino



|  |  |
| --- | --- |
| Author | Frits Hidden, Jorn Boomsma, Anton Schins, Ed van den Berg |
| Time | 10 - 15 minutes, more if student computation work is integrated in the demo |
| Age group | 14 - 18 |
| Concepts | Heat of vaporization and condensation, specific heat |



This demonstration has been published by the authors in {cite:t}`hidden2012`.

(demo02_subsec_introduction)=
## Introduction
A cup of cappuccino is prepared by adding about $50 \; \mathrm{mL}$ frothing, foaming milk to a cup of espresso. Whole milk is best for foaming and the ideal milk temperature when adding it to the espresso is $65\mathrm{°C}$. The espresso itself may be warmer than that. Moreover, during the heating, the milk should not burn as that would spoil the taste. The best way is to heat the milk slowly while stirring the milk to froth and create foam. However, in restaurants they do not have time for slow heating. Could we heat the milk by just adding hot water?

```{figure} demo02_figure2.JPG
:width: 50%
:align: center
:alt: a cappuccino where the milk foam is clearly visible.
:name: fig_capp

The context of this demonstration: A cappuccino
```

This question can be posed to your students first. 

```{exercise}
:label: ex-q1

How many mL of $90 \mathrm{°C}$ hot water would be needed to heat $50 \; \mathrm{mL}$ of milk from refrigerator temperature (say $4 \mathrm{°C}$) to $65 \mathrm{°C}$? Assume that the specific heat of milk is the same as the specific heat of water. 
```

Students answer the question on a [worksheet](#demo02_worksheet) and practice their computation skills. The answer: $122 \; \mathrm{g}$. This would mean an unacceptable dilution of the milk, $2.5 \; \mathrm{mL}$ of water for every mL of milk. 

What would the answer be if we use boiling hot water of $100 \mathrm{°C}$? Students calculate again, the answer is $87 \; \mathrm{g}$, still an unacceptable dilution. What then? What if we use steam?

```{solution} ex-q1
:class: dropdown

The absorbed heat by the milk is the emitted heat by the water:

$$ |c_m m_m \Delta T_m| = |c_w m_w \Delta T_w| $$

With the assumption the specific heat is the same, $m_w$ can be calculated:

$$ m_w = \frac{m_m \Delta T_m}{\Delta T_W} = \frac{50·61}{25} = 122 \; \mathrm{g}$$
```

(demo02_subsec_equipment)=
## Equipment
````{grid} 2
```{grid-item}
* A large erlenmeyer flask
* Measurement cylinder of van 100 mL
* Thermometer
* Cork or rubber stopper with hole 
* Rubber tube
```
```{grid-item}
* Water
* Burner
* Heat resistant gloves (to handle the hot rubber tube) or tongs
* Access to refrigerator for cold water or milk
```
````


```{warning}
Steam can cause bad burns. So watch out with the steam coming through the rubber tube, use insulating gloves or use tongs. 
```

```{figure} demo02_figure1.jpg
:width: 70%
:align: center
:alt: a bunsenburner heating the water in a flask, a connected tube to heat the milk.
:name: fig_cap_setup

The experimental setup
```

(demo02_subsec_preparation)=
## Preparation
Fill the Erlenmeyer with water, preferably boiling water to prevent waiting by students. Connect the rubber tube with the stopper. Fill the measuring cylinder with about $50 \; \mathrm{ml}$ water from the refrigerator ($5 \; \mathrm{ml}$). This water functions as “milk”. Using real milk is fine too. 

(demo02_subsec_procedure)=
## Procedure
The first part of the execution consists of calculations. 

A cappuccino is made by ...... (here follows the text of the introduction but **without the information that a cappuccino machine uses steam**)...... but what can you do if there is no time to heat the milk slowly like in a restaurant or coffee shop? A cappuccino machine adds “hot water” to heat the milk. The maximum dilution that is acceptable for the taste is 10%. Such a small dilution does not matter as espresso is strong coffee with a small amount of water. 

> *Calculate on your worksheet how much water of $90\mathrm{°C}$ has to be added to 50 ml milk of $5\mathrm{°C}$ to heat it to a temperature of $65\mathrm{°C}$. Assume that the specific heat of milk equals that of water. The formulas and constants you need are on the worksheet (or on the board). (Answer $120 \; \mathrm{g}$).*

> *That ($120 \; \mathrm{ml}$) is more than 2x as much as the milk ($50 \; \mathrm{ml}$). Suppose we use water of $100\mathrm{°C}$, how much do we need then? (Answer $86 \; \mathrm{g}$).*

> *That is still more than 1.5 times more water than milk!*

> *Suppose that water would not evaporate at $100\mathrm{°C}$. How high should be the temperature of $5 \; \mathrm{g}$ water to be added to $50 \; \mathrm{g}$ milk of $5\mathrm{°C}$ such that the final temperature of water and milk would become $65\mathrm{°C}$? Just use the same formulas. (Answer: $665\mathrm{°C}$).*

> *That is very high, $665\mathrm{°C}$, that is not going to work. Let’s now look at what happens if we use steam, which is what we get when we heat water above $100\mathrm{°C}$.*


The teacher explains the set-up and asks a student to come to the front to measure the volume of “milk” and its temperature (should be about $5\mathrm{°C}$). 

Start the experiment. Light the burner. First get the pre-heated water in the Erlenmeyer to boil. Wait until steam comes out of the rubber tube. Then put the end of the rubber tube into the “milk”. The student measurer reads the temperature every 10 seconds. Another student does general observations and is asked to look for bubbles. At about $62\mathrm{°C}$, the burner is removed. At about $65\mathrm{°C}$, the tube is removed using insulation gloves. Do not wait too long removing the tube because after turning off the burner the remaining steam will condense and reverse the flow in the tube (suction). The observer student measures the final temperature (about $65\mathrm{°C}$) and estimates how much water was added to the “milk” (about $7 \; \mathrm{g}$).

> *The milk is now $65\mathrm{°C}$ and we only needed about $7 \; \mathrm{g}$ of steam! Not 86 g!  And we did not heat up to $665\mathrm{°C}$  either. How is that possible, where did the energy come from?*

(demo02_subsec_physics-background)=
## Physics background
The experiment clearly shows that much less steam of $100\mathrm{°C}$ is needed than water of $100\mathrm{°C}$. When steam condenses to water an enormous amount of energy is released: 2256 Joules per gram steam. This energy is used to heat up the milk.  This is comparable to the heat released bij cooling $665\mathrm{°C}$ water to $65\mathrm{°C}$ if the water would still be liquid rather than steam. A cappuccino machine uses this heat of vaporization to heat up the milk, a clever trick. That lots of energy is released is also clear from the noise. Furthermore, the machine simultaneously froths the milk. Have a nice cappuccino!

```{tip}
See the comment on withdrawing the tube timely from the milk before suction appears. 
```


```{admonition} Worksheet
:name: demo02_worksheet
:class: dropdown
The following formulas may be of help:
Specific heat:

$$ Q = m · c_w · \Delta T $$

Heat of evaporation:

$$  Q = L · m $$

In this experiment: 

$$ Q_{absorbed} = Q_{emitted} $$

$$ 50 \mathrm{[g]} · 4.2 \mathrm{[J/g°C]} · (65\mathrm{[°C]} - 5\mathrm{[°C]}) = m_{hot} · 4.2 \mathrm{[J/g°C]} · (T_{hot} - 65\mathrm{°C})$$

$ ρ_{water} ≈ 1.0$ [g/ml];\
$c_{milk} ≈ c_{water} = 4.18·10^3 \mathrm{[J/g°C]}$;\
$L = 2.26·10^6  \mathrm{[J/kg]}$ (heat of evaporation)

**Attempt 1:** hot water ($T_{hot} = 90\mathrm{°C}$)\
Calculate the amount of hot water $T_{hot} = 90\mathrm{°C}$ we need to add to $50 \; \mathrm{g}$ milk with a temperature of $5\mathrm{°C}$ to reach a temperature of $65\mathrm{°C}$.\
Answer: ...

**Attempt 2:** boiling water ($T_{hot} = 100\mathrm{°C}$)\
Calculate the amount of hot water $T_{hot} = 100\mathrm{°C}$ we need to add to $50 \; \mathrm{g}$ milk with a temperature of $5\mathrm{°C}$ to reach a temperature of $65\mathrm{°C}$.\
Answer: ...

**Attempt 3:** Very hot water\
Calculate the temperature of the water, $T_{hot}$, if we decide that we only poor $5\; \mathrm{g}$ of really hot water to $50 \; \mathrm{g}$ milk with a temperature of $5\mathrm{°C}$ to reach a temperature of $65\mathrm{°C}$. Reflect on whether that is possible at all.\
Answer: ...
 
**Attempt 4:** steam ($T=100\mathrm{°C}$)\
Calculate how much gram steam with a temperature of $100\mathrm{°C}$ we need to add to $50 \; \mathrm{g}$ ‘milk’ with a temperature of $5\mathrm{°C}$ to reach a temperature of $65\mathrm{°C}$.\
Answer: ...
```


