import { mount } from './app.js';

const vault = 'metrology-review:tab-key';
const gate = document.getElementById('gate');
const app = document.getElementById('app');
const form = document.getElementById('unlock');
const code = document.getElementById('code');
const message = document.getElementById('message');
const reveal = document.getElementById('reveal');
const submit = form.querySelector('.enter');

reveal.addEventListener('click', () => {
  const show = code.type === 'password';
  code.type = show ? 'text' : 'password';
  reveal.setAttribute('aria-pressed', String(show));
  reveal.setAttribute('aria-label', show ? '隐藏口令' : '显示口令');
});

function forget() {
  try { sessionStorage.removeItem(vault); } catch { /* Storage is optional. */ }
}

async function derive(input, salt) {
  const secret = await crypto.subtle.importKey('raw', new TextEncoder().encode(input), 'PBKDF2', false, ['deriveBits']);
  const bytes = await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', iterations: 600000, salt}, secret, 256);
  return new Uint8Array(bytes);
}

async function unlock(saved) {
  const input = code.value.normalize('NFKC').replace(/[\s‐‑–—-]/g, '').toUpperCase();
  if (!saved && !/^[A-HJ-NP-Z2-9]{16}$/.test(input)) {
    message.textContent = '请输入完整的 16 位分享口令。';
    code.focus();
    return;
  }
  submit.disabled = true;
  submit.querySelector('span').textContent = '正在解锁…';
  message.textContent = '';
  let bank;
  try {
    const res = await fetch('./practice.bin');
    if (!res.ok) throw new Error('Bank unavailable');
    const pack = new Uint8Array(await res.arrayBuffer());
    // The envelope contains the PBKDF2 salt, GCM nonce, then authenticated ciphertext.
    const bytes = saved ? Uint8Array.from(atob(saved), ch => ch.charCodeAt(0)) : await derive(input, pack.subarray(0, 16));
    const key = await crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({name: 'AES-GCM', iv: pack.subarray(16, 28)}, key, pack.subarray(28));
    bank = JSON.parse(new TextDecoder().decode(plain));
    try { sessionStorage.setItem(vault, btoa(String.fromCharCode(...bytes))); } catch { /* Unlock for this page only. */ }
  } catch (error) {
    if (saved) forget();
    message.textContent = error.name === 'OperationError'
      ? (saved ? '题库已更新，请重新输入口令。' : '口令不正确，请核对后重试。')
      : '题库读取失败，请检查网络后重试。';
    code.focus();
    code.select();
    return;
  } finally {
    submit.disabled = false;
    submit.querySelector('span').textContent = '进入复习';
  }
  code.value = '';
  gate.hidden = true;
  app.hidden = false;
  mount(app, bank, () => {
    forget();
    app.remove();
    location.reload();
  });
}

if (!crypto.subtle) {
  message.textContent = '请使用最新版浏览器打开 HTTPS 网址。';
  submit.disabled = true;
} else {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!submit.disabled) unlock();
  });
  let saved;
  try { saved = sessionStorage.getItem(vault); } catch { /* Private browser mode. */ }
  if (saved) unlock(saved);
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {
    // Network access still works when the browser disallows offline storage.
  });
}
