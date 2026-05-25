
const close = document.getElementById("close");
const open = document.getElementById("open");
const modal = document.getElementById("modal");

open.addEventListener("click", () => 
  modal.classList.add("show-modal")
);

close.addEventListener("click", () => 
  modal.classList.remove("show-modal")
);
window.addEventListener("click",e=>{
    e.target===modal?modal.classList.remove("show-modal"):false;
})


// ---

// ```js
// const close = document.getElementById("close");
// ```

// This finds the HTML element with `id="close"` and stores it in a variable called `close`.
// It is usually the close (X) button inside the modal.

// ---

// ```js
// const open = document.getElementById("open");
// ```

// This finds the element with `id="open"` and stores it in a variable called `open`.
// It is usually the button that opens the modal.

// ---

// ```js
// const modal = document.getElementById("modal");
// ```

// This finds the modal container element and stores it in a variable called `modal`.

// ---

// ### Open button click

// ```js
// open.addEventListener("click", () => 
//   modal.classList.add("show-modal")
// );
// ```

// * `addEventListener("click", ...)` listens for a click on the open button.
// * When the button is clicked, `modal.classList.add("show-modal")` adds the CSS class `show-modal` to the modal.
// * That CSS class typically makes the modal visible.

// In simple terms: when you click the open button, the modal appears.

// ---

// ### Close button click

// ```js
// close.addEventListener("click", () => 
//   modal.classList.remove("show-modal")
// );
// ```

// * This listens for a click on the close button.
// * When clicked, it removes the `show-modal` class from the modal.
// * Removing that class hides the modal.

// In simple terms: when you click the close button, the modal disappears.

// ---

// ### Click outside the modal

// ```js
// window.addEventListener("click", e => {
//     e.target === modal 
//       ? modal.classList.remove("show-modal") 
//       : false;
// })
// ```

// * This listens for any click anywhere on the page.
// * `e` is the event object, which contains information about what was clicked.
// * `e.target` is the exact element that was clicked.
// * `e.target === modal` checks if the user clicked directly on the modal background.
// * If true, it removes the `show-modal` class and hides the modal.
// * If false, nothing happens.

// In simple terms: if you click outside the modal content (on the background), the modal closes.

