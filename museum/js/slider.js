const slides = [
  "assets/img/welcome-slider/1.jpg",
  "assets/img/welcome-slider/2.jpg",
  "assets/img/welcome-slider/3.jpg",
  "assets/img/welcome-slider/4.jpg",
  "assets/img/welcome-slider/5.jpg"
];

let currentIndex = 0;

const fon = document.querySelector(".fon");
const startNum = document.querySelector(".start");
const finishNum = document.querySelector(".finish");
const dots = document.querySelectorAll(".Carousel-dots li");
const prevBtn = document.querySelector(".arrows img:first-child");
const nextBtn = document.querySelector(".right");

finishNum.textContent = String(slides.length).padStart(2, "0");

function showSlide(index) {
  currentIndex = (index + slides.length) % slides.length;

  fon.style.backgroundImage = 
    `linear-gradient(90deg, #000 0%, rgba(0,0,0,0.5) 16.19%, rgba(0,0,0,0.0) 30.73%), url('${slides[currentIndex]}')`;

  startNum.textContent = String(currentIndex + 1).padStart(2, "0");

  dots.forEach((dot, i) => {
    dot.style.backgroundColor = (i === currentIndex) ? "#D2B183" : "#FFFFFF";
  });
}

prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => showSlide(i));
});

showSlide(currentIndex);