'use strict';

(() => {
  const STORAGE_KEY = 'kabachok-vasiliy-ratings:v2';
  const LEGACY_KEY = 'kabachok-vasiliy-ratings:v1';
  const stickers = Array.isArray(window.KABACHOK_STICKERS) ? window.KABACHOK_STICKERS : [];
  const stickerMap = new Map(stickers.map((item) => [item.id, item]));
  const grid = document.querySelector('#stickerGrid');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const sortSelect = document.querySelector('#sortSelect');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ratings = loadRatings();
  let activeFilter = 'all';
  let activeSort = 'original';
  let toastTimer;

  if (!grid || stickers.length !== 40 || stickerMap.size !== 40) {
    throw new Error('Коллекция должна содержать 40 уникальных карточек.');
  }

  function escapeHtml(value) {
    return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
  }

  function sanitizeRatings(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter(([id, score]) => stickerMap.has(id) && Number.isInteger(score) && score >= 1 && score <= 5));
  }

  function loadRatings() {
    try {
      const current = localStorage.getItem(STORAGE_KEY);
      if (current) return sanitizeRatings(JSON.parse(current));
      const legacy = sanitizeRatings(JSON.parse(localStorage.getItem(LEGACY_KEY) || '{}'));
      if (Object.keys(legacy).length) localStorage.setItem(STORAGE_KEY, JSON.stringify(legacy));
      return legacy;
    } catch (_) {
      return {};
    }
  }

  function persist(nextRatings) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRatings));
      ratings = nextRatings;
      return true;
    } catch (_) {
      showToast('Не удалось сохранить. Проверь настройки браузера.', true);
      return false;
    }
  }

  function tierFor(score) {
    if (!score) return { key: 'unrated', label: 'Не оценён' };
    if (score >= 4.5) return { key: 'top', label: 'Топ' };
    if (score >= 4) return { key: 'ready', label: 'Готово' };
    if (score >= 3) return { key: 'improve', label: 'Доработать' };
    return { key: 'rework', label: 'Переделать' };
  }

  function mediaMarkup(item) {
    const name = escapeHtml(item.name);
    if (item.type === 'animated') {
      return `<video class="sticker-media sticker-video" muted loop playsinline preload="metadata" poster="${escapeHtml(item.poster)}" tabindex="-1" aria-label="Анимация: ${name}"><source src="${escapeHtml(item.asset)}" type="video/webm"></video><button class="motion-toggle" type="button" aria-label="Поставить анимацию «${name}» на паузу"><span aria-hidden="true">Ⅱ</span></button>`;
    }
    return `<img class="sticker-media" src="${escapeHtml(item.asset)}" loading="lazy" decoding="async" alt="Стикер «${name}»">`;
  }

  function createCard(item) {
    const sourceNumber = item.slug.slice(0, 2);
    const sequence = `${item.type === 'animated' ? 'A' : 'S'}${sourceNumber}`;
    const article = document.createElement('article');
    article.className = `sticker-card sticker-card--${item.type}`;
    article.dataset.itemId = item.id;
    article.dataset.type = item.type;
    article.innerHTML = `
      <div class="media-stage">
        <span class="card-index">${sequence}</span>
        <span class="type-badge">${item.type === 'animated' ? 'Анимация' : 'Статика'}</span>
        ${mediaMarkup(item)}
      </div>
      <div class="card-body">
        <div class="card-meta"><span>${item.emoji.map(escapeHtml).join(' ')}</span>${item.plunger ? '<span class="plunger-tag">вантуз</span>' : ''}</div>
        <h3>${escapeHtml(item.name)}</h3>
        <p class="card-description">${escapeHtml(item.description)}</p>
        <div class="rating-block">
          <div class="rating-head"><span id="rating-label-${sequence}">Оценка</span><strong data-role="personal-score">— / 5</strong></div>
          <div class="star-rating" role="radiogroup" aria-labelledby="rating-label-${sequence}" data-rating-id="${escapeHtml(item.id)}">
            ${[1, 2, 3, 4, 5].map((score) => `<button type="button" class="star" role="radio" data-score="${score}" aria-label="${escapeHtml(item.name)}: ${score} из 5" aria-checked="false" tabindex="${score === 1 ? '0' : '-1'}">★</button>`).join('')}
          </div>
          <div class="rating-saved"><span data-role="save-state">Не оценено</span><button type="button" data-action="clear-rating">Убрать</button></div>
        </div>
      </div>`;

    const video = article.querySelector('video');
    if (video) {
      video.muted = true;
      video.dataset.userPaused = 'false';
      const toggle = () => toggleVideo(article);
      video.addEventListener('click', toggle);
      video.addEventListener('keydown', (event) => {
        if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); toggle(); }
      });
      video.addEventListener('play', () => updateMotionButton(article, true));
      video.addEventListener('pause', () => updateMotionButton(article, false));
      article.querySelector('.motion-toggle').addEventListener('click', toggle);
    }
    return article;
  }

  function renderCards() {
    const fragment = document.createDocumentFragment();
    stickers.forEach((item) => fragment.append(createCard(item)));
    grid.append(fragment);
    updateAll();
    setupVideoObserver();
  }

  function setRating(id, score) {
    const next = { ...ratings, [id]: score };
    if (!persist(next)) return;
    updateAll();
    showToast(`${stickerMap.get(id).name}: ${score} / 5 — сохранено`);
  }

  function clearRating(id) {
    if (!ratings[id]) return;
    const next = { ...ratings };
    delete next[id];
    if (!persist(next)) return;
    updateAll();
    showToast('Оценка удалена');
  }

  function updateCard(item) {
    const card = grid.querySelector(`[data-item-id="${CSS.escape(item.id)}"]`);
    if (!card) return;
    const score = ratings[item.id] || 0;
    const tier = tierFor(score);
    card.dataset.ratingState = score ? 'rated' : 'unrated';
    card.dataset.ratingTier = tier.key;
    card.querySelector('[data-role="personal-score"]').textContent = score ? `${score} / 5` : '— / 5';
    card.querySelector('[data-role="save-state"]').textContent = score ? `✓ Сохранено · ${tier.label}` : 'Не оценено';
    card.querySelector('[data-action="clear-rating"]').hidden = !score;
    const buttons = [...card.querySelectorAll('[data-score]')];
    buttons.forEach((button) => {
      const value = Number(button.dataset.score);
      button.classList.toggle('is-filled', value <= score);
      button.setAttribute('aria-checked', String(value === score));
      button.tabIndex = value === (score || 1) ? 0 : -1;
    });
  }

  function statsSnapshot() {
    const entries = stickers.filter((item) => ratings[item.id]).map((item) => ({ item, score: ratings[item.id] }));
    const rated = entries.length;
    const average = rated ? entries.reduce((sum, row) => sum + row.score, 0) / rated : 0;
    const distribution = Object.fromEntries([1, 2, 3, 4, 5].map((score) => [score, entries.filter((row) => row.score === score).length]));
    return { entries, rated, average, distribution, top: entries.filter((row) => row.score >= 4.5).length, rework: entries.filter((row) => row.score < 3).length, percent: rated / stickers.length * 100 };
  }

  function formatScore(value) {
    return value ? value.toFixed(1).replace('.', ',') : '—';
  }

  function updateDashboard() {
    const stats = statsSnapshot();
    const average = formatScore(stats.average);
    document.querySelector('#averageScore').textContent = average;
    document.querySelector('#navAverage').textContent = stats.rated ? average : '—';
    document.querySelector('#navProgress').textContent = `${stats.rated} / 40`;
    document.querySelector('#ratedCount').textContent = stats.rated;
    document.querySelector('#topCount').textContent = stats.top;
    document.querySelector('#reworkCount').textContent = stats.rework;
    document.querySelector('#unratedCount').textContent = stickers.length - stats.rated;
    document.querySelector('#reworkFilterCount').textContent = stats.rework;
    document.querySelector('#ratingProgressText').textContent = `${stats.rated} из ${stickers.length} оценено`;
    document.querySelector('#ratingProgressPercent').textContent = `${Math.round(stats.percent)}%`;
    const bar = document.querySelector('#ratingProgressBar');
    bar.style.setProperty('--rating-progress', `${stats.percent}%`);
    bar.setAttribute('aria-valuenow', String(stats.rated));
  }

  function matchesFilter(item) {
    const score = ratings[item.id] || 0;
    if (activeFilter === 'static') return item.type === 'static';
    if (activeFilter === 'animated') return item.type === 'animated';
    if (activeFilter === 'unrated') return !score;
    if (activeFilter === 'rework') return score > 0 && score < 3;
    return true;
  }

  function sortedItems() {
    return [...stickers].sort((a, b) => {
      const aScore = ratings[a.id] || 0;
      const bScore = ratings[b.id] || 0;
      if (activeSort === 'high') return bScore - aScore || a.number - b.number;
      if (activeSort === 'low') return (aScore || 6) - (bScore || 6) || a.number - b.number;
      if (activeSort === 'unrated') return Number(Boolean(aScore)) - Number(Boolean(bScore)) || a.number - b.number;
      return a.number - b.number;
    });
  }

  function updateCollection() {
    let visible = 0;
    sortedItems().forEach((item) => {
      const card = grid.querySelector(`[data-item-id="${CSS.escape(item.id)}"]`);
      grid.append(card);
      const show = matchesFilter(item);
      card.hidden = !show;
      if (show) visible += 1;
      else card.querySelector('video')?.pause();
    });
    document.querySelector('#resultCount').textContent = `Показано ${visible}`;
  }

  function updateLeaderboard() {
    const stats = statsSnapshot();
    const list = document.querySelector('#leaderboardList');
    const ranked = [...stats.entries].sort((a, b) => b.score - a.score || a.item.number - b.item.number);
    document.querySelector('#leaderboardStatus').textContent = stats.rated ? `${stats.rated} оценено` : 'Нет оценок';
    list.innerHTML = ranked.length ? ranked.map((row, index) => {
      const tier = tierFor(row.score);
      const media = row.item.type === 'animated' ? row.item.poster : row.item.asset;
      return `<li><span class="leaderboard-rank">${index + 1}</span><img src="${escapeHtml(media)}" alt=""><span class="leaderboard-name"><b>${escapeHtml(row.item.name)}</b><small>${row.item.type === 'animated' ? 'анимация' : 'статика'} · ${tier.label}</small></span><strong>${row.score}<i>/5</i></strong></li>`;
    }).join('') : '<li class="empty-state">Поставь первую оценку — здесь появится рейтинг.</li>';

    const max = Math.max(1, ...Object.values(stats.distribution));
    document.querySelector('#distributionBars').innerHTML = [5, 4, 3, 2, 1].map((score) => `<div><b>${score} ★</b><span><i style="--bar:${stats.distribution[score] / max * 100}%"></i></span><strong>${stats.distribution[score]}</strong></div>`).join('');
  }

  function updateAll() {
    stickers.forEach(updateCard);
    updateDashboard();
    updateCollection();
    updateLeaderboard();
  }

  function setupRatings() {
    grid.addEventListener('click', (event) => {
      const star = event.target.closest('[data-score]');
      if (star) return setRating(star.closest('[data-rating-id]').dataset.ratingId, Number(star.dataset.score));
      const clear = event.target.closest('[data-action="clear-rating"]');
      if (clear) clearRating(clear.closest('[data-item-id]').dataset.itemId);
    });
    grid.addEventListener('keydown', (event) => {
      const star = event.target.closest('[data-score]');
      if (!star || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const buttons = [...star.closest('[data-rating-id]').querySelectorAll('[data-score]')];
      const current = buttons.indexOf(star);
      let next = current;
      if (event.key === 'ArrowLeft') next = Math.max(0, current - 1);
      if (event.key === 'ArrowRight') next = Math.min(4, current + 1);
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = 4;
      buttons[next].focus(); buttons[next].click();
    });
  }

  function setupTools() {
    filterButtons.forEach((button) => button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach((entry) => { const on = entry === button; entry.classList.toggle('is-active', on); entry.setAttribute('aria-pressed', String(on)); });
      updateCollection();
    }));
    sortSelect.addEventListener('change', () => { activeSort = sortSelect.value; updateCollection(); });
    document.querySelector('[data-jump-filter="animated"]').addEventListener('click', () => {
      document.querySelector('[data-filter="animated"]').click();
      document.querySelector('#collection').scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    });
  }

  function updateMotionButton(card, isPlaying) {
    const button = card.querySelector('.motion-toggle');
    if (!button) return;
    button.querySelector('span').textContent = isPlaying ? 'Ⅱ' : '▶';
    button.setAttribute('aria-label', `${isPlaying ? 'Поставить на паузу' : 'Воспроизвести анимацию'} «${stickerMap.get(card.dataset.itemId).name}»`);
  }

  function toggleVideo(card) {
    const video = card.querySelector('video');
    if (!video) return;
    if (video.paused) { video.dataset.userPaused = 'false'; video.play().catch(() => showToast('Нажми ещё раз, чтобы запустить анимацию')); }
    else { video.dataset.userPaused = 'true'; video.pause(); }
  }

  function setupVideoObserver() {
    const videos = [...document.querySelectorAll('.sticker-video')];
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      const video = entry.target;
      video.dataset.inViewport = String(entry.isIntersecting && entry.intersectionRatio >= 0.45);
      if (video.dataset.inViewport === 'true' && !reducedMotion.matches && video.dataset.userPaused !== 'true') video.play().catch(() => {});
      else video.pause();
    }), { threshold: [0, 0.45], rootMargin: '60px 0px' });
    videos.forEach((video) => observer.observe(video));
  }

  function rankingPayload() {
    const stats = statsSnapshot();
    const ranking = [...stats.entries].sort((a, b) => b.score - a.score || a.item.number - b.item.number);
    return {
      pack: 'Кабачок Василий', schemaVersion: 2, exportedAt: new Date().toISOString(),
      summary: { rated: stats.rated, total: stickers.length, average: stats.rated ? Number(stats.average.toFixed(2)) : null, top: stats.top, rework: stats.rework },
      ranking: ranking.map((row, index) => ({ place: index + 1, id: row.item.id, name: row.item.name, type: row.item.type, score: row.score, status: tierFor(row.score).label })),
      ratings: stickers.map((item) => ({ id: item.id, number: item.number, name: item.name, type: item.type, score: ratings[item.id] || null }))
    };
  }

  function buildSummaryText() {
    const payload = rankingPayload();
    const lines = [`Кабачок Василий — рейтинг`, `Оценено: ${payload.summary.rated} из ${payload.summary.total}`, `Средняя: ${payload.summary.average === null ? '—' : String(payload.summary.average).replace('.', ',')} / 5`, '', 'Топ:'];
    payload.ranking.slice(0, 5).forEach((row) => lines.push(`${row.place}. ${row.name} — ${row.score}/5`));
    const rework = payload.ranking.filter((row) => row.score < 3);
    if (rework.length) { lines.push('', 'Переделать:'); rework.forEach((row) => lines.push(`• ${row.name} — ${row.score}/5`)); }
    return lines.join('\n');
  }

  async function copySummary() {
    const text = buildSummaryText();
    try { await navigator.clipboard.writeText(text); }
    catch (_) { const area = document.createElement('textarea'); area.value = text; area.style.position = 'fixed'; area.style.opacity = '0'; document.body.append(area); area.select(); document.execCommand('copy'); area.remove(); }
    showToast('Рейтинг скопирован');
  }

  function downloadRatings() {
    const blob = new Blob([JSON.stringify(rankingPayload(), null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob); const link = document.createElement('a');
    link.href = url; link.download = `kabachok-vasiliy-ratings-${new Intl.DateTimeFormat('sv-SE').format(new Date())}.json`;
    document.body.append(link); link.click(); link.remove(); URL.revokeObjectURL(url); showToast('JSON с рейтингом скачан');
  }

  function resetRatings() {
    if (!Object.keys(ratings).length) return showToast('Сбрасывать пока нечего');
    if (!window.confirm('Сбросить все оценки? Это действие нельзя отменить.')) return;
    if (!persist({})) return;
    updateAll(); showToast('Все оценки сброшены');
  }

  function showToast(message, isError = false) {
    const toast = document.querySelector('#toast'); clearTimeout(toastTimer);
    toast.textContent = message; toast.classList.toggle('is-error', isError); toast.classList.add('is-visible');
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    try { ratings = sanitizeRatings(JSON.parse(event.newValue || '{}')); updateAll(); }
    catch (_) { showToast('Не удалось прочитать оценки из другой вкладки.', true); }
  });
  renderCards(); setupRatings(); setupTools();
  document.querySelector('#copySummary').addEventListener('click', copySummary);
  document.querySelector('#downloadRatings').addEventListener('click', downloadRatings);
  document.querySelector('#resetRatings').addEventListener('click', resetRatings);
})();
