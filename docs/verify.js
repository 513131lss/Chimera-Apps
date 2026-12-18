(() => {
  const hashes = {"3dc8e089883e659f3cec4bbe9d714b44dd743d7a28ff2575e6c7603c3b3cf2a6":"Pulse-2.0.apk","73f4bbe8ac29ce8b44dbcabe1d43859e20f05e8c86cf02faad6bba3462373d2c":"Breath-1.5.apk","600b5efdb330de7925965a9871a50d290205a4538928131d250e98ba4d28f678":"Shiguang-1.11.apk","5fa9ed2cef9e67459c0eede8d2c277c4c8363045760482ac3027ac76aa44819f":"Xuke-1.5.apk"};
  const input = document.querySelector('.verifier input');
  const result = document.querySelector('.verify-result');
  if (!input || !result) return;
  const en = document.documentElement.lang === 'en';
  const msg = en ? {
    reading: 'Reading the file on this device…',
    noapi: 'This browser does not provide Web Crypto for file hashing. No file was uploaded. Compare the hash with SHA256SUMS.txt in another tool.',
    error: 'Could not read this file. Please select the downloaded APK again.',
    good: (name) => '✓ Matches the official SHA-256 for ' + name + '. Calculated locally in your browser; nothing was uploaded.',
    other: 'The bytes match an official APK, but the file name is different. Make sure it is the file you intended to check. Checked locally.',
    bad: 'This is not one of the currently published APKs. Check the version and source. Do not bypass Android safety warnings; consider downloading it again from the official release.',
    readinghash: 'File SHA-256: '
  } : {
    reading: '正在本机读取文件…',
    noapi: '当前浏览器不支持用 Web Crypto 计算文件哈希，文件没有被上传。请用其他工具与 SHA256SUMS.txt 比对。',
    error: '无法读取这个文件，请重新选择下载的 APK。',
    good: (name) => '✓ 与 ' + name + ' 的官方 SHA-256 一致。哈希在浏览器本地计算，文件没有上传。',
    other: '文件内容与某款官方 APK 一致，但文件名称不同。请确认这是你想检查的文件。校验全程在本机完成。',
    bad: '这个文件不是当前公开的安装包。请核对版本和来源，不要绕过系统安全警告，建议从官方发布页重新下载。',
    readinghash: '文件 SHA-256：'
  };
  async function check(file) {
    if (!file) { result.textContent = ''; result.className = 'verify-result'; return; }
    if (!globalThis.crypto || !crypto.subtle) { result.textContent = msg.noapi; result.className = 'verify-result bad'; return; }
    result.textContent = msg.reading; result.className = 'verify-result'; result.setAttribute('aria-busy','true');
    try {
      const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
      const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
      const name = hashes[hex];
      result.textContent = (name ? (file.name === name ? msg.good(name) : msg.other) : msg.bad) + '\n' + msg.readinghash + hex;
      result.className = 'verify-result ' + (name ? 'good' : 'bad');
    } catch (_) { result.textContent = msg.error; result.className = 'verify-result bad'; }
    finally { result.removeAttribute('aria-busy'); }
    if (result.textContent.indexOf('\n') >= 0) {
      const raw = result.textContent; result.textContent = raw.slice(0, raw.indexOf('\n'));
      const code = document.createElement('code'); code.textContent = raw.slice(raw.indexOf('\n') + 1); result.appendChild(code);
    }
  }
  input.addEventListener('change', () => check(input.files[0]));
  const label = input.closest('label');
  if (label) for (const type of ['dragenter','dragover']) label.addEventListener(type, e => { e.preventDefault(); });
  if (label) label.addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer.files[0]) check(e.dataTransfer.files[0]); });
})();
