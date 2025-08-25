// slider simplu
const slides = [...document.querySelectorAll('.slide')];
const dotsWrap = document.querySelector('.dots');
const prev = document.querySelector('.nav-arrow.prev');
const next = document.querySelector('.nav-arrow.next');

if (slides.length) {
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    if (i === 0) b.classList.add('is-active');
    dotsWrap.appendChild(b);
  });

  const dots = [...dotsWrap.querySelectorAll('button')];
  let idx = 0;

  function go(n){
    slides[idx].classList.remove('is-active');
    dots[idx].classList.remove('is-active');
    idx = (n + slides.length) % slides.length;
    slides[idx].classList.add('is-active');
    dots[idx].classList.add('is-active');
  }

  prev.addEventListener('click', () => go(idx - 1));
  next.addEventListener('click', () => go(idx + 1));
  dots.forEach((d,i)=> d.addEventListener('click', ()=> go(i)));

  // autoplay blând
  setInterval(()=> go(idx+1), 7000);
}