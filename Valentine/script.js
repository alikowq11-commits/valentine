const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.getElementById("card");
const video = document.getElementById("video");
const buttons = document.querySelector(".buttons");

const phrases = [
  "Are you sure? 😳",
  "Really? 🤨",
  "Think again 😏",
  "Ну солнце 😈",
  "Пжпжпжпж"
];

let tries = 0;
let yesScale = 1;

noBtn.addEventListener("mouseenter", () => {
  const container = buttons.getBoundingClientRect();
  const noRect = noBtn.getBoundingClientRect();
  const yesRect = yesBtn.getBoundingClientRect();

  let newLeft, newTop;
  let safe = false;

  while (!safe) {
    newLeft = Math.random() * (container.width - noRect.width);
    newTop = Math.random() * (container.height - noRect.height);

    const noFuture = {
      left: newLeft,
      right: newLeft + noRect.width,
      top: newTop,
      bottom: newTop + noRect.height
    };

    const yesFuture = {
      left: yesBtn.offsetLeft,
      right: yesBtn.offsetLeft + yesRect.width,
      top: yesBtn.offsetTop,
      bottom: yesBtn.offsetTop + yesRect.height
    };

    safe = !(
      noFuture.left < yesFuture.right &&
      noFuture.right > yesFuture.left &&
      noFuture.top < yesFuture.bottom &&
      noFuture.bottom > yesFuture.top
    );
  }

  noBtn.style.left = `${newLeft}px`;
  noBtn.style.top = `${newTop}px`;

  noBtn.textContent = phrases[tries % phrases.length];
  tries++;

  // YES увеличивается, но не двигается
  yesScale += 0.08;
  yesBtn.style.transform = `scale(${yesScale})`;
});

yesBtn.addEventListener("click", () => {
  card.classList.add("hidden");
  video.classList.remove("hidden");
});