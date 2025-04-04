# CODING.md — Technical Details for TRON Infinite UNIX Terminal

---

## Overview

This project simulates a multi-phase UNIX terminal animation inspired by classic sci-fi movies, using vanilla JavaScript, CSS, and HTML. It begins with Flynn's commands from the movie, transitions to random UNIX commands, then displays hidden quotes, followed by a reboot countdown before restarting the cycle.

---

## Animation Logic (`script.js`)

- **Flynn's Commands**: Defined as an ordered script (`flynnScript`) with commands and their specific outputs, displayed sequentially during the initial phase.
- **Random UNIX Commands**: After Flynn's sequence, a predefined list (`randomScript`) of typical UNIX commands with realistic outputs is shown in order.
- **Hidden Quotes**: After one full cycle of random commands, iconic sci-fi quotes are displayed.
- **Reboot Countdown**: A simulated system reboot countdown appears after the hidden quotes, then the animation resets.
- **Typing Effect**: Characters are appended with variable, human-like delays including pauses after punctuation and random hesitations.
- **Scrolling**: The terminal scrolls automatically to keep the latest output visible.
- **Debug Mode**: Pressing the Spacebar toggles fast-forward typing for testing or demonstration.
- **Animation Loop**: The `loop()` async function manages the multi-phase cycle indefinitely.

---

## CRT Effects (`style.css`)

- **Neon Glow**: Achieved with multiple `text-shadow` layers on terminal text.
- **Scanlines**: A repeating linear gradient overlay (`::before`) creates horizontal lines.
- **Curvature**: A radial gradient vignette (`::after`) simulates CRT screen curvature.
- **Flicker**: Subtle opacity animation on terminal text mimics CRT flicker.
- **Stylized Dirt/Grime**:
  - `.crt-overlay` div with layered gradients and radial noise patterns.
  - Animated with `grimeShift` keyframes to create subtle movement.
  - No photo textures used, purely CSS-generated.

---

## Cursor

- A blinking block cursor is simulated by toggling a `<span class="cursor"></span>` every 500ms.
- CSS `@keyframes blink` animates the cursor's opacity.

---

## Customization Tips

- **Add More Commands**: Extend the `randomCommands` array in `script.js`.
- **Change Colors**: Modify the `color` and `text-shadow` in `style.css`.
- **Adjust Typing Speed**: Change the delay range in `typeLine()` function.
- **Modify CRT Effects**: Tweak scanline spacing, glow intensity, or grime overlay in CSS.
- **Limit Scrollback**: Adjust the line count in `scrollTerminal()`.

---

## Dependencies

None. This project is fully client-side and dependency-free.

---

## Summary

A lightweight, customizable TRON-style UNIX terminal animation with CRT aesthetics, built using only HTML, CSS, and JavaScript.