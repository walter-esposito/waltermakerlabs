---
title: "FabCompass (formerly OrcaForge): free 3D printing, CNC and laser"
description: "FabCompass (formerly OrcaForge), free guided 3D printing, CNC and laser: with 0.17.0-beta you split a project across several printers."
categoria: stampa-3d
tipo: progetto
pubDate: 2026-12-03
updatedDate: 2027-01-01
cover: ../../assets/fabcompass-beta-rilascio.jpg
coverAlt: "Cover: FabCompass beta 0.4.0, formerly OrcaForge, free forever, 3D printing, CNC and laser, with the orange logo"
originale: fabcompass-beta-gratis
tags:
  - "fabcompass"
  - "orcaforge"
  - "software"
  - "open source"
  - "3d printing"
  - "cnc"
  - "laser"
draft: false
---

**FabCompass** is the program I have been writing for months for people who own a 3D printer, a
small CNC or a laser and want to *make things*, not learn five different programs. It is free, it
will stay free forever, and the code is open to everyone. The first public beta came out on
3 December.

> **New name.** Up to 0.3.0-beta the program was called **OrcaForge**: from 0.4.0-beta it is called
> **FabCompass**. It is the same project, and your settings, calibrations and saved jobs stay where
> they are.

> **It is free, forever.** No subscriptions, no ads, no paid version. I only ask one thing:
> **[subscribe to the Walter Maker Labs YouTube channel](https://www.youtube.com/@waltermakerlabs)**,
> where I test the machines I really use and show how the program is coming along.

[**Download FabCompass 0.17.0-beta for Windows, Linux and Mac**](https://github.com/walter-esposito/fabcompass/releases/tag/v0.17.0-beta)
&middot; [Source code on GitHub](https://github.com/walter-esposito/fabcompass)
&middot; [See FabCompass in nine pictures](#fabcompass-in-nine-pictures)

**Updates**

- [1 January 2027: version 0.17.0-beta, one project on several printers](#version-0170-beta-one-project-on-several-printers)
- [1 January 2027: version 0.16.0-beta, your phone alerts you](#version-0160-beta-your-phone-alerts-you)
- [31 December 2026: version 0.15.0-beta, choose the borders on a real map](#version-0150-beta-choose-the-borders-of-your-map)
- [28 December 2026: version 0.14.1-beta, the Mac arrives and “Cancel” really cancels](#version-0141-beta-the-mac-arrives)
- [28 December 2026: version 0.14.0-beta, calibrations and working hours on the phone](#version-0140-beta-calibrations-and-hours-on-the-phone)
- [26 December 2026: version 0.13.0-beta, your copied object in wood too](#version-0130-beta-your-object-in-wood)
- [26 December 2026: version 0.12.0-beta, copy an object with a video](#version-0120-beta-copy-an-object-with-a-video)
- [25 December 2026: version 0.11.0-beta, lessons become animated slides](#version-0110-beta-lessons-that-move)
- [25 December 2026: version 0.10.1-beta, first part on a real Kobra X](#version-0101-beta-the-kobra-x-really-prints)
- [25 December 2026: version 0.10.0-beta, a phone view, print queues and the Kobra X over the network](#version-0100-beta-a-view-made-for-the-phone)
- [23 December 2026: version 0.9.0-beta, FabCompass always on and on your phone](#version-090-beta-always-on-and-on-your-phone)
- [20 December 2026: version 0.8.2-beta, FabCompass for Linux too and a fly curtain like the real links](#version-082-beta-linux-too)
- [16 December 2026: version 0.8.1-beta, photo engraving with galvo lasers (ComMarker B4) and Monport UV Pro 6W](#version-081-beta-photos-with-galvo-lasers)
- [15 December 2026: version 0.8.0-beta, fashion and fabrics: bag, clothes, belts, shoes, sneakers and a fly curtain](#version-080-beta-fashion-and-fabrics)
- [14 December 2026: version 0.7.7-beta, bed leveling and flow calibration before printing, DXF arcs](#version-077-beta-before-printing)
- [14 December 2026: version 0.7.6-beta, dice from 4 to 20 faces with pictures, and houses in small towns too](#version-076-beta-dice-from-4-to-20-faces)
- [13 December 2026: version 0.7.5-beta, map buildings now work in the installed app too](#version-075-beta-buildings-fix)
- [13 December 2026: version 0.7.4-beta, your town in relief with buildings and roads, and a country map on your PC](#version-074-beta-your-town-in-relief)
- [13 December 2026: version 0.7.3-beta, quick calibration and calibrated spools in the Inventory](#version-073-beta-quick-calibration)
- [13 December 2026: version 0.7.2-beta, checks for every machine and support tests](#version-072-beta-checks-for-every-machine)
- [12 December 2026: version 0.7.1-beta, automatic updates and lasers over USB](#version-071-beta-it-updates-itself)
- [11 December 2026: version 0.6.0-beta, colours on metal, xTool lasers and new ideas](#version-060-beta)
- [10 December 2026: version 0.5.0-beta, supports fixed and layered light picture](#version-050-beta)
- [9 December 2026: version 0.4.0-beta, new name FabCompass](#version-040-beta)
- [8 December 2026: version 0.3.0-beta](#version-030-beta)
- [6 December 2026: version 0.2.0-beta](#version-020-beta)
- [3 December 2026: version 0.1.0-beta](#version-010-beta)

## Why I made it

Beginners in 3D printing face a slicer full of settings. Moving to CNC, you find that CAM is another
world, with other words. Getting a laser means learning a third program. Every machine has its own
software, its own way to connect and its own terms.

FabCompass starts from the opposite question: **what do you want to make?** A keychain, a sign, a
spare part, an engraving. Answer a few questions and the program prepares the file and sends it to
the machine. If you come from 3D printing, CNC is explained with the same words, and vice versa.

## What it does

**3D printing**

- Prepares prints with your printer's official profiles: under the hood it uses
  [OrcaSlicer](https://github.com/SoftFever/OrcaSlicer).
- Ready-made generators: signs and plates, keychains, coasters, business cards, 3D QR codes, photos
  in relief or in colour, interlocking bricks and a catalogue of 179 parts.
- **Bricks from a photo**: the photo becomes a set of building plates, with layer-by-layer
  instructions and the pieces to print.
- **One colour per piece**: a multicolour model split into interlocking pieces, one per colour, to
  print without filament changes.
- A plate with several different objects, arranged by itself for your printer.
- **Figurine from a photo**: from a photo of a person, a big-headed colour figurine, with hair,
  beard, glasses and clothes chosen from a kit.
- Multicolour prints, guided calibrations (temperature, flow, retraction, supports, even in just two prints) and, on networked
  printers, sending, pausing, camera and timelapse.

**CNC**

- Toolpaths from DXF and SVG drawings, facing, PCBs from KiCad.
- Ready-made ideas: V-bit lettering, keychains, coasters, cutting boards, trays, finger-joint boxes,
  puzzles.
- On the Makera Z1 Pro: manual control, light, air blow on the workpiece, ionizer and camera. Before
  cutting you can run an **air cut**, with the bit raised and the spindle off.
- The Makera Carvera and Carvera Air too.

**Laser**

- Engraving and cutting from drawings and photos, finger-joint boxes, ready-made ideas, outline
  framing.
- Photos inside K9 crystal and a direct connection to galvo lasers, without EZCAD.

In total the *What do you want to make?* page gathers 38 guided tools.

## FabCompass in nine pictures

What you can make with a 3D printer, a laser and a CNC, how the step-by-step guides work, and the
quizzes in the Academy and the materials guide. The screenshots and previews come from the real
program; the pictures are in Italian, and the program itself is also available in English. Click a
picture to see it full size.

<div class="galleria">

![Cover: OrcaForge 0.3.0-beta, 3D printing, CNC and laser in one program, free forever](../../assets/orcaforge-galleria/01.png)

![3D printing: ready-made ideas with no design skills, such as name keychains, a lamp from a photo, a neon sign, vases, cookie cutters, a screw-top jar, a plate, a pet tag and colour photos](../../assets/orcaforge-galleria/02.png)

![Laser: engraved photo, wooden keychain, bookmark, coasters, finger-joint box, door sign, stencils, hand drawing and material test](../../assets/orcaforge-galleria/03.png)

![CNC: V-bit sign, chopping board, photo puzzle, tray, finger-joint box, keychain, tool pegboard, circuit board and photo relief](../../assets/orcaforge-galleria/04.png)

![Guided step by step: the laser keychain screen with its preview; 34 guided tools for 3 machines](../../assets/orcaforge-galleria/05.png)

![New in 0.3.0: split into pieces, pins, screws or dovetails, more colours than toolheads, several objects on one sheet](../../assets/orcaforge-galleria/06.png)

![Academy: 36 lessons in 4 tracks and 88 explained quiz questions, with a quiz screenshot](../../assets/orcaforge-galleria/07.png)

![Materials guide: 27 materials, suitable or to avoid for CNC, laser and 3D printing, and the 8-question test](../../assets/orcaforge-galleria/08.png)

![Free forever: I only ask you to subscribe to the Walter Maker Labs YouTube channel](../../assets/orcaforge-galleria/09.png)

</div>

## The AI runs on your PC

Some features use AI models: cutting the subject out of a photo, estimating its depth for a relief,
getting a 3D object from a photo. **They run on your computer**, they are downloaded only if you use
them and your photos never leave your home. No subscriptions, no cloud.

## Updates

What changed in each version, newest first.

### Version 0.17.0-beta: one project on several printers

Do you have a 3MF project with several plates and more than one printer? Now you can split it, even across different
machines: for example one plate on the Snapmaker U1, one on the Kobra X and one on the A1 mini.

1. Open the project in **Print a model**, on the PC or on your phone.
2. Choose printer and filament for each plate.
3. Prepare the plates and start the ones that are ready: each print starts only after you confirm that the bed is clear.

The same plate can also go to several printers, to make more copies. Each plate uses a single material, in several
colours if the printer handles them, and the print settings are FabCompass's own, not the project's.

If you use **server mode** on Windows: when you press the X, FabCompass asks whether to close only the window or the
server too. When you reopen the window, it checks for a new version.

I prepared a test project for the three printers and started it on a simulated one. A real print of a split project is
still missing: if you make one, tell me how it went.

All the details are on the [0.17.0-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.17.0-beta).

### Version 0.16.0-beta: your phone alerts you

Notifications now arrive on your phone, even with FabCompass closed and away from home:

- **job finished**, for 3D prints and for CNC and laser jobs started from FabCompass;
- **problems and pauses**: errors, filament run-out, colour change, tool to change;
- **spaghetti**: the camera sees the print failing;
- **machine gone** from the network while it was working.

To turn them on, connect your phone from the “Server and phone” page, open FabCompass from the icon on your Home Screen,
tap the bell and press **Turn on notifications**. On iPhone you need iOS 16.4 or later.

**Spaghetti detection** can now start by itself with every print and, if you want, pause it too. It needs light, and it
is a help, not a guarantee. The pictures never leave your PC and the text of the notifications travels encrypted.

So far I tested it with a simulated printer and notifications really delivered to a browser. A real phone and a print
that really fails are still missing: if it happens to you, tell me how it went.

All the details are on the [0.16.0-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.16.0-beta).

### Version 0.15.0-beta: choose the borders of your map

Before, you typed a place and only found out in the preview which area ended up in the piece. Now you choose it first:

1. Type the place and press **Search**: the map appears with a frame on it.
2. Move the frame and drag its corners. The bright part is what ends up in the piece, round or heart-shaped too.
3. Press **Use this area**: the preview arrives, with the chosen area beside it.

It works for the relief map, with a printer or a CNC, and for the laser city map. You can turn on shaded mountains to
frame a peak properly, and it works on the phone too, with your fingers.

The area is always square, with the circle or the heart inside. I have not yet printed, milled or engraved a map chosen
this way: if you make one, tell me how it turned out.

All the details are on the [0.15.0-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.15.0-beta).

### Version 0.14.1-beta: the Mac arrives

- **Please update now.** In the installed program, when asked “Are you sure?” the command ran even if you chose
  “Cancel”, for example when starting or stopping a print. It was my mistake, present since 0.7.0. Now “Cancel” really
  stops it. The browser and the phone were not affected.
- **OrcaSlicer 2.5.** With a freshly downloaded OrcaSlicer, prints could not be prepared, because the format of the
  printer profiles has changed. The official profiles are now included in FabCompass.
- **FabCompass for Mac.** It runs on Macs with an Apple chip (M1 or later) and macOS 14 or newer. How to install it is
  explained [further down](#how-to-install-it).

I tested it on a virtual Mac, where it installs, opens and prepares prints. I have not tried it yet with a real printer,
CNC or laser connected to a Mac: if you do, tell me how it went.

All the details are on the [0.14.1-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.14.1-beta).

### Version 0.14.0-beta: calibrations and hours on the phone

- **How much each machine has worked.** Under the camera you see print hours, kg of filament and the loaded spools. For
  CNC and laser you see hours, number of jobs, checks done and, if the machine reports it, the fitted tool.
- **Calibrations.** A gear next to the printer's state: choose the spool, prepare the test, start it. When the print is
  done, choose the best piece and the value stays saved.
- **CNC and laser.** The gear opens the checks to do, each with its guide.

Klipper printers and the Snapmaker U1 give the real totals. Bambu Lab and Anycubic don't send them over your home
network: FabCompass counts them, and you can type the hours shown on the display once.

I opened these pages with my real machines, but I have not yet printed a calibration test started from the phone.

All the details are on the [0.14.0-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.14.0-beta).

### Version 0.13.0-beta: your object in wood

- **With the CNC.** The object copied from the video can be carved: one side in relief, or the whole thing in two halves
  to glue together. If the board is too thin, the part shrinks by itself and the program tells you.
- **With the laser.** The object becomes numbered slices to glue. Each one has the outline of the next engraved on it,
  and two holes for sticks keep everything lined up.
- **The sheet to print.** From the iPhone you can now print it, send it or save it to Photos. On the PC the button opens
  it in the browser: before, in the installed program, it did nothing.
- **Laser, all the ideas.** Only seven were shown: now there are gears, clock, city map, layered picture and name puzzle
  too.
- **CNC reliefs in about half the time.** The bit comes down fast where the wood is already gone.
- **Academy.** Two new lessons with animated slides, one for the CNC and one for the laser.

Toolpaths and sizes are checked by the tests and in simulation. I have not tried them on a real CNC or laser yet: the
first time use scrap wood and stay near the machine.

All the details are on the [0.13.0-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.13.0-beta).

### Version 0.12.0-beta: copy an object with a video

- **«Copy an object».** Walk around an object with your phone, upload the video and get a closed 3D part, ready to
  print. It takes three steps and there is nothing to set.
- **Real size.** You print a sheet and put the object on it: the pattern tells the program how big it is. Without a
  printer you use a newspaper and type the height at the end.
- **Plain and shiny objects.** They are the hardest, because there is nothing to recognise. A few dots of washable
  marker or a dusting of talc make them work well; otherwise the shape, a simpler one, comes from the outline.
- **On your PC.** COLMAP and OpenMVS do the work, two free programs downloaded the first time (46 MB on Windows, 204 MB
  on Linux). No NVIDIA card needed. It usually takes 10-20 minutes.
- **Academy.** A new lesson with animated slides, and lessons open right under the block you choose.

I tested it with simulated videos of known parts (typical error 0.15-0.3 mm, 0.6-1 mm for plain objects) and with 47 real
photos from a public set. A real phone video is still missing: if you try it, tell me how it went.

All the details are on the [0.12.0-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.12.0-beta).

### Version 0.11.0-beta: lessons that move

- **Academy with animated slides.** All 62 lessons open with moving drawings and few words: the end mill
  running outside the line, the beam coming into focus, supports breaking away. They play by themselves, and a
  tap pauses them. The full text is still there, under «Read all the details».
- **A piece of advice corrected.** CNC lesson 8 said to slow down if the edge of the part is burnt: it's the
  opposite. Feed faster or lower the spindle speed.
- **Printer light.** The button updates by itself, even when the light is turned on some other way. I tested it with
  a simulated printer, not on my Kobra X yet.
- **iPhone.** Tapping a field no longer zooms the page.

All the details are on the [0.11.0-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.11.0-beta).

### Version 0.10.1-beta: the Kobra X really prints

- **Kobra X tested on a real printer.** In 0.10.0 file sending and the camera didn't work: fixed. I printed
  the first part from FabCompass, with pause and resume. Stopping and multi-colour prints still need testing.
- **Clearer preparation.** You see whether the printer is heating up or leveling the bed, not a made-up percentage.
- **Phone.** The five buttons are on every page, and after the PC is updated the page reloads by itself.

All the details are on the [0.10.1-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.10.1-beta).

### Version 0.10.0-beta: a view made for the phone

- **A view made for the phone.** Large buttons and five sections at the bottom: Machines (camera,
  percentage, end time, pause and stop), Queues, Print, Inventory and Other. In Print you upload a file or
  search for a model, choose material and quality, and start. On the PC everything stays the same.
- **Print queues.** One page with all your printers: what they're doing, how long is left and what comes
  next. Before starting a job you check the spool for each colour.
- **Anycubic Kobra X over the network, no plugin.** Send, start, pause, stop, spools, light and camera. On
  the display turn on *Settings → Network → LAN Mode*, then in FabCompass *Profiles → Search the network*.
  While it's on, the Anycubic app can't see the printer. The PC also needs Anycubic Slicer Next.
- **Claude Code.** After you install it, «Check again» finds it right away.

For the Kobra X use 0.10.1-beta, which fixes sending and the camera. All the details are on
the [0.10.0-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.10.0-beta).

### Version 0.9.0-beta: always on and on your phone

- **On your phone, even away from home.** The new «Server and phone» page guides you in five steps with
  [Tailscale](https://tailscale.com), a private network that's free for personal use: no router to set up,
  you scan a QR code and put FabCompass among your apps. Only your account gets in.
- **Server mode (Windows).** On an always-on PC FabCompass starts with Windows and stays next to the
  clock, even with the window closed and the screen off. After a restart it comes back when you sign in
  to Windows.
- **Lasers and CNCs only if you're there.** From the phone they start only if you confirm you're in front
  of the machine; pause and stop always work. For an emergency use the button on the machine.

Pages adapt to the phone screen, but they are still the PC ones: purpose-made screens will come.
**I haven't tested access with a real phone yet.** All the details are on the
[0.9.0-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.9.0-beta).

### Version 0.8.2-beta: Linux too

Released on **20 December 2026**. If you have 0.7.0 or later on Windows, it updates by itself.

- **FabCompass is available for Linux too.** Next to the Windows installer you'll find the
  **AppImage**, which runs on any distribution and updates itself, and the **.deb** package for Debian,
  Ubuntu and Mint. It's the first version: on GitHub I check that the engine starts and shows the page,
  but I haven't tested it on a real Linux PC yet. Instructions in [How to install it](#how-to-install-it).
- **Fly curtain redone like the real links.** Each link is a single strip with a thin hinge in the
  middle and a keyhole slot in each half: fold it in two, slide one half edgewise through the slot of
  the link above, let the hinge drop into the round hole and turn it flat. It stays hooked with no glue
  and no pins. The sides are straight, so flies can't get between the strands. The previous version,
  with strands already joined, wasn't like real curtains.

The curtain hasn't been printed yet either: start with the «Test», a hanger and two links in PETG.
Full notes on the
[0.8.2-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.8.2-beta).

### Version 0.8.1-beta: photos with galvo lasers

Released on **16 December 2026**. If you have 0.7.0 or later, it updates by itself.

- **Photo engraving with fibre galvo lasers too**, like the ComMarker B4 MOPA. In the «Photo» tab choose
  «Fibre galvo»: the photo becomes dots on tight lines (0.04 to 0.08 mm) and goes to the laser over the
  USB cable, after the lens check with the red light and the safety confirmations. There are starting
  values for stainless steel, anodised aluminium, slate and brass; on materials where the laser leaves a
  light mark FabCompass engraves the light parts, so the photo doesn't come out as a negative.
- **Monport UV Pro 6W** (GM UV series): a 6 W, 355 nm UV laser with a 150 mm field, for crystal and fine
  marking. It has a BSL board, not a JCZ one: FabCompass prepares the files (including the dots for
  crystal) and the job starts from BSLAppSimple or LightBurn.
- **Updates with a progress bar**: after «Update now» a small window shows the percentage and the MB
  downloaded. Before, nothing showed up and it looked as if the click had done nothing.

As with colours on metal, I've only tested direct sending to the B4 with the simulated laser: the first
time, engrave a small photo on an offcut. Full notes on the
[0.8.1-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.8.1-beta).

### Version 0.8.0-beta: fashion and fabrics

Released on **15 December 2026**. If you have 0.7.0 or later, it updates by itself.

There's a new group, **Fashion and fabrics**, with things to wear and to use at home. Almost all of them
come off the printer already joined, with no supports, and there's always a small test to print first.

- **Chainmail fabric**: links already hooked together, printed in one piece, that drape like cloth.
- **Printing on tulle**: the printer stops by itself after two layers, you lay the tulle and it carries
  on over it (scales, hexagons, stars, hearts, flowers…).
- **Assemble-it-yourself bag**: flat panels joined by hinges with a piece of filament as the pin, with
  handles, a lid and magnets.
- **Clothing panels**: a panelled skirt, a top or a free panel in chainmail fabric to your measurements,
  split into numbered plates.
- **Link belt**: with filament pins, or **coiled and printed in a single piece**, standing up, with the
  hinges already one inside the other. It comes out joined and handles tension better.
- **TPU shoes in your size**: slippers, flip-flops, sandals, a loafer-style closed shoe and **mesh
  sneakers**, with laces or laceless, sock style. The shape starts from the foot, and the diamond mesh
  lets it bend and breathe.
- **Plate-link fly curtain**: the double-diamond plates come out already joined in strands, sized to
  your door (my own design in the style of the old ones).
- **Describe it and AI draws it**: now also works with an AI on your PC (Ollama, LM Studio, vLLM),
  without Claude.
- If a part doesn't fit the plate, FabCompass says so clearly before preparing the print. On Bambu Lab
  printers, pauses and manual filament changes now work too.

Every idea has its own lesson with a quiz in the Academy. I prepared them all with OrcaSlicer, but **I
haven't printed them yet**: if you try them, tell me how it went. Full notes are on the
[0.8.0-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.8.0-beta).

### Version 0.7.7-beta: before printing

Released on **14 December 2026**. If you have 0.7.0 or later, it updates by itself.

- **Before printing**: next to «Start print» there are optional checkboxes for bed leveling, flow
  calibration and, on Bambu Lab printers, the vibration check. Each one explains what it does and how
  much time it adds, and the choices are saved for each printer.
- **Snapmaker U1**: until now, when started from FabCompass, it reused the old leveling, because the
  firmware clears it after every print and it must be requested at start. Now it levels again before
  every print.
- **Purge**: on the 3D printing page, when you choose several colours, you can also choose where to
  purge at colour changes.
- **CNC and laser**: in DXF files, arcs inside polylines, like rounded corners drawn in CAD, now become
  real curves. Before, the corners came out cut off.
- The project page on GitHub is now in English first, then Italian.

I haven't tried the before-printing choices on my printers yet. Full notes are on the [0.7.7-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.7-beta).

### Version 0.7.6-beta: dice from 4 to 20 faces

Released on **14 December 2026**. If you have 0.7.0 or later, it updates by itself.

- **Game die**: now with 4, 6, 8, 10, 12 or 20 faces. Opposite faces always add up to the same number,
  like real dice, and the 6 and the 9 have a line underneath. On the faces you can put numbers, your
  own words or **small pictures** (heart, star, moon, house… or your own drawing), printed in a second
  colour. The 6-sided die stays as before.
- **Relief map**: in towns where OpenStreetMap only has roads, the buildings Microsoft recognised in
  satellite photos are added, only where they are missing. Casalincontrada, near Chieti, goes from 26
  to 302 buildings. You can always choose «OpenStreetMap only».
- **Small houses**: those smaller than the nozzle are widened just enough to print them, instead of
  disappearing.

I haven't printed the new dice and maps yet. Full notes are on the [0.7.6-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.6-beta).

### Version 0.7.5-beta: buildings fix

Released on **13 December 2026**, a few hours after 0.7.4. In the installed app the relief map showed
«HTTP 500» as soon as you chose buildings: while the installer was being built, a new version of a 3D
geometry library slipped in and it works differently. The same error could also stop splitting big
models, one colour per part, kit card and the layered light picture. The installer now uses the right
version and, if it happens again, stops before it reaches you. If you have 0.7.0 or later, it updates
by itself.

Full notes are on the [0.7.5-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.5-beta).

### Version 0.7.4-beta: your town in relief

Released on **13 December 2026**. If you have 0.7.0 or later it arrives by itself; if you already
have 0.7.3 the "Update now" question lists the changes.

**Relief map with roads, water and buildings**: on top of the terrain you can add OpenStreetMap
roads, water and **buildings**, each as a separate part in its own colour. Buildings get their real
height when OpenStreetMap knows it (or the floors), otherwise a typical height. With buildings the
area is 0.5 to 3 km: from further away houses would be thinner than the nozzle. The top view is now
shaded like a topographic map (it used to come out striped), and searching a town like "Chieti" no
longer lands in the middle of the province, in the countryside.

**More reliable OpenStreetMap**: roads and buildings are requested from four servers, a busy one is
skipped, and everything already downloaded stays saved on the PC.

**Country map on your PC (optional)**: download your country's or region's map from Geofabrik once
(Italy is split into five) and from then on buildings, roads, water and the place search work
without the OpenStreetMap servers. For southern Italy: 426 MB to download, about 12 minutes, 800 MB
on the PC.

**Christmas ornament**: in the heart, star and tree the name went over the edge and got cut; now it
fits entirely.

**Academy**: the maps lesson has two new questions. 54 lessons, 153 questions and 101 tools in all.

**What's tested.** Chieti with 1112 buildings, checked in the app in 3D and from above, and the
southern Italy map prepared on the PC (3.17 million buildings); not printed yet. All 1764 automated
tests pass.

Full notes are on the
[0.7.4-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.4-beta).

### Version 0.7.3-beta: quick calibration

Released on **13 December 2026**, a few hours after 0.7.2. If you have 0.7.0 or later it arrives by
itself: on launch FabCompass asks "Update now" or "Later".

**Quick calibration of a new filament**: two prints instead of five. First the temperature tower, on
its own, because temperature applies to the whole plate. Then one plate with 5 small blocks for
flow, 5 small shelves for supports and the retraction tower: about 25 g of filament and an hour on
the Snapmaker U1. Each block has its own flow, set piece by piece in the slicer; at the end you pick
the best ones and save everything together. Pressure advance stays a separate test.

**Calibrations linked to the real filament**

- After each calibration you choose the filament's **brand, type and colour** from the spools in the
  Inventory; if the spool isn't there you add it right away.
- In the **Inventory** every spool shows whether it's calibrated on each printer. The same brand and
  type apply to every colour.
- Two brands on the same OrcaSlicer profile no longer overwrite each other: "Use these
  calibrations" puts back the values of the one you're using.

**What's new, at every update**: from this version the "Update now" window lists the changes, in
Italian or English depending on the Windows language, and after updating FabCompass shows them once.
Coming from 0.7.2 you see them after the update; inside the question they'll show up from the next
version.

**Academy**: the lesson on the order of calibrations explains the quick test and the Inventory, with
three new questions. 54 lessons, 151 questions and 101 tools in total.

**What is tested.** I measured in the U1 and A1 mini G-code that per-piece flow comes out exact
(0.90, 0.95, 1.00, 1.05 and 1.10), but I haven't printed the plate yet. All 1753 automatic tests
pass.

The full notes are on the
[0.7.3-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.3-beta).

### Version 0.7.2-beta: checks for every machine

Released on **13 December 2026**. If you have 0.7.0 or 0.7.1 it arrives by itself: on launch
FabCompass asks "Update now" or "Later".

**Checks before using the machine**

- Every machine in *Profiles* has icons that tell you at a glance what is done and what is missing:
  green ✓ done, yellow ! to do, grey ○ optional, – not needed for that machine.
- **3D printing**: connection, then temperature, flow, pressure advance, retraction and supports.
  Calibrations apply to a printer *and* a filament: with a new filament the icons turn yellow again.
- **Laser**: connection, the right goggles for your laser, machine settings, focus and material
  test. **CNC**: safety, connection, first moves with the air test, a test cut on a scrap.
- What FabCompass knows by itself turns green on its own; you mark the others with "Done", and with
  "redo" if you change head, lens or material. If you print with supports without having run the
  test for that filament, it reminds you.

**Supports: three new tests**

- A **"Fine"** series, with gaps from 0 to 0.16 mm, for filaments that already peel off well at the
  smallest gap.
- **Interface in another filament**: only the layers touching the part in the second filament (for
  example PETG under PLA), the rest of the support in the part's filament. The gap stays 0 and the
  test picks how dense the interface is; the value is saved separately.
- **Interface test**, with a single filament: sparse lines peel off easily, a solid interface leaves
  a smooth underside.
- I measured something worth knowing: with a single filament gaps come out exact, while in
  multicolour prints with a prime tower OrcaSlicer turns them into 0 or a whole layer.

**Academy**: quiz answers are now shuffled (before, the right one was almost always first), a new
lesson about the checks and a few texts fixed. 54 lessons and 148 questions in total.

**What is tested.** I checked the new support tests in the slicer on the Snapmaker U1, but I haven't
printed them yet. The update, on the other hand, I really tested, this time with the "Update now" window: from 0.7.1 to 0.7.2 in about 35 seconds. All 1751 automatic tests pass.

The full notes are on the
[0.7.2-beta page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.2-beta).

### Version 0.7.1-beta: it updates itself

Released on **12 December 2026**, together with 0.7.0-beta. **From 0.7.0 FabCompass updates
itself**: on launch it checks for a new version and asks "Update now" or "Later". If you choose to
update, it downloads the new version, checks its signature, closes, installs and reopens. Settings,
calibrations and saved jobs stay where they are. If a machine is running, choose "Later". 0.7.1 was
made exactly to test this: 0.7.0 installed on a Windows 11 PC updated itself in less than a minute.

**Lasers and CNCs over USB**

- New **"Connect the laser"** tab, for USB diode lasers (Ortur, Atomstack, Sculpfun, Creality
  Falcon, Longer, Mecpow…): choose the USB port and FabCompass reads the machine's settings, without
  moving it and without turning on the laser. Then it tells you what to fix:
  - **$32, laser mode**: if it is off, the laser leaves burnt spots in the corners. FabCompass
    turns it on in the machine, only if you ask.
  - **$30, maximum power**: the machine and FabCompass must use the same value, otherwise
    engravings come out too dark or too light.
  - **Area and maximum speeds**: your machine's real values replace the ones from the makers'
    sites.
- **Important fix**: up to 0.6 the USB port could not be chosen in the app, so direct sending to
  Grbl lasers and CNCs over USB did not start. Now you choose the port in the "Before starting the
  job" step or in the new tab. This also applies to Grbl CNCs such as the 3018.

**"How did it go?"**: at the end of every job you can log whether it went well, so-so or badly,
with a note. It stays on your PC and, if you like, one click opens a GitHub issue already filled in.

**Academy**: one new lesson with quiz on connecting lasers over USB. 53 lessons and 143 questions in
all.

**What is tested.** I really tested the automatic update. The USB connection only with a simulated
Grbl board: I don't own a diode laser yet. All 1746 automatic tests pass.

The full notes are on the
[0.7.1-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.1-beta) and
[0.7.0-beta](https://github.com/walter-esposito/fabcompass/releases/tag/v0.7.0-beta) pages.

### Version 0.6.0-beta

Released on **11 December 2026**. It installs over the previous version, and your settings,
calibrations and saved jobs stay where they are.

**New things to make**

- **3D printing**: gears that really mesh, wall clock, game die, filament swatches, Christmas
  ornaments, Gridfinity bins, electronics box, pierced lampshade, articulated animal and a relief
  map of a place (needs internet).
- **Laser**: gears, clock, Christmas ornaments, name puzzle, box with a living hinge and a map of
  your city from OpenStreetMap.
- **CNC**: gears, clock, inlay (a dark wood shape fitted into a light board) and relief map.
- **Wristwatch dial**, for 3D printing, laser and CNC: 28.5 mm for the movements most used in watch
  «mods» (NH35/NH36), with indices, text, a date window and a background of rays, circles, waves,
  squares, stripes or your own picture. The laser engraves an anodized aluminium dial; the CNC cuts
  it from aluminium or brass sheet.
- **Christmas ornaments upside down**: the name, or your drawing, prints on the bed, flush and
  smooth in the other colour, as the QR codes already do. On the heart and the snowflake the ribbon
  loop is now attached to the shape.
- **Christmas ornament for the CNC too**, in wood, with the name or a drawing carved with the V-bit.
- **Mixed colours and gradients for every colour** of the print ideas: on printers with several
  toolheads (like the Snapmaker U1) each colour can be solid, a mix of two filaments (a new colour
  comes out) or a gradient from bottom to top. It is not offered with an AMS: it would change
  filament at every layer, with a lot of waste.
- **Colours on metal with the laser**: colour pictures and logos on stainless steel or
  titanium. You start from a test grid, because the colours change with the machine and the steel;
  the good squares become your palette. It works with MOPA lasers and also with powerful diode
  lasers, 20 W and up (annealing colours, slower and fewer). Machines that swap modules, like the
  Mecpow X5 Pro, ask which head is fitted and keep the colours for each head. The B4 gets direct
  sending over USB: first the red light draws a 50 mm square for you to measure, to check the lens
  is the right one. The files for LightBurn and EZCAD are still there too.
- **Laser focus guide**: the steps for diode and galvo lasers, plus a «ramp» test engraved on a
  tilted scrap that tells you how much to raise or lower the head.
- **xTool lasers**: profiles for the D1, D1 Pro, S1, F1, F1 Ultra and P2, with their heads. The D1
  and D1 Pro are controlled over Wi‑Fi: framing with the red cross, sending, pause and stop. The
  others get a file to open in xTool Creative Space or LightBurn for now. I don't own an xTool: the
  connection is written from the notes of open source projects and tested only on a simulated
  machine.
- **The most common lasers**: Ortur Laser Master 3 and 2 Pro S2, Atomstack A10 Pro, A20 Pro and
  S20 Pro, Sculpfun S9, S10 and S30 Pro Max, Creality Falcon and Falcon2, Longer Ray5 and Snapmaker
  Ray, with their heads. Fibre and MOPA lasers with an EZCAD2 board are there too, connected directly
  like the B4. CO2 lasers with a Ruida board and the K40 get the file for LightBurn, RDWorks or
  MeerK40t. The sizes come from the makers' sites, which often disagree with each other: FabCompass
  tells you how to check them on your machine.
- The print ideas have a new group, **«Decor & lights»**.

**Kit cards**: each piece has its own colour, instead of the blended colour.

**Academy**: ten new lessons with quizzes on the new ideas, including colours on metal and laser
focus. 52 lessons and 140 questions in all.

**What is tested.** I have not printed, engraved or milled any of this yet. The hole and date window
sizes of the wristwatch dial are estimates: make a test piece first. I have still not tried the laser
on a real machine. All 1725 automatic tests pass.

The full changelog is on the
[release page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.6.0-beta).

### Version 0.5.0-beta

Released on **10 December 2026**. It installs over the previous version, and your settings,
calibrations and saved jobs stay where they are.

**Important fix: supports.** Up to 0.4.0, choosing "Supports: yes" produced no supports at all:
the slicer was told "only where you painted them by hand". Supports are now really generated. If
you printed with supports turned on in FabCompass, those prints did not have any.

**3D printing**

- **Support test** (in Calibrate): five small shelves, each with a different gap between support
  and part. Pick the one that comes off with your fingers and leaves a smooth underside. The value
  is saved for that printer and that filament.
- **Support in another filament**: on printers with more than one filament, the layers touching the
  part can be printed in a material that does not stick (for example PETG under PLA). The support
  comes off by itself.
- **Layered light picture**: a picture split by tone into 2–5 sheets, one behind the other, slotted
  into a base with a USB LED strip. You can print the sheets and the base, or print only the base
  and laser-cut the sheets from acrylic.
- **Your own kit cards**: from a picture, a drawing, a text (also with the AI) or your own 3D model.
  You can get a cross-shaped figure, a profile with legs, or a sliced model that slots together on
  a grid.
- **One colour per part, all colours on the same plate**: on multi-colour printers you print one
  object at a time, with a single filament change per colour. On tool-changer printers you can
  also print layer by layer.
- **Bricks from a photo** look more like the photo: up to 12 colours, the background no longer
  spoils faces, and logos and thin lines come out better. The new **"Sharp"** mode uses smooth
  tiles with the figure printed in colour.

**Laser**

- **Layered light picture**: engraved clear acrylic sheets that light up from the edge (you need a
  CO2 or UV laser), and a layered plywood base.
- If the chosen laser cannot work a material, you can still **download the SVG** and use it on
  another laser.

**Fixes.** On the A1 mini and in Bambu Handy the job thumbnail now shows the real part. In kit
cards the tabs no longer land on the slots.

**Academy.** Four new lessons with quizzes: supports, the order of calibrations, kit cards and the
layered picture. 42 lessons and 112 questions in total.

**What is tested.** I checked supports, the layered picture, colours on the same plate and your own
kit cards by preparing the prints with the slicer for the A1 mini and the U1, but **I have not
printed them yet**. Before a big job, print a small test. I have still not tried the laser on a real
machine. All 1628 automatic tests pass.

The full changelog is on the
[release page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.5.0-beta).

### Version 0.4.0-beta

Released on **9 December 2026**. **The program has a new name: OrcaForge is now FabCompass.**

**How to update.** Install FabCompass: Windows sees it as a new program, so OrcaForge stays
installed next to it. Settings, calibrations and saved jobs are shared and you will find them in
FabCompass. Then you can uninstall OrcaForge from *Settings › Apps*, but **leave «Delete the
application data» unticked**: FabCompass now uses that data.

**3D printing**

- **Bricks from a photo.** Pick a photo and FabCompass turns it into a set of building plates
  compatible with the most common bricks: a flat mosaic or a relief, where the parts in the
  foreground rise by a few layers. You get the parts list per colour, layer-by-layer instructions
  (the map can also be printed on paper) and the plates to print, one colour at a time. Seams are
  staggered like in a wall, so the picture holds together on its own.
- **One colour per piece.** A multicolour model becomes one piece per colour, with sockets and
  tenons to assemble them: each piece prints with a single filament, without colour changes or
  purge, even on a single-colour printer. It works with 3MF projects with one part per colour,
  several STL files and also models **painted with the brush** of Bambu Studio and OrcaSlicer: paint
  on a flat face becomes a press-fit inlay, flush with the surface; a painted bottom or a band all
  around becomes a layer to stack. Spots on curved surfaces are left to touch up by hand, and the
  program tells you.
- **Joint test**: a test plate with pins, dovetails and an M3 screw. Answer whether the joints are
  tight, right or loose and FabCompass corrects the clearance for your printer, colour pieces
  included.
- **Kit cards to assemble**: a flat model (Christmas tree, plane, car, dinosaur) that comes out
  attached to a frame, snaps off and fits together without glue.
- **Stop the print from the send panel**: pause, resume and stop now.
- **Mixed colour**: the toolhead colours are read from the chosen printer.

**Fixes**

- If you change colour, material, quality or supports **after** preparing the print, the print is
  now redone: before, the old one could start. The same goes for laser (power, material), CNC (bit,
  depth, origin) and the G-code generator.
- On Bambu Lab printers the initial heating showed as «print stopped» and the Cancel button was off.

**What is tested.** I printed the joint test on the A1 mini: the pins came out a little loose, and by
answering «loose» the program tightened the clearance for that printer: do the test on yours too. The pieces from *One colour per piece* and *Bricks from a
photo* have not been printed yet: before a big set, print a single plate and test the fit.

The full changelog is on the
[release page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.4.0-beta).

### Version 0.3.0-beta

Released on **8 December 2026**. If you already have an earlier version, install the new one over it.

**Important fix for the Bambu Lab A1 mini.** In 0.1.0 and 0.2.0, files for the A1 mini came out
with the generic start and end G-code instead of Bambu's official one: the purge line went off the
bed (Y200 on a 180 mm bed), the calibrations and nozzle wipe were missing, and the "painted" colours
of 3MF projects were lost. **If you prepared files for the A1 mini with those versions, prepare them
again before printing.** The Snapmaker U1 and Anycubic Kobra X were not affected.

**3D printing**

- **Change the size of the part**, as a percentage or by the longest side in millimetres. If it
  gets bigger than the bed, FabCompass **splits it into pieces** that fit (up to 12).
- **Choose how to join the pieces**: pins and glue, M3 screws with heat-set threaded inserts (they
  can be taken apart) or dovetails, where the pieces lock together by sliding them down from above.
  A guide tells you what to buy, which glue suits your material and in which order to assemble.
- **MakerWorld 3MF projects** can be resized keeping colours and settings, and projects that used
  to stop with an error now prepare too: saved with a newer Bambu Studio, with out-of-range
  settings, or meant to be printed with supports.
- **More colours than toolheads**: instead of an error you can merge two colours or use a filament
  change with a pause.
- **A more compact plate page** and **timelapses as MP4 videos** that open with a double click.

**Laser and CNC**

- **Laser sheet and CNC panel with several objects**: several ideas, photos or drawings on the same
  sheet or board, arranged automatically. Not yet tested on a real machine.

The sizes of pins, inserts and dovetails have not been tested on a real print yet: before a big job,
print a small object split in two and try the fit.

The full changelog is on the
[release page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.3.0-beta) (in Italian).

### Version 0.2.0-beta

Released on **6 December 2026**. If you already have 0.1.0, install the new version over the old one.

**3D printing**

- **Multi-object plate.** Put different objects together in a single print: for example four
  different bricks, a sign and a stencil, or your own STL, 3MF and OBJ files. FabCompass arranges
  them by itself for your printer's bed. Whatever does not fit goes on a second plate, never off the
  bed or lost. The ideas have an *Add to the multi-object plate* button.
- **Interlocking bricks**, compatible with the most common ones: bricks, plates and tiles from 1×1
  to 8×16, with an adjustable fit from tight to very loose.
- **A catalogue of 179 interlocking parts** with their part number (3001, 3039, 1751…): tiles,
  slopes, wings, curves, baseplates and round parts. Making them needs
  [OpenSCAD](https://openscad.org), which is free.
- **Easier timelapses.** The send page shows only the video of the current print, and in the
  archive videos play only when you click them.

**CNC**

- **Makera Carvera and Carvera Air**, including the laser module: connection, axes, light, vacuum
  or fan, compressed air, tool change, probe and files. I checked every command against Makera's
  official firmware.

**Laser**

- **Photos inside K9 crystal.** The photo becomes thousands of dots inside the block, flat or as a
  3D relief with the depth estimated by AI. There is a front and side preview, and the program
  works out the focus inside the glass.
- **Direct connection to galvo lasers** with a JCZ/EZCAD2 board (such as the ComMarker B4 and UV
  and green lasers) over USB, **without opening EZCAD**. A guide explains how to switch the driver
  and how to go back, and the outline can be traced with the red light.
- **Which laser do you have?** Three new Academy lessons on colours and nanometres (blue diode,
  fibre and MOPA, CO2, UV, green) and on which materials work with each laser.

The full changelog is on the
[release page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.2.0-beta) (in Italian).

### Version 0.1.0-beta

Released on **3 December 2026**: the first public beta, with the features described above except
what came with the later versions. It is still on the
[release page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.1.0-beta), but it is
better to install the latest version.

## What I really tested, and what I did not

I prefer to say it clearly, because this is a beta.

| Machine | Status |
|---|---|
| Snapmaker U1 | Full prints |
| Bambu Lab A1 mini | Full prints |
| Makera Z1 Pro | Connection and controls tested; a full job not yet |
| Makera Carvera and Carvera Air | **Never tested on a real machine**: commands checked against the official firmware and a simulator |
| G-code lasers (Mecpow X5 Pro, Z1 module) | **Never tested on a real laser** |
| Galvo lasers and crystal, colours on metal with the B4 | **No real laser job yet**, only the board simulator |
| xTool and common lasers (Ortur, Atomstack, Sculpfun, Creality, Longer…) | **Never tested**: sizes from the makers' sites, xTool Wi‑Fi and the USB connection only on simulated machines |

Besides the machines there are more than 1700 automatic tests that check the G-code for CNC, laser
and 3D printing. The laser is the weak spot, though: **no laser job has been run on a real machine
yet**, so the laser is only checked by the tests and the simulators. If you have a Mecpow X5 Pro or the Z1 laser module and want to try it,
take it slowly: low power and outline framing first. Then tell me how it went.

The Z1 Pro is the one from the [unboxing](../../cnc/makera-z1-pro-unboxing/): the first full job
with FabCompass is the next step.

## How to install it

Each system has a video of about a minute, without sound, from download to first launch.

### Windows

<video controls preload="none" playsinline poster="/video/fabcompass/installazione-windows-en.jpg" width="1920" height="1080" aria-label="How to install FabCompass on Windows">
  <source src="/video/fabcompass/installazione-windows-en.mp4" type="video/mp4">
</video>

1. Download **FabCompass_0.17.0-beta_x64-setup.exe** from the
   [release page](https://github.com/walter-esposito/fabcompass/releases/tag/v0.17.0-beta)
   (Windows 10 and 11, 64-bit) and run it.
2. Windows may show **"Windows protected your PC"**: it happens because the program is not signed
   yet. Click **More info** and then **Run anyway**.
3. On first launch a short guide checks that everything is there. For 3D printing you need
   OrcaSlicer, free, installed separately: the guide explains how.
4. If Windows asks for network permission, allow it: it is used to find the machines on your home
   network.

After installing it you no longer need to download it by hand: new versions arrive by themselves.

### Linux

<video controls preload="none" playsinline poster="/video/fabcompass/installazione-linux-en.jpg" width="1920" height="1080" aria-label="How to install FabCompass on Linux">
  <source src="/video/fabcompass/installazione-linux-en.mp4" type="video/mp4">
</video>

New in 0.8.2-beta, tested on a virtual Ubuntu 24.04 and not yet on a real PC. From the same page choose:

- **FabCompass_0.17.0-beta_amd64.AppImage**, for any distribution: make it executable
  (`chmod +x FabCompass_0.17.0-beta_amd64.AppImage`) and open it. It updates itself.
- **FabCompass_0.17.0-beta_amd64.deb**, for Debian, Ubuntu and Mint: `sudo apt install ./FabCompass_0.17.0-beta_amd64.deb`.
  This one doesn't update itself: you download new versions yourself.

For machines connected with a USB cable your user must be in the `dialout` group:
`sudo usermod -aG dialout $USER`, then log out and back in. If something goes wrong, the log is in
`~/.orcaforge/logs/engine.log`.

### Mac

<video controls preload="none" playsinline poster="/video/fabcompass/installazione-mac-en.jpg" width="1920" height="1080" aria-label="How to install FabCompass on a Mac">
  <source src="/video/fabcompass/installazione-mac-en.mp4" type="video/mp4">
</video>

New in 0.14.1-beta, not yet tested with real machines. You need an Apple chip, M1 or later, and macOS 14 or
newer:

1. Download **FabCompass_0.17.0-beta_aarch64.dmg** from the same page, open it and drag FabCompass into Applications.
2. The first time your Mac blocks it, because it doesn't have Apple's paid signature. Close the warning, open **System
   Settings → Privacy & Security**, scroll down and press **Open Anyway**. Confirm and type your Mac password.
3. When it asks for local network permission, answer **Allow**: it is needed to find your machines.

## Free software

FabCompass is free software under the AGPL-3.0 licence: you can read its code, change it and
redistribute it. The program has no ads and no affiliate links. It builds on many open projects,
from OrcaSlicer to Klipper, and the full list with licences is in the
[README on GitHub](https://github.com/walter-esposito/fabcompass#progetti-di-terze-parti).

## If you find a problem

It is a beta: something will not work. Report it in the
[GitHub Issues](https://github.com/walter-esposito/fabcompass/issues), ideally with a photo or the
file you used. I especially need tests on machines I don't have.

## How to support the project

You don't need to spend anything: **subscribe to the [Walter Maker Labs](https://www.youtube.com/@waltermakerlabs)
channel**, where I test the machines I really use, and star the project on GitHub.

If you want to contribute actively and help the project move faster,
[**become a channel member**](https://www.youtube.com/@waltermakerlabs/join). Membership is optional
and gives nothing extra in the program: FabCompass stays the same and free for everyone.
