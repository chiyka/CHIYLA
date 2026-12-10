// Menu mobile
const menu = document.getElementById('menu');
document.getElementById('menu-btn').addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
 
// Dark mode
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});
 
// Efek mengetik
const words = ['HTML', 'CSS', 'JavaScript'];
const el = document.getElementById('typing');
let w = 0, c = 0, del = false;
(function type() {
  const word = words[w];
  el.textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(type, 1200); }
  if (del && c === 0) { del = false; w = (w + 1) % words.length; }
  c += del ? -1 : 1;
  setTimeout(type, del ? 60 : 110);
})();
 
// Validasi form
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = id => document.getElementById(id).value.trim();
  const set = (id, msg) => document.getElementById('e-' + id).textContent = msg;
  let ok = true;
  set('nama', f('nama') ? '' : 'Nama wajib diisi.');
  set('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f('email')) ? '' : 'Masukkan email yang valid.');
  set('pesan', f('pesan').length >= 10 ? '' : 'Pesan minimal 10 karakter.');
  ok = !document.querySelector('.error:not(:empty)');
  const s = document.getElementById('status');
  s.style.color = ok ? '#16a34a' : '#dc2626';
  s.textContent = ok ? 'Pesan valid dan siap dikirim. ✅' : 'Periksa kembali isian Anda.';
});