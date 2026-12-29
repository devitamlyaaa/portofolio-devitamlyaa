(() => {
  const root = document.getElementById('contributions-root');
  if (!root) return;

  const copy = {
    en: {
      visibilityLabel: 'Repository Visibility',
      visibilityPrivate: 'Private',
      timelineLabel: 'Development Timeline',
      kpiPersonal: 'Personal Commits',
      kpiActiveDays: 'Active Development Days',
      kpiRepoTotal: 'Total Repository Commits',
      kpiShare: 'Personal Commit Share',
      kpiShareNote: 'Based on commit count, not source code ownership',
      heatmapTitle: 'Daily Contribution Heatmap',
      heatmapLess: 'Less',
      heatmapMore: 'More',
      monthlyTitle: 'Monthly Commit Activity',
      commitSingular: 'commit',
      commitPlural: 'commits',
      noCommits: 'No commits',
      days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    },
    id: {
      visibilityLabel: 'Visibilitas Repositori',
      visibilityPrivate: 'Privat',
      timelineLabel: 'Linimasa Pengembangan',
      kpiPersonal: 'Total Commit Pribadi',
      kpiActiveDays: 'Hari Pengembangan Aktif',
      kpiRepoTotal: 'Total Commit Repositori',
      kpiShare: 'Porsi Commit Pribadi',
      kpiShareNote: 'Berdasarkan jumlah commit, bukan kepemilikan kode sumber',
      heatmapTitle: 'Peta Panas Kontribusi Harian',
      heatmapLess: 'Sedikit',
      heatmapMore: 'Banyak',
      monthlyTitle: 'Aktivitas Commit Bulanan',
      commitSingular: 'commit',
      commitPlural: 'commit',
      noCommits: 'Tidak ada commit',
      days: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
    }
  };

  let cachedData = null;

  const getLang = () => (document.documentElement.lang === 'id' ? 'id' : 'en');

  const formatNumber = (num, lang) =>
    new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US').format(num);

  const formatPercent = (num, lang) =>
    new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(num) + '%';

  const formatDate = (isoDate, lang) => {
    const [y, m, d] = isoDate.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC'
    }).format(date);
  };

  const formatMonth = (ym, lang) => {
    const [y, m] = ym.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, 1));
    return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC'
    }).format(date);
  };

  const getLevel = (count) => {
    if (count === 0) return 0;
    if (count <= 4) return 1;
    if (count <= 9) return 2;
    if (count <= 16) return 3;
    return 4;
  };

  const buildDailySeries = (startIso, endIso, contributions) => {
    const map = new Map(contributions.map((c) => [c.date, c.count]));
    const [sy, sm, sd] = startIso.split('-').map(Number);
    const [ey, em, ed] = endIso.split('-').map(Number);
    const cur = new Date(Date.UTC(sy, sm - 1, sd));
    const end = new Date(Date.UTC(ey, em - 1, ed));
    const days = [];
    while (cur <= end) {
      const iso = cur.toISOString().slice(0, 10);
      days.push({
        date: iso,
        dayOfWeek: cur.getUTCDay(),
        count: map.get(iso) || 0
      });
      cur.setUTCDate(cur.getUTCDate() + 1);
    }
    return days;
  };

  const render = (data) => {
    const lang = getLang();
    const t = copy[lang];
    const isPrivate = String(data.repositoryVisibility).toLowerCase() === 'private';

    const daily = buildDailySeries(data.startDate, data.endDate, data.contributions || []);
    const leadingBlanks = daily.length ? daily[0].dayOfWeek : 0;
    const totalCells = leadingBlanks + daily.length;
    const weeks = Math.ceil(totalCells / 7);

    const maxMonthly = Math.max(...(data.monthly || []).map((m) => m.count), 1);

    root.innerHTML = `
      <div class="contrib-meta">
        <div class="contrib-badge">
          <span class="contrib-badge-dot" aria-hidden="true"></span>
          <span>${t.visibilityLabel}: <strong>${isPrivate ? t.visibilityPrivate : data.repositoryVisibility}</strong></span>
        </div>
        <div class="contrib-timeline">
          <span>${t.timelineLabel}: <strong>${formatDate(data.startDate, lang)} — ${formatDate(data.endDate, lang)}</strong></span>
        </div>
      </div>

      <div class="contrib-kpis">
        <article class="contrib-kpi">
          <span class="contrib-kpi-label">${t.kpiPersonal}</span>
          <strong class="contrib-kpi-value">${formatNumber(data.totalCommits, lang)}</strong>
        </article>
        <article class="contrib-kpi">
          <span class="contrib-kpi-label">${t.kpiActiveDays}</span>
          <strong class="contrib-kpi-value">${formatNumber(data.activeDays, lang)}</strong>
        </article>
        <article class="contrib-kpi">
          <span class="contrib-kpi-label">${t.kpiRepoTotal}</span>
          <strong class="contrib-kpi-value">${formatNumber(data.repositoryTotalCommits, lang)}</strong>
        </article>
        <article class="contrib-kpi">
          <span class="contrib-kpi-label">${t.kpiShare}</span>
          <strong class="contrib-kpi-value">${formatPercent(data.commitSharePercent, lang)}</strong>
          <small class="contrib-kpi-note">${t.kpiShareNote}</small>
        </article>
      </div>

      <div class="contrib-panel">
        <div class="contrib-panel-head">
          <h3>${t.heatmapTitle}</h3>
          <div class="contrib-legend" aria-hidden="true">
            <span>${t.heatmapLess}</span>
            <i class="contrib-cell lv-0"></i>
            <i class="contrib-cell lv-1"></i>
            <i class="contrib-cell lv-2"></i>
            <i class="contrib-cell lv-3"></i>
            <i class="contrib-cell lv-4"></i>
            <span>${t.heatmapMore}</span>
          </div>
        </div>
        <div class="contrib-heatmap-wrap">
          <div class="contrib-weekdays" aria-hidden="true">
            <span></span>
            <span>${t.days[1]}</span>
            <span></span>
            <span>${t.days[3]}</span>
            <span></span>
            <span>${t.days[5]}</span>
            <span></span>
          </div>
          <div class="contrib-heatmap" style="--weeks:${weeks}" role="grid" aria-label="${t.heatmapTitle}">
            ${Array.from({ length: leadingBlanks }).map(() => '<span class="contrib-cell empty" aria-hidden="true"></span>').join('')}
            ${daily.map((d) => {
              const lv = getLevel(d.count);
              const label = `${formatDate(d.date, lang)}: ${d.count === 0 ? t.noCommits : `${d.count} ${d.count === 1 ? t.commitSingular : t.commitPlural}`}`;
              return `<button type="button" class="contrib-cell lv-${lv}" data-date="${d.date}" data-count="${d.count}" aria-label="${label}" title="${label}"></button>`;
            }).join('')}
          </div>
        </div>
        <div class="contrib-tooltip" role="status" aria-live="polite" hidden></div>
      </div>

      <div class="contrib-panel">
        <div class="contrib-panel-head">
          <h3>${t.monthlyTitle}</h3>
        </div>
        <div class="contrib-bars">
          ${(data.monthly || []).map((m) => {
            const pct = Math.round((m.count / maxMonthly) * 100);
            return `
              <div class="contrib-bar-row">
                <span class="contrib-bar-month">${formatMonth(m.month, lang)}</span>
                <div class="contrib-bar-track" aria-hidden="true">
                  <div class="contrib-bar-fill" style="width:${pct}%"></div>
                </div>
                <strong class="contrib-bar-val">${formatNumber(m.count, lang)}</strong>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const tooltip = root.querySelector('.contrib-tooltip');
    const heatmap = root.querySelector('.contrib-heatmap');
    if (tooltip && heatmap) {
      const showTip = (cell) => {
        if (!cell || !cell.dataset.date) return;
        tooltip.textContent = cell.getAttribute('aria-label');
        tooltip.hidden = false;
      };
      heatmap.addEventListener('mouseover', (e) => {
        const cell = e.target.closest('.contrib-cell[data-date]');
        if (cell) showTip(cell);
      });
      heatmap.addEventListener('focusin', (e) => {
        const cell = e.target.closest('.contrib-cell[data-date]');
        if (cell) showTip(cell);
      });
      heatmap.addEventListener('click', (e) => {
        const cell = e.target.closest('.contrib-cell[data-date]');
        if (cell) showTip(cell);
      });
      heatmap.addEventListener('mouseleave', () => {
        tooltip.hidden = true;
      });
    }
  };

  fetch('/kencana-contributions.json')
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Failed to load contributions'))))
    .then((data) => {
      cachedData = data;
      render(cachedData);
    })
    .catch((err) => {
      console.error(err);
    });

  new MutationObserver(() => {
    if (cachedData) render(cachedData);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
