'use strict';

(() => {
  const STORAGE_KEY = 'kabachok-vasiliy-ratings:v1';
  const stickers = Array.isArray(window.KABACHOK_STICKERS) ? window.KABACHOK_STICKERS : [];
  const grid = document.querySelector('#stickerGrid');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const knownIds = new Set(stickers.map((item) => item.id));
  let activeFilter = 'all';
  let ratings = loadRatings();
  let toastTimer;

  if (!grid || stickers.length !== 40 || knownIds.size !== stickers.length) {
    throw new Error('Коллекция должна содержать 40 уникальных карточек.');
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function loadRatings() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Object.fromEntries(
        Object.entries(parsed).filter(([id, score]) => knownIds.has(id) && Number.isInteger(score) && score >= 1 && score <= 5)
      );
    } catch (_) {
      return {};
    }
  }

  function saveRatings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings));
    } catch (_) {
      showToast('Браузер не разрешил сохранить оценку');
    }
  }

  function mediaMarkup(item) {
    const name = escapeHtml(item.name);
    if (item.type === 'animated') {
      return `
        <video class="sticker-media sticker-video" muted loop playsinline preload="metadata" poster="${escapeHtml(item.poster)}" tabindex="0" aria-label="Анимация: ${name}">
          <source src="${escapeHtml(item.asset)}" type="video/webm">
        </video>
        <button class="motion-toggle" type="button" aria-label="Воспроизвести анимацию «${name}»" title="Воспроизвести или поставить на паузу"><span aria-hidden="true">▶</span></button>`;
    }
    return `<img class="sticker-media" src="${escapeHtml(item.asset)}" loading="lazy" decoding="async" alt="Стикер «${name}»">`;
  }

  function createCard(item) {
    const article = document.createElement('article');
    const typeLabel = item.type === 'animated' ? 'Анимация' : 'Статика';
    const sequence = String(item.number).padStart(2, '0');
    article.className = `sticker-card sticker-card--${item.type}`;
    article.dataset.itemId = item.id;
    article.dataset.type = item.type;
    article.dataset.plunger = String(item.plunger);
    article.innerHTML = `
      <div class="media-stage">
        <span class="card-index" aria-hidden="true">${sequence}</span>
        <span class="type-badge">${typeLabel}</span>
        ${mediaMarkup(item)}
      </div>
      <div class="card-body">
        <div class="card-kicker">
          <span>${item.emoji.map(escapeHtml).join(' ')}</span>
          ${item.plunger ? '<span class="plunger-tag">с вантузом</span>' : ''}
        </div>
        <h3>${escapeHtml(item.name)}</h3>
        <p class="card-phrase">${escapeHtml(item.phrase)}</p>
        <p class="card-description">${escapeHtml(item.description)}</p>
        <div class="rating-block">
          <p id="rating-label-${sequence}" class="rating-label">Твоя оценка</p>
          <div class="star-rating" role="group" aria-labelledby="rating-label-${sequence}" data-rating-id="${escapeHtml(item.id)}">
            ${[1, 2, 3, 4, 5].map((score) => `<button type="button" class="star" data-score="${score}" aria-label="${score} ${score === 1 ? 'звезда' : score < 5 ? 'звезды' : 'звёзд'}" aria-pressed="false">★</button>`).join('')}
          </div>
          <p class="rating-caption" aria-live="polite">Не оценено</p>
        </div>
      </div>`;

    const video = article.querySelector('video');
    if (video) {
      video.muted = true;
      video.dataset.userPaused = 'false';
      video.addEventListener('play', () => updateMotionButton(article, true));
      video.addEventListener('pause', () => updateMotionButton(article, false));
      video.addEventListener('click', () => toggleVideo(article));
      video.addEventListener('keydown', (event) => {
        if (event.key === ' ' || event.key === 'Enter') {
          event.preventDefault();
          toggleVideo(article);
        }
      });
      article.querySelector('.motion-toggle').addEventListener('click', () => toggleVideo(article));
    }

    return article;
  }

  function renderCards() {
    const fragment = document.createDocumentFragment();
    stickers.forEach((item) => fragment.append(createCard(item)));
    grid.append(fragment);
    updateAllRatingControls();
    setupVideoObserver();
  }

  function setRating(id, score) {
    ratings[id] = score;
    saveRatings();
    updateRatingControl(id);
    updateStats();
    showToast(`Оценка сохранена: ${score} из 5`);
  }

  function updateRatingControl(id) {
    const group = grid.querySelector(`[data-rating-id="${CSS.escape(id)}"]`);
    if (!group) return;
    const score = ratings[id] || 0;
    group.dataset.value = String(score);
    group.querySelectorAll('[data-score]').forEach((button) => {
      const buttonScore = Number(button.dataset.score);
      button.classList.toggle('is-filled', buttonScore <= score);
      button.setAttribute('aria-pressed', String(buttonScore === score));
    });
    const caption = group.parentElement.querySelector('.rating-caption');
    caption.textContent = score ? `${score} из 5` : 'Не оценено';
  }

  function updateAllRatingControls() {
    stickers.forEach((item) => updateRatingControl(item.id));
    updateStats();
  }

  function statsSnapshot() {
    const values = Object.values(ratings);
    const rated = values.length;
    const average = rated ? values.reduce((sum, value) => sum + value, 0) / rated : 0;
    return { rated, average, percent: (rated / stickers.length) * 100 };
  }

  function updateStats() {
    const { rated, average, percent } = statsSnapshot();
    const averageText = rated ? average.toFixed(1).replace('.', ',') : '—';
    document.querySelector('#averageScore').textContent = averageText;
    document.querySelector('#ratingProgressText').textContent = `${rated} из ${stickers.length} оценено`;
    document.querySelector('#verdictAverage').textContent = rated ? `${averageText} / 5` : '—';
    document.querySelector('#verdictProgress').textContent = rated
      ? `Оценено ${rated} из ${stickers.length} стикеров`
      : 'Пока ни одной оценки';
    const bar = document.querySelector('#ratingProgressBar');
    bar.style.setProperty('--rating-progress', `${percent}%`);
    bar.setAttribute('aria-valuenow', String(rated));
  }

  function matchesFilter(item) {
    if (activeFilter === 'static') return item.type === 'static';
    if (activeFilter === 'animated') return item.type === 'animated';
    if (activeFilter === 'plunger') return item.plunger;
    return true;
  }

  function setFilter(filter, shouldScroll = false) {
    activeFilter = filter;
    filterButtons.forEach((button) => {
      const selected = button.dataset.filter === filter;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });

    let visible = 0;
    stickers.forEach((item) => {
      const card = grid.querySelector(`[data-item-id="${CSS.escape(item.id)}"]`);
      const show = matchesFilter(item);
      card.hidden = !show;
      if (show) visible += 1;
      if (!show) card.querySelector('video')?.pause();
    });
    document.querySelector('#resultCount').textContent = `Показано ${visible}`;
    if (shouldScroll) document.querySelector('#collection').scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }

  function setupFilters() {
    filterButtons.forEach((button, index) => {
      button.addEventListener('click', () => setFilter(button.dataset.filter));
      button.addEventListener('keydown', (event) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + filterButtons.length) % filterButtons.length;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % filterButtons.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = filterButtons.length - 1;
        filterButtons[nextIndex].focus();
        filterButtons[nextIndex].click();
      });
    });
    document.querySelector('#plungerCount').textContent = String(stickers.filter((item) => item.plunger).length);
    document.querySelector('[data-jump-filter="animated"]').addEventListener('click', () => setFilter('animated', true));
  }

  function setupRatings() {
    grid.addEventListener('click', (event) => {
      const star = event.target.closest('[data-score]');
      if (!star) return;
      const group = star.closest('[data-rating-id]');
      setRating(group.dataset.ratingId, Number(star.dataset.score));
    });

    grid.addEventListener('keydown', (event) => {
      const star = event.target.closest('[data-score]');
      if (!star || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const group = star.closest('[data-rating-id]');
      const buttons = [...group.querySelectorAll('[data-score]')];
      const current = buttons.indexOf(star);
      let next = current;
      if (event.key === 'ArrowLeft') next = Math.max(0, current - 1);
      if (event.key === 'ArrowRight') next = Math.min(4, current + 1);
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = 4;
      buttons[next].focus();
      buttons[next].click();
    });
  }

  function updateMotionButton(card, isPlaying) {
    const button = card.querySelector('.motion-toggle');
    if (!button) return;
    const name = stickers.find((item) => item.id === card.dataset.itemId)?.name || 'стикер';
    button.classList.toggle('is-playing', isPlaying);
    button.querySelector('span').textContent = isPlaying ? 'Ⅱ' : '▶';
    button.setAttribute('aria-label', `${isPlaying ? 'Поставить на паузу' : 'Воспроизвести анимацию'} «${name}»`);
  }

  function toggleVideo(card) {
    const video = card.querySelector('video');
    if (!video) return;
    if (video.paused) {
      video.dataset.userPaused = 'false';
      video.play().catch(() => showToast('Нажми ещё раз, чтобы запустить анимацию'));
    } else {
      video.dataset.userPaused = 'true';
      video.pause();
    }
  }

  function safelyPlay(video) {
    if (reducedMotion.matches || document.hidden || video.dataset.userPaused === 'true' || video.closest('[hidden]')) return;
    video.play().catch(() => {});
  }

  function setupVideoObserver() {
    const videos = [...document.querySelectorAll('.sticker-video')];
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        video.dataset.inViewport = String(entry.isIntersecting && entry.intersectionRatio >= 0.35);
        if (video.dataset.inViewport === 'true') safelyPlay(video);
        else video.pause();
      });
    }, { threshold: [0, 0.35, 0.8], rootMargin: '40px 0px' });
    videos.forEach((video) => observer.observe(video));

    const handleMotionChange = () => {
      videos.forEach((video) => {
        if (reducedMotion.matches) video.pause();
        else if (video.dataset.inViewport === 'true') safelyPlay(video);
      });
    };
    reducedMotion.addEventListener?.('change', handleMotionChange);
    document.addEventListener('visibilitychange', () => {
      videos.forEach((video) => {
        if (document.hidden) video.pause();
        else if (video.dataset.inViewport === 'true') safelyPlay(video);
      });
    });
  }

  function buildSummaryText() {
    const { rated, average } = statsSnapshot();
    const lines = [
      'Кабачок Василий — оценка стикерпака',
      `Оценено: ${rated} из ${stickers.length}`,
      `Средняя оценка: ${rated ? average.toFixed(1).replace('.', ',') : '—'} / 5`
    ];
    stickers.filter((item) => ratings[item.id]).forEach((item) => {
      lines.push(`${item.emoji[0]} ${item.name} (${item.type === 'animated' ? 'анимация' : 'статика'}): ${ratings[item.id]}/5`);
    });
    return lines.join('\n');
  }

  async function copySummary() {
    const text = buildSummaryText();
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.append(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    showToast('Итог скопирован');
  }

  function downloadRatings() {
    const { rated, average } = statsSnapshot();
    const payload = {
      pack: 'Кабачок Василий',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      summary: { rated, total: stickers.length, average: rated ? Number(average.toFixed(2)) : null },
      ratings: stickers.map((item) => ({
        id: item.id,
        name: item.name,
        type: item.type,
        emoji: item.emoji,
        score: ratings[item.id] || null
      }))
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const localDate = new Intl.DateTimeFormat('sv-SE', {
      year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());
    link.download = `kabachok-vasiliy-ratings-${localDate}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('JSON с оценками скачан');
  }

  function resetRatings() {
    if (!Object.keys(ratings).length) {
      showToast('Сбрасывать пока нечего');
      return;
    }
    if (!window.confirm('Сбросить все оценки? Это действие нельзя отменить.')) return;
    ratings = {};
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
    updateAllRatingControls();
    showToast('Все оценки сброшены');
  }

  function showToast(message) {
    const toast = document.querySelector('#toast');
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('is-visible');
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  renderCards();
  setupFilters();
  setupRatings();
  document.querySelector('#copySummary').addEventListener('click', copySummary);
  document.querySelector('#downloadRatings').addEventListener('click', downloadRatings);
  document.querySelector('#resetRatings').addEventListener('click', resetRatings);
})();
