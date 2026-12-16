// Use the visible transcript as the single timeline for seeking and prompts.
const movie = document.getElementById('walkthrough');
const launch = document.querySelector('.play');
const chapters = [...document.querySelectorAll('.chapter-links a')];
const prompts = [...document.querySelectorAll('[data-step]')];
const back = document.getElementById('prev');
const forward = document.getElementById('next');
const counter = document.getElementById('counter');
const promptText = document.getElementById('prompt');
const message = document.getElementById('play-error');
const begins = link => Number(link.dataset.start);
let active = -1;

function showStep(time) {
  const index = prompts.findLastIndex(link => begins(link) <= time);
  if (index < 0 || active === index) return;
  active = index;
  const chapter = chapters.findLast(link => begins(link) <= time);
  for (const link of [...chapters, ...prompts]) {
    if (link === chapter || link === prompts[index]) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  }
  counter.textContent = chapter.firstElementChild.textContent + ' · ' + (index + 1) + ' of ' + prompts.length;
  promptText.textContent = prompts[index].lastChild.textContent.trim();
  back.disabled = index === 0;
  forward.textContent = index === prompts.length - 1 ? 'Start over' : 'Next step';
}

function seek(time, play = true) {
  movie.currentTime = time;
  showStep(time);
  if (play) {
    movie.play().catch(error => {
      if (error.name !== 'AbortError') message.hidden = false;
    });
  }
}

function readChapter() {
  const chapter = chapters.find(item => item.hash === location.hash);
  if (chapter) {
    movie.pause();
    seek(begins(chapter), false);
  }
}

launch.addEventListener('click', event => {
  event.preventDefault();
  seek(movie.ended ? 0 : movie.currentTime);
  movie.focus({ preventScroll: true });
});
for (const link of [...chapters, ...prompts]) {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (chapters.includes(link) && location.protocol !== 'file:') {
      history.replaceState(null, '', link.hash);
    }
    seek(begins(link));
    if (link.hasAttribute('data-step') || movie.getBoundingClientRect().top < 0) {
      movie.focus({ preventScroll: true });
      movie.scrollIntoView({block:'center'});
    }
  });
}
back.addEventListener('click', () => seek(begins(prompts[Math.max(0, active - 1)])));
forward.addEventListener('click', () => seek(begins(prompts[(active + 1) % prompts.length])));
movie.addEventListener('timeupdate', () => showStep(movie.currentTime));
movie.addEventListener('play', () => {
  launch.hidden = true;
  message.hidden = true;
});
movie.addEventListener('ended', () => {
  launch.hidden = false;
  launch.lastChild.textContent = 'Replay tour';
  launch.setAttribute('aria-label', 'Replay the tour');
});
movie.addEventListener('error', () => { message.hidden = false; });
window.addEventListener('hashchange', readChapter);
showStep(0);
document.querySelector('.cue').hidden = false;
readChapter();
