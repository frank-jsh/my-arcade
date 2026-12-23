// index.html 방명록 기능
const KEY = 'portfolio-guestbook';
const form = document.getElementById('gbForm');
const nameEl = document.getElementById('gbName');
const msgEl = document.getElementById('gbMsg');
const countEl = document.getElementById('gbCount');
const list = document.getElementById('entries');

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
}
function save(items) { localStorage.setItem(KEY, JSON.stringify(items)); }

function fmt(ts) {
  const d = new Date(ts);
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function render() {
  const items = load();
  list.innerHTML = '';
  if (!items.length) {
    list.innerHTML = '<li class="empty">아직 남겨진 글이 없어요. 첫 번째 방문자가 되어 주세요! ✍️</li>';
    return;
  }
  items.forEach(item => {
    const li = document.createElement('li');
    li.className = 'entry';
    const head = document.createElement('div');
    head.className = 'entry-head';
    const b = document.createElement('b');
    b.textContent = item.name;
    const t = document.createElement('time');
    t.textContent = fmt(item.time);
    const del = document.createElement('button');
    del.className = 'del';
    del.type = 'button';
    del.textContent = '삭제';
    del.onclick = () => {
      if (!confirm('이 글을 삭제할까요?')) return;
      save(load().filter(x => x.time !== item.time));
      render();
    };
    head.append(b, t, del);
    const p = document.createElement('p');
    p.textContent = item.msg;
    li.append(head, p);
    list.append(li);
  });
}

msgEl.addEventListener('input', () => { countEl.textContent = msgEl.value.length; });

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = nameEl.value.trim();
  const msg = msgEl.value.trim();
  if (!name || !msg) return;
  const items = load();
  items.unshift({ name, msg, time: Date.now() });
  save(items);
  msgEl.value = '';
  countEl.textContent = '0';
  render();
});

render();
