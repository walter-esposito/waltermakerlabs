---
title: "OrcaForge beta: 3D printing, CNC and laser in one free program"
description: "The first beta of OrcaForge, the free program for beginners: 3D printing, CNC and laser guided step by step. What it does, what is tested and how to install it."
categoria: stampa-3d
tipo: progetto
pubDate: 2026-12-03
cover: ../../assets/orcaforge-beta-rilascio.jpg
coverAlt: "Cover: OrcaForge beta, free forever, 3D printing, CNC and laser, with the orange logo"
originale: orcaforge-beta-gratis
tags:
  - "orcaforge"
  - "software"
  - "open source"
  - "3d printing"
  - "cnc"
  - "laser"
draft: false
---

**Today the first public beta of OrcaForge is out**, the program I have been writing for months for
people who own a 3D printer, a small CNC or a laser and want to *make things*, not learn five
different programs. It is free, it will stay free forever, and the code is open to everyone.

[**Download OrcaForge 0.1.0-beta for Windows**](https://github.com/walter-esposito/orcaforge/releases/tag/v0.1.0-beta)
&middot; [Source code on GitHub](https://github.com/walter-esposito/orcaforge)

## Why I made it

Beginners in 3D printing face a slicer full of settings. Moving to CNC, you find that CAM is another
world, with other words. Getting a laser means learning a third program. Every machine has its own
software, its own way to connect and its own terms.

OrcaForge starts from the opposite question: **what do you want to make?** A keychain, a sign, a
spare part, an engraving. Answer a few questions and the program prepares the file and sends it to
the machine. If you come from 3D printing, CNC is explained with the same words, and vice versa.

## What it does

**3D printing**

- Prepares prints with your printer's official profiles: under the hood it uses
  [OrcaSlicer](https://github.com/SoftFever/OrcaSlicer).
- Ready-made generators: signs and plates, keychains, coasters, business cards, 3D QR codes, photos
  in relief or in colour.
- **Figurine from a photo**: from a photo of a person, a big-headed colour figurine, with hair,
  beard, glasses and clothes chosen from a kit.
- Multicolour prints, guided calibrations (temperature, flow, retraction) and, on networked
  printers, sending, pausing, camera and timelapse.

**CNC**

- Toolpaths from DXF and SVG drawings, facing, PCBs from KiCad.
- Ready-made ideas: V-bit lettering, keychains, coasters, cutting boards, trays, finger-joint boxes,
  puzzles.
- On the Makera Z1 Pro: manual control, light, air blow on the workpiece, ionizer and camera. Before
  cutting you can run an **air cut**, with the bit raised and the spindle off.

**Laser**

- Engraving and cutting from drawings and photos, finger-joint boxes, ready-made ideas, outline
  framing.

In total the *What do you want to make?* page gathers 34 guided tools.

## The AI runs on your PC

Some features use AI models: cutting the subject out of a photo, estimating its depth for a relief,
getting a 3D object from a photo. **They run on your computer**, they are downloaded only if you use
them and your photos never leave your home. No subscriptions, no cloud.

## What I really tested, and what I did not

I prefer to say it clearly, because this is a beta.

| Machine | Status |
|---|---|
| Snapmaker U1 | Full prints |
| Bambu Lab A1 mini | Full prints |
| Makera Z1 Pro | Connection and controls tested; a full job not yet |
| Laser | **Never tested on a real laser** |

Besides the machines there are more than 1400 automatic tests that check the G-code for CNC, laser
and 3D printing. The laser is the weak spot, though: **I don't own one yet**, so the laser G-code is
only checked by the tests. If you have a Mecpow X5 Pro or the Z1 laser module and want to try it,
take it slowly: low power and outline framing first. Then tell me how it went.

The Z1 Pro is the one from the [unboxing](../../cnc/makera-z1-pro-unboxing/): the first full job
with OrcaForge is the next step.

## How to install it

1. Download **OrcaForge_0.1.0-beta_x64-setup.exe** from the
   [release page](https://github.com/walter-esposito/orcaforge/releases/tag/v0.1.0-beta)
   (Windows 10 and 11, 64-bit) and run it.
2. Windows may show **"Windows protected your PC"**: it happens because the program is not signed
   yet. Click **More info** and then **Run anyway**.
3. On first launch a short guide checks that everything is there. For 3D printing you need
   OrcaSlicer, free, installed separately: the guide explains how.
4. If Windows asks for network permission, allow it: it is used to find the machines on your home
   network.

For now there is only the Windows version. **macOS and Linux will come as soon as the beta is
over.**

## Free, forever

OrcaForge is free software under the AGPL-3.0 licence: you can read its code, change it and
redistribute it. The program has no ads and no affiliate links. It builds on many open projects,
from OrcaSlicer to Klipper, and the full list with licences is in the
[README on GitHub](https://github.com/walter-esposito/orcaforge#progetti-di-terze-parti).

## If you find a problem

It is a beta: something will not work. Report it in the
[GitHub Issues](https://github.com/walter-esposito/orcaforge/issues), ideally with a photo or the
file you used. I especially need tests on machines I don't have.

## How to support the project

You don't need to spend anything: **subscribe to the [Walter Maker Labs](https://www.youtube.com/@waltermakerlabs)
channel**, where I test the machines I really use, and star the project on GitHub.

If you want to contribute actively and help the project move faster,
[**become a channel member**](https://www.youtube.com/@waltermakerlabs/join). Membership is optional
and gives nothing extra in the program: OrcaForge stays the same and free for everyone.
