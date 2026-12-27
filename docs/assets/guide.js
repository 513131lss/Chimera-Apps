(() => {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const en = document.documentElement.lang.startsWith('en');
  const t = (zh, english) => en ? english : zh;
  const copy = $('[data-copy-wechat]');
  if (copy) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      const id = $('[data-wechat]');
      const status = $('[data-copy-note]');
      try {
        await navigator.clipboard.writeText(id.textContent.trim());
        status.textContent = t('已复制，去微信添加朋友。', 'Copied. Search for the ID in WeChat.');
      } catch {
        const range = document.createRange(); range.selectNodeContents(id);
        const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
        status.textContent = t('请长按微信号或使用系统复制。', 'Select the ID and choose Copy.');
      }
    });
  }
  const links = Array.from(document.querySelectorAll('a.preview-image'));
  if (!links.length || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const modal = document.createElement('dialog');
  modal.className = 'shot-viewer';
  modal.setAttribute('aria-labelledby','shot-title');
  modal.innerHTML = `<div class="shot-hd"><div id="shot-title" aria-live="polite"></div><button data-close autofocus aria-label="${t('关闭大图','Close image')}">×</button></div><div class="shot-body"><img alt=""></div><div class="shot-ft"><button data-back>${t('上一张','Previous')}</button><a target="_blank" rel="noopener">${t('打开原图 ↗','Full size ↗')}</a><button data-next>${t('下一张','Next')}</button></div>`;
  document.body.appendChild(modal);
  const img = $('img',modal), title = $('#shot-title',modal), back = $('[data-back]',modal), next = $('[data-next]',modal);
  let n = 0, opener;
  function view(i) {
    n = (i + links.length) % links.length;
    const link = links[n], source = $('img',link);
    img.src = link.href; img.alt = source.alt;
    $('.shot-ft a',modal).href = link.href;
    title.textContent = (n+1) + ' / ' + links.length + '　' + (link.closest('figure')?.querySelector('strong')?.textContent || source.alt);
  }
  links.forEach((link, i) => {
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault(); opener = link; view(i); modal.showModal(); document.documentElement.classList.add('viewing');
    });
  });
  back.onclick = () => view(n-1); next.onclick = () => view(n+1);
  $('[data-close]',modal).onclick = () => modal.close();
  modal.addEventListener('close', () => {document.documentElement.classList.remove('viewing'); if (opener) opener.focus({preventScroll:true});});
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  modal.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') view(n-1);
    if (e.key === 'ArrowRight') view(n+1);
  });
})();
