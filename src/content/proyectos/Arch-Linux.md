---
nombre: Arch Linux
version: 'rolling'
descripcion: My daily desktop, a keyboard-driven Hyprland setup
stack: [Hyprland, Quickshell, kitty, zsh, Neovim]
---

## The setup

| Part            | What I use            |
| :-------------- | :-------------------- |
| Window manager  | Hyprland              |
| Desktop shell   | Quickshell, Galadriel |
| Terminal        | kitty                 |
| Shell           | zsh, Starship         |
| Editor          | Neovim                |

This website copies its look: tiled windows, thin borders and rounded corners.

## Galadriel

[Galadriel](https://github.com/ulaxir/galadriel) is my own desktop shell for Hyprland, built with Quickshell. It tracks screen time locally and uses it to put the apps I use most first in the launcher.

## Keybinds I use

| Keys                        | Action                     |
| :-------------------------- | :------------------------- |
| `Super + T`                 | Open a terminal            |
| `Super + D`                 | Open the Galadriel launcher |
| `Super + Q`                 | Close the window           |
| `Super + F`                 | Fullscreen                 |
| `Super + H / J / K / L`     | Move the focus             |
| `Super + Shift + H / J / K / L` | Move the window        |
| `Super + 1 … 0`             | Switch workspace           |

## Credits

My configuration is based on the [dotfiles by 43PR](https://github.com/43PR/dotfiles), which I adapted to my own needs.
