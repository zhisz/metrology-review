const paths = {
  gauge: 'M3 3v10h18v-3H6V3zm0 10v7l3-2v-5m6 0v5l3 2V7h-3v3m-3 0v2m9-2v2',
  home: 'M3 3h7v8H3zM14 3h7v5h-7zM3 15h7v6H3zM14 12h7v9h-7z',
  book: 'M12 6v15C10 18 6 18 2 18V3c5 0 8 1 10 3 2-2 5-3 10-3v15c-4 0-8 0-10 3',
  wrong: 'M6 4h13v16H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm-4 5h4m-4 6h4m4-5 4 4m0-4-4 4',
  star: 'm12 2 3.1 6.4 7 .9-5.1 5 1.3 7-6.3-3.4-6.3 3.4 1.3-7-5.1-5 7-.9z',
  bolt: 'M14 2 4 14h7l-1 8 10-12h-7z',
  quiz: 'M5 5h4m6 0h4v16H5V5m4-2h6v4H9zM9 12h6m-6 4h4',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  right: 'm9 5 7 7-7 7', left: 'm15 5-7 7 7 7',
  device: 'M3 4h18v13H3zm5 17h8m-4-4v4',
  check: 'm5 12 5 5 9-10', cross: 'm6 6 12 12M6 18 18 6',
  single: 'M20.5 9a9 9 0 1 1-5.2-5.4M8 11l4 4L21 4',
  judge: 'M3 8l3 3 6-7m-7 15L19 5m-6 9 6 6m0-6-6 6',
  cards: 'M7 4h14v13H7zM3 8v13h14m-6-12h6m-6 4h3',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zm-2 5 6 6',
  bulb: 'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4',
  retry: 'M4 5v6h6M4 11a8 8 0 1 1 2 7',
  eye: 'M2 12q10-16 20 0-10 16-20 0zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  grid: 'M4 4h5v5H4zM15 4h5v5h-5zM4 15h5v5H4zM15 15h5v5h-5z',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0zM12 7v5l3 2',
  sun: 'M12 3v2m0 14v2M3 12h2m14 0h2m-3.4-6.6-1.4 1.4m-8.4 8.4-1.4 1.4m0-11.2 1.4 1.4m8.4 8.4 1.4 1.4M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0z',
  moon: 'M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5z',
};
function icon(name, size = 19) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}

// Axonometric flange, with hidden edges and dimension lines.
const drawing = `<svg class="drawing" viewBox="0 0 322 234" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
  <g transform="translate(135 126) rotate(-24)">
    <g stroke-dasharray="12 4 2 4" opacity=".58"><path d="M-152 0H193M0-119V110M115-85V85"/><ellipse ry="55" rx="27"/></g>
    <g stroke-width=".85" opacity=".7"><path d="M-75-80H-122M-75 80H-122M-113-92V92M-118-75l10-10M-118 85l10-10M0-86V-110M116-53V-110M-13-101H134M-5-96l10-10M111-96l10-10"/>
    <path d="M-64-26h-16m8-8v16M75 77h16m-8-8v16"/></g>
    <path d="M0-80H-29a39 80 0 0 0 0 160H0"/><ellipse rx="39" ry="80"/>
    <path d="M0-76H-2a37 76 0 0 0 0 152H0M-30-80a39 80 0 0 0 0 160"/>
    <g opacity=".72"><ellipse cy="-62" rx="5" ry="10"/><ellipse cx="-26" cy="-31" rx="5" ry="10"/><ellipse cx="-26" cy="31" rx="5" ry="10"/><ellipse cy="62" rx="5" ry="10"/></g>
    <path d="M0-43a21 43 0 0 0 0 86h112l4-3M0-43h112l4 3M112-43a21 43 0 0 0 0 86"/>
    <g opacity=".78"><ellipse cx="116" rx="20" ry="40"/><ellipse cx="116" rx="12" ry="24"/><path d="M116-24a13 24 0 0 1 0 48M31-43a21 43 0 0 0 0 86M37-43a21 43 0 0 0 0 86"/></g>
    <path d="M116-24H0M116 24H0M2-80a39 80 0 0 1 0 160M0-43a21 43 0 0 1 0 86" opacity=".42" stroke-dasharray="4 4"/>
  </g></svg>`;

const types = ['单选题', '多选题', '判断题', '简答题', '论述题'];
const objectiveTypes = types.slice(0, 3);
const tabs = {home: '复习台', book: '题库', wrong: '错题本', star: '收藏'};
const pageSize = 15;
const day = 86400000;
const intervals = [1, 3, 7, 14, 30];
const text = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const percent = ratio => ratio > 0 && ratio < 1 ? '&lt;1' : Math.floor(ratio);
const short = q => q.type === '简答题' || q.type === '论述题';
const multi = q => q.type === '多选题';
const letter = i => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i] ?? '';
const answerSet = q => [...String(q.answer).replace(/[^A-Z]/g, '')].sort().join('');
const pickSet = pick => Array.isArray(pick) ? pick.map(letter).sort().join('') : '';
const typeLabel = type => ({'简答题': '简答背记', '论述题': '论述背记'}[type] ?? type);
const standard = q => {
  if (q.type === types[0]) return `${q.answer}. ${q.options['ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(q.answer)]}`;
  if (multi(q)) return `${q.answer}. ${q.answer.split('').map(answer => `${answer}. ${q.options['ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(answer)]}`).join('；')}`;
  return q.answer || (q.answerImages?.length ? '见下方标准答案图' : '暂无文字答案');
};
const correct = (q, pick) => {
  if (short(q)) return pick === 1;
  if (pick === unknown) return false;
  if (multi(q)) return pickSet(pick) === answerSet(q);
  return q.answer === (q.type === types[0] ? letter(pick) : q.options[pick]);
};
const optionCorrect = (q, index) => multi(q) ? answerSet(q).includes(letter(index)) : correct(q, index);
const answered = pick => pick !== null;
const unknown = -1;
const roundSize = 10;
const reinforcementSlots = 3;
const scopeLabel = scope => scope === undefined ? '混合' : (types[scope] || '混合').replace('题', '');
const count = (list, test) => list.reduce((n, item) => n + Number(test(item)), 0);
const progress = (n, total) => `<progress aria-label="完成进度" value="${n}" max="${total || 1}"></progress>`;

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// Each position points to the original option, never to a previous shuffle.
function optionOrder(q, previous) {
  const order = shuffle([...q.options.keys()]);
  const last = previous && !multi(q) ? previous.findIndex(i => letter(i) === q.answer) : -1;
  if (last >= 0 && order[last] === previous[last]) {
    // On a retry, remembering the last correct letter must not be enough.
    const other = (last + 1 + Math.floor(Math.random() * (order.length - 1))) % order.length;
    [order[last], order[other]] = [order[other], order[last]];
  } else if (order.every((index, i) => index === (previous?.[i] ?? i))) {
    order.push(order.shift());
  }
  return order;
}

function mount(root, bank) {
  const all = bank.questions;
  const byId = new Map(all.map(q => [q.id, q]));
  const topics = new Map();
  for (const q of all) {
    if (!topics.has(q.topic)) topics.set(q.topic, []);
    topics.get(q.topic).push(q);
  }
  const groups = [...topics];
  const byType = types.map(type => all.filter(q => q.type === type));
  const objectives = objectiveTypes.flatMap(type => all.filter(q => q.type === type));
  const pool = scope => scope === undefined ? objectives : byType[scope] || [];
  const key = bank.storageKey || (bank.title === '互换性与测量技术' ? 'measurement-review:v1' : `${bank.title}:review:v1`);
  const appearanceKey = `${key}:appearance`;
  let appearance = (() => {
    try {
      const value = localStorage.getItem(appearanceKey);
      return ['system', 'light', 'dark'].includes(value) ? value : 'system';
    } catch {
      return 'system';
    }
  })();
  const appearanceLabel = () => ({system: '自动', light: '浅色', dark: '深色'}[appearance]);
  function applyAppearance() {
    if (appearance === 'system') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.dataset.theme = appearance;
    const dark = appearance === 'dark' ||
      (appearance === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1c1c1e' : '#f5f5f7');
  }
  function appearanceButton() {
    const next = appearance === 'system' ? '深色' : appearance === 'light' ? '深色' : '跟随系统';
    return `<button class="appearance-toggle" data-act="theme" aria-label="切换外观，当前${appearanceLabel()}" title="切换外观（当前${appearanceLabel()}，下次为${next}）">
      ${icon(appearance === 'dark' ? 'moon' : 'sun', 17)}<span>${appearanceLabel()}</span></button>`;
  }
  function toggleAppearance() {
    appearance = {system: 'light', light: 'dark', dark: 'system'}[appearance];
    try { localStorage.setItem(appearanceKey, appearance); } catch {}
    applyAppearance();
    render(false);
  }

  let persistent = true;
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(key));
  } catch {
    persistent = false;
  }
  const stats = new Map(saved?.stats?.filter(([id]) => byId.has(id)));
  const stars = new Set(saved?.stars?.filter(id => byId.has(id)));
  let session = saved?.session;
  if (!session?.ids.every(id => byId.has(id))) session = null;
  if (session && !Array.isArray(session.marked)) session.marked = Array(session.ids.length).fill(false);
  if (session && session.scope !== undefined && ['round', 'exam'].includes(session.mode)) {
    const actualScope = types.indexOf(byId.get(session.ids[0])?.type);
    if (actualScope >= 0) session.scope = actualScope;
  }
  // Picks are display positions. Older saves without orders use the original bank order.
  const orders = saved?.orders ?? {};
  function practiceCard(id) {
    const q = byId.get(id), order = orders[id];
    if (!order) return q;
    const options = order.map(i => q.options[i]);
    const answer = order.map((source, i) => q.answer.includes(letter(source)) ? letter(i) : '').join('');
    return {...q, options, answer};
  }
  let cards = session?.ids.map(practiceCard);
  const record = q => stats.get(q.id);
  const weak = q => record(q)?.streak === 0;
  const due = q => record(q)?.due <= Date.now();
  const studied = q => stats.has(q.id);
  const unsureCount = q => record(q)?.unsure ?? 0;
  const reinforcementWeight = q => {
    const item = record(q);
    if (!item) return 0;
    const savedWeight = Number(item.reinforce) || 0;
    return savedWeight || (item.streak === 0 ? Math.max(1, item.tries - item.hits) : 0);
  };
  const evaluated = (q, index) => session?.graded || session?.marked?.[index] || (!multi(q) && answered(session?.picks?.[index]));
  // Existing records already include every scored attempt, including past mistakes.
  function mistakes(q) {
    const item = record(q);
    return item ? item.tries - item.hits - unsureCount(q) : 0;
  }
  function historyBadges(q) {
    const errors = mistakes(q), unsure = unsureCount(q);
    return (errors ? `<span class="error-count">累计错 ${errors} 次</span>` : '') +
      (unsure ? `<span class="unsure-count">不会 ${unsure} 次</span>` : '');
  }
  function save() {
    if (!persistent) return;
    try {
      localStorage.setItem(key, JSON.stringify({stats: [...stats], stars: [...stars], session, orders}));
    } catch {
      persistent = false;
      root.querySelector('.storage-note')?.removeAttribute('hidden');
    }
  }
  function score(q, pick) {
    const item = record(q) ?? {tries: 0, hits: 0, streak: 0};
    const previousWeight = Number(item.reinforce) || (item.streak === 0 ? Math.max(0, item.tries - item.hits) : 0);
    item.tries++;
    if (correct(q, pick)) {
      item.hits++;
      item.streak++;
      delete item.reinforce;
      if (short(q)) item.due = Date.now() + day * intervals[Math.min(item.streak, intervals.length) - 1];
    } else {
      if (pick === unknown) item.unsure = unsureCount(q) + 1;
      item.streak = 0;
      item.reinforce = Math.min(8, Math.max(1, previousWeight + 1));
      delete item.due;
    }
    stats.set(q.id, item);
  }
  function priority(q) {
    if (weak(q) || due(q)) return 0;
    if (!studied(q)) return 1;
    return short(q) ? 3 : 2;
  }
  function practiceOrder(a, b) {
    return priority(a) - priority(b)
      || (record(a)?.streak ?? 0) - (record(b)?.streak ?? 0)
      || mistakes(b) - mistakes(a)
      || unsureCount(b) - unsureCount(a);
  }
  function draw(list, size) {
    return shuffle(list).sort(practiceOrder).slice(0, size);
  }
  function weightedTake(list, size) {
    const available = list.slice();
    const picked = [];
    while (picked.length < size && available.length) {
      const total = available.reduce((sum, q) => sum + reinforcementWeight(q), 0);
      if (!total) break;
      let target = Math.random() * total;
      let index = available.length - 1;
      for (let i = 0; i < available.length; i++) {
        target -= reinforcementWeight(available[i]);
        if (target < 0) {
          index = i;
          break;
        }
      }
      picked.push(available.splice(index, 1)[0]);
    }
    return picked;
  }

  let tab = 'home', view = 'browse';
  let filters = {}, page = 0, matches = [], scroll = 0;
  let revealed = false, hint = false;
  const current = () => cards[session.index];
  const quiz = () => !session.graded && ['round', 'exam', 'quiz'].includes(session.mode);
  const done = () => count(session.picks, answered);
  const complete = () => !quiz() && session.picks.every((pick, index) => answered(pick) && evaluated(cards[index], index));
  const sessionName = () => {
    const q = current();
    if (session.mode === 'round') return `${scopeLabel(session.scope)} · 第 ${session.round} 轮`;
    if (session.mode === 'exam') return `${scopeLabel(session.scope)}全题测验`;
    return {sprint: '智能冲刺', quiz: '20 题测验', type: typeLabel(q.type),
      topics: q.topic, book: '题库练习', wrong: '错题重练', star: '收藏练习', retry: '错题重练'}[session.mode];
  };
  function header() {
    return `<header class="bar"><div class="wrap row">
      <button class="brand" data-tab="home"><span class="brand-mark">${icon('gauge', 25)}</span><span class="brand-name">${text(bank.title)}</span></button>
      <nav aria-label="主要导航">${Object.entries(tabs).map(([id, name]) => {
        const n = id === 'wrong' ? count(all, weak) : id === 'star' ? stars.size : 0;
        return `<button data-tab="${id}" ${tab === id ? 'aria-current="page"' : ''}>${icon(id)}${name}${n ? `<small>${n}</small>` : ''}</button>`;
      }).join('')}</nav><div class="nav-tools">${appearanceButton()}</div></div></header>`;
  }
  function resume() {
    if (!session) return '';
    const finished = complete();
    return `<button class="panel resume row" data-act="resume">${icon(finished ? 'quiz' : 'clock')}<b>${text(sessionName())}</b><span>${finished ? '已完成' : `已答 ${done()} / ${session.ids.length}`}</span>
      <strong class="row">${finished ? '上次结果' : '继续练习'}${icon('right', 16)}</strong></button>`;
  }
  function dashboard() {
    let tries = 0, hits = 0;
    for (const item of stats.values()) { tries += item.tries; hits += item.hits; }
    const ratio = all.length ? stats.size * 100 / all.length : 0;
    const dueCount = count(all, q => short(q) && due(q));
    return `${resume()}<div class="overview">
      <section class="hero">${drawing}
        <div class="kicker row">${icon('bolt', 17)}错题强化 · 频率加权</div>
        <h1>${roundSize} 题一轮</h1><p>错题和不会的题按错误频率随机插入后续轮次，答对一次就移出强化池</p>
        <div class="row actions"><button data-start="round">混合练${icon('arrow', 17)}</button>
        ${objectiveTypes.map(type => {
          const index = types.indexOf(type);
          return byType[index].length ? `<button data-start="round" data-i="${index}">只练${type.replace('题', '')}</button>` : '';
        }).join('')}</div>
      </section>
      <section class="panel stats"><div class="row"><h2>复习进度</h2><small class="row">${icon('device', 16)}${persistent ? '仅存本机' : '临时模式'}</small></div>
        <div class="stat-body row"><div class="dial"><svg viewBox="0 0 120 120" fill="none" aria-hidden="true"><circle cx="60" cy="60" r="56" stroke="var(--separator-strong)" stroke-width="4" stroke-dasharray="1 4.86"/><circle cx="60" cy="60" r="47" stroke="var(--surface-tertiary)" stroke-width="9"/><circle cx="60" cy="60" r="47" stroke="currentColor" stroke-width="9" pathLength="100" stroke-dasharray="${ratio} 100" transform="rotate(-90 60 60)"/></svg>
          <div><b>${percent(ratio)}<span>%</span></b><small>覆盖率</small></div></div>
        <dl><div><dt>已练</dt><dd>${stats.size} <small>/ ${all.length}</small></dd></div>
        <div title="包含重复练习和简答自评"><dt>正确率</dt><dd>${tries ? `${percent(hits * 100 / tries)}%` : '—'}</dd></div>
        <div><dt>待重练</dt><dd>${count(all, weak)}</dd></div></dl></div>
      </section></div>
      <div class="panel modes">
        <button data-start="sprint">${icon('bolt', 21)}<span>10 题速练<small>逐题看答案</small></span></button>
        <button data-start="quiz">${icon('clock', 21)}<span>20 题测验<small>交卷后评分</small></span></button>
        <button data-act="exam">${icon('quiz', 21)}<span>全题测验<small>单项或全部 ${objectives.length} 题</small></span></button>
      </div>
      <div class="section-title row"><h2>题型专项</h2><button class="quiet" data-tab="book">${icon('search', 17)}搜索题库</button></div>
      <div class="type-list">${byType.map((list, index) => list.length ? `<button class="panel type${index} row" data-start="type" data-i="${index}">
        <span class="tile">${icon(['single', 'cards', 'judge', 'cards', 'cards'][index] || 'cards', 25)}</span><span><b>${typeLabel(types[index])}</b>
        <small>${short({type: types[index]}) && dueCount ? `到期复习 ${count(list, due)} 题` : `已练 ${count(list, studied)} / ${list.length}`}</small></span>${icon('right')}</button>` : '').join('')}</div>
      <section><div class="section-title row"><h2>按知识点练习</h2><small>${groups.length} 个专题</small></div>
      <div class="panel group-list">${groups.map(([name, list], i) => {
        const n = count(list, studied);
        return `<button class="row" data-start="topics" data-i="${i}"><span class="number">${String(i + 1).padStart(2, '0')}</span>
        <b>${text(name)}</b><span class="coverage">${progress(n, list.length)}${n} / ${list.length}</span>${icon('right')}</button>`;
      }).join('')}</div></section>`;
  }

  function favorite(q) {
    const active = stars.has(q.id);
    return `<button class="favorite" aria-label="${active ? '取消收藏' : '收藏本题'}" aria-pressed="${active}" data-star="${text(q.id)}">${icon('star', 21)}</button>`;
  }
  const metadata = q => `<div class="meta row"><strong>${q.type} ${q.n}</strong><span>${text(q.topic)}${q.point ? ` · ${text(q.point)}` : ''}</span>${historyBadges(q)}</div>`;
  const tip = q => q.tip ? `<div class="tip">${icon('bulb', 17)}<span><b>记忆提示</b>　${text(q.tip)}</span></div>` : '';
  const media = (items, label) => items?.length ? `<div class="${label}">${items.map((src, i) => `<img loading="lazy" src="${text(src)}" alt="${label === 'answer-media' ? '标准答案图' : '题图'} ${i + 1}">`).join('')}</div>` : '';
  const answer = q => `<div class="standard"><b>标准答案</b><span>${text(standard(q))}</span></div>${media(q.answerImages, 'answer-media')}${tip(q)}`;
  function select(name, label, values) {
    return `<select aria-label="${label}" name="${name}"><option value="">${label}</option>${values.map((value, i) => `<option value="${i}" ${filters[name] === String(i) ? 'selected' : ''}>${text(value)}</option>`).join('')}</select>`;
  }
  function library() {
    return `<div class="library-head"><h1>${tabs[tab]}</h1><p>${{book: '展开查看答案不计入练习进度。', wrong: '先练当前错题，错误和不会的频率越高越靠前；答对一次就移出强化池。', star: '标星的题目集中在这里，方便考前复习。'}[tab]}</p></div>
      <section class="panel filters"><label class="search row">${icon('search', 20)}<input type="search" autocomplete="off" aria-label="搜索题库" placeholder="搜索题干、选项、知识点或答案" value="${text(filters.query || '')}"></label>
      <div class="row selectors">${select('type', '全部题型', types)}${select('topic', '全部专题', groups.map(g => g[0]))}
      ${tab === 'book' ? select('state', '全部状态', ['未练', '已练', '待重练', '到期复习']) : ''}
      ${tab === 'wrong' ? select('history', '待重练', ['历史错题（含已订正）']) : ''}</div></section><section class="results">${listing()}</section>`;
  }
  function listing() {
    const query = filters.query?.trim().toLowerCase();
    const stateFilter = [q => !studied(q), studied, weak, due][filters.state];
    matches = all.filter(q => {
      if (tab === 'wrong' && !(filters.history ? mistakes(q) || unsureCount(q) : weak(q))) return false;
      if (tab === 'star' && !stars.has(q.id)) return false;
      if (filters.type && q.type !== types[filters.type]) return false;
      if (filters.topic && q.topic !== groups[filters.topic][0]) return false;
      if (stateFilter && !stateFilter(q)) return false;
      return !query || [q.stem, q.topic, q.point, q.answer, ...q.options].some(value => String(value ?? '').toLowerCase().includes(query));
    });
    if (tab === 'wrong') matches.sort(practiceOrder);
    const filtered = Object.values(filters).some(Boolean);
    const pages = Math.ceil(matches.length / pageSize);
    page = Math.min(page, Math.max(0, pages - 1));
    return `<div class="row result-head"><span role="status">共 ${matches.length} 题</span>${filtered ? '<button class="quiet" data-act="reset">清空筛选</button>' : ''}
      ${matches.length ? `<button class="primary" data-start="${tab}">${tab === 'wrong' ? '重练错题' : '练习这些题'}${icon('arrow', 17)}</button>` : ''}</div>
      ${matches.length ? matches.slice(page * pageSize, (page + 1) * pageSize).map(q => `<article class="panel entry">
        <div class="row">${metadata(q)}${favorite(q)}</div><p class="question">${text(q.stem)}</p>${media(q.stemImages, 'stem-media')}
        ${q.options.length ? q.type === types[2]
          ? `<p class="judgment-options">${q.options.map(opt => text(opt)).join('　/　')}</p>`
          : `<ol type="A">${q.options.map(opt => `<li>${text(opt)}</li>`).join('')}</ol>` : ''}
        <details><summary><span>查看答案</span><span>收起答案</span>${icon('right', 16)}</summary>${answer(q)}</details></article>`).join('') :
        `<div class="panel blank">${icon(tab, 34)}<h2>${filtered ? '没有符合条件的题目' : tab === 'wrong' ? '暂无待重练的题' : tab === 'star' ? '还没有收藏' : '暂无题目'}</h2>
        ${filtered ? '<button class="quiet" data-act="reset">清空筛选</button>' : '<button class="quiet" data-tab="home">返回复习台</button>'}</div>`}
      ${pages > 1 ? `<div class="row pages"><button data-page="${page - 1}" ${page ? '' : 'disabled'}>上一页</button>${page + 1} / ${pages}<button data-page="${page + 1}" ${page === pages - 1 ? 'disabled' : ''}>下一页</button></div>` : ''}`;
  }

  function studyHeader() {
    return `<header class="bar study-head"><div class="wrap row"><button data-act="back" class="quiet">${icon('left')}返回</button>
      <b>${text(sessionName())}</b><div class="study-tools row">${view === 'study' ? `<button class="grid-toggle quiet" data-act="grid">${icon('grid', 17)}答题卡</button>` : ''}${appearanceButton()}</div></div></header>`;
  }
  function grid() {
    return `<div class="row grid-title"><h2>答题卡</h2><span>已答 ${done()} / ${session.ids.length}</span><button aria-label="关闭答题卡" data-act="dismiss">${icon('cross')}</button></div>
      <div class="legend row">${quiz() ? '<span class="chosen">已选</span><span class="unsure">不会</span>' : '<span class="good">正确</span><span class="bad">待重练</span>'}<span>未答</span></div>
      <div class="numbers">${session.picks.map((pick, i) => {
        const q = cards[i];
        const state = !answered(pick) ? '' : quiz() ? (pick === unknown ? 'unsure' : 'chosen') :
          !evaluated(q, i) ? (pick === unknown ? 'unsure' : 'chosen') : correct(q, pick) ? 'good' : 'bad';
        return `<button class="${state}" data-go="${i}" aria-label="第 ${i + 1} 题，${({good: '正确', bad: '待重练', chosen: '已选', unsure: '不会'})[state] || '未答'}" ${session.index === i ? 'aria-current="step"' : ''}>${i + 1}</button>`;
      }).join('')}</div>`;
  }
  function choices(q, pick) {
    const graded = answered(pick) && !quiz() && evaluated(q, session.index);
    return `<div class="options ${q.type === types[2] ? 'binary' : ''} ${multi(q) ? 'multi' : ''}">${q.options.map((opt, i) => {
      const chosen = multi(q) ? Array.isArray(pick) && pick.includes(i) : i === pick;
      const state = graded ? optionCorrect(q, i) ? 'good' : chosen ? 'bad' : '' : chosen ? 'chosen' : '';
      return `<button class="option ${state}" aria-pressed="${chosen}" data-option="${i}" ${graded ? 'disabled' : ''}>${q.type === types[2] ? icon(i ? 'cross' : 'check', 23) : `<b>${letter(i)}</b>`}<span>${text(opt)}</span>
        ${state && graded ? `<small>${chosen ? '已选' : '正确'}</small>` : ''}</button>`;
    }).join('')}</div>
      ${!graded || pick === unknown ? `<button class="unsure-button ${pick === unknown ? 'unsure' : ''}" data-option="${unknown}" aria-pressed="${pick === unknown}" ${graded ? 'disabled' : ''}>${icon('retry', 16)}不会${session.mode === 'round' ? '，加入强化池' : ''}</button>` : ''}`;
  }
  function flashcard(q) {
    return `<div class="flash"><p>先尝试复述要点，再对照标准答案自评。</p>
      ${q.keywords.length ? hint ? `<div class="keywords">${q.keywords.map(k => `<span>${text(k)}</span>`).join('')}</div>` : `<button class="quiet" data-act="hint">${icon('bulb')}关键词提示</button>` : ''}
      <button class="primary" data-act="reveal">${icon('eye')}查看标准答案</button></div>`;
  }
  function feedback(q, pick) {
    if (!answered(pick)) return `<div class="feedback">${answer(q)}<div class="row rates"><button data-option="0">${icon('retry')}还没记住</button><button class="primary" data-option="1">${icon('check')}已记住</button></div></div>`;
    const ok = correct(q, pick);
    let label = ok ? '回答正确' : '回答错误 · 已加入错题本';
    if (pick === unknown) label = '标记不会 · 已加入错题本';
    if (short(q)) {
      const days = Math.ceil((record(q).due - Date.now()) / day);
      label = ok ? `已记住 · ${days > 0 ? `${days} 天后复习` : '已到复习时间'}` : '还没记住 · 已加入错题本';
    }
    return `<div class="feedback ${ok ? 'good' : 'bad'}"><strong class="row">${icon(ok ? 'check' : 'cross', 20)}${label}</strong>${answer(q)}</div>`;
  }
  function question() {
    const q = current();
    const {index, ids, picks} = session;
    const pick = picks[index];
    const total = ids.length;
    const last = index === total - 1;
    const next = !last ? '下一题' : done() < total ? '补答未做题' : quiz() ? '交卷' : '查看结果';
    const show = !quiz() && (evaluated(q, index) || revealed);
    return `<div class="study-layout"><div class="task">
      <div class="row counter"><b>${index + 1} <small>/ ${total}</small></b>${progress(done(), total)}<span>${quiz() ? (session.mode === 'round' ? '选后自动下一题' : '交卷后看答案') : session.graded ? '测验回顾' : '即时反馈'}</span></div>
      <article class="panel sheet"><div class="row">${metadata(q)}${favorite(q)}</div><h1 class="question" tabindex="-1">${text(q.stem)}</h1>${media(q.stemImages, 'stem-media')}
        ${!short(q) ? choices(q, pick) : !show ? flashcard(q) : ''}
        <div aria-live="polite">${show ? feedback(q, pick) : ''}</div>
      </article>
      <div class="row stepper"><button data-go="${index - 1}" ${index ? '' : 'disabled'}>${icon('left', 17)}上一题</button>
      ${done() === total && !last ? `<button class="quiet" data-act="finish">${quiz() ? '交卷' : '查看结果'}</button>` : ''}
      <button class="primary" data-act="next" ${last && done() === total - 1 && !answered(pick) ? 'disabled' : ''}>${next}${icon('right', 17)}</button></div>
      <small class="shortcuts">${short(q) ? '空格 显示答案　1 / 2 自评' : multi(q) ? '数字键或 A–E 可多选　0 不会' : '数字键或 A–E 选择　0 不会'}　　← → 切换题目　　F 收藏</small>
      </div><aside class="panel">${grid()}</aside></div>`;
  }
  function missed() {
    return session.ids.filter((id, i) => !correct(cards[i], session.picks[i]));
  }
  function roundResults(wrong) {
    const {ids, picks, round} = session;
    const unsure = count(picks, pick => pick === unknown);
    const carry = wrong.length;
    const nextButton = `<button class="primary" data-act="next-round">下一轮 ${roundSize} 题${icon('arrow', 17)}</button>`;
    return `<section class="round-review">
      <div class="panel recap"><div class="row recap-head"><h1>第 ${round} 轮答案</h1><strong>${ids.length - carry} / ${ids.length} 正确</strong></div>
        <p>${carry ? `答错 ${carry - unsure} 题，不会 ${unsure} 题。已加入强化池，按错误频率随机插入后续轮次；答对一次就移出强化池${carry < roundSize ? `，本轮再补 ${roundSize - carry} 题` : ''}。` : '全部答对！本轮没有新增强化题，下一轮继续练习其他题目。'}</p>
        <div class="row actions">${nextButton}<button data-go="0">逐题回顾</button></div>
      </div>
      ${ids.map((id, i) => {
        const q = cards[i], pick = picks[i], ok = correct(q, pick);
        const choice = ok || pick === unknown ? '' : multi(q) ? pick.map(letter).join('') : q.type === types[0] ? `${letter(pick)}. ${q.options[pick]}` : q.options[pick];
        return `<article class="panel review-item ${ok ? 'good' : pick === unknown ? 'unsure' : 'bad'}">
          <div class="row">${metadata(q)}${favorite(q)}</div>
          <button class="review-stem" data-go="${i}">${i + 1}. ${text(q.stem)}${icon('right', 17)}</button>
          <div class="verdict">${icon(ok ? 'check' : pick === unknown ? 'retry' : 'cross', 17)}${ok ? '答对' : pick === unknown ? '不会' : `答错 · 你选了 ${text(choice)}`}</div>
          <div class="standard"><b>标准答案</b><span>${text(standard(q))}</span></div>
          ${media(q.answerImages, 'answer-media')}${!ok ? tip(q) : ''}
        </article>`;
      }).join('')}
      <div class="row actions">${nextButton}<button data-act="back">返回复习台</button></div>
    </section>`;
  }
  function results() {
    const wrong = missed();
    if (session.mode === 'round') return roundResults(wrong);
    const total = session.ids.length;
    return `<section class="panel summary"><span class="tile">${icon(wrong.length ? 'quiz' : 'single', 33)}</span><h1>${session.graded ? '测验' : '练习'}完成</h1>
      <p>答对 ${total - wrong.length} / ${total} 题${wrong.length ? `，还有 ${wrong.length} 题待重练` : '，全部正确'}</p>
      <div class="row actions">${wrong.length ? `<button class="primary" data-start="retry">${icon('retry')}重练错题</button>` : '<button class="primary" data-act="back">返回</button>'}
      <button data-go="0">回顾全部</button></div>
      ${wrong.length ? `<div class="mistakes"><h2>错题回顾</h2>${wrong.map(id => {
        const i = session.ids.indexOf(id);
        return `<button class="row" data-go="${i}"><b>${i + 1}</b><span>${text(byId.get(id).stem)}</span>${icon('right', 16)}</button>`;
      }).join('')}</div>` : ''}</section>`;
  }

  function render(top = true) {
    applyAppearance();
    const browsing = view === 'browse';
    const content = browsing ? tab === 'home' ? dashboard() : library() : view === 'study' ? question() : results();
    root.innerHTML = `${browsing ? header() : studyHeader()}<main class="wrap ${browsing ? 'desk' : 'practice'}"><p class="storage-note" ${persistent ? 'hidden' : ''}>浏览器存储不可用，刷新后本次进度将丢失。</p>${content}</main>`;
    if (top) {
      window.scrollTo(0, 0);
      root.querySelector('h1')?.focus({preventScroll: true});
    }
    const activeNumber = root.querySelector('aside [aria-current]');
    if (activeNumber) activeNumber.parentElement.scrollTop = activeNumber.offsetTop - activeNumber.parentElement.clientHeight / 2;
  }
  function dialog(content, className) {
    const box = document.createElement('dialog');
    box.className = className;
    box.innerHTML = content;
    root.append(box);
    box.addEventListener('close', () => box.remove(), {once: true});
    box.showModal();
    return box;
  }
  function enter(nextView) {
    if (view === 'browse') {
      scroll = window.scrollY;
      history.pushState({practice: true}, '');
    }
    view = nextView;
    revealed = hint = false;
    render();
  }
  function beginSession(mode, list, scope, round) {
    for (const q of list) {
      if (q.type === types[0] || multi(q)) orders[q.id] = optionOrder(q, orders[q.id]);
    }
    session = {mode, scope, round, ids: list.map(q => q.id), index: 0, picks: Array(list.length).fill(null), marked: Array(list.length).fill(false)};
    cards = session.ids.map(practiceCard);
    save();
    enter('study');
  }
  function startRound(scope) {
    const continuing = session?.mode === 'round' && session.graded && session.scope === scope;
    const previous = continuing ? new Set(session.ids) : new Set();
    const reinforced = weightedTake(
      pool(scope).filter(q => reinforcementWeight(q) > 0),
      Math.min(reinforcementSlots, roundSize)
    );
    const selected = new Set(reinforced.map(q => q.id));
    const rest = pool(scope).filter(q => !previous.has(q.id) && !selected.has(q.id));
    const list = reinforced.concat(draw(rest, roundSize - reinforced.length));
    beginSession('round', list, scope, continuing ? session.round + 1 : 1);
  }
  function examDialog() {
    const scopes = [undefined, ...objectiveTypes.map(type => types.indexOf(type)).filter(index => byType[index].length)];
    dialog(`<div class="row grid-title"><h2>全题测验</h2><button data-act="dismiss" aria-label="关闭">${icon('cross')}</button></div>
      <p>一次答完，交卷后统一评分。中途退出可以继续，标记“不会”也算已答。</p>
      ${scopes.map(scope => `<button class="exam-choice" data-start="exam" ${scope === undefined ? '' : `data-i="${scope}"`}>
        ${scope === undefined ? '全部客观题' : types[scope]}<span>${pool(scope).length} 题</span>${icon('right', 17)}</button>`).join('')}`, 'exam-dialog');
  }
  function start(mode, index) {
    function begin() {
      if (mode === 'round') return startRound(index);
      if (mode === 'sprint') return beginSession(mode, draw(all.slice(), 10));
      if (mode === 'quiz') return beginSession(mode, draw(objectives.slice(), 20));
      let list;
      switch (mode) {
        case 'exam': list = pool(index); break;
        case 'type': list = byType[index]; break;
        case 'topics': list = groups[index][1]; break;
        case 'retry': list = missed().map(id => byId.get(id)); break;
        default: list = matches;
      }
      beginSession(mode, list.slice().sort(practiceOrder), index);
    }
    if (session && !complete() && (done() || session.index)) {
      const box = dialog(`<h2>还有未完成的${text(sessionName())}</h2><p>开始新练习会替换上次进度。已计分的记录和收藏会保留，未交卷的选择不会保留。</p><div class="row actions"><button data-act="dismiss">取消</button><button class="primary" data-confirm>开始新练习</button></div>`, 'confirm');
      box.querySelector('[data-confirm]').onclick = begin;
    } else begin();
  }
  function jump(index) {
    if (index < 0 || index >= session.ids.length) return;
    session.index = index;
    save();
    enter('study');
  }
  function finish() {
    if (!session.picks.every(answered)) return;
    if (quiz()) {
      session.graded = true;
      session.picks.forEach((pick, i) => score(cards[i], pick));
    } else {
      session.picks.forEach((pick, i) => {
        if (multi(cards[i]) && !session.marked[i]) {
          score(cards[i], pick);
          session.marked[i] = true;
        }
      });
    }
    save();
    enter('results');
  }
  function finalizeCurrent() {
    const q = current(), pick = session.picks[session.index];
    if (!multi(q) || evaluated(q, session.index)) return answered(pick);
    if (!answered(pick)) return false;
    score(q, pick);
    session.marked[session.index] = true;
    save();
    return true;
  }
  function next() {
    if (!quiz() && !finalizeCurrent()) return;
    if (session.index + 1 < session.ids.length) jump(session.index + 1);
    else if (session.picks.every(answered)) finish();
    else {
      const gap = session.picks.indexOf(null);
      if (gap !== session.index) jump(gap);
    }
  }
  function showFeedback() {
    const box = root.querySelector('.feedback');
    if (!box) return;
    const limit = innerHeight - root.querySelector('.stepper').offsetHeight - 22;
    const rect = box.getBoundingClientRect();
    if (rect.bottom > limit) window.scrollBy(0, Math.min(rect.top - 16, rect.bottom - limit));
  }
  function choose(pick) {
    const q = current();
    if (!quiz() && evaluated(q, session.index) && !multi(q)) return;
    if (!quiz() && multi(q) && session.marked?.[session.index]) return;
    if (multi(q)) {
      if (pick === unknown) session.picks[session.index] = unknown;
      else {
        const selected = Array.isArray(session.picks[session.index]) ? [...session.picks[session.index]] : [];
        const position = selected.indexOf(pick);
        if (position >= 0) selected.splice(position, 1); else selected.push(pick);
        session.picks[session.index] = selected.length ? selected : null;
      }
      save();
      render(false);
      return;
    }
    if (short(q) ? !revealed || pick > 1 : pick >= q.options.length) return;
    session.picks[session.index] = pick;
    if (!quiz()) {
      score(q, pick);
      session.marked[session.index] = true;
    }
    if (session.mode === 'round') {
      if (session.picks.every(answered)) finish();
      else next();
      return;
    }
    save();
    render(false);
    if (quiz()) root.querySelector(`[data-option="${pick}"]`)?.focus({preventScroll: true});
    else {
      root.querySelector('[data-act="next"]')?.focus({preventScroll: true});
      showFeedback();
    }
  }
  function toggleStar(button) {
    const id = button.dataset.star;
    if (stars.has(id)) stars.delete(id); else stars.add(id);
    save();
    if (view === 'browse' && tab === 'star') render(false);
    else {
      button.setAttribute('aria-pressed', String(stars.has(id)));
      button.setAttribute('aria-label', stars.has(id) ? '取消收藏' : '收藏本题');
      if (view === 'browse') root.querySelector('header').outerHTML = header();
    }
  }
  function reveal() {
    revealed = true;
    render(false);
    showFeedback();
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const data = button.dataset;
    if (data.tab) {
      tab = data.tab;
      filters = {};
      page = 0;
      render();
      if (tab === 'book') root.querySelector('input').focus({preventScroll: true});
    } else if (data.page !== undefined) {
      page = Number(data.page);
      render();
    } else if (data.start) {
      button.closest('dialog')?.close();
      start(data.start, data.i);
    } else if (data.star !== undefined) toggleStar(button);
    else if (data.go !== undefined) jump(Number(data.go));
    else if (data.option !== undefined) choose(Number(data.option));
    else switch (data.act) {
      case 'exam': examDialog(); break;
      case 'theme': toggleAppearance(); break;
      case 'next-round': startRound(session.scope); break;
      case 'reset': filters = {}; page = 0; render(); break;
      case 'resume': enter(complete() ? 'results' : 'study'); break;
      case 'back': history.back(); break;
      case 'dismiss': button.closest('dialog').close(); break;
      case 'grid': {
        const box = dialog(grid(), 'answer-grid');
        box.querySelector('[aria-current]').focus();
        break;
      }
      case 'hint': hint = true; render(false); break;
      case 'reveal': reveal(); break;
      case 'next': next(); break;
      case 'finish': finish(); break;
    }
  });
  root.addEventListener('input', ({target}) => {
    if (target.matches('select')) filters[target.name] = target.value;
    else if (target.matches('input')) filters.query = target.value;
    else return;
    page = 0;
    root.querySelector('.results').innerHTML = listing();
  });
  window.addEventListener('popstate', event => {
    if (event.state?.practice && session) {
      view = complete() ? 'results' : 'study';
      hint = revealed = false;
      render();
    } else if (view !== 'browse') {
      view = 'browse';
      render(false);
      window.scrollTo(0, scroll);
    }
  });
  window.addEventListener('keydown', event => {
    if (view !== 'study' || event.repeat || event.altKey || event.metaKey || event.ctrlKey || root.querySelector('dialog[open]')) return;
    const key = event.key.toLowerCase();
    if (key === 'arrowleft') jump(session.index - 1);
    else if (key === 'arrowright') {
      if (quiz() && session.index === session.ids.length - 1 && done() === session.ids.length) {
        root.querySelector('[data-act="next"]').focus();
      } else next();
    }
    else if (key === '0' && !short(current())) choose(unknown);
    else if (/^[a-e1-5]$/.test(key)) {
      const index = key >= '1' && key <= '5' ? Number(key) - 1 : 'abcde'.indexOf(key);
      if (index < current().options.length) choose(index);
    }
    else if (key === 'f') toggleStar(root.querySelector('.favorite'));
    else if (key === ' ' && !event.target.closest('button') && short(current()) && !revealed && !answered(session.picks[session.index])) reveal();
    else return;
    event.preventDefault();
  });
  // Reloading from a session opens the dashboard. Its history entry must match.
  if (history.state?.practice) history.replaceState(null, '');
  render();
}

async function start() {
  const root = document.getElementById('app');
  let bank;
  try {
    const response = await fetch('./bank.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    bank = await response.json();
  } catch {
    root.querySelector('[role="status"]').textContent = '题库加载失败，请检查网络后刷新页面。';
    return;
  }
  mount(root, bank);
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => console.warn('离线缓存不可用。'));
}
start();
