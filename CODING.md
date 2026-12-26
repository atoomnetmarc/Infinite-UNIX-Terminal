# CODING.md - Technical Details for TRON Infinite UNIX Terminal

---

## Overview

This project is an animation of a UNIX terminal, inspired by classic sci-fi movies. It uses vanilla JavaScript, CSS, and HTML. The animation repeats these phases:

1. Flynn's commands from the movie
2. Random UNIX commands
3. Hidden quotes
4. A reboot countdown

---

## Animation Logic (`script.js`)

- **Flynn's Commands**: The ordered script `flynnScript` contains the commands and their outputs. The first phase shows them in order.
- **Random UNIX Commands**: After Flynn's commands, the animation shows a predefined list (`randomScript`) of typical UNIX commands with realistic outputs, in order.
- **Hidden Quotes**: After one full cycle of random commands, iconic sci-fi quotes appear.
- **Reboot Countdown**: After the hidden quotes, a simulated system reboot counts down. Then the animation starts again.
- **Typing Effect**: Characters appear one by one with variable, human-like delays, including pauses after punctuation and random hesitations.
- **Scrolling**: The terminal scrolls automatically to keep the latest output visible.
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

- A `<span class="cursor"></span>` that toggles every 500ms forms a blinking block cursor.
- CSS `@keyframes blink` animates the cursor's opacity.

---

## Customization Tips

- **Add More Commands**: Extend the `randomCommands` array in `script.js`.
- **Change Colors**: Modify the `color` and `text-shadow` in `style.css`.
- **Adjust Typing Speed**: Change the delay range in the `typeLine()` function.
- **Modify CRT Effects**: Change the scanline spacing, glow intensity, or grime overlay in the CSS.
- **Limit Scrollback**: Adjust the line count in `scrollTerminal()`.

---

## Dependencies

None. This project runs entirely in the browser.

---

## Summary

A lightweight TRON-style UNIX terminal animation with a CRT look that you can customize. It uses only HTML, CSS, and JavaScript.