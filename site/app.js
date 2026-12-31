'use strict';
const byId = id => document.getElementById(id);
const root = document.documentElement;
const words = [...document.querySelectorAll('[data-en]')];
for (const el of words) el.dataset.vi = el.textContent;
let shot = 'about';
function refresh() {
  const lang = root.lang;
  words.forEach(el => el.textContent = el.dataset[lang]);
  byId('language').textContent = lang === 'en' ? 'Tiếng Việt' : 'English';
  byId('pdf').href = 'ControlLens-' + lang.toUpperCase() + '.pdf';
  byId('shot').src = 'img/' + shot + '-' + lang + '.jpeg';
  for (const tab of document.querySelectorAll('[data-shot]')) {
    tab.setAttribute('aria-pressed',String(tab.dataset.shot === shot));
    if (tab.dataset.shot === shot) byId('shot').alt = 'ControlLens · ' + tab.textContent;
  }
}
for (const tab of document.querySelectorAll('[data-shot]')) tab.onclick = () => {
  shot = tab.dataset.shot;
  refresh();
};
byId('language').onclick = () => {root.lang = root.lang === 'vi' ? 'en' : 'vi'; refresh()};
root.classList.toggle('dark',matchMedia('(prefers-color-scheme:dark)').matches);
byId('theme').onclick = () => root.classList.toggle('dark');
let file;
function generate() {
  const rule = {name:'Focus',trigger:byId('trigger').value,brightness:+byId('light').value,volume:+byId('sound').value};
  if (byId('mute').checked) rule.mute_mic = true;
  byId('brightness').value = rule.brightness + '%';
  byId('volume').value = rule.volume + '%';
  const json = JSON.stringify([rule],null,2);
  byId('code').textContent = json;
  if (file) URL.revokeObjectURL(file);
  file = URL.createObjectURL(new Blob([json],{type:'application/json'}));
  byId('download').href = file;
}
byId('builder').oninput = generate;
generate();
refresh();
