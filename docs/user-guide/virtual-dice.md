---
title: "Virtual Dice"
date: 2026-11-30 18:00:00
---

# Virtual Dice

The **Virtual Dice** screen is a realistic **3D dice table** on your phone: the spectator **shakes the phone** (or taps the button), and the dice tumble across the table with real physics, bounce off each other and settle. The result looks completely random &ndash; but **you decide** what it is: a roll can be really random, or it can land on the values of your **real Bluetooth dice**, or on numbers from the **Text Buffer**.

It needs the [Advanced Input Methods](../purchase-add-ons/advanced-inputs.md) add-on (like every dice feature). Bluetooth dice are **not required**.

## Starting and exiting

* **Settings → Output / screens → VIRTUAL DICE → START**, or
* the **DICE SCREEN** button of the performance screen (after **START ROUTINE**) &ndash; in **DICE INPUT → Dice screen** choose what it opens: **peek screen** (the classic DICE SCREEN, default), **virtual dice**, or **always ask**, or
* the action **start Virtual dice screen** (from any trigger: a remote button, a gesture, the volume buttons ...).

**Exit:** hold one finger on the screen for **2 seconds**.

The screen is clean: no status icons, no connection indicators and no pop-up messages (toasts) while it is open.

## Rolling

* **Shake the phone** (two quick jolts), or
* tap **ROLL DICE** at the bottom of the screen, or
* use an action (see below).

## Settings

**Settings → Output / screens → VIRTUAL DICE:**

| Setting | What it does |
|---|---|
| **Mimic connected dice** | ON: the virtual dice copy your connected Bluetooth dice (the same number, the same colours, the same style of the 2 side). OFF (default): you set them below. |
| **Number of dice** | 1 to 6 (with *Mimic* off). |
| **Dice colours** | the colour of each die: white, black, red, blue, green, yellow, orange (with *Mimic* off). |
| **Toss the dice up** | OFF: the dice are thrown in from the side. ON: they are tossed up from the bottom of the screen and fall onto the table. |
| **View from the top** | the table seen from straight above, instead of from an angle. |
| **Sound** | the sound of the dice hitting the table and each other (off by default). |
| **Auto-clone bluetooth dice** | when you roll your **real** Bluetooth dice and their values are fixed, the virtual dice roll too, and land on the **same values** (see below). |
| **Peek virtual dice** | while the screen is open, your peek devices show the values of the **virtual** dice (instead of the real ones). |

## Actions

In the action lists (**Dice** group):

| Action | What it does |
|---|---|
| **start Virtual dice screen** | opens the screen (always the virtual one, whatever *Dice screen* is set to) |
| **roll virtual dice (random)** | a random roll |
| **roll virtual dice (fake)** | a roll that lands on the "fake" values (see below) |
| **virtual dice: fake next roll** | the **next** roll (by shaking, by the button, or by an action) lands on the fake values; the rolls after it are random again |
| **save virtual dice to text buffer** | saves the values of the virtual dice to the Text Buffer, one by one |

The same group has **start Dice screen** too, for the classic DICE SCREEN.

## Where the fake values come from

1. **Bluetooth dice connected:** the values they show now, die by die, in their connected order.
2. **No dice connected:** the [Text Buffer](text-buffer.md):
    * if its **last** entry is a number with exactly as many digits as there are virtual dice, and every digit is 1&ndash;6 (e.g. **352** for 3 dice), its digits, in order;
    * otherwise the last entries that are a **single number from 1 to 6** &ndash; the newest one goes on the **last** die. If there are not enough of them, the first dice get random values.

!!! example "Example"
    3 virtual dice, no dice connected, the Text Buffer holds *7, 2, hello, 4, 5* &rarr; the fake roll gives **2, 4, 5**. If the last entry is *635*, it gives **6, 3, 5**.

So the numbers can come from anywhere that writes the Text Buffer: a [text recognition](text-recognition.md), a [peek device](display-devices.md), the [SWIPE method](swipe.md), a remote, the [WEB-polling](web-polling-and-send-to-api.md) ...

## Auto-clone bluetooth dice

With **Auto-clone bluetooth dice** on, while the Virtual Dice screen is open, the virtual dice follow your real dice: the spectator rolls the real dice (e.g. under a cup, or in another room), and as soon as their values are fixed, the dice on the phone roll and land on exactly the same numbers.

* With the **dice routine** running, a roll is "fixed" when the routine finalizes it (*Finalize values* in DICE INPUT, automatically or by the *finalize dice values* action).
* Without the routine, when no die has moved for the *Finalize values* time (1.5 seconds in manual mode).

## The Iarvel Mystery Watch

The **Iarvel Mystery Watch** (a watch in a die-shaped box) can be connected as a die (**DICE INPUT**, and enable it in the available devices). In its settings (tap **Settings** after connecting) each side can get:

* a **value** (1&ndash;6) &ndash; which physical side reports which number depends on how the watch sits in the box, so turn the box and watch the highlighted row;
* an **image**: a normal die face, a stock image (shapes, colours, zodiac signs) or a **photo** from your gallery.

With **Mimic connected dice** on, the virtual die of the Mystery Watch shows **the same images** on its sides: the side of value 3 shows the image you gave to the watch side of value 3.

!!! note
    While it is connected, the hands of the watch stay at **10:10**: the watch tells which side is up only as an answer to a time command. To set the time, use TimeSmith.
