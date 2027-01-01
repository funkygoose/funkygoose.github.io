let isModalOpen = false;
let contrastToggle = false;
const scaleFactor = 1 / 20;

function moveBackground(event) {
  const shapes = document.querySelectorAll(".shape");
  const x = event.clientX * scaleFactor;
  const y = event.clientY * scaleFactor;

  for (let i = 0; i < shapes.length; ++i) {
    const isOdd = i % 2 !== 0;
    const boolInt = isOdd ? -1 : 1;
    shapes[i].style.transform = `translate(${x * boolInt}px, ${y * boolInt}px) rotate(${x * boolInt * 10}deg)`
  }
}

function toggleContrast() {
  contrastToggle = !contrastToggle;
  if (contrastToggle) {
    document.body.classList += " dark-theme"
  }
  else {
    document.body.classList.remove("dark-theme")
  }
}
function contact(event) {
  event.preventDefault();
  const loading = document.querySelector(".modal__overlay--loading");
  const success = document.querySelector(".modal__overlay--success");
  loading.classList += " modal__overlay--visible";
  emailjs

    .sendForm(
      "service_eyge4px",
      "template_95g47l7",
      event.target,
      "ZMNjtS8M82GCX2i5s"
    )
    .then(() => {
      loading.classList.remove("modal__overlay--visible");
      success.classList += " modal__overlay--visible";
    })
    .catch(() => {
      loading.classList.remove("modal__overlay--visible");
      alert(
        "The email service is temporarily unavailable. Please contact me directly on 'uriel1119@gmail.com' "
      );
    });
}

function toggleModal() {
  if (isModalOpen) {
    isModalOpen = false;
    return document.body.classList.remove("modal--open");
  }
  isModalOpen = true;
  document.body.classList += " modal--open";
}

const projects = document.querySelector("#projects");
const slides = projects.querySelectorAll(".project__carousel");
const [previous, next] = projects.querySelectorAll(".carousel__controls button");
const statusText = projects.querySelector('[role="status"]');
const progress = projects.querySelector(".project__progress");
const zoom = projects.querySelector(".project__zoom");
const screenshot = zoom.querySelector("img");

projects.querySelectorAll(".project__preview").forEach((preview) => {
  preview.addEventListener("click", () => {
    const image = preview.querySelector("img");
    screenshot.src = image.src;
    screenshot.alt = image.alt;
    zoom.showModal();
  });
});
zoom.addEventListener("click", (event) => {
  if (event.target === zoom) zoom.close();
});

let currentSlide = 0;

function showProject(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.hidden = i !== currentSlide;
  });
  progress.style.setProperty("--progress", (currentSlide + 1) / slides.length);
  statusText.textContent = `${currentSlide + 1} / ${slides.length}`;
}

previous.addEventListener("click", () => showProject(currentSlide - 1));
next.addEventListener("click", () => showProject(currentSlide + 1));
projects.addEventListener("keydown", (event) => {
  if (zoom.open || event.altKey || event.metaKey || event.ctrlKey) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    const button = event.key === "ArrowLeft" ? previous : next;
    button.focus();
    button.click();
  }
});

const carousel = projects.querySelector(".carousel");
let startTouch;
carousel.addEventListener("touchstart", (event) => {
  startTouch = event.touches.length === 1 ? event.touches[0] : null;
});
carousel.addEventListener("touchend", (event) => {
  if (!startTouch) return;
  const dx = event.changedTouches[0].clientX - startTouch.clientX;
  const dy = event.changedTouches[0].clientY - startTouch.clientY;
  if (Math.abs(dx) > Math.max(50, Math.abs(dy))) {
    showProject(currentSlide + (dx < 0 ? 1 : -1));
  }
});

showProject(0);
