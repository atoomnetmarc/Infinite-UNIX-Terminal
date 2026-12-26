# CODING.md - Technical Details for TRON Infinite UNIX Terminal

---

## Overview

This project is an animation of a UNIX terminal, inspired by classic sci-fi movies. It uses vanilla JavaScript, CSS, and HTML. The animation repeats these phases:

1. Flynn's commands from the movie
2. TRON-themed UNIX commands
3. Quotes from The Matrix
4. A reboot countdown

---

## Animation Logic (`script.js`)

- **Flynn's Commands**: The ordered script `flynnScript` contains the commands and their outputs. The first phase shows them in order.
- **Random UNIX Commands**: After Flynn's commands, the animation shows a predefined list (`fantasyFlynnCommands`) of TRON-themed UNIX commands with fantasy outputs. The order is fixed.
- **Matrix Quotes**: After one full cycle of these commands, the screen clears and the quotes in `matrixLines` appear.
- **Reboot Countdown**: After the quotes, a simulated system reboot counts down. Then the animation starts again.
- **Typing Effect**: Commands appear character by character with variable, human-like delays, including pauses after spaces and punctuation and random hesitations. Output appears faster, at an almost constant speed.
- **Scrolling**: The terminal scrolls to the bottom after each line.
- **Debug Mode**: Pressing the Spacebar toggles fast-forward typing for testing or demonstration.
- **Animation Loop**: The async function `loop()` runs the phases forever.

---

## CRT Effects (`style.css`)

- **Neon Glow**: Multiple `text-shadow` layers on the terminal text create the glow.
- **Scanlines**: A repeating linear gradient overlay (`::before`) creates horizontal lines.
- **Curvature**: A radial gradient vignette (`::after`) simulates CRT screen curvature.
- **Flicker**: A subtle opacity animation on the terminal text imitates CRT flicker.
- **Stylized Dirt/Grime**:
  - The `.crt-overlay` div has layered gradients and radial noise patterns.
  - The `grimeShift` keyframes move it subtly.
  - It is pure CSS, without photo textures.

---

## Cursor

- A `<span id="cursor"></span>` that toggles every 500ms forms a blinking block cursor. The script adds it again after each typed character.
- CSS `@keyframes blink` animates the cursor's opacity.

---

## Customization Tips

- **Add More Commands**: Extend the `fantasyFlynnCommands` array in `script.js`.
- **Change Colors**: Modify the `color` and `text-shadow` in `style.css`.
- **Adjust Typing Speed**: Change the delays in `calculateTypingDelay()` (commands) and `typeOutputLine()` (output).
- **Modify CRT Effects**: Change the scanline spacing, glow intensity, or grime overlay in the CSS.
- **Limit Scrollback**: `terminalBuffer` has no line limit. `clearTerminal()` empties it, before the quotes and after the reboot countdown.

---

## Dependencies

No libraries. This project runs entirely in the browser. `style.css` loads the VT323 font from Google Fonts.

---

## Summary

A lightweight TRON-style UNIX terminal animation with a CRT look that you can customize. It uses only HTML, CSS, and JavaScript.