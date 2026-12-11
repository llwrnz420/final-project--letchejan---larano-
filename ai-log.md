## Entry 1: Dec 11, 2026
- **User story:** US1 & US2: Parking Slot Overview and Vehicle Check-In
- **What I asked:** Asked for help setting up the parking slot grid, available slot counter, and vehicle check-in form on `app.html`, requesting full code blocks instead of separate snippets.
- **What the AI suggested:** Created a `parkingSlots` array in `script.js` rendered with `.map().join("")`, added `#checkin-form` in `app.html` with a `submit` event listener for empty plate validation, and used CSS Grid and Flexbox in `styles.css`.
- **What I changed or rejected, and why:** Rejected separate code snippets and asked for the complete `script.js` and `styles.css` files in one block so I could replace the files cleanly without pasting code in the wrong spot.
- **How I tested it:** AC1.1, AC1.2, AC2.1, and AC2.2 all passed (slots show "Available" or "Occupied", full-lot message works, valid plate numbers check in, and blank submissions show "Please enter a plate number").
- **What I learned:** How `event.preventDefault()` stops a form from reloading the page and wiping out JavaScript array data, and how `.filter()` counts available slots.