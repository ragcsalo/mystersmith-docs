---
title: "The SWIPE method"
date: 2025-07-15 10:45:05
---

# The SWIPE method

### The basic CLOCK SWIPE method

First of all, this swipe method is the idea of **Paul Longhurst**, who was kind enough to let me implement it into TimeSmith. 
 
The idea of the clock swipe method is that **you can input any number with exactly 2 swipes**. For this you'll have to imagine a clock face with numbers 1 to 12 (where number 12 can also represent number 0). You will have to **swipe the screen of your phone** (or push the buttons of your 4-button BT remote) to any of these 4 directions:  **UP, DOWN, LEFT or RIGHT**. 
 
Here is a video where I'm explaining how to swipe to any of the 12 numbers: 
 
<div style="max-width: 100%;  margin-bottom: 20px;"><div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;"><iframe src="https://www.youtube.com/embed/YheEUckKD0k?rel=0" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border:0;" allowfullscreen></iframe></div></div> 
 

#### The first swipe

* if the first swipe is **UP**, you go to number **0/12** 
* if the first swipe is **RIGHT**, you go to number  **3** 
* if the first swipe is  **DOWN**, you go to number  **6** 
* if the first swipe is  **LEFT**, you go to number  **9** 

#### The second swipe

* if the first swipe was **UP**, and your second swipe is **UP** again, then you stay on number **0/12** 
* if the first swipe was **UP**, and your second swipe is **RIGHT**, then you go to number **1** 
* if the first swipe was **UP**, and your second swipe is **LEFT**, then you go to number **11** 

* if the first swipe was **RIGHT**, and your second swipe is **RIGHT** again, then you stay on number **3** 
* if the first swipe was **RIGHT**, and your second swipe is **UP**, then you go to number **2** 
* if the first swipe was **RIGHT**, and your second swipe is **DOWN**, then you go to number **4** 

* if the first swipe was **DOWN**, and your second swipe is **DOWN** again, then you stay on number **6** 
* if the first swipe was **DOWN**, and your second swipe is **RIGHT**, then you go to number **5** 
* if the first swipe was **DOWN**, and your second swipe is **LEFT**, then you go to number **7** 

* if the first swipe was **LEFT**, and your second swipe is **LEFT** again, then you stay on number **9** 
* if the first swipe was **LEFT**, and your second swipe is **UP**, then you go to number **10** 
* if the first swipe was **LEFT**, and your second swipe is **DOWN**, then you go to number **8** 

 
Please click on the thumbnails to view the images: 
 
<div class="gallery-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; margin: 20px 0;"><a href="/assets/gallery/11/clock_swipe_arrows.jpg" class="glightbox" data-gallery="gallery-11" data-description=""><img src="/assets/gallery/11/clock_swipe_arrows.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a><a href="/assets/gallery/11/clock_swipe_directions.jpg" class="glightbox" data-gallery="gallery-11" data-description=""><img src="/assets/gallery/11/clock_swipe_directions.jpg" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; cursor: zoom-in;"></a></div> 

### Playing cards

Set the SWIPE SCREEN's **Input method** to *playing cards*. A card is the **suit**, then the **value** with the clock swipe (1 = Ace, 11 = Jack, 12 = Queen):

* **The suit:** UP = 1st suit, RIGHT = 2nd, DOWN = 3rd, LEFT = 4th of the **Suit order** (*SHCD*: spades, hearts, clubs, diamonds; or *CHSD*).
    * **Suits with 2x swipe** ON (the default): swipe the suit direction **twice** (UP UP = spades). Two different swipes are no suit: start again. This keeps the *Swipe UP-DOWN / DOWN-UP / LEFT-RIGHT / RIGHT-LEFT* actions safe — they can never be a suit by accident.
    * **Suits with 2x swipe** OFF: **one** swipe is the suit. The four *UP-DOWN / ...* actions are hidden and do nothing in this mode (they still work with the number input methods).
* **The King:** swipe only the suit, then wait — the King is added after **Finalize King after** (seconds).

Example (SHCD, 2x swipe): RIGHT RIGHT, then UP RIGHT = **Ace of hearts**; LEFT LEFT and wait = **King of diamonds**.
 
 
 
 
 
 
