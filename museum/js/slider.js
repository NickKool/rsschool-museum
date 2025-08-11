// массив картинок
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

// установить общее количество слайдов
finishNum.textContent = String(slides.length).padStart(2, "0");

// функция показа слайда
function showSlide(index) {
  currentIndex = (index + slides.length) % slides.length;

  fon.style.backgroundImage = 
    `linear-gradient(90deg, #000 0%, rgba(0,0,0,0.5) 16.19%, rgba(0,0,0,0.0) 30.73%), url('${slides[currentIndex]}')`;

  startNum.textContent = String(currentIndex + 1).padStart(2, "0");

  dots.forEach((dot, i) => {
    dot.style.backgroundColor = (i === currentIndex) ? "#D2B183" : "#FFFFFF";
  });
}

// обработка стрелок
prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

// обработка клика по точкам
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => showSlide(i));
});

// === свайпы мышкой и пальцем ===
let startX = 0;
let isDown = false;

// для мыши
fon.addEventListener("mousedown", (e) => {
  isDown = true;
  startX = e.clientX;
});
fon.addEventListener("mouseup", (e) => {
  if (!isDown) return;
  isDown = false;
  let diff = e.clientX - startX;
  if (diff > 50) {
    showSlide(currentIndex - 1); // свайп вправо
  } else if (diff < -50) {
    showSlide(currentIndex + 1); // свайп влево
  }
});

// для тач-устройств
fon.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});
fon.addEventListener("touchend", (e) => {
  let diff = e.changedTouches[0].clientX - startX;
  if (diff > 50) {
    showSlide(currentIndex - 1);
  } else if (diff < -50) {
    showSlide(currentIndex + 1);
  }
});

// показать первый слайд
showSlide(currentIndex);