// --- ADMIN DASHBOARD PANEL CONTROLLER ---
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('admin-page-indicator')) {
      checkAdminAccess();
      setupTabs();
      renderStats();
      renderUsers();
      renderClubs();
      renderAdmissions();
      renderTournamentScores();
      renderFinanceList();
      renderInquiries();
      setupCMSForm();
      
      // Keep view synchronized with any local simulated updates
      window.addEventListener('aakaStateChanged', () => {
        renderStats();
        renderUsers();
        renderClubs();
        renderAdmissions();
        renderTournamentScores();
        renderFinanceList();
        renderInquiries();
      });
    }
  });

  // Verify user is authenticated as Admin
  function checkAdminAccess() {
    const state = window.AAKA.StateManager;
    const user = state.getCurrentUser();
    if (!user || user.role !== 'Super Admin') {
      alert('Unauthorized! Admin dashboard requires Super Admin credentials.');
      window.location.href = 'login.html';
    }
  }

  // Switch sections dynamically using sidebar links
  function setupTabs() {
    const tabs = document.querySelectorAll('[data-admin-tab]');
    const sections = document.querySelectorAll('.admin-section');

    tabs.forEach(tab => {
      tab.addEventListener('click', function() {
        const target = this.getAttribute('data-admin-tab');

        tabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');

        sections.forEach(s => {
          if (s.id === `section-${target}`) {
            s.style.display = 'flex';
          } else {
            s.style.display = 'none';
          }
        });
      });
    });
  }

  // Display unified statistics counters
  function renderStats() {
    const state = window.AAKA.StateManager;
    const athletes = state.getData('athletes') || [];
    const coaches = state.getData('coaches') || [];
    const referees = state.getData('referees') || [];
    const clubs = state.getData('clubs') || [];
    const finance = state.getData('finance') || [];

    const activeCount = athletes.filter(a => a.status === 'Active').length;
    const pendingCount = athletes.filter(a => a.status === 'Pending').length;

    // Set counters
    if (document.getElementById('admin-stat-athletes')) {
      document.getElementById('admin-stat-athletes').innerText = `${activeCount} (${pendingCount} Pending)`;
    }
    if (document.getElementById('admin-stat-coaches')) {
      document.getElementById('admin-stat-coaches').innerText = coaches.length;
    }
    if (document.getElementById('admin-stat-referees')) {
      document.getElementById('admin-stat-referees').innerText = referees.length;
    }
    if (document.getElementById('admin-stat-clubs')) {
      document.getElementById('admin-stat-clubs').innerText = clubs.length;
    }

    // Revenue calculations
    const totalRev = finance.reduce((sum, item) => sum + item.amount, 0);
    if (document.getElementById('admin-stat-revenue')) {
      document.getElementById('admin-stat-revenue').innerText = `₹${totalRev}`;
    }
  }

  // Render table listings for user rosters & pending approvals
  function renderUsers() {
    const state = window.AAKA.StateManager;
    const athletes = state.getData('athletes') || [];
    const tbody = document.getElementById('admin-users-tbody');
    
    if (!tbody) return;

    if (athletes.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-center">No athletes registered.</td></tr>`;
      return;
    }

    tbody.innerHTML = athletes.map(athlete => {
      let actionBtn = '';
      if (athlete.status === 'Pending') {
        actionBtn = `
          <button onclick="approveAthlete('${athlete.id}')" class="btn btn-sm btn-primary" style="padding:4px 8px; font-size:11px;">
            <i class="la la-check"></i> Approve
          </button>
        `;
      } else {
        actionBtn = `
          <span style="color:var(--color-primary); font-size:12px; font-weight:600;"><i class="la la-circle-check"></i> Verified</span>
        `;
      }

      return `
        <tr>
          <td><span style="font-family:monospace;">${athlete.id}</span></td>
          <td><strong>${athlete.name}</strong></td>
          <td>${athlete.gender}</td>
          <td>${athlete.district}</td>
          <td>${athlete.belt}</td>
          <td>
            <span class="badge ${athlete.status === 'Active' ? 'badge-success' : 'badge-pending'}">${athlete.status}</span>
          </td>
          <td>${actionBtn}</td>
        </tr>
      `;
    }).join('');
  }

  // Live score modifiers for active matches
  function renderTournamentScores() {
    const state = window.AAKA.StateManager;
    const tournaments = state.getData('tournaments') || [];
    const liveTourney = tournaments.find(t => t.status === 'Live');
    const container = document.getElementById('admin-tournament-scoring-box');

    if (!container) return;

    if (!liveTourney) {
      container.innerHTML = `<div style="color:var(--color-text-dim);">No active tournament is marked as 'Live'. Go to CMS or Settings to activate.</div>`;
      return;
    }

    const liveMatch = liveTourney.bracket.matches.find(m => m.status === 'Live');
    if (!liveMatch) {
      // Check if finals are ready to go live
      const finals = liveTourney.bracket.finals;
      if (finals.status === 'Upcoming' && finals.competitor1.name && finals.competitor2.name) {
        container.innerHTML = `
          <div class="text-center" style="padding:20px;">
            <h4>Championship Finals Ready</h4>
            <p style="font-size:13px; color:var(--color-text-muted); margin-bottom:15px;">Both semi-finals are complete. Start the final match now.</p>
            <button onclick="startFinalMatch()" class="btn btn-primary">Start Live Finals</button>
          </div>
        `;
      } else {
        container.innerHTML = `<div style="color:var(--color-text-dim);">All matches are complete. Rerunning final simulation.</div>`;
      }
      return;
    }

    container.innerHTML = `
      <div style="border: 1px solid var(--color-glass-border); padding: 20px; border-radius: var(--border-radius-md); background: rgba(0,0,0,0.15);">
        <h4 style="margin-bottom:12px; text-transform:uppercase; color:var(--color-secondary); font-size:13px;">Live Competitor Score Pad</h4>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
          
          <!-- Competitor 1 -->
          <div style="text-align:center; width:40%;">
            <div style="font-weight:700; margin-bottom:6px;">${liveMatch.competitor1.name}</div>
            <div style="display:flex; justify-content:center; gap:6px;">
              <button onclick="adminAdjustScore(${liveMatch.matchId}, 1, 1)" class="btn btn-sm btn-secondary">+1</button>
              <button onclick="adminAdjustScore(${liveMatch.matchId}, 1, 3)" class="btn btn-sm btn-primary">+3</button>
            </div>
          </div>
          
          <div style="font-size:24px; font-weight:800; font-family:var(--font-title); color:var(--color-primary);">
            ${liveMatch.competitor1.score} : ${liveMatch.competitor2.score}
          </div>
          
          <!-- Competitor 2 -->
          <div style="text-align:center; width:40%;">
            <div style="font-weight:700; margin-bottom:6px;">${liveMatch.competitor2.name}</div>
            <div style="display:flex; justify-content:center; gap:6px;">
              <button onclick="adminAdjustScore(${liveMatch.matchId}, 2, 1)" class="btn btn-sm btn-secondary">+1</button>
              <button onclick="adminAdjustScore(${liveMatch.matchId}, 2, 3)" class="btn btn-sm btn-primary">+3</button>
            </div>
          </div>
          
        </div>
        
        <div style="display:flex; gap:10px; justify-content:center;">
          <button onclick="concludeLiveMatch(${liveMatch.matchId})" class="btn btn-sm btn-danger" style="width:100%;">
            Conclude Match & Advance Winner
          </button>
        </div>
      </div>
    `;
  }

  // Render unified financial logs
  function renderFinanceList() {
    const state = window.AAKA.StateManager;
    const finance = state.getData('finance') || [];
    const tbody = document.getElementById('admin-finance-tbody');

    if (!tbody) return;

    if (finance.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="text-center">No transactions recorded.</td></tr>`;
      return;
    }

    tbody.innerHTML = finance.slice().reverse().map(txn => `
      <tr>
        <td><span style="font-family:monospace;">${txn.id}</span></td>
        <td><strong>${txn.payer}</strong></td>
        <td>${txn.type}</td>
        <td>₹${txn.amount}</td>
        <td>${txn.date}</td>
        <td><span class="badge badge-success">${txn.status}</span></td>
      </tr>
    `).join('');
  }

  // Handle news creations
  function setupCMSForm() {
    const form = document.getElementById('admin-cms-news-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const state = window.AAKA.StateManager;

      const title = document.getElementById('cms-title').value;
      const category = document.getElementById('cms-category').value;
      const summary = document.getElementById('cms-summary').value;
      const content = document.getElementById('cms-content').value;

      if (!title || !summary || !content) {
        alert('Please fill out all news fields.');
        return;
      }

      state.addNews({
        title, category, summary, content
      });

      alert('Success! News publication added and updated on public feeds.');
      form.reset();
    });
  }

  function renderInquiries() {
      const state = window.AAKA.StateManager;
      const inquiries = state.getData('inquiries') || [];
      const tbody = document.getElementById('admin-inbox-tbody');
      
      if (!tbody) return;

      if (inquiries.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center" style="color:var(--color-text-dim);">No inquiry messages in inbox.</td></tr>`;
        return;
      }

      tbody.innerHTML = inquiries.map(inq => {
        return `
          <tr>
            <td><span style="font-family:monospace;">${inq.id}</span></td>
            <td><strong>${inq.name}</strong></td>
            <td><a href="mailto:${inq.email}">${inq.email}</a></td>
            <td><span style="color:var(--color-primary); font-weight:700;">${inq.subject}</span></td>
            <td><div style="max-width:260px; font-size:12px; white-space:pre-wrap; overflow-wrap:break-word;">${inq.message}</div></td>
            <td><span style="font-size:12px; color:var(--color-text-muted);">${inq.date}</span></td>
            <td>
              <button onclick="deleteInquiry('${inq.id}')" class="btn btn-sm btn-danger" style="padding:4px 8px; font-size:11px;">
                <i class="la la-trash-alt"></i> Delete
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }

    function renderClubs() {
      const state = window.AAKA.StateManager;
      const clubs = state.getData('clubs') || [];
      const tbody = document.getElementById('admin-clubs-tbody');
      if (!tbody) return;

      if (clubs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center" style="color:var(--color-text-dim);">No club dojos registered.</td></tr>`;
        return;
      }

      tbody.innerHTML = clubs.map(club => {
        let actionBtn = '';
        if (club.status === 'Pending') {
          actionBtn = `
            <button onclick="approveClub('${club.id}')" class="btn btn-sm btn-primary" style="padding:4px 8px; font-size:11px;">
              <i class="la la-check"></i> Approve
            </button>
          `;
        } else {
          actionBtn = `
            <span style="color:var(--color-brand-cyan); font-size:12px; font-weight:600;"><i class="la la-check-circle"></i> Verified</span>
          `;
        }

        return `
          <tr>
            <td><span style="font-family:monospace;">${club.id}</span></td>
            <td><strong>${club.name}</strong></td>
            <td>${club.chiefInstructor}</td>
            <td>${club.district}</td>
            <td><a href="mailto:${club.email}">${club.email}</a></td>
            <td><div style="max-width:220px; font-size:12px; white-space:pre-wrap;">${club.contact}</div></td>
            <td>
              <span class="badge ${club.status === 'Verified' ? 'badge-success' : 'badge-pending'}">${club.status}</span>
            </td>
            <td>${actionBtn}</td>
          </tr>
        `;
      }).join('');
    }

    function renderAdmissions() {
      const state = window.AAKA.StateManager;
      const admissions = state.getData('admissions') || [];
      const tbody = document.getElementById('admin-admissions-tbody');
      if (!tbody) return;

      if (admissions.length === 0) {
        tbody.innerHTML = `<tr><td colspan="10" class="text-center" style="color:var(--color-text-dim);">No student admission applications received.</td></tr>`;
        return;
      }

      tbody.innerHTML = admissions.map(adm => {
        let actionBtn = '';
        if (adm.status === 'Pending') {
          actionBtn = `
            <button onclick="contactStudent('${adm.id}')" class="btn btn-sm btn-primary" style="padding:4px 8px; font-size:11px;">
              <i class="la la-check"></i> Mark Contacted
            </button>
          `;
        } else {
          actionBtn = `
            <span style="color:var(--color-brand-cyan); font-size:12px; font-weight:600;"><i class="la la-check-circle"></i> Contacted</span>
          `;
        }

        return `
          <tr>
            <td><span style="font-family:monospace;">${adm.id}</span></td>
            <td><strong>${adm.name}</strong></td>
            <td>${adm.dob}</td>
            <td>${adm.guardian || '-'}</td>
            <td><span style="color:var(--color-primary); font-weight:700;">${adm.club}</span></td>
            <td>${adm.district}</td>
            <td><span style="font-size:12px;">${adm.batch}</span></td>
            <td>
              <div style="font-size:11px; line-height:1.3;">
                <div>${adm.phone}</div>
                <div><a href="mailto:${adm.email}">${adm.email}</a></div>
              </div>
            </td>
            <td>
              <span class="badge ${adm.status === 'Contacted' ? 'badge-success' : 'badge-pending'}">${adm.status}</span>
            </td>
            <td>${actionBtn}</td>
          </tr>
        `;
      }).join('');
    }

  })();

// Globalized functions for admin panel trigger buttons
function approveAthlete(athleteId) {
  const state = window.AAKA.StateManager;
  if (state.approveAthlete(athleteId)) {
    alert(`Member ${athleteId} approved. Official verification certificate generated.`);
  }
}

function adminAdjustScore(matchId, playerNo, points) {
  const state = window.AAKA.StateManager;
  const tourney = state.getData('tournaments').find(t => t.status === 'Live');
  const match = tourney.bracket.matches.find(m => m.matchId === matchId);
  
  if (match) {
    let sc1 = parseInt(match.competitor1.score) || 0;
    let sc2 = parseInt(match.competitor2.score) || 0;
    
    if (playerNo === 1) sc1 += points;
    else sc2 += points;

    state.updateTournamentMatch(matchId, sc1, sc2, false);
  }
}

function concludeLiveMatch(matchId) {
  const state = window.AAKA.StateManager;
  const tourney = state.getData('tournaments').find(t => t.status === 'Live');
  const match = tourney.bracket.matches.find(m => m.matchId === matchId);
  
  if (match) {
    let sc1 = parseInt(match.competitor1.score) || 0;
    let sc2 = parseInt(match.competitor2.score) || 0;
    
    if (sc1 === sc2) {
      alert('Scores are tied! Provide a tiebreaking point before concluding.');
      return;
    }

    state.updateTournamentMatch(matchId, sc1, sc2, true);
  }
}

function startFinalMatch() {
  const state = window.AAKA.StateManager;
  const tourney = state.getData('tournaments').find(t => t.status === 'Live');
  
  if (tourney && tourney.bracket.finals.status === 'Upcoming') {
    // Add match 3 to live array
    tourney.bracket.matches.push({
      matchId: 3,
      competitor1: tourney.bracket.finals.competitor1,
      competitor2: tourney.bracket.finals.competitor2,
      status: 'Live',
      scoresLog: []
    });
    tourney.bracket.finals.status = 'Live';
    state.saveState();
  }
}

function deleteInquiry(inquiryId) {
  const state = window.AAKA.StateManager;
  const inquiries = state.getData('inquiries') || [];
  const idx = inquiries.findIndex(i => i.id === inquiryId);
  if (idx !== -1) {
    inquiries.splice(idx, 1);
    state.saveState();
    alert(`Inquiry message ${inquiryId} has been deleted.`);
  }
}

function approveClub(clubId) {
  const state = window.AAKA.StateManager;
  if (state.approveClub(clubId)) {
    alert(`Club Dojo ${clubId} approved successfully! It will now show up on student registration forms.`);
  }
}

function contactStudent(admissionId) {
  const state = window.AAKA.StateManager;
  const admissions = state.getData('admissions') || [];
  const adm = admissions.find(a => a.id === admissionId);
  if (adm) {
    adm.status = 'Contacted';
    state.saveState();
    alert(`Student ${adm.name} marked as contacted. Admissions representative updated.`);
  }
}
