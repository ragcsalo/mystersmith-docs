---
title: "MysterBox BLE protocol for developers"
date: 2026-11-22 12:00:00
---

# MysterBox BLE protocol for developers

!!! info "Not sure how MysterBox works?"

    [Click here for the **general MysterBox guide**](mysterbox.md): the features, the buttons, the robot and dice screens, where to buy the hardware, and how to install or update the firmware.

This page is for **app developers** who want to support [MysterBox](mysterbox.md) and **MysterBox Watch** in their own apps. You don't need it to use MysterBox with MysterSmith.

MysterBox is a plain **Bluetooth Low Energy GATT peripheral**. No pairing, no bonding and no encryption are needed. Your app connects, writes short binary commands, uploads files, and subscribes to notifications. Everything on this page works the same on both boards. Where they differ (screen size, vibration motor), the device tells you in its **Status** string.

!!! tip "Quick test without code"

    With a generic BLE app such as **nRF Connect**, connect to *MysterBox* and write `Hello` as **text** to the **Command** characteristic: it appears on the screen at once.

---

## Services and characteristics

* Advertised name: **`MysterBox`** on the box; **`MysterBox Watch XXXX`** on the watch from firmware 0.12.1 (`XXXX` = the last two bytes of the BLE address in hex, for example `MysterBox Watch 7886`; older watch firmware advertises `MysterBox`)
* Service UUID: **`7a1d0001-3b6e-4f2a-9c4d-2e8f1a5b0c01`**

| Characteristic | UUID | Properties | Use |
|---|---|---|---|
| **Command** | `7a1d0002-3b6e-4f2a-9c4d-2e8f1a5b0c01` | write, write without response | commands (see below) |
| **Event** | `7a1d0003-3b6e-4f2a-9c4d-2e8f1a5b0c01` | notify | touches, buttons, motion, results |
| **Status** | `7a1d0004-3b6e-4f2a-9c4d-2e8f1a5b0c01` | read | device info as text |
| **Transfer** | `7a1d0005-3b6e-4f2a-9c4d-2e8f1a5b0c01` | write without response | file data (images, sounds) |
| **IMU** | `7a1d0006-3b6e-4f2a-9c4d-2e8f1a5b0c01` | notify, read | raw motion stream; read = current position (1 byte) |

All multi-byte numbers are **little-endian**. The MTU can go up to **512**. Request it after connecting (on Android), because larger packets make uploads much faster.

Writes to **Command** and **Transfer** go into **one common queue** and run in exactly the order the phone wrote them. Commands don't have to wait for each other's answer. Big uploads still need some flow control on the phone side, see [Files](#files-images-and-sounds).

### Connecting step by step

1. **Scan** without a service filter and accept the name **`MysterBox`** or any name starting with **`MysterBox `** (with a space). Several boxes can advertise at the same time, so show the address too if you let the user choose.
2. **Connect**, and on Android request **MTU 512**. iOS negotiates the MTU by itself.
3. **Subscribe** to the **Event** notifications.
4. Send your settings, for example brightness `0x03`, text size `0x05`, rotation `0x0F` and volume `0x0B`.
5. **Read Status** once to learn the firmware version, the board and the screen size. You don't need to read it again: battery and position changes come as events.

After a reconnect, the screen still shows what it showed before.

---

## Status: which device and which screen

Read the **Status** characteristic after connecting. It is one line of text, for example:

```
MysterBox 0.12.0 sd=1 root=/sdcard/mb imu=1 face=1 bat=87% 4012mV chg usb audio=1 vol=30 rot=0 board=amoled206 res=410x502 motor=1 inv=0 mot=1 pwr=1 pdbg=0 slp=55% wk=40 bsy=0% heap=6981k
```

| Field | Meaning |
|---|---|
| `MysterBox 0.11.1` | firmware version |
| `board=` | `amoled18` = MysterBox (1.8″), `amoled206` = MysterBox Watch (2.06″) |
| `res=WxH` | screen size in pixels: **368x448** on the box, **410x502** on the watch |
| `motor=` | `1` = has a vibration motor (the watch), `0` = none |
| `bat=` | battery percent and millivolts, `chg` while charging, `usb` when powered over USB |
| `sd=`, `root=` | microSD card present, and where files are stored |
| `imu=`, `face=` | motion sensor present, current position (see Event `0x20`) |
| `mot=` | `1` = the motion sensor is running now (see setting key 1) |
| `inv=` | `1` = Mr.Boxy is in inverse colors |
| `pwr=` | `1` = power saving is on (setting key 3) |
| `slp=`, `bsy=` | diagnostics since the previous Status read: % of time in light sleep, % at full speed (`pdbg=` and `wk=` are for debugging) |
| `audio=`, `vol=` | speaker present, volume 0–100 |
| `rot=` | text rotation set with `0x0F` |

Read the fields by name, not by position: new fields may appear in later firmware versions. Use the version for feature checks, for example the *happy* robot emotion needs 0.10.6 or newer, vibration 0.11.0. `inv=` and `mot=` and the `0x0C` settings need 0.11.2 or newer. **Older firmware** (before 0.11.0) has no `board=`, `res=` or `motor=`. Treat that as the 1.8″ box: 368 × 448, no motor.

---

## Commands (write to Command)

The **first byte is the opcode**. All opcodes are below `0x20`. If the first byte is `0x20` or higher (a printable character), the whole packet is shown as **plain UTF-8 text**.

### Screen and text

| Opcode | Parameters | Effect |
|---|---|---|
| `0x01` | UTF-8 text | show text, centred, automatically sized up to the current maximum. `\n` breaks lines |
| `0x11` | `max_px r g b` + UTF-8 text | show text once with its own maximum size and color |
| `0x02` | – | black screen: clears text, image and drawing |
| `0x03` | `pct` (0–100) | brightness |
| `0x04` | `r g b` | fill the whole screen with a color |
| `0x05` | `px` (20–200, 0 = 160) | default maximum text size |
| `0x06` | `r g b` | default text color |
| `0x0F` | `0`–`3` | text rotation: 0 upright, 1 = 90° right, 2 = 180°, 3 = 90° left (not saved) |

Text uses a built-in Ubuntu font in any size, including accented letters. It starts at the maximum size and shrinks until no word is broken and every line fits.

Text and image are separate layers and **don't clear each other**: the text is drawn over the image. To show only a text, send `0x1C` (hide image) first. To show only an image, send an empty `0x01` after it.

Examples (hex): `02` black; `03 32` brightness 50 %; `04 FF 00 00` red screen; `11 50 FF D7 00 48 69` → "Hi" in gold, at most 80 px.

### Live drawing

| Opcode | Parameters | Effect |
|---|---|---|
| `0x12` | `r g b width` | pen for the next line (width 1–40 px) |
| `0x13` | `(x i16, y i16)` × up to 127 | points of the current line; more packets can continue it |
| `0x14` | – | pen up: the next `0x13` starts a new line |
| `0x15` | – | clear the drawing (text and image stay) |

Coordinates are **screen pixels** (0 … width−1, 0 … height−1 from `res=`), so scale them in your app. Points off the screen are clipped. The drawing layer lies above the image and below the text. The first point of a line is drawn as a dot, and the rest are joined with smooth, round lines.

Collect the points and send them in batches, for example every 40 ms (20–30 packets per second is no problem). One packet holds at most 127 points and must fit the MTU: (MTU − 4) / 4 points.

### Files: images and sounds

Upload a file once, then show or play it by name as often as you like. Files stay on the device (on the microSD card if there is one, otherwise in about 3 MB of internal memory).

1. **Command** `0x18` + `size u32` + file name (letters, digits, `.` `_` `-`, max 48 characters).
   Example: `18 10 27 00 00 63 61 72 64 2E 6A 70 67` = 10 000 bytes, `card.jpg`.
2. **Transfer**: the raw file bytes, in packets of up to MTU − 3 bytes (509 with MTU 512), write without response.
3. **Command** `0x19` + optional `crc32 u32` (standard CRC-32, as in zlib).
4. The device answers with **Event `0x10`** (0 = OK).

The next `0x18` drops a half-finished upload. Uploading the same name again replaces the file.

!!! warning "Flow control for uploads"

    The device keeps up, but the phone's Bluetooth stack may not: on Android, thousands of writes without response in a row can end in a GATT timeout and a dropped connection. A simple, reliable pattern:

    * After `0x18`, and then after **every 32 Transfer packets**, send `0x1A` with a name that doesn't exist (e.g. `none.none`) and **wait for Event `0x11`** (arg 4). Because everything runs in order, this answer means all earlier packets were processed.
    * On **iOS**, use 180-byte packets (the real MTU isn't reported) and wait about 10 ms between Transfer writes.
    * Never run two uploads at the same time: their results arrive as the same events.
    * If an upload fails, send `0x19` alone to close it, then try again.

**Tip:** upload pictures alternately as `a.jpg` and `b.jpg`. The current picture then stays on the screen until the new one is complete; a file uploaded under the name being shown disappears from the screen when its upload ends.

| Opcode | Parameters | Effect |
|---|---|---|
| `0x1A` | file name | show the image. Answer: Event `0x11` |
| `0x1D` | file name | preload the image into memory without showing it (Event `0x11`). The next `0x1A` is then instant |
| `0x1C` | – | hide the image (text stays) |
| `0x1B` | file name | delete the file |
| `0x09` | file name | play an MP3 or WAV file |

!!! note "Images"

    * **JPEG (baseline)** or PNG. Progressive JPEG is not supported (a browser canvas `toDataURL("image/jpeg")` is always baseline). JPEG at quality ~85 is about 30–60 KB and is the fastest; keeping files under ~80 KB keeps uploads short.
    * Images are shown at their **own size, centred**, without scaling. Make them exactly the `res=` size for a full-screen picture (368 × 448 on the box, 410 × 502 on the watch), cropping or letterboxing photos on black.
    * The black screen looks switched off, so white (or colored) content on black works best.
    * The device keeps the last 4 images decoded in memory, so showing them again takes about 30 ms.

### Sound

| Opcode | Parameters | Effect |
|---|---|---|
| `0x07` | `freq u16, ms u16` | beep (20–8000 Hz) |
| `0x08` | `wpm` + text | Morse code (5–40 words per minute) |
| `0x0E` | `id` | built-in sound effect: 1 beep, 2 double beep, 3 power up, 4 power down, 5 alarm, 6 laser, 7 error, 8 success, 9 click, 10 robot, 11 huh, 12 tada, 13 siren, 14 excited, 15 angry, 16 sad, 17 love, 18 card, 19 shutter, 20 surprised, 21 happy |
| `0x0A` | – | stop playing, clear the sound queue |
| `0x0B` | `pct` (0–100) | volume (saved) |

Sounds play one after the other. Each one sends **Event `0x23`** when it ends. MP3 mono 16 kHz 48 kbps is a good choice for speech. Upload a sound file once and play it by name; if `0x09` answers with Event `0x23` arg 4 (no such file), upload it and play again.

### Robot, dice, menu

| Opcode | Parameters | Effect |
|---|---|---|
| `0x0D` | `n` | Mr.Boxy and modes: 0 off (black screen), 1 robot face on, 2 confused, 3 excited, 4 angry, 5 sad, 6 surprised, 7 neutral, 8 react to movement (default), 9 ignore movement, 10 love, 11 next emotion, 12 Pitata Dice screen, 13 BLE Dice screen, 14 open the mode menu, 15 happy, 16 inverse colors on, 17 inverse colors off (saved) |
| `0x1E` | `rank suit` | playing card in the robot's eyes for 5 seconds: rank 1 (A) … 13 (K), suit 1 ♣, 2 ♥, 3 ♠, 4 ♦; 0 = random |
| `0x1F` | – | save a screenshot to the microSD card |

Emotions (3–6, 10, 15) play their own sound and return to neutral after 4 seconds. Any drawing command (text, image, fill, black) ends the robot and dice screens.

### Vibration (MysterBox Watch)

| Opcode | Parameters | Effect |
|---|---|---|
| `0x10` | `on off on …` | vibration pattern |

Durations are in **10 ms units** (1–255), alternating motor on and off, starting with on, up to 64 values. A new pattern stops the running one, and `0x10` alone stops the motor. Only boards with `motor=1` vibrate; the box ignores the command.

Examples: `10 1E` = one 300 ms buzz; `10 0F 0F 0F` = two short buzzes.

### Other

| Opcode | Parameters | Effect |
|---|---|---|
| `0x16` | `hz` (0 = off, max 100) | raw motion stream on the IMU characteristic (switches the motion sensor on while it runs) |
| `0x17` | – | ask for the battery: answer Event `0x22` |

### Settings

`0x0C` + `key` + `value` (firmware 0.11.2 or newer):

| Key | Values | Setting |
|---|---|---|
| `1` | 0 off, 1 on, 2 back to the device setting | **motion sensor**. Off saves battery: no position or shake events, and the robot ignores movement. Your choice lasts until you disconnect; then the device's own setting applies again (mode menu > Settings, default on). Switch it on only if your app uses the motion events |
| `2` | 0 / 1 | **inverse** robot colors (saved), same as `0x0D 16` / `17` |
| `3` | 0 / 1 | **power saving** (firmware 0.12.0 or newer, saved, default on). Off: the device stays at full speed with the fast BLE interval and the panel always on |

Unknown keys are ignored. Example: `0C 01 00` switches the motion sensor off.

---

## Events (notifications from Event)

Subscribe to notifications on **Event**. Every event is **6 bytes**:

`[type] [x lo] [x hi] [y lo] [y hi] [arg]`

`x` and `y` are 16-bit values. For touch events they are screen coordinates.

| type | Meaning | arg, x, y |
|---|---|---|
| `0x01` | touch down | x, y |
| `0x02` | touch up | x, y |
| `0x03` | tap | x, y |
| `0x05` | swipe | arg: 1 up, 2 down, 3 left, 4 right |
| `0x06` | button short press | arg: 1 BOOT, 2 PWR; x = press length in ms |
| `0x10` | file upload result | arg: 0 OK, 1 write error, 2 size mismatch, 3 CRC error, 6 bad name, 7 no upload in progress; x/y = bytes received (low/high 16 bits) |
| `0x11` | image result (`0x1A`, `0x1D`) | arg: 0 OK, 1 cannot decode, 4 no such file |
| `0x20` | position changed | arg: 1 screen up, 2 screen down, 3 standing, 4 upside down, 5 on its left side, 6 on its right side |
| `0x21` | shake | arg: strength (g × 10) |
| `0x22` | battery (answer to `0x17`) | arg: percent; x: mV; y bits: 1 battery present, 2 charging, 4 USB |
| `0x23` | sound finished | arg: 0 done, 1 cannot decode, 2 stopped, 3 out of memory, 4 no such file |

### Raw motion stream

After `0x16` + rate, the **IMU** characteristic sends 13-byte notifications: `ax ay az` (i16, mg), `gx gy gz` (i16, 0.1 °/s) and `face` (1 byte, as in Event `0x20`). The stream starts once you subscribe to the notification, and stops when the connection drops.

---

## Good to know

* **Connection:** the device asks for a 7.5–15 ms connection interval. Android accepts this; iOS stays at about 30 ms. From firmware 0.12.0 it relaxes to 30–50 ms after 3 seconds without uploads or drawing (a command may then arrive up to ~50 ms later), and asks for the fast interval again as soon as an upload (`0x18`, Transfer) or a drawing (`0x12`, `0x13`) starts. When the connection drops, the screen keeps its content and a small blinking red dot appears. After you reconnect, the dot disappears and you can continue.
* **Write types:** write with response on Command is the safest; Transfer and live-drawing points go without response. Put all writes through one queue in your app.
* **Buttons:** short presses always change the volume on the device too, and they are also sent as Event `0x06`.
* **Screen sizes:** take sizes and coordinates from `res=`, never hard-code 368 × 448. Then your app works on the box and on the watch without changes.

<br><br>
