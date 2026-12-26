// Screenshot tabs.
const shot = document.querySelector('#shot'), picture = shot.querySelector('img');
document.querySelectorAll('.picker button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.picker button').forEach(o => o.setAttribute('aria-pressed', o === b));
  picture.src = shot.href = `shots/${b.dataset.shot}.jpg`;
  picture.alt = b.dataset.alt;
}));
// Version, size and notes come from the newest release, so publishing one updates the page by itself.
fetch('https://api.github.com/repos/darkmage1000/Liforia/releases/latest').then(r => r.ok ? r.json() : Promise.reject()).then(r => {
  document.querySelectorAll('[data-version]').forEach(e => e.textContent = r.tag_name);
  document.querySelector('[data-release]').textContent = r.name || r.tag_name;
  if (r.body) document.querySelector('[data-notes]').textContent = r.body;
  const apk = r.assets.find(a => a.name.endsWith('.apk'));
  if (apk) document.querySelector('[data-apk-size]').textContent = `, ${Math.round(apk.size / 1048576)} MB`;
}).catch(() => {});
