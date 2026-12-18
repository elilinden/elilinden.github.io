"use strict";
const viewer = document.querySelector("#viewer");
if (typeof viewer.showModal === "function") {
  const shots = [...document.querySelectorAll("a.shot")];
  const display = document.querySelector("#display");
  const caption = document.querySelector("#caption");
  const position = document.querySelector("#position");
  let index = 0;
  function show(n) {
    index = (n + shots.length) % shots.length;
    const shot = shots[index];
    display.src = shot.href;
    display.alt = shot.querySelector("img")?.alt.split(" Enlarge screenshot.")[0] || shot.dataset.caption;
    caption.textContent = shot.dataset.caption;
    position.textContent = (index + 1) + " / " + shots.length;
  }
  shots.forEach((shot, n) => shot.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(n);
    viewer.showModal();
  }));
  viewer.querySelector("#close").onclick = () => viewer.close();
  viewer.querySelector("#prev").onclick = () => show(index - 1);
  viewer.querySelector("#next").onclick = () => show(index + 1);
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") show(index + 1);
    if (event.key === "ArrowLeft") show(index - 1);
  });
  viewer.addEventListener("click", event => {
    if (event.target !== viewer) return;
    const b = viewer.getBoundingClientRect();
    if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) viewer.close();
  });
}
