---
title: "MysterBox"
date: 2026-11-11 12:00:00
---

# MysterBox

**MysterBox** is a small, pocketable color display with its own firmware, made for magicians. It shows secret information sent by MysterSmith: texts, drawings, images, playing cards, dice. It also reacts to touches, buttons and movement. When no app is connected, it can be a cute robot companion or a live display for Bluetooth dice.

!!! info "Are you an app developer?"

    Would you like to support MysterBox in your own app? [Click here for the **MysterBox BLE protocol**](mysterbox-ble-protocol.md): how to connect, send texts, drawings, images and sounds, and receive touches, buttons and motion over Bluetooth.

<div class="gallery-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; margin: 20px 0;"><a href="/assets/gallery/mysterbox/1.jpg" class="glightbox" data-gallery="gallery-mysterbox" data-description=""><img src="/assets/gallery/mysterbox/1.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox/2.jpg" class="glightbox" data-gallery="gallery-mysterbox" data-description=""><img src="/assets/gallery/mysterbox/2.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox/3.jpg" class="glightbox" data-gallery="gallery-mysterbox" data-description=""><img src="/assets/gallery/mysterbox/3.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox/4.jpg" class="glightbox" data-gallery="gallery-mysterbox" data-description=""><img src="/assets/gallery/mysterbox/4.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox/5.jpg" class="glightbox" data-gallery="gallery-mysterbox" data-description=""><img src="/assets/gallery/mysterbox/5.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox/6.jpg" class="glightbox" data-gallery="gallery-mysterbox" data-description=""><img src="/assets/gallery/mysterbox/6.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox/7.jpg" class="glightbox" data-gallery="gallery-mysterbox" data-description=""><img src="/assets/gallery/mysterbox/7.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox/8.jpg" class="glightbox" data-gallery="gallery-mysterbox" data-description=""><img src="/assets/gallery/mysterbox/8.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox/9.jpg" class="glightbox" data-gallery="gallery-mysterbox" data-description=""><img src="/assets/gallery/mysterbox/9.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox/10.jpg" class="glightbox" data-gallery="gallery-mysterbox" data-description=""><img src="/assets/gallery/mysterbox/10.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox/11.jpg" class="glightbox" data-gallery="gallery-mysterbox" data-description=""><img src="/assets/gallery/mysterbox/11.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a></div>

---

## The hardware

MysterBox runs on the **Waveshare ESP32-S3-Touch-AMOLED-1.8** board (version **V2**):

* 1.8″ color **AMOLED touch screen** (368 × 448) &ndash; black pixels are really off, so a black screen looks like a switched-off device
* **Bluetooth Low Energy**, a **motion sensor**, a small **speaker**, a **microSD card slot**
* **BOOT** and **PWR** buttons, battery connector and charging over USB-C

You install the MysterBox firmware on the board yourself, from your browser (see below). A board that still runs its factory firmware (for example the *Xiaozhi AI* demo) works too, the installer simply replaces it.

### Where to buy

!!! warning "Only buy this exact same model, WITH battery!"

    MysterBox runs only on the **Waveshare ESP32-S3-Touch-AMOLED-1.8** and, as MysterBox Watch, on the **ESP32-S3-Touch-AMOLED-2.06** (see below). Other sizes and similar-looking boards **will not work**. Choose the version **with battery**: without one, the box only works while it is plugged in.

    **Watch out for the ESP32-C6 version!** The **ESP32-C6**-Touch-AMOLED-1.8 looks exactly the same (same case, same screen, same label design), but it has a different chip and **cannot run MysterBox**. The name on the label and in the listing must start with **ESP32-S3**. Many shops (AliExpress, Amazon) sell several variants on one page, so check the selected variant before you pay: **ESP32-S3**, **with battery**.

For the 1.8″ MysterBox (for the watch, see [MysterBox Watch](#mysterbox-watch) below):

* [Waveshare (official store)](https://www.waveshare.com/esp32-s3-touch-amoled-1.8.htm?sku=29957){:target="_blank"}
* Amazon: [UK](https://www.amazon.co.uk/dp/B0DW8Z8ZYF){:target="_blank"} &middot; [US](https://www.amazon.com/dp/B0DW8Z8ZYF){:target="_blank"} &middot; [Italy](https://www.amazon.it/dp/B0DW8Z8ZYF){:target="_blank"}
* [AliExpress](https://www.aliexpress.com/item/1005012134249816.html){:target="_blank"}
* [OpenELAB](https://openelab.io/products/waveshare-esp32-s3-amoled-1-8?variant=46922032971974){:target="_blank"}
* [Hubtronics (India)](https://hubtronics.in/esp32-s3-touch-amoled-1.8-with-battery){:target="_blank"}

!!! note "Is a microSD card needed?"

    No. Without a card, MysterBox stores the images and sounds sent by the app in its **internal memory** (about 3 MB). A microSD card (FAT32) gives much more space, and you need it to save **screenshots**: without a card, the box shows *Insert SD card to save screenshots.* MysterBox looks for the card when it starts, so insert it before switching the box on.

!!! tip "Charging"

    While MysterBox is plugged in over USB, a small **lightning bolt** shows in the top-right corner of every screen: **green** while it charges, **white** when the battery is full (firmware 0.11.1 or newer). It disappears when you unplug the cable.

!!! tip "Battery life"

    From firmware 0.12.0, MysterBox saves power by itself while the screen is black: the screen panel switches off and the processor sleeps between events, yet the next text or picture still appears at once. Connected to MysterSmith with a black screen, a full battery lasts about **4&ndash;5 hours** (about 3 hours with older firmware). The **Motion sensor** setting (mode menu &gt; Settings) saves a little more; MysterSmith switches the sensor off by itself when no routine uses movement triggers. Switching the box off with **PWR** (hold for 2 seconds) uses almost nothing.

### MysterBox Watch

The same firmware also runs on the **Waveshare ESP32-S3-Touch-AMOLED-2.06**, a smartwatch-style board with a strap:

* larger 2.06″ **AMOLED touch screen** (410 × 502) &ndash; the robot, the dice and the menu fill it automatically
* a **vibration motor**: MysterSmith can send **silent vibration cues** to your wrist that nobody else sees or hears
* everything else works just like on the 1.8″ box: Bluetooth, motion sensor, speaker, microSD slot, **BOOT** and **PWR** buttons (the USB-C port is under the rubber flap on the side)

Install it from the same installer page: choose **MysterBox Watch 2.06″** before connecting.

From firmware 0.12.1 the watch appears in Bluetooth lists as **MysterBox Watch** followed by a short ID (for example *MysterBox Watch 7886*), so you can tell several devices apart. MysterSmith finds it from app version **2.4.41** (Experimental) / **2.4.42** (Stable); with an older app, update the app first.

<div class="gallery-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; margin: 20px 0;"><a href="/assets/gallery/mysterbox-watch/1.jpg" class="glightbox" data-gallery="gallery-mysterbox-watch" data-description=""><img src="/assets/gallery/mysterbox-watch/1.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox-watch/2.jpg" class="glightbox" data-gallery="gallery-mysterbox-watch" data-description=""><img src="/assets/gallery/mysterbox-watch/2.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox-watch/3.jpg" class="glightbox" data-gallery="gallery-mysterbox-watch" data-description=""><img src="/assets/gallery/mysterbox-watch/3.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox-watch/4.jpg" class="glightbox" data-gallery="gallery-mysterbox-watch" data-description=""><img src="/assets/gallery/mysterbox-watch/4.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox-watch/5.jpg" class="glightbox" data-gallery="gallery-mysterbox-watch" data-description=""><img src="/assets/gallery/mysterbox-watch/5.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox-watch/6.jpg" class="glightbox" data-gallery="gallery-mysterbox-watch" data-description=""><img src="/assets/gallery/mysterbox-watch/6.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox-watch/7.jpg" class="glightbox" data-gallery="gallery-mysterbox-watch" data-description=""><img src="/assets/gallery/mysterbox-watch/7.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox-watch/8.jpg" class="glightbox" data-gallery="gallery-mysterbox-watch" data-description=""><img src="/assets/gallery/mysterbox-watch/8.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox-watch/9.jpg" class="glightbox" data-gallery="gallery-mysterbox-watch" data-description=""><img src="/assets/gallery/mysterbox-watch/9.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/mysterbox-watch/10.jpg" class="glightbox" data-gallery="gallery-mysterbox-watch" data-description=""><img src="/assets/gallery/mysterbox-watch/10.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a></div>

#### Where to buy the watch

!!! warning "Only buy this exact same model: ESP32-S3, 2.06 inch, WITH battery!"

    MysterBox Watch runs only on the **Waveshare ESP32-S3-Touch-AMOLED-2.06**. The same watch also exists with an **ESP32-C6** chip, which looks the same but **cannot run MysterBox**: the name on the label and in the listing must start with **ESP32-S3**. Choose the version **with battery**, otherwise the watch only works while it is plugged in. Many shops sell several variants on one page, so check the selected variant before you pay: **ESP32-S3**, **2.06″**, **with battery**.

* [Waveshare (official store)](https://www.waveshare.com/esp32-s3-touch-amoled-2.06.htm?sku=31957){:target="_blank"}
* Amazon: [US](https://www.amazon.com/dp/B0FJMDBVBV){:target="_blank"} &middot; [UK](https://www.amazon.co.uk/dp/B0HFKMFV3N){:target="_blank"} &middot; [Germany](https://www.amazon.de/dp/B0HFKMFV3N){:target="_blank"} &middot; [Italy](https://www.amazon.it/dp/B0HFKMFV3N){:target="_blank"}
* [AliExpress](https://www.aliexpress.com/item/1005009717417885.html){:target="_blank"}
* [Hubtronics (India)](https://hubtronics.in/esp32-s3-touch-amoled-2.06-with-battery){:target="_blank"}

---

## Installing and updating the firmware

The firmware is installed and updated **from your browser, over USB**. No program to download, no driver needed.

**[⬇ Open the MysterBox firmware installer](https://bsmagic.app/mysterbox/){:target="_blank"}**

1. Use **Google Chrome** or **Microsoft Edge** on a **computer** (Windows, macOS or Linux). Phones and tablets can't do this.
2. Connect the board with a USB-C **data** cable. Some cables only charge.
3. Click **Connect & install** and choose the port called **USB JTAG/serial debug unit**.
4. Choose **Install MysterBox** and wait about a minute. The box restarts by itself when it's done.

!!! tip "Erase or not?"

    * **Updating MysterBox:** leave **Erase device** unticked. Your settings and the files stored inside the box stay. The SD card is never touched.
    * **First install** (the board still runs its factory firmware): tick **Erase device**. The first start then takes a few seconds longer while the internal memory is prepared.

The installer page also shows the **release notes** of every version. The version on your box is shown at the bottom of the **mode menu** (hold **BOOT** for one second) and on the start screen.

??? question "No port shows up in the list"

    * Try another cable and another USB port.
    * Close other programs that may use the port, for example serial monitors or another browser tab with the installer.
    * Use **download mode**: switch the box off (hold **PWR** until the screen goes dark), then keep **BOOT** pressed while you plug in the USB cable. The screen stays dark. Click **Connect & install** again. Afterwards press **PWR** or re-plug the cable to start the new firmware.

<!-- GALLERY: screenshots of the installer page, the port selection and the install dialog -->

---

## Buttons

| Button | What it does |
|---|---|
| **PWR** press | switches the box **on** |
| **PWR** hold for 2 seconds | switches the box **off** (“Bye-bye”) |
| **BOOT** hold for 1 second | opens the **mode menu**, from anywhere |
| **BOOT** short press | volume **+10 %** (on the dice screens: brightness **+**) |
| **PWR** short press | volume **−10 %** (on the dice screens: brightness **−**) |
| **BOOT** double press | on the robot screen: **inverse** robot on / off (black eyes on white) |
| **PWR** double press | robot ↔ **BLE Dice** screen |
| **BOOT + PWR** together | saves a **screenshot** to the SD card (with a camera sound) |

Short presses are also sent to MysterSmith, so they can [trigger actions](triggers-and-actions.md) when the app is connected. On the robot and dice screens, a short press takes effect after a moment, because MysterBox waits to see whether a double press is coming.

Screenshots are saved as `mb/shots/0001.bmp`, `mb/shots/0002.bmp`... on the SD card. Without a card, no screenshot is taken and the box shows a short message instead.

---

## The mode menu

Hold **BOOT** for one second, anywhere, to open the menu:

* **Mr.Boxy** &ndash; the robot face
* **Pitata Dice** &ndash; live display of the three Pitata dice
* **BLE Dice** &ndash; live display of up to five BLE dice
* **Standby** &ndash; the start screen, waiting for the app. When the app is connected, the screen stays black.
* **Settings** &ndash; switch the **motion sensor** on or off (off saves battery, but the robot no longer reacts to movement), and the **inverse** robot (black eyes on a white screen). MysterBox remembers both.

Tap a line to choose it. You can also step with **BOOT** (or swipe up / down) and choose with **PWR**. Holding **BOOT** again closes the menu and returns to where you were; after 10 seconds without a choice it closes by itself. The bottom line shows the firmware version and the battery level.

<!-- GALLERY: the mode menu -->

---

## Mr.Boxy, the robot face

A pair of big white eyes with eyebrows. They blink, glance around, and react to the box:

* **shake** it &ndash; the eyes get **confused** and wander around the screen, with a puzzled sound
* stand it on its **side** &ndash; the eyes slide down; turn it **upside down** &ndash; the eyebrows flip; put it **face down** &ndash; the eyes close
* **swipe** to show an emotion with its own sound:
    * **up** &ndash; *excited* (two pulsing yellow stars)
    * **down** &ndash; *sad*
    * **left** &ndash; *angry* (red eyes, growling)
    * **right** &ndash; *love* (pulsing pink hearts, a whistle)
* **tap** &ndash; a **playing card** appears in the wide-open eyes for 5 seconds: the value in the left eye, the suit in the right eye. Each tap shows the next card (A, 2, 3... K) with the suits taking turns. MysterSmith can show any card there with the **playing card to Mr.Boxy** action, and the **Mr.Boxy happy / excited / sad / love / angry / surprised** actions show an emotion for 4 seconds, with its sound (firmware 0.10.5 or newer).

<!-- GALLERY: robot eyes - neutral, confused, excited stars, sad, angry, love hearts, playing card -->

---

## Bluetooth dice screens

MysterBox can read **Bluetooth dice** by itself, without the app and without pairing. It listens to the values the dice broadcast and draws them on the screen. The **total** of the dice is shown in white digits next to them.

* **Pitata Dice** (the set of three: red, blue and white) &ndash; red and blue on top, white on the bottom left, the total on the bottom right.
* **BLE Dice** (the white dice with black pips) &ndash; up to **five** dice, arranged by how many are found: with five dice, two rows of two and the fifth die next to the total. The dice take their places in the order they are first seen.

A die shows **?** until it is seen for the first time, and fades out when it has been silent for a minute. The dice screens make no sounds, and the short button presses change the **brightness** here.

!!! note

    The two dice types have separate screens, so they never mix. Open them from the mode menu (BLE Dice also with a double press of **PWR** on the robot screen). A double press of either button takes you back to the robot.

<!-- GALLERY: Pitata Dice screen next to the real dice, BLE Dice screen with five dice -->

---

## MysterBox with MysterSmith

MysterBox connects to MysterSmith over Bluetooth, as a [display device](display-devices.md). The app can:

* show **texts** (automatically sized to fill the screen), **handwriting**, **drawings**, **images**, **playing cards**, **dice**, **ESP symbols**, **emojis** and **magic squares**
* play **sounds** and set the **volume** and **brightness**
* switch the screen **black**, so the box looks switched off
* use **taps**, **swipes**, **shakes**, the **position** of the box (screen up / down, standing, upside down, on its side) and the **buttons** as triggers for [actions](triggers-and-actions.md)

The robot face and the dice screens stay on when the app connects. The first thing the app shows (a text, an image, a black screen) replaces them.

MysterSmith recognizes which board it is connected to (the device details show it in the **Hardware** row) and sizes images and drawings for that screen automatically.

### Silent vibration cues (MysterBox Watch)

On the watch, MysterSmith can also **vibrate** it, so you get information on your wrist without looking at the screen. These actions are available:

* **vibrate MysterBox short** (150 ms), **long** (400 ms) and **double**
* **vibrate MysterBox N times** &ndash; N comes from the action list number or from the number in the text buffer (1&ndash;32), for example to feel a card value

Turn on **Use vibrations** in the MysterBox settings to send the app's own vibration cues to the watch too, just like with the MATT+. This switch, and the vibration tests in the **TESTING** section, only appear when a watch is connected.

<br><br>
