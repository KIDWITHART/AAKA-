// --- HOME PAGE CONTROLLER ---
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('home-page-indicator')) {
      renderStats();
      renderNews();
      renderNewsTicker();
      renderEvents();
      setupQuickReg();
    }
  });

  // Calculate and display dynamic statistics from localStorage state
  function renderStats() {
    const state = window.AAKA.StateManager;
    const athletes = state.getData('athletes') || [];
    const coaches = state.getData('coaches') || [];
    const referees = state.getData('referees') || [];
    const clubs = state.getData('clubs') || [];
    const districts = state.getData('districts') || [];

    const activeAthletes = athletes.filter(a => a.status === 'Active').length;
    const blackBelts = athletes.filter(a => a.belt.toLowerCase().includes('black')).length + coaches.length; // Approximate from data

    // Animate numbers
    animateValue('stat-athletes', 0, activeAthletes + 250, 1000); // base offset + state
    animateValue('stat-coaches', 0, coaches.length + 80, 1000);
    animateValue('stat-referees', 0, referees.length + 45, 1000);
    animateValue('stat-clubs', 0, clubs.length + 15, 1000);
    animateValue('stat-districts', 0, districts.length, 1000);
    animateValue('stat-blackbelts', 0, blackBelts + 120, 1000);
  }

  function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    if (!obj) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      obj.innerHTML = Math.floor(progress * (end - start) + start);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  // Load news bulletin
  function renderNews() {
    const newsContainer = document.getElementById('home-news-container');
    if (!newsContainer) return;

    const state = window.AAKA.StateManager;
    const news = state.getData('news') || [];

    newsContainer.innerHTML = news.slice(0, 3).map(item => `
      <div class="glass-card">
        <span class="badge ${item.category === 'Circulars' ? 'badge-info' : item.category === 'Notifications' ? 'badge-gold' : 'badge-success'}" style="margin-bottom:12px;">${item.category}</span>
        <span style="font-size:12px; color:var(--color-text-dim); display:block; margin-bottom:8px;"><i class="la la-calendar" style="margin-right:6px;"></i> ${item.date}</span>
        <h3 style="font-size: 18px; line-height: 1.3; margin-bottom: 12px; height: 48px; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${item.title}</h3>
        <p style="font-size: 14px; color: var(--color-text-muted); margin-bottom: 18px; height: 66px; overflow: hidden;">${item.summary}</p>
        <a href="news-media.html#news-${item.id}" class="btn btn-sm btn-secondary" style="width:100%;">Read Full Circular</a>
      </div>
    `).join('');
  }

  // Render upcoming events / live status
  function renderEvents() {
    const eventList = document.getElementById('home-events-container');
    if (!eventList) return;

    const state = window.AAKA.StateManager;
    const tournaments = state.getData('tournaments') || [];
    const exams = state.getData('beltExams') || [];

    // Combine tournaments and exams
    let items = [];
    tournaments.forEach(t => {
      if (t.status !== 'Past') {
        items.push({
          title: t.title,
          date: t.date,
          location: t.location,
          type: t.status === 'Live' ? 'LIVE TOURNAMENT' : 'TOURNAMENT',
          link: 'tournaments.html'
        });
      }
    });

    exams.forEach(e => {
      items.push({
        title: e.belt,
        date: e.date,
        location: e.location,
        type: 'BELT EXAM',
        link: 'belt-examination.html'
      });
    });

    // Sort by date
    items.sort((a,b) => new Date(a.date) - new Date(b.date));

    eventList.innerHTML = items.slice(0, 3).map(item => `
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--color-glass-border); padding:16px 0;">
        <div>
          <span class="badge ${item.type === 'LIVE TOURNAMENT' ? 'badge-danger' : item.type === 'TOURNAMENT' ? 'badge-success' : 'badge-gold'}" style="margin-bottom: 6px;">${item.type}</span>
          <h4 style="font-size:15px; font-weight:600;">${item.title}</h4>
          <p style="font-size:13px; color:var(--color-text-muted);"><i class="la la-map-marker" style="margin-right:6px; color:var(--color-primary);"></i> ${item.location}</p>
        </div>
        <div style="text-align:right;">
          <div style="font-family:var(--font-title); font-weight:700; color:var(--color-text-white);">${item.date}</div>
          <a href="${item.link}" class="btn btn-sm btn-secondary" style="padding:4px 10px; font-size:11px; margin-top:4px;">View Info</a>
        </div>
      </div>
    `).join('');
  }

  // Quick Registration Form Handler
  function setupQuickReg() {
    const form = document.getElementById('quick-reg-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('quick-name').value;
      const email = document.getElementById('quick-email').value;
      const type = document.getElementById('quick-type').value;

      if (!name || !email) {
        alert('Please fill out all required fields.');
        return;
      }

      // Redirect to full registration with parameters
      window.location.href = `membership.html?register=true&name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&type=${encodeURIComponent(type)}`;
    });
  }

  // Render scrolling marquee news updates
  function renderNewsTicker() {
    const tickerContainer = document.getElementById('homepage-news-ticker');
    if (!tickerContainer) return;

    const state = window.AAKA.StateManager;
    const news = state.getData('news') || [];

    if (news.length === 0) {
      tickerContainer.innerHTML = `<div class="news-ticker-track"><span style="color:var(--color-text-dim);">No recent updates or circular notices published.</span></div>`;
      return;
    }

    // Build items with icons and date tags
    const tickerItemsHTML = news.map(item => `
      <a href="news-media.html#news-${item.id}" class="news-ticker-item">
        <span class="news-ticker-bullet"><i class="la la-star"></i></span>
        <span>[${item.date}] [${item.category}] : ${item.title}</span>
      </a>
    `).join('');

    // Duplicate track to ensure seamless, infinite scroll looping
    tickerContainer.innerHTML = `<div class="news-ticker-track">${tickerItemsHTML}${tickerItemsHTML}</div>`;
  }

})();
