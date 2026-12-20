---
nombre: Galadriel
version: 'git'
descripcion: A desktop shell for Hyprland that knows how you use your PC
stack: [QML, Quickshell, Python, SQLite, Shell]
---

[Source code on GitHub](https://github.com/ulaxir/galadriel)

![Galadriel's floating bar and screen-time panel over a nebula wallpaper](../../assets/galadriel/hero.jpg)

## What it is

Galadriel replaces the bar, launcher, notifications and control center of my Hyprland desktop. It also records how long I use each app, and the rest of the shell builds on that data.

## What it does

- **Screen-time stats:** today's total, an hour-by-hour chart, top apps and the last seven days.
- **A launcher that learns:** the apps I use most come first.
- **One palette:** changing the wallpaper recolours the whole shell.
- **Control center:** Wi-Fi, Bluetooth, volume, brightness and night light.

![The launcher, listing the most used apps first](../../assets/galadriel/launcher.jpg)

## How it works

A small Python program with no dependencies listens to Hyprland's window events and stores each session in SQLite. Every 30 seconds it writes a JSON summary, which the interface watches and displays.

Time away from the keyboard is not counted, and the data never leaves the computer.

## What's next

- A yearly activity heatmap
- A shareable weekly summary
- An interface in both English and Spanish
