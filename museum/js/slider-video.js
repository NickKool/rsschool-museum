const videos = [
  "https://www.youtube.com/embed/2OR0OCr6uRE?si=92PRscL9rZJ6RQgo",
  "https://www.youtube.com/embed/zp1BXPX8jcU?si=AJUnBuj152uNZ6uo",
  "https://www.youtube.com/embed/NOhDysLnTvY?si=moSHuTAYZ9ucxbcw",
  "https://www.youtube.com/embed/aWmJ5DgyWPI?si=4xe48iniYJhl3pXr",
  "https://www.youtube.com/embed/T65C91rTjn0?si=XIEq1VpAUfEtq6Bs"
   ];

const videoIds = [
  "2OR0OCr6uRE",
  "zp1BXPX8jcU",
  "NOhDysLnTvY",
  "aWmJ5DgyWPI",
  "T65C91rTjn0"
];

const videOs = videoIds.map(id => `https://www.youtube.com/embed/${id}`);
const bigVideo = document.querySelector('.videoBig iframe')
const iframes = document.querySelectorAll('.slider-video iframe');
const dotsVideosl = document.querySelectorAll('li[class^="dots-video"]');
const prevleft = document.querySelector('.arrow-video1');
const nextright = document.querySelector('.arrow-video2');

let currentIndexvideo = 0;
let player;

// Инициализация API для большого видео
function onYouTubeIframeAPIReady() {
  player = new YT.Player('bigVideo', {
    events: { onReady: onPlayerReady }
  });
}

function onPlayerReady() {
  const playBtn = document.querySelector('.play-svg');
  if(playBtn){
    playBtn.addEventListener('click', () => {
      const state = player.getPlayerState();
      if(state === YT.PlayerState.PLAYING) player.pauseVideo();
      else player.playVideo();
    });
  }
  
  updateSlider();
}

// создаем плеер
function onYouTubeIframeAPIReady() {
  player = new YT.Player('player', {
    height: '254',
    width: '452',
    videoId: videoIds[currentVideo],
    playerVars: { controls: 0, rel: 0, modestbranding: 1 },
    events: { onReady: onPlayerReady }
  });
}

function onPlayerReady(event) {
  // play/pause кнопка
  const playBtn = document.querySelector('.play-svg');
  playBtn.addEventListener('click', () => {
    const state = player.getPlayerState();
    if(state === YT.PlayerState.PLAYING) player.pauseVideo();
    else player.playVideo();
  });}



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

