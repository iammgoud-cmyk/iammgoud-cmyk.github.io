const theme = document.getElementById('theme');
function setTheme(light) {
  document.documentElement.classList.toggle('light',light);
  theme.title = light ? 'Switch to dark mode' : 'Switch to light mode';
  theme.setAttribute('aria-label',theme.title);
}
function savePreferenceError(error) {
  if (!['SecurityError','QuotaExceededError'].includes(error.name)) throw error;
  console.warn('Theme preference storage is unavailable.',error);
}
try { setTheme(localStorage.getItem('mk-theme') === 'light'); }
catch (error) { savePreferenceError(error); }
theme.addEventListener('click',()=>{
  const light = !document.documentElement.classList.contains('light');
  setTheme(light);
  try { localStorage.setItem('mk-theme',light ? 'light' : 'dark'); }
  catch (error) { savePreferenceError(error); }
});
const links = [...document.querySelectorAll('nav a[href^="#"]')];
function openLinkedPost() {
  const post = document.getElementById(location.hash.slice(1));
  if (post?.matches('.post')) post.open = true;
}

function update() {
  const height = innerHeight;
  const distance = document.documentElement.scrollHeight-height;
  document.documentElement.style.setProperty('--read', Math.max(0,Math.min(1,scrollY/Math.max(1,distance))));
  const active = scrollY >= distance-1 ? links[links.length-1] : links.filter(link=>document.querySelector(link.hash).getBoundingClientRect().top <= 100).pop();
  for (const link of links) {
    if (link===active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
let queued = false;
function schedule() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(()=>{ queued=false; update(); });
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
addEventListener('hashchange',openLinkedPost);
document.querySelectorAll('.post').forEach(post=>post.addEventListener('toggle',schedule));
openLinkedPost();
update();
