---
title: No board? Press F5 anyway
tag: spark
---
spark has a simulation now. Draw a circuit, put its lamps, buttons, knobs and instruments on a page, and your program drives them through its GPIO pins, I²C and SPI while it runs under the debugger.

- **Pins that do something.** Outputs light LEDs, inputs read buttons and knobs, PWM shows up on the oscilloscope. It works in the VM and in native debug builds on your computer. Right-click a pin and choose *Connect an LED* for a quick start.
- **Parts and instruments.** Oscilloscope, multimeter, power supply, text and graphic displays, keypads, LED matrices, motors, servos and more.
- **Two samples to play with:** *TrafficLight* and *FrontPanel*, under *Circuits*.

The way from a program to its users got shorter, too:

- **Build and publish scripts, in fire.** `automation/build.fire` and `automation/publish.fire` decide what happens, forge does the work. Scripts run in a frame: files outside the project, the network and other programs need an entry in the project and your consent.
- **Installers.** The templates *Installer* and *Uninstaller* are ordinary fire programs with their pages in FXML. The new package `platform` does the work: folders, shortcuts, file types, updates and repairs. It runs on Windows and Linux; on Windows it was tested with Wine so far.

And in the language: a `defined` object always has its value, even while the constructor of its base class runs; `trust` checks where it stands; a literal that does not fit an `int` is never cut silently. The built-in fonts speak Latin, Cyrillic and Greek.

More in [the simulation](docs/tools/spark.html#the-simulation), [build and publish scripts](docs/tools/automation.html) and [platform](docs/packages/platform.html).
