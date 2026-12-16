(() => {
  'use strict';

  const DATA = window.TRIP_DATA;
  const STORAGE_VISITED = 'sf_trip_2026_visited_v1';
  const STORAGE_CHECKLIST = 'sf_trip_2026_checklist_v1';

  const state = {
    activeTab: 'itinerary',
    activeDay: 'all',
    activeMapDay: 'all',
    selectedMapStopId: 'd2-concert',
    activeFoodCat: 'all',
    visitedStops: loadSet(STORAGE_VISITED),
    checkedItems: loadSet(STORAGE_CHECKLIST)
  };

  // Safe localStorage helpers (WeChat/private webviews may restrict storage)
  function loadSet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveSet(key, setObj) {
    try {
      window.localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function googleMapsUrl(query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function appleMapsUrl(query) {
    return `https://maps.apple.com/?q=${encodeURIComponent(query)}`;
  }

  // Toast feedback
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2200);
  }

  // Clipboard helper with WeChat WebView fallback
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return;
      }
    } catch {
      // Fall through to legacy textarea copy
    }

    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast('请长按地址手动复制');
    } finally {
      document.body.removeChild(ta);
    }
  }

  // Dynamic Trip Countdown Pill
  function renderTripStatusPill() {
    const pill = document.getElementById('tripStatusPill');
    if (!pill) return;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const start = new Date(2026, 11, 17); // Dec 17, 2026
    const end = new Date(2026, 11, 20);   // Dec 20, 2026
    const diffDays = Math.round((start - today) / 86400000);

    if (diffDays > 0 && diffDays <= 60) {
      pill.textContent = `2026.12.17–12.20 · 距出发还有 ${diffDays} 天`;
    } else if (today >= start && today <= end) {
      const dayNum = Math.round((today - start) / 86400000);
      pill.textContent = `🎉 正在湾区旅行中 · Day ${dayNum}`;
    } else {
      pill.textContent = '2026.12.17 (周四) — 12.20 (周日) · 4天3晚';
    }
  }

  // Flatten all stops for lookups & progress
  function getAllStops() {
    const list = [];
    DATA.days.forEach((day) => {
      day.stops.forEach((stop) => {
        list.push({ ...stop, dayId: day.id, dayShort: day.shortLabel, dayColor: day.color });
      });
    });
    return list;
  }

  function updateProgress() {
    const all = getAllStops();
    const doneCount = all.filter((s) => state.visitedStops.has(s.id)).length;
    const pct = all.length ? Math.round((doneCount / all.length) * 100) : 0;
    const textEl = document.getElementById('progressText');
    const fillEl = document.getElementById('progressFill');
    if (textEl) textEl.textContent = `打卡进度 ${doneCount}/${all.length}`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  // Render Tab 1: Itinerary
  function renderItinerary() {
    const container = document.getElementById('itineraryContainer');
    if (!container) return;

    const visibleDays = state.activeDay === 'all'
      ? DATA.days
      : DATA.days.filter((d) => d.id === state.activeDay);

    container.innerHTML = visibleDays.map((day) => {
      const stopsHtml = day.stops.map((stop) => {
        const isVisited = state.visitedStops.has(stop.id);
        const variantClass = stop.variant === 'concert'
          ? 'is-concert'
          : stop.variant === 'google'
            ? 'is-google'
            : '';
        const badgeClass = stop.badgeType === 'fixed'
          ? 'fixed'
          : stop.badgeType === 'optional'
            ? 'optional'
            : '';

        const transitHtml = stop.transit
          ? `<div class="transit-pill">${escapeHtml(stop.transit)}</div>`
          : '';

        const highlightsHtml = stop.highlights && stop.highlights.length
          ? `<ul class="stop-highlights">${stop.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
          : '';

        const tipHtml = stop.tip
          ? `<div class="stop-tip-box">${escapeHtml(stop.tip)}</div>`
          : '';

        const query = stop.mapQuery || stop.address;

        return `
          ${transitHtml}
          <article class="stop-card ${variantClass} ${isVisited ? 'is-visited' : ''}" id="stop-${escapeHtml(stop.id)}" data-stop-id="${escapeHtml(stop.id)}">
            <div class="stop-header">
              <div>
                <div class="stop-time-row">
                  <span class="stop-time">${escapeHtml(stop.time)}</span>
                  ${stop.badge ? `<span class="stop-badge ${badgeClass}">${escapeHtml(stop.badge)}</span>` : ''}
                </div>
                <h3 class="stop-title">${escapeHtml(stop.title)}</h3>
                ${stop.en ? `<p class="stop-en">${escapeHtml(stop.en)}</p>` : ''}
              </div>
              <button class="visit-toggle ${isVisited ? 'is-checked' : ''}" type="button" data-toggle-visit="${escapeHtml(stop.id)}">
                ${isVisited ? '✓ 已打卡' : '打卡'}
              </button>
            </div>

            <p class="stop-desc">${escapeHtml(stop.desc)}</p>
            ${highlightsHtml}
            ${tipHtml}

            <div class="stop-address-row">
              <p class="stop-address-text">
                <span>📍</span>
                <span>${escapeHtml(stop.address)}</span>
              </p>
              <div class="action-row">
                <a class="action-btn primary" href="${googleMapsUrl(query)}" target="_blank" rel="noopener noreferrer">Google Maps</a>
                <a class="action-btn" href="${appleMapsUrl(query)}" target="_blank" rel="noopener noreferrer">Apple Maps</a>
                <button class="action-btn" type="button" data-copy-address="${escapeHtml(stop.address)}">复制地址</button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      return `
        <section class="day-section" data-day-section="${escapeHtml(day.id)}">
          <div class="day-banner" style="--day-color:${escapeHtml(day.color)}">
            <div class="day-banner-top">
              <span class="day-tag">${escapeHtml(day.dateTag)}</span>
              <span class="day-weather">${escapeHtml(day.weather)}</span>
            </div>
            <h2 class="day-title">${escapeHtml(day.title)}</h2>
            <p class="day-summary">${escapeHtml(day.summary)}</p>
            ${day.callout ? `<div class="day-callout">${escapeHtml(day.callout)}</div>` : ''}
          </div>
          <div class="stops-stack">${stopsHtml}</div>
        </section>
      `;
    }).join('');

    updateProgress();
  }

  // Render Tab 2: Interactive Bay Area SVG Map
  function renderMap() {
    const routesLayer = document.getElementById('mapRoutesLayer');
    const pinsLayer = document.getElementById('mapPinsLayer');
    if (!routesLayer || !pinsLayer) return;

    const allPinStops = getAllStops().filter((s) => s.mapPin);
    const filteredStops = state.activeMapDay === 'all'
      ? allPinStops
      : allPinStops.filter((s) => s.mapPin.day === state.activeMapDay);

    if (!filteredStops.some((s) => s.id === state.selectedMapStopId) && filteredStops.length) {
      state.selectedMapStopId = filteredStops[0].id;
    }

    // Group route polylines by day
    const byDay = { d1: [], d2: [], d3: [] };
    filteredStops.forEach((s) => {
      if (byDay[s.mapPin.day]) byDay[s.mapPin.day].push(s);
    });

    const routeColors = { d1: '#1F6F78', d2: '#C84B31', d3: '#C68B2C' };
    let routesHtml = '';
    Object.keys(byDay).forEach((dayKey) => {
      const pts = byDay[dayKey].sort((a, b) => a.mapPin.order - b.mapPin.order);
      if (pts.length >= 2) {
        const dStr = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.mapPin.x} ${p.mapPin.y}`).join(' ');
        routesHtml += `<path d="${dStr}" fill="none" stroke="${routeColors[dayKey]}" stroke-width="2.6" stroke-dasharray="5 4" stroke-linecap="round" opacity="0.82" />`;
      }
    });
    routesLayer.innerHTML = routesHtml;

    // Pins (render selected last so it stays on top)
    const sortedForRender = [...filteredStops].sort((a, b) => {
      if (a.id === state.selectedMapStopId) return 1;
      if (b.id === state.selectedMapStopId) return -1;
      return 0;
    });

    pinsLayer.innerHTML = sortedForRender.map((s) => {
      const p = s.mapPin;
      const isSelected = s.id === state.selectedMapStopId;
      const r = isSelected ? 12 : 9.5;
      const textAnchor = p.labelAnchor || (p.x > 220 ? 'end' : 'start');
      const labelX = p.x + (typeof p.labelDx === 'number' ? p.labelDx : (textAnchor === 'end' ? -15 : 14));
      const labelY = p.y + (typeof p.labelDy === 'number' ? p.labelDy : 4);

      return `
        <g class="map-pin-group" data-map-stop="${escapeHtml(s.id)}" role="button" tabindex="0" aria-label="${escapeHtml(p.label)}">
          ${isSelected ? `<circle cx="${p.x}" cy="${p.y}" r="18" fill="${p.color}" opacity="0.22" />` : ''}
          <circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${p.color}" stroke="#FFFFFF" stroke-width="${isSelected ? 3 : 2.2}" filter="url(#pinShadow)" />
          <text x="${p.x}" y="${p.y + 3.5}" text-anchor="middle" fill="#FFFFFF" font-size="${isSelected ? 10 : 9}" font-weight="800">${p.order}</text>
          <text x="${labelX}" y="${labelY}" text-anchor="${textAnchor}" class="map-pin-label">${escapeHtml(p.label)}</text>
        </g>
      `;
    }).join('');

    renderMapDetail(allPinStops.find((s) => s.id === state.selectedMapStopId) || filteredStops[0]);
  }

  function renderMapDetail(stop) {
    const card = document.getElementById('mapDetailCard');
    if (!card || !stop) return;
    const query = stop.mapQuery || stop.address;
    card.innerHTML = `
      <div class="map-detail-head">
        <span class="stop-badge" style="background:${escapeHtml(stop.mapPin.color)}1A; color:${escapeHtml(stop.mapPin.color)}">${escapeHtml(stop.dayShort)} · ${escapeHtml(stop.time)}</span>
        <button class="text-btn" type="button" data-jump-stop="${escapeHtml(stop.id)}">查看完整卡片 →</button>
      </div>
      <h3 class="map-detail-title">${escapeHtml(stop.title)}</h3>
      <p class="map-detail-desc">${escapeHtml(stop.desc)}</p>
      <p class="stop-address-text"><span>📍</span><span>${escapeHtml(stop.address)}</span></p>
      <div class="action-row">
        <a class="action-btn primary" href="${googleMapsUrl(query)}" target="_blank" rel="noopener noreferrer">Google Maps</a>
        <a class="action-btn" href="${appleMapsUrl(query)}" target="_blank" rel="noopener noreferrer">Apple Maps</a>
        <button class="action-btn" type="button" data-copy-address="${escapeHtml(stop.address)}">复制地址</button>
      </div>
    `;
  }

  // Render Tab 3: Food & Coffee
  function renderFood() {
    const container = document.getElementById('foodContainer');
    if (!container) return;

    const list = state.activeFoodCat === 'all'
      ? DATA.foods
      : DATA.foods.filter((f) => f.cat === state.activeFoodCat);

    container.innerHTML = list.map((item) => {
      const query = item.mapQuery || item.address;
      return `
        <article class="food-card">
          <div class="food-top">
            <h3 class="food-name">${escapeHtml(item.name)}</h3>
            <span class="food-area">${escapeHtml(item.area)}</span>
          </div>
          <p class="food-meta">🕒 ${escapeHtml(item.hours)}</p>
          <p class="food-must"><strong>必点推荐：</strong>${escapeHtml(item.must)}</p>
          <p class="food-note">${escapeHtml(item.note)}</p>
          <div class="action-row">
            <a class="action-btn primary" href="${googleMapsUrl(query)}" target="_blank" rel="noopener noreferrer">Google Maps</a>
            <a class="action-btn" href="${appleMapsUrl(query)}" target="_blank" rel="noopener noreferrer">Apple Maps</a>
            <button class="action-btn" type="button" data-copy-address="${escapeHtml(item.address)}">复制地址</button>
          </div>
        </article>
      `;
    }).join('');
  }

  // Render Tab 4: Tips & Checklist
  function renderTips() {
    const container = document.getElementById('tipsContainer');
    if (!container) return;

    container.innerHTML = DATA.tips.map((tip) => {
      const cls = tip.type === 'warning'
        ? 'is-warning'
        : tip.type === 'concert'
          ? 'is-concert-tip'
          : '';
      return `
        <article class="tip-card ${cls}">
          <h3><span>${tip.icon}</span><span>${escapeHtml(tip.title)}</span></h3>
          <ul class="tip-list">
            ${tip.items.map((line) => `<li>${line}</li>`).join('')}
          </ul>
        </article>
      `;
    }).join('');
  }

  function renderChecklist() {
    const container = document.getElementById('checklistContainer');
    const statusEl = document.getElementById('checklistStatus');
    if (!container) return;

    const doneCount = DATA.checklist.filter((item) => state.checkedItems.has(item.id)).length;
    if (statusEl) {
      statusEl.textContent = `已准备 ${doneCount} / ${DATA.checklist.length} 项（勾选自动保存）`;
    }

    container.innerHTML = DATA.checklist.map((item) => {
      const done = state.checkedItems.has(item.id);
      return `
        <div class="check-row ${done ? 'is-done' : ''}" role="checkbox" aria-checked="${done}" tabindex="0" data-check-id="${escapeHtml(item.id)}">
          <span class="check-box" aria-hidden="true">${done ? '✓' : ''}</span>
          <div>
            <span class="check-label">${escapeHtml(item.label)}</span>
            <span class="check-hint">${escapeHtml(item.hint)}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  // Tab Switching
  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('[data-tab-panel]').forEach((panel) => {
      const active = panel.dataset.tabPanel === tabName;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    document.querySelectorAll('.bottom-nav [data-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === tabName);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Jump directly to a specific stop card
  function jumpToStop(stopId) {
    switchTab('itinerary');
    if (state.activeDay !== 'all') {
      state.activeDay = 'all';
      document.querySelectorAll('.day-pill').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.day === 'all');
      });
      renderItinerary();
    }
    requestAnimationFrame(() => {
      const target = document.getElementById(`stop-${stopId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.remove('is-flash');
        void target.offsetWidth;
        target.classList.add('is-flash');
      }
    });
  }

  // Event Delegation
  function bindEvents() {
    // Share button
    const shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        const shareUrl = window.location.href;
        copyText(shareUrl, '已复制行程链接，可直接发给朋友 🎉');
      });
    }

    // Bottom navigation
    document.querySelectorAll('.bottom-nav [data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Day filter pills
    document.querySelectorAll('.day-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeDay = btn.dataset.day;
        document.querySelectorAll('.day-pill').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        renderItinerary();
      });
    });

    // Map day filter pills
    document.querySelectorAll('#mapFilterPills [data-map-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeMapDay = btn.dataset.mapDay;
        document.querySelectorAll('#mapFilterPills [data-map-day]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        renderMap();
      });
    });

    // Food category filter pills
    document.querySelectorAll('#foodFilterPills [data-food-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeFoodCat = btn.dataset.foodCat;
        document.querySelectorAll('#foodFilterPills [data-food-cat]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        renderFood();
      });
    });

    // Reset checklist
    const resetBtn = document.getElementById('resetChecklistBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.checkedItems.clear();
        saveSet(STORAGE_CHECKLIST, state.checkedItems);
        renderChecklist();
        showToast('清单已重置');
      });
    }

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const jumpBtn = e.target.closest('[data-jump-stop]');
      if (jumpBtn) {
        jumpToStop(jumpBtn.dataset.jumpStop);
        return;
      }

      const copyBtn = e.target.closest('[data-copy-address]');
      if (copyBtn) {
        copyText(copyBtn.dataset.copyAddress, '已复制地址，可直接粘贴到 Uber / 导航 📍');
        return;
      }

      const visitBtn = e.target.closest('[data-toggle-visit]');
      if (visitBtn) {
        const id = visitBtn.dataset.toggleVisit;
        if (state.visitedStops.has(id)) {
          state.visitedStops.delete(id);
        } else {
          state.visitedStops.add(id);
          showToast('打卡成功 ✓');
        }
        saveSet(STORAGE_VISITED, state.visitedStops);
        renderItinerary();
        return;
      }

      const pinGroup = e.target.closest('[data-map-stop]');
      if (pinGroup) {
        state.selectedMapStopId = pinGroup.dataset.mapStop;
        renderMap();
        return;
      }

      const checkRow = e.target.closest('[data-check-id]');
      if (checkRow) {
        const id = checkRow.dataset.checkId;
        if (state.checkedItems.has(id)) {
          state.checkedItems.delete(id);
        } else {
          state.checkedItems.add(id);
        }
        saveSet(STORAGE_CHECKLIST, state.checkedItems);
        renderChecklist();
      }
    });
  }

  // Init
  renderTripStatusPill();
  renderItinerary();
  renderMap();
  renderFood();
  renderTips();
  renderChecklist();
  bindEvents();
})();
