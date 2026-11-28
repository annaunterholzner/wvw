/* the desk: a place to write while bodies interrupt */
(async function () {
  const text = document.getElementById('text');
  const keep = document.getElementById('keep');
  const thanks = document.getElementById('thanks');
  const recent = document.getElementById('recent');
  let idle = null;

  function render(list, fresh) {
    recent.innerHTML = '';
    if (!list.length) {
      const li = document.createElement('li'); li.className = 'empty'; li.textContent = 'no sentences yet. be the first body.';
      recent.appendChild(li); return;
    }
    list.forEach((s, i) => { const li = document.createElement('li'); li.textContent = s; if (fresh && i === 0) li.className = 'new'; recent.appendChild(li); });
  }

  async function submit() {
    const v = text.value.trim();
    if (!v) { text.focus(); return; }
    render(await window.wvw.deskKeep(v), true);
    text.value = '';
    thanks.textContent = 'kept. thank you, body.';
    setTimeout(() => (thanks.textContent = ''), 4000);
    text.focus();
  }

  keep.addEventListener('click', submit);
  text.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } });
  // a new visitor finds an empty page: clear unfinished text after 2 min without typing
  text.addEventListener('input', () => { clearTimeout(idle); idle = setTimeout(() => { text.value = ''; }, 120000); });
  // keep the cursor in the text field
  document.addEventListener('mousedown', (e) => { if (e.target !== keep) setTimeout(() => text.focus(), 0); });
  window.addEventListener('focus', () => text.focus());

  render(await window.wvw.deskRecent(), false);
  setInterval(async () => render(await window.wvw.deskRecent(), false), 30000);
  text.focus();
})();
