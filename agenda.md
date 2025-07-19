# 🐍 Snake Game – Step‑by‑Step Build Plan

## ✅ Phase 1: Setup Project
1. Create a folder `snake-game`
2. Inside, create `index.html`, `style.css`, and `script.js`
3. Link CSS & JS in HTML
4. Open in browser → check it loads (blank page OK)

---

## 🎨 Phase 2: Basic HTML & CSS
5. Add `<h1>` title: Snake Game
6. Add `<p id="score">Score: 0</p>`
7. Add `<div id="game-board"></div>`
8. Style game board: 400×400px, light gray, centered
9. Style score text: monospace, a bit larger

---

## 🐍 Phase 3: Draw Snake & Food
10. In JS: create snake array with starting segment at `{x:0, y:0}`
11. Create food object at random grid cell
12. Write `draw()` function to render snake & food as colored divs
13. Call `draw()` once → see snake & food on screen

---

## 🏃 Phase 4: Move Snake Automatically
14. Add `dx` and `dy` variables (start moving right)
15. Use `setInterval` to call `gameLoop()` every 150ms
16. In `gameLoop()`: add new head by updating x/y with dx/dy
17. Remove tail (`snake.pop()`) so length stays the same
18. Redraw snake each tick

---

## 🍏 Phase 5: Add Food & Eating
19. In `gameLoop()`: check if head x/y matches food x/y
20. If yes → increase score, update text, place new food, don’t remove tail

---

## 🧱 Phase 6: Add Wall Collision
21. Check if head x/y <0 or ≥ board size → end game
22. Stop game loop (`clearInterval`)
23. Show alert “Game Over!”

---

## 🔄 Phase 7: Restart Game
24. Write `startGame()` function: resets snake, score, direction, interval
25. After alert, call `startGame()` to restart cleanly

---

## ⌨️ Phase 8: Arrow Key Controls
26. Listen to `keydown` event
27. On Arrow keys → change dx/dy to new direction
28. Prevent reversing into itself (e.g. RIGHT → LEFT)

---

## 🧠 Phase 9: Self‑Collision
29. Check if new head collides with any part of snake body
30. If yes → stop game & restart

---

## ✅ Phase 10: Polish & Clean
31. Make food never spawn inside snake
32. Clean up code: comments, functions
33. Test thoroughly: fast turns, edges, restarting

---

> **Now it’s playable, restartable, robust & ready to explain to students!**
