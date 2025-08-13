const videos = [
  "https://www.youtube.com/embed/2OR0OCr6uRE?si=92PRscL9rZJ6RQgo",
  "https://www.youtube.com/embed/zp1BXPX8jcU?si=AJUnBuj152uNZ6uo",
  "https://www.youtube.com/embed/NOhDysLnTvY?si=moSHuTAYZ9ucxbcw",
  "https://www.youtube.com/embed/aWmJ5DgyWPI?si=4xe48iniYJhl3pXr",
  "https://www.youtube.com/embed/T65C91rTjn0?si=XIEq1VpAUfEtq6Bs"
   ];
   

const bigVideo= document.querySelector('.videoBig iframe')
const iframes = document.querySelectorAll('.slider-video iframe');
const dotsVideosl = document.querySelectorAll('li[class^="dots-video"]');
const prevleft = document.querySelector('.arrow-video1');
const nextright = document.querySelector('.arrow-video2');

let currentIndexvideo = 0;

function updateSlider() {
  for(let i = 0; i < iframes.length; i++) {
    const videoIndex = (currentIndexvideo + i) % videos.length;
    iframes[i].src = videos[videoIndex];
  }

  bigVideo.src = videos[currentIndexvideo];

   dotsVideosl.forEach((dotv, i) => {
    dotv.style.backgroundColor = (i === currentIndexvideo % dotsVideosl.length) ? "#333333" : "#999999";
});
}

prevleft.addEventListener('click', () => {
  currentIndexvideo = (currentIndexvideo - 1 + videos.length) % videos.length;
  updateSlider();
});

nextright.addEventListener('click', () => {
  currentIndexvideo = (currentIndexvideo + 1) % videos.length;
  updateSlider();
});

dotsVideosl.forEach((dotv, i) => {
  dotv.addEventListener('click', () => {
    currentIndexvideo = i;
    updateSlider();
  });
});

updateSlider();

