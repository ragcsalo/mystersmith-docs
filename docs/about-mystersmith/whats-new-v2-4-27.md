---
title: "What's new — v2.4.27"
date: 2026-11-19 12:00:00
---

# What's new in MysterSmith v2.4.27

!!! info "Looking for the latest?"
    This is the archived **v2.4.27** release page. For the newest features, see [**What's new in v2.4.51**](whats-new.md).

!!! info "Add-ons and subscriptions on iPhone"
    To follow the App Store / TestFlight rules, the **iOS app doesn't show purchase links** for add-ons and subscriptions. You'll find everything here:

    **[➜ Add-ons](../purchase-add-ons/order-page.md)** &nbsp;&nbsp; **[➜ Subscription plans](../subscriptions/subscription-plans.md)**

    Already bought something? Just sign in — everything you own is unlocked automatically, on iPhone too.

The big news of **v2.4.21**: MysterSmith now comes in **two versions** — **Stable** for your shows, and **Experimental** for trying out the new things first. Since **v2.3.94** there is more too: **ReaList** integration, **number variables** for the Text Buffer, a richer **Dictionary** add-on, new ways to **read the Text Buffer** from other apps, and colorful **dice**. And **v2.4.26** and **v2.4.27** bring important **auto-connect fixes** to both versions, and new features to the Experimental one. Here are the highlights. :-)

---

## v2.4.27: Stable and Experimental

* **Saved devices for routine** (Settings → **MY DEVICES**) — now in the Stable version too. See every device your routine remembers: its name, ID and its own **Auto-connect** switch (you can change it right there), and a **Remove from this routine** button for the devices you don't use. The Auto-connect switches belong to the routine: after changing one, **save the routine**.
* **Auto-connect after loading a routine:** fixed. When devices of the previous routine were still connected, loading a routine could replace its saved devices with those (switched off), so nothing connected automatically. If a routine you saved lately lists devices it doesn't use, remove them and save the routine.
* **Routines saved with the old auto-connect options** are taken over once, when loaded: *Saved for this routine* → its devices are switched on; *All my devices* → a device saved to your account is connected and switched on when the app finds it; *All nearby devices* → a message asks you to switch on the routine's devices and save the routine.
* **Swipe input with a remote** in the *swipe* remote mode works on every screen, not only on the SWIPE screen.

## v2.4.26: bug fixes (Stable and Experimental)

* **Auto-connect:** a device that the app only **finds nearby** is no longer saved to your routine, and it **never connects by itself**. So loading a routine no longer connects every device around you. *Auto-connect new devices* (in **MY DEVICES**) now means: a device you connect **by hand** for the first time gets its own Auto-connect switch turned on.
* **Liene color printer on iPhone:** fixed a connection issue.
* **Lumen PRO verification** through the **Impra** app works again.

## v2.4.24 – v2.4.27: new in the Experimental version

These are in the **Experimental** version now — the Stable version gets them with its next main version:

* **REPLACE TEXT** (Settings → Transform / Process, [Transformer add-on](../purchase-add-ons/transformer.md)) — your own replace rules: *replace X with Y* rows done in their order, a letter case change (lowercase, UPPERCASE, Title Case) and URL encoding, with `#LB` for a line break and `#SP` for a space. The new action **Replace text (by rule)** changes the last text of the Text Buffer with the rule of the given #ID, and each rule can run its own action after it.
* **last text to Hydra Pro** — a new action that sends the last text of the Text Buffer to the Hydra Pro app on the same phone (through its Local API).
* **MysterBox Watch** — the 2.06" watch version of the [MysterBox](../user-guide/mysterbox.md), with silent vibration cues.
* **Condition: "at least"** — a trigger's buffer condition can be *at least N* items too, not only *exactly N*: tap the value in the action picker's **Condition** rows to switch. On the Settings page it shows as ***(4+)***. See [Triggers and actions](../user-guide/triggers-and-actions.md#condition-run-an-action-only-at-the-right-moment).
* **SWIPE playing cards** — two new options on the SWIPE SCREEN with the *playing cards* input method: **Suits with 2x swipe** (ON: the suit is two equal swipes, as before; OFF: one swipe is the suit, and the up-down / down-up / left-right / right-left actions are off) and **Finalize King after** (how long to wait after a suit alone before it becomes a King). See [The SWIPE method](../user-guide/swipe.md#playing-cards).

Not sure which version you have, or want to switch? See below. :-)

---

## Two versions: Stable and Experimental

From v2.4.21 you choose how often your app changes:

| | **Stable** | **Experimental** |
|---|---|---|
| For | your shows | trying out the new things |
| Updates | bug fixes now and then, new features about once a month (with a new main version) | every new feature as soon as it is ready, frequent updates |
| Note | the recommended one | a brand new feature may still have a bug |

Both versions get their **own updates inside the app**. The new features come to Stable too — tested, together, with the next main version. Not sure which one to choose? Choose **Stable**.

!!! tip "v2.4.21 is a new installer version"
    When your app offers v2.4.21, install it from the **[download page](download-the-app.md)**: on Android download the APK of your version, on iPhone / iPad open its TestFlight link. On iPhone the TestFlight link you used so far is the **Stable** version, so you land there by default.

**Which version do I have?** You see it at a glance on the app's home screen: the version number is **white** on the Stable version and **light blue** on the Experimental one. In **Settings → APP VERSION** you see its name too, as the **Current release channel**. Tap **Release channel info → Show details** to compare the two versions.

**Switching to the other version:** the app doesn't switch by itself — you install the other version. **Settings → APP VERSION → Release channel info** always shows the steps for your phone:

* **iPhone / iPad:** no need to delete the app, your routines and settings stay — see the step-by-step guide with pictures: **[Switch from Stable to Experimental (iOS)](switch-to-experimental-ios.md)**.
* **Android:** from Experimental to Stable (with the same main version number) the Stable APK installs right over the app. The other way round: save a backup of your routines, uninstall the app, install the other version and restore your routines. Details: **[Download the app](download-the-app.md#switching-to-the-other-version)**.

---

## ReaList (v2.4.11 – v2.4.12)

MysterSmith now works together with the **ReaList** app (**SETTINGS → APP INTEGRATIONS**):

* **Your ReaList ID** — for the new action **send last NUMBER to ReaList**: it sends the **last number** of the Text Buffer to ReaList in the background (*"forty two"* is sent as `42`).
* **Your ReaList PIN** — your current pairing PIN from the ReaList app. With it, the new actions **ReaList pairing URL to clipboard** and **ReaList pairing URL to QR code** make the pairing link for the spectator's phone; the QR code is shown on the BLACK screen, ready to be scanned.

More: [WEB-polling and Send to API](../user-guide/web-polling-and-send-to-api.md).

---

## Number variables (v2.4.11)

Next to `#TEXT`, `#TXT1`, `#LAST1`... the Text Buffer has **number variables** now — they skip every text that is not a number:

* `#NUMBER` — the last number in the buffer
* `#NUM1` .. `#NUM9` — the numbers from the oldest
* `#LASTNUM1` .. `#LASTNUM9` — the numbers from the newest

A spoken *"forty two"* counts too: `#NUMBER` is `42`. Use them in templates, A.I. prompts, WEB API URLs and everywhere else the variables work. More: [The Text Buffer](../user-guide/text-buffer.md#variables-using-the-buffer-anywhere).

---

## Dictionary add-on (v2.3.99)

The [Dictionary API](../purchase-add-ons/dictionary-api.md) add-on knows more:

* **inflected forms** of a word (e.g. *aardvarks* is found as *aardvark*)
* **Dictionary: thesaurus** — a synonym of the word, with its location in the dictionary
* **Dictionary: get movie/book** — a movie and a book with the word in the title
* the hidden word, and the new results in the API's text and JSON answers too

---

## Read any Text Buffer item from other apps (v2.3.96)

The local **HTTP Socket** server can now give back **any text** of the Text Buffer, not only the last one: the oldest (`/text/get/txt1`), the newest (`/text/get/last1`), the one before it (`/text/get/last2`)... See [HTTP Socket](../api/http-socket.md#read-any-text-from-the-textbuffer).

---

## Dice in color (v2.3.96)

* **Bluetooth dice:** a new **Show values in color** option.
* **PeekSmith 3** and **Selfie Screen:** a new **Show dice images** setting — the dice are shown as pictures, not as numbers.

---

## More

* **WEB-polling:** the same data (e.g. from Elips) is no longer saved again and again.
* **Inversion Board:** images from the Image Buffer follow the **Doodle orientation** setting.
* **Auto-connect:** the switch of an Iarvel / Pitata impression board is always saved now.
* **HID remotes:** fixed a bug in **Swipe** mode.
* **Notifier:** every device named like *NOTIFI…* is found now.
* **Text recognition:** the **Recognition method** setting is only shown for the A.I. engines (not for Digital Ink).
* plus many smaller fixes across the app.

---

Enjoy the update — and as always, thank you for using MysterSmith! :-)

The previous release: [What's new in v2.3.94](whats-new-v2-3-94.md).

<br>

![](https://mystersmith.info/assets/images/MysterSmith_vertical.png)

<br><br>
