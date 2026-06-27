// --- TOURNAMENTS PAGE CONTROLLER ---
(function() {
  let liveUpdateInterval = null;

  document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('tournaments-page-indicator')) {
      renderTournaments();
      startLiveSimulator();
      
      // Re-render when state changes (e.g., from admin panel or live score updates)
      window.addEventListener('aakaStateChanged', renderTournaments);
    }
  });

  // Clean up interval on page unload
  window.addEventListener('beforeunload', () => {
    if (liveUpdateInterval) clearInterval(liveUpdateInterval);
  });

  function renderTournaments() {
    const state = window.AAKA.StateManager;
    const tournaments = state.getData('tournaments') || [];

    // Filter divisions
    const upcoming = tournaments.filter(t => t.status === 'Upcoming');
    const live = tournaments.filter(t => t.status === 'Live');
    const past = tournaments.filter(t => t.status === 'Past');

    renderUpcoming(upcoming);
    renderLive(live[0]); // Renders first live tournament
    renderPast(past);
  }

  function renderUpcoming(list) {
    const container = document.getElementById('upcoming-tournaments-list');
    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `<div class="text-center" style="color:var(--color-text-dim); padding:20px;">No upcoming tournaments scheduled.</div>`;
      return;
    }

    container.innerHTML = list.map(t => `
      <div class="glass-card" style="margin-bottom: 20px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:16px;">
          <div>
            <span class="badge badge-success" style="margin-bottom:8px;">Registration Open</span>
            <h3 style="font-size:20px; margin-bottom:8px;">${t.title}</h3>
            <p style="font-size:14px; color:var(--color-text-muted); margin-bottom:6px;"><i class="la la-calendar-days" style="margin-right:8px; color:var(--color-primary);"></i> ${t.date} &bull; <i class="la la-map-marker" style="margin-right:6px; color:var(--color-primary);"></i> ${t.location}</p>
            <p style="font-size:14px; color:var(--color-text-muted);">${t.description}</p>
          </div>
          <div>
            <button onclick="registerForTournament('${t.id}')" class="btn btn-primary">Register Athlete</button>
          </div>
        </div>
        <div style="margin-top:15px; border-top:1px solid rgba(255,255,255,0.03); padding-top:12px;">
          <strong style="font-size:13px; color:var(--color-text-muted); text-transform:uppercase;">Categories:</strong>
          <div style="display:flex; gap:10px; margin-top:8px; flex-wrap:wrap;">
            ${t.categories.map(c => `<span class="badge badge-info">${c}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderLive(tourney) {
    const container = document.getElementById('live-tournament-container');
    if (!container) return;

    if (!tourney) {
      container.innerHTML = `
        <div class="glass-card text-center" style="padding:40px; color:var(--color-text-muted);">
          <i class="la la-broadcast-tower" style="font-size:40px; color:var(--color-text-dim); margin-bottom:15px;"></i>
          <h3>No Live Tournament Underway</h3>
          <p style="font-size:14px; margin-top:8px;">Check the upcoming schedule below for the next live broadcast.</p>
        </div>
      `;
      return;
    }

    // Renders the bracket and matches log
    const bracket = tourney.bracket;
    const matchesList = bracket.matches;
    const liveMatch = matchesList.find(m => m.status === 'Live');
    const completedMatches = matchesList.filter(m => m.status === 'Completed');
    const upcomingMatches = [bracket.finals];

    // Check match scores and determine display class
    const match1Winner = matchesList[0].competitor1.winner ? 'winner' : (matchesList[0].competitor2.winner ? '' : '');
    const match1Comp1Class = matchesList[0].competitor1.winner ? 'winner' : '';
    const match1Comp2Class = matchesList[0].competitor2.winner ? 'winner' : '';

    const match2Comp1Class = matchesList[1].competitor1.winner ? 'winner' : '';
    const match2Comp2Class = matchesList[1].competitor2.winner ? 'winner' : '';

    const finalsComp1Class = bracket.finals.competitor1.winner ? 'winner' : '';
    const finalsComp2Class = bracket.finals.competitor2.winner ? 'winner' : '';

    let liveMatchHtml = '';
    if (liveMatch) {
      liveMatchHtml = `
        <div class="glass-card" style="border-color: var(--color-danger); background: rgba(255, 118, 117, 0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
            <span class="badge badge-danger" style="animation: pulse 1.5s infinite;"><i class="la la-bullseye" style="margin-right:6px;"></i> Arena Live Match</span>
            <span style="font-size:12px; color:var(--color-text-muted); font-weight:600;">Tatami 1 - Kumite Senior Male</span>
          </div>
          
          <div style="display:flex; justify-content:space-around; align-items:center; margin:20px 0;">
            <div style="text-align:center; width:40%;">
              <div style="font-size:18px; font-weight:700;">${liveMatch.competitor1.name}</div>
              <div style="font-size:12px; color:var(--color-text-muted);">${liveMatch.competitor1.club}</div>
            </div>
            
            <div style="display:flex; align-items:center; gap:20px;">
              <span style="font-family:var(--font-title); font-size:40px; font-weight:800; color:var(--color-primary);">${liveMatch.competitor1.score}</span>
              <span style="font-size:16px; color:var(--color-text-dim); font-weight:600;">VS</span>
              <span style="font-family:var(--font-title); font-size:40px; font-weight:800; color:var(--color-secondary);">${liveMatch.competitor2.score}</span>
            </div>
            
            <div style="text-align:center; width:40%;">
              <div style="font-size:18px; font-weight:700;">${liveMatch.competitor2.name}</div>
              <div style="font-size:12px; color:var(--color-text-muted);">${liveMatch.competitor2.club}</div>
            </div>
          </div>

          <div style="border-top:1px solid var(--color-glass-border); padding-top:12px;">
            <h4 style="font-size:12px; color:var(--color-text-muted); text-transform:uppercase; margin-bottom:8px;">Live Score Feed</h4>
            <div style="display:flex; flex-direction:column-reverse; gap:6px; max-height:100px; overflow-y:auto; font-size:13px;">
              ${(liveMatch.scoresLog || []).map(log => `
                <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.02); padding-bottom:4px;">
                  <span style="color:var(--color-text-muted); font-family:monospace;">[${log.time}]</span>
                  <span style="font-weight:600;">${log.event}</span>
                  <span style="color: ${log.player === 1 ? 'var(--color-primary)' : 'var(--color-secondary)'}; font-weight:700;">
                    ${log.player === 1 ? liveMatch.competitor1.name : liveMatch.competitor2.name}
                  </span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      liveMatchHtml = `
        <div class="glass-card text-center" style="padding:20px; color:var(--color-text-muted);">
          No active match in progression. Check brackets below.
        </div>
      `;
    }

    container.innerHTML = `
      <div style="margin-bottom: 30px;">
        <h2 style="font-size:24px; margin-bottom:12px;">${tourney.title}</h2>
        <p style="font-size:14px; color:var(--color-text-muted);"><i class="la la-map-marker" style="color:var(--color-primary); margin-right:6px;"></i> ${tourney.location} &bull; Live Stream</p>
      </div>

      <div class="grid-2" style="margin-bottom:40px;">
        <div>
          <h3 style="font-size:18px; margin-bottom:16px; display:flex; align-items:center; gap:8px;"><i class="la la-tachometer-alt" style="color:var(--color-primary);"></i> Real-time Feed</h3>
          ${liveMatchHtml}
        </div>
        
        <div>
          <h3 style="font-size:18px; margin-bottom:16px; display:flex; align-items:center; gap:8px;"><i class="la la-trophy" style="color:var(--color-secondary);"></i> Medal Standing</h3>
          <div class="table-wrapper">
            <table class="table-custom">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>District Unit</th>
                  <th style="color:var(--color-secondary);">Gold</th>
                  <th style="color:#b5c0d0;">Silver</th>
                  <th style="color:#cd7f32;">Bronze</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td><strong>Kamrup Metro</strong></td>
                  <td>12</td>
                  <td>8</td>
                  <td>10</td>
                  <td><strong>30</strong></td>
                </tr>
                <tr>
                  <td>2</td>
                  <td><strong>Jorhat</strong></td>
                  <td>6</td>
                  <td>4</td>
                  <td>5</td>
                  <td><strong>15</strong></td>
                </tr>
                <tr>
                  <td>3</td>
                  <td><strong>Dibrugarh</strong></td>
                  <td>4</td>
                  <td>5</td>
                  <td>6</td>
                  <td><strong>15</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Bracket visualizer -->
      <div>
        <h3 style="font-size:18px; margin-bottom:20px; text-align:center;"><i class="la la-sitemap" style="color:var(--color-primary); margin-right:8px;"></i> Interactive Tournament Tree Bracket</h3>
        <div class="tournament-bracket-container">
          <div class="bracket">
            
            <!-- Semi Finals -->
            <div class="bracket-round">
              <div class="bracket-round-title">Semi-Finals</div>
              
              <!-- Match 1 -->
              <div class="bracket-match">
                <div class="bracket-competitor ${match1Comp1Class}">
                  <span class="competitor-name">${matchesList[0].competitor1.name}</span>
                  <span class="competitor-score">${matchesList[0].competitor1.score}</span>
                </div>
                <div class="bracket-competitor ${match1Comp2Class}">
                  <span class="competitor-name">${matchesList[0].competitor2.name}</span>
                  <span class="competitor-score">${matchesList[0].competitor2.score}</span>
                </div>
              </div>
              
              <!-- Match 2 -->
              <div class="bracket-match" style="margin-top: 40px;">
                <div class="bracket-competitor ${match2Comp1Class}">
                  <span class="competitor-name">${matchesList[1].competitor1.name}</span>
                  <span class="competitor-score">${matchesList[1].competitor1.score}</span>
                </div>
                <div class="bracket-competitor ${match2Comp2Class}">
                  <span class="competitor-name">${matchesList[1].competitor2.name}</span>
                  <span class="competitor-score">${matchesList[1].competitor2.score}</span>
                </div>
              </div>
            </div>
            
            <!-- Finals -->
            <div class="bracket-round">
              <div class="bracket-round-title">Championship Finals</div>
              <div class="bracket-match">
                <div class="bracket-competitor ${finalsComp1Class}">
                  <span class="competitor-name">${bracket.finals.competitor1.name || 'TBD (Winner Match 1)'}</span>
                  <span class="competitor-score">${bracket.finals.competitor1.score}</span>
                </div>
                <div class="bracket-competitor ${finalsComp2Class}">
                  <span class="competitor-name">${bracket.finals.competitor2.name || 'TBD (Winner Match 2)'}</span>
                  <span class="competitor-score">${bracket.finals.competitor2.score}</span>
                </div>
              </div>
            </div>

            <!-- Winner Champion -->
            <div class="bracket-round" style="justify-content:center;">
              <div class="bracket-round-title" style="color:var(--color-secondary);">Champion</div>
              <div class="glass-card text-center" style="padding:15px; border-color:var(--color-secondary); width:200px;">
                <i class="la la-crown" style="color:var(--color-secondary); font-size:24px; margin-bottom:8px;"></i>
                <div style="font-weight:700; font-size:14px;" id="bracket-champion-name">
                  ${bracket.finals.competitor1.winner ? bracket.finals.competitor1.name : (bracket.finals.competitor2.winner ? bracket.finals.competitor2.name : 'Waiting...')}
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    `;
  }

  function renderPast(list) {
    const container = document.getElementById('past-tournaments-list');
    if (!container) return;

    container.innerHTML = list.map(t => `
      <div class="glass-card" style="margin-bottom: 20px;">
        <h3 style="font-size:18px; margin-bottom:8px; display:flex; align-items:center; gap:8px;">
          <i class="la la-circle-check" style="color:var(--color-text-dim);"></i> ${t.title}
        </h3>
        <p style="font-size:13px; color:var(--color-text-dim); margin-bottom:12px;"><i class="la la-calendar" style="margin-right:6px;"></i> ${t.date} &bull; ${t.location}</p>
        
        <div class="table-wrapper">
          <table class="table-custom">
            <thead>
              <tr>
                <th>Category Division</th>
                <th style="color:var(--color-secondary);"><i class="la la-medal"></i> Gold</th>
                <th style="color:#b5c0d0;"><i class="la la-medal"></i> Silver</th>
                <th style="color:#cd7f32;"><i class="la la-medal"></i> Bronze</th>
              </tr>
            </thead>
            <tbody>
              ${t.results.map(r => `
                <tr>
                  <td><strong>${r.category}</strong></td>
                  <td>${r.gold}</td>
                  <td>${r.silver}</td>
                  <td>${r.bronze}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `).join('');
  }

  // Auto score simulation for the Live Tournament
  function startLiveSimulator() {
    const state = window.AAKA.StateManager;
    
    // Check if there is a live tournament running
    const liveTourney = state.getData('tournaments').find(t => t.status === 'Live');
    if (!liveTourney) return;

    liveUpdateInterval = setInterval(() => {
      const freshTourney = state.getData('tournaments').find(t => t.status === 'Live');
      const liveMatch = freshTourney.bracket.matches.find(m => m.status === 'Live');
      
      if (liveMatch) {
        let sc1 = parseInt(liveMatch.competitor1.score) || 0;
        let sc2 = parseInt(liveMatch.competitor2.score) || 0;

        if (sc1 < 8 && sc2 < 8 && (sc1 + sc2) < 12) {
          // Increment score randomly
          if (Math.random() > 0.5) sc1 += Math.random() > 0.6 ? 3 : 1;
          else sc2 += Math.random() > 0.6 ? 3 : 1;
          state.updateTournamentMatch(liveMatch.matchId, sc1, sc2, false);
        } else {
          // Conclude the live match
          state.updateTournamentMatch(liveMatch.matchId, sc1, sc2, true);
          
          // Wait 6 seconds and then set Match 3 (Finals) as LIVE to continue!
          setTimeout(() => {
            const currentT = state.getData('tournaments').find(t => t.status === 'Live');
            if (currentT && currentT.bracket.finals.status === 'Upcoming' && currentT.bracket.finals.competitor1.name && currentT.bracket.finals.competitor2.name) {
              // Convert finals to live!
              currentT.bracket.matches.push({
                matchId: 3,
                competitor1: currentT.bracket.finals.competitor1,
                competitor2: currentT.bracket.finals.competitor2,
                status: 'Live',
                scoresLog: []
              });
              currentT.bracket.finals.status = 'Live';
              state.saveState();
            }
          }, 6000);
        }
      } else {
        // Check if finals are running
        const finals = freshTourney.bracket.finals;
        if (finals && finals.status === 'Live') {
          // Find the active final match item in matches array (matchId 3)
          const finalMatch = freshTourney.bracket.matches.find(m => m.matchId === 3);
          if (finalMatch) {
            let sc1 = parseInt(finalMatch.competitor1.score) || 0;
            let sc2 = parseInt(finalMatch.competitor2.score) || 0;

            if (sc1 < 8 && sc2 < 8 && (sc1 + sc2) < 14) {
              if (Math.random() > 0.5) sc1 += Math.random() > 0.7 ? 3 : 1;
              else sc2 += Math.random() > 0.7 ? 3 : 1;
              state.updateTournamentMatch(3, sc1, sc2, false);
            } else {
              // Final match finished, crown champion!
              state.updateTournamentMatch(3, sc1, sc2, true);
              finals.status = 'Completed';
              if (sc1 > sc2) {
                finals.competitor1.winner = true;
                finals.competitor2.winner = false;
              } else {
                finals.competitor2.winner = true;
                finals.competitor1.winner = false;
              }
              state.saveState();
            }
          }
        }
      }
    }, 5000); // simulation runs every 5 seconds
  }

})();

function registerForTournament(tourneyId) {
  const user = window.AAKA.StateManager.getCurrentUser();
  if (!user || user.role !== 'Athlete') {
    alert('Please log in as an Athlete to register for this tournament.');
    window.location.href = 'login.html';
  } else {
    // Athlete is logged in
    alert(`Success! Athlete ${user.name} has been registered for the championship tournament.`);
  }
}
