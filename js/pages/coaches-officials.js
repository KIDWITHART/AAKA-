// --- COACHES & OFFICIALS REGISTRY PAGE CONTROLLER ---
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    setupTabs();
    populateFilters();
    renderCoaches();
    renderReferees();

    // Event Listeners for Filters
    document.getElementById('search-coaches-input').addEventListener('input', renderCoaches);
    document.getElementById('filter-coaches-district').addEventListener('change', renderCoaches);

    document.getElementById('search-referees-input').addEventListener('input', renderReferees);
    document.getElementById('filter-referees-district').addEventListener('change', renderReferees);
  });

  // Tab switching logic
  function setupTabs() {
    const btnLeadership = document.getElementById('btn-tab-leadership');
    const btnCoaches = document.getElementById('btn-tab-coaches');
    const btnReferees = document.getElementById('btn-tab-referees');

    const tabLeadership = document.getElementById('tab-content-leadership');
    const tabCoaches = document.getElementById('tab-content-coaches');
    const tabReferees = document.getElementById('tab-content-referees');

    function deactivateAll() {
      btnLeadership.classList.remove('btn-primary');
      btnLeadership.classList.add('btn-secondary');
      btnCoaches.classList.remove('btn-primary');
      btnCoaches.classList.add('btn-secondary');
      btnReferees.classList.remove('btn-primary');
      btnReferees.classList.add('btn-secondary');

      tabLeadership.style.display = 'none';
      tabCoaches.style.display = 'none';
      tabReferees.style.display = 'none';
    }

    btnLeadership.addEventListener('click', function() {
      deactivateAll();
      btnLeadership.classList.add('btn-primary');
      btnLeadership.classList.remove('btn-secondary');
      tabLeadership.style.display = 'block';
    });

    btnCoaches.addEventListener('click', function() {
      deactivateAll();
      btnCoaches.classList.add('btn-primary');
      btnCoaches.classList.remove('btn-secondary');
      tabCoaches.style.display = 'block';
    });

    btnReferees.addEventListener('click', function() {
      deactivateAll();
      btnReferees.classList.add('btn-primary');
      btnReferees.classList.remove('btn-secondary');
      tabReferees.style.display = 'block';
    });
  }

  // Populate district filters based on state manager data
  function populateFilters() {
    const state = window.AAKA.StateManager;
    const districts = state.getData('districts') || [];

    // Collect all official districts sorted alphabetically
    const districtNames = [...new Set(districts.map(d => d.name))].sort();

    const coachSelect = document.getElementById('filter-coaches-district');
    const refereeSelect = document.getElementById('filter-referees-district');

    if (coachSelect) {
      districtNames.forEach(dist => {
        const opt = document.createElement('option');
        opt.value = dist;
        opt.innerText = dist;
        coachSelect.appendChild(opt);
      });
    }

    if (refereeSelect) {
      districtNames.forEach(dist => {
        const opt = document.createElement('option');
        opt.value = dist;
        opt.innerText = dist;
        refereeSelect.appendChild(opt);
      });
    }
  }

  // Render Certified Coaches list
  function renderCoaches() {
    const state = window.AAKA.StateManager;
    const coaches = state.getData('coaches') || [];
    const tbody = document.getElementById('coaches-tbody');
    if (!tbody) return;

    const query = document.getElementById('search-coaches-input').value.toLowerCase().trim();
    const districtFilter = document.getElementById('filter-coaches-district').value;

    // Filter coaches
    const filtered = coaches.filter(c => {
      const matchQuery = c.name.toLowerCase().includes(query) || 
                         c.belt.toLowerCase().includes(query) || 
                         c.club.toLowerCase().includes(query) ||
                         c.level.toLowerCase().includes(query);
      const matchDistrict = !districtFilter || c.district === districtFilter;
      return matchQuery && matchDistrict;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="color:var(--color-text-dim);">No certified coaches found matching the search criteria.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(c => `
      <tr>
        <td><span style="font-family:monospace;">${c.id}</span></td>
        <td><strong>${c.name}</strong></td>
        <td>${c.belt}</td>
        <td>${c.district}</td>
        <td>${c.club}</td>
        <td><span class="badge badge-info">${c.level}</span></td>
      </tr>
    `).join('');
  }

  // Render Technical Referees list
  function renderReferees() {
    const state = window.AAKA.StateManager;
    const referees = state.getData('referees') || [];
    const tbody = document.getElementById('referees-tbody');
    if (!tbody) return;

    const query = document.getElementById('search-referees-input').value.toLowerCase().trim();
    const districtFilter = document.getElementById('filter-referees-district').value;

    // Filter referees
    const filtered = referees.filter(r => {
      const matchQuery = r.name.toLowerCase().includes(query) || 
                         r.belt.toLowerCase().includes(query) || 
                         r.rank.toLowerCase().includes(query);
      const matchDistrict = !districtFilter || r.district === districtFilter;
      return matchQuery && matchDistrict;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="text-center" style="color:var(--color-text-dim);">No accredited referees found matching the search criteria.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(r => `
      <tr>
        <td><span style="font-family:monospace;">${r.id}</span></td>
        <td><strong>${r.name}</strong></td>
        <td>${r.belt}</td>
        <td>${r.district}</td>
        <td><span class="badge badge-gold">${r.rank}</span></td>
      </tr>
    `).join('');
  }
})();
