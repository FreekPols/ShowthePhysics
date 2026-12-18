---
authors:
  - Freek Pols
---
(demo44)=
# Upward dripping

<span style="font-size: 25px; color: gray;">Sampling</span>



| Property | Value |
| --- | --- |
| Author | Freek Pols |
| Time | 15 minutes |
| Age group | Grade 11 |
| Concepts | Frequency, sampling, NyQuist |



<div style="display: flex; justify-content: center;">
    <div style="position: relative; width: 70%; height: 0; padding-bottom: 56.25%;">
        <iframe
            src="https://www.youtube.com/embed/C9cByXAXkRw?si=nm_BLzKo5BOkISQT"
            style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
        ></iframe>
    </div>
</div>

(demo44_subsec_introduction)=
## Introduction
In movies and commercials, you see car wheels spinning backward while the car moves forward. How does that work? And how many measurements do you need to sample an (analog) signal (digitally) so that you can reconstruct the signal?

(demo44_subsec_equipment)=
## Equipment
* Dropper (best with larger reservoir on top)
* Stroboscope (or ledstrip and frequency generator with adjustable duty cycle)
* Collection tray
* Water
* Darkened room
* Pendulum

```{warning}
Some people are sensitive for flashing light... check beforehand!
```

(demo44_subsec_preparation)=
## Preparation
Place a dropper, similar to the one used for pipetting, on the table. Position the collection tray underneath to catch the droplets. Place a stroboscope next to the setup. Try beforehand what the dripping rate and frequency for the stroboscope should be. Also, prepare the pendulum setup, ensuring that the pendulum length is not too long (measure beforehand what the period is!).

```{figure} demo44_figure1.JPG
---
width: 70%
align: center
name: demo44_fig1
alt: the setup, functiongenerator connected to LED strip, water dropper at front.
---
The setup.
```

```{tip}
Determine the frequency with which the droplets fall in succession. Set your frequency generator to this frequency.
```

(demo44_subsec_procedure)=
## Procedure
Show your students the experimental setup. Turn on the stroboscope and open the faucet slightly so that water droplets fall quickly in succession. By varying the flash frequency, you can 'freeze' the drops; let them fall slowly, or even rise upward.

Replace the dropper with the pendulum. Set the flash frequency so that the pendulum is only visible in the extreme positions or at the equilibrium position. Ask the students if they can tell whether the pendulum is moving back and forth or standing still. Then ask the students what they will see when you slightly increase the flash frequency. Verify their answers by increasing the flash frequency.

(demo44_subsec_physics-background)=
## Physics background
If the frequency of the stroboscope is the same as the frequency of dripping water, subsequent water droplets are seen at the same position. Hence, the water droplets are 'frozen' in air. If you increase the frequency slightly, the sequent water droplet is seen just above the earlier one. The water droplets then seem to move slowly upward.

```{tip}
Phyphox can be used to determine the frequency of the water droplets, you can use the acoustic chronometer for this. 

There are some marvelous [video's available](https://www.youtube.com/watch?v=LdEbyvUOlsg) on this topic.
```

Each flash of the stroboscope corresponds to one frame of the film. You are sampling the motion.

To be able to construct an analog signal by taking samples (digitally), you need at least 2 measurements per period. This is called the NyQuist criterion. If the sampling frequency is lower than this frequency, aliasing occurs; the effect is seen in the backward spinning wheels of cars in movies.

```{note}
One of our testers stated: " 'Upward dripping' is a really fun demonstration which arouses amazement among students. Many students quickly realized the relationship between the flash frequency and the drop frequency in the way they saw the droplet moving.
```

(demo44_subsec_follow-up)=
## Follow-up
Let students make a stop-motion movie with small cars making uniform motion and uniform accelerated motion. Ask them how the stop-motion movie relates to this demonstration. 