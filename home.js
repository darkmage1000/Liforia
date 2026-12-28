// Screenshot tabs.
const shot = document.querySelector('#shot'), picture = shot.querySelector('img');
document.querySelectorAll('.picker button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.picker button').forEach(o => o.setAttribute('aria-pressed', o === b));
  picture.src = shot.href = `shots/${b.dataset.shot}.jpg`;
  picture.alt = b.dataset.alt;
}));
// Use the linked Android playtest until a regular release catches up.
// Direct links still work when JavaScript or the GitHub API is unavailable.
const releaseRoot = 'https://github.com/darkmage1000/Liforia/releases/';
const androidTag = document.querySelector('[data-android-release]').href.split('/').pop();
const version = tag => tag.replace(/^(android-|v)/, '');
const compare = new Intl.Collator('en', { numeric: true }).compare;
fetch('https://api.github.com/repos/darkmage1000/Liforia/releases')
  .then(r => r.ok ? r.json() : [])
  .then(releases => {
    const candidates = releases.filter(r => !r.draft && (r.tag_name === androidTag ||
      (!r.prerelease && /^v\d+\.\d+\.\d+$/.test(r.tag_name) && compare(version(r.tag_name), version(androidTag)) >= 0)));
    candidates.sort((a,b) => compare(version(b.tag_name), version(a.tag_name)) || Number(a.prerelease) - Number(b.prerelease));
    for (const r of candidates) {
      const download = releaseRoot + 'download/' + r.tag_name + '/Liforia.apk';
      const apk = r.assets.find(a => a.browser_download_url === download && a.state === 'uploaded' && a.size > 0);
      if (!apk) continue;
      document.querySelectorAll('[data-apk]').forEach(e => e.href = download);
      document.querySelectorAll('[data-android-release]').forEach(e => e.href = releaseRoot + 'tag/' + r.tag_name);
      document.querySelectorAll('[data-version]').forEach(e => e.textContent = 'v' + version(r.tag_name));
      document.querySelectorAll('[data-apk-size]').forEach(e => e.textContent = Math.round(apk.size / 1048576) + ' MB');
      document.querySelector('[data-release]').textContent = r.name || r.tag_name;
      if (r.body) document.querySelector('[data-notes]').textContent = r.body;
      break;
    }
  }).catch(() => {});
