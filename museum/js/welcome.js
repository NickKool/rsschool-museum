const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

function toggle() {
  burger.classList.toggle('open');
  nav.classList.toggle('open');
}

burger.addEventListener('click', (event) => {
  event.stopPropagation();
  toggle();
});

document.addEventListener('click', () => {
  if (nav.classList.contains('open')) {
    nav.classList.remove('open');
    burger.classList.remove('open');
  }
});
