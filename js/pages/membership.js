// --- MEMBERSHIP PAGE CONTROLLER ---
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('membership-page-indicator')) {
      checkUrlParams();
      setupRegistration();
      setupRenewal();
    }
  });

  // Check if redirected from Quick Registration
  function checkUrlParams() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('register') === 'true') {
      const name = params.get('name');
      const email = params.get('email');
      const type = params.get('type');

      // Scroll to registration form
      const regSection = document.getElementById('register');
      if (regSection) {
        regSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Pre-fill fields
      if (document.getElementById('reg-name')) document.getElementById('reg-name').value = name;
      if (document.getElementById('reg-email')) document.getElementById('reg-email').value = email;
      if (document.getElementById('reg-type')) document.getElementById('reg-type').value = type;
    }
  }

  // Handle Membership Registration Form
  function setupRegistration() {
    const form = document.getElementById('membership-reg-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const state = window.AAKA.StateManager;

      const name = document.getElementById('reg-name').value;
      const email = document.getElementById('reg-email').value;
      const phone = document.getElementById('reg-phone').value;
      const dob = document.getElementById('reg-dob').value;
      const gender = document.getElementById('reg-gender').value;
      const type = document.getElementById('reg-type').value;
      const district = document.getElementById('reg-district').value;
      const club = document.getElementById('reg-club').value;
      const belt = document.getElementById('reg-belt').value;

      if (!name || !email || !phone || !dob || !district) {
        alert('Please fill out all required fields.');
        return;
      }

      // Add to database based on registration type
      if (type === 'Athlete') {
        const newAthlete = state.addAthlete({
          name, email, phone, dob, gender, district, club, belt
        });

        showSuccessModal(newAthlete);
      } else {
        // Coach, Referee, Club, District
        // For simplicity, add a transaction and register alert
        state.addTransaction({
          payer: name,
          type: type + ' Registration',
          amount: type === 'Club' ? 2500 : type === 'District Association' ? 5000 : 1000,
          method: 'UPI'
        });
        alert(`Success! Your ${type} registration request has been submitted for approval.\nAn email confirmation has been sent to ${email}.`);
        form.reset();
      }
    });
  }

  // Show a gorgeous popup modal with the athlete details and a virtual card download
  function showSuccessModal(athlete) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.id = 'success-reg-modal';
    
    modal.innerHTML = `
      <div class="glass-card" style="width:90%; max-width:500px; text-align:center; padding:35px; border:1px solid var(--color-primary);">
        <div style="font-size: 50px; color: var(--color-primary); margin-bottom: 15px;"><i class="la la-circle-check"></i></div>
        <h2 style="margin-bottom: 10px;">Registration Successful!</h2>
        <p style="font-size:14px; color:var(--color-text-muted); margin-bottom: 25px;">Your registration ID is <span style="font-family:monospace; color:#fff; font-weight:700;">${athlete.id}</span>. Your membership card is ready to download below.</p>
        
        <div style="display:flex; justify-content:center; margin-bottom:25px;">
          <!-- Card Render -->
          <div class="virtual-card" id="reg-virtual-card">
            <div class="card-header">
              <div class="card-logo">
                <div class="card-logo-icon">A</div>
                <div class="card-logo-text">
                  <h3>AAKA</h3>
                  <span>Assam Karate</span>
                </div>
              </div>
              <div class="card-chip"></div>
            </div>
            
            <div class="card-body">
              <div class="card-photo">🥋</div>
              <div class="card-details">
                <div class="card-name">${athlete.name}</div>
                <div class="card-meta">Belt: <span>${athlete.belt}</span> &bull; Dist: <span>${athlete.district}</span></div>
              </div>
              
              <!-- FUT Stats Matrix -->
              <div class="card-fut-stats">
                <div class="fut-stat-box">
                  <span class="fut-stat-val">${athlete.belt.includes('2nd') ? '2nd' : (athlete.belt.includes('3rd') ? '3rd' : '1st')}</span>
                  <span class="fut-stat-lbl">DAN</span>
                </div>
                <div class="fut-stat-box">
                  <span class="fut-stat-val">90</span>
                  <span class="fut-stat-lbl">KAT</span>
                </div>
                <div class="fut-stat-box">
                  <span class="fut-stat-val">88</span>
                  <span class="fut-stat-lbl">KUM</span>
                </div>
                <div class="fut-stat-box">
                  <span class="fut-stat-val">89</span>
                  <span class="fut-stat-lbl">SPD</span>
                </div>
                <div class="fut-stat-box">
                  <span class="fut-stat-val">91</span>
                  <span class="fut-stat-lbl">PWR</span>
                </div>
                <div class="fut-stat-box">
                  <span class="fut-stat-val">1.2K</span>
                  <span class="fut-stat-lbl">PTS</span>
                </div>
              </div>
            </div>
            
            <div class="card-footer">
              <div class="card-id">${athlete.id}</div>
              <div class="card-qr-box">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${athlete.id}" alt="QR" onerror="this.src='https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${athlete.id}'">
              </div>
            </div>
          </div>
        </div>

        <div style="display:flex; gap:12px; justify-content:center;">
          <button id="download-card-png" class="btn btn-primary"><i class="la la-download"></i> Download ID Card</button>
          <button id="close-success-modal" class="btn btn-secondary">Close</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Wire Card Download Canvas Generator
    document.getElementById('download-card-png').addEventListener('click', function() {
      generateCanvasDownload(athlete);
    });

    document.getElementById('close-success-modal').addEventListener('click', function() {
      modal.remove();
      const regForm = document.getElementById('membership-reg-form');
      if (regForm) regForm.reset();
    });
  }

  // Draw the virtual card on a canvas element and trigger a download trigger
  function generateCanvasDownload(athlete) {
    const canvas = document.createElement('canvas');
    canvas.width = 760;
    canvas.height = 440;
    const ctx = canvas.getContext('2d');

    // Background (Pure White)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 760, 440);

    // Deep World Cup Navy Header Band
    ctx.fillStyle = '#23207C';
    ctx.fillRect(10, 10, 740, 100);

    // FIFA Yellow Divider Stripe
    ctx.fillStyle = '#FDDB00';
    ctx.fillRect(10, 110, 740, 6);

    // Border (Sleek Slate Gray)
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 740, 420);

    // Decorative Text Background
    ctx.font = '800 130px Outfit';
    ctx.fillStyle = 'rgba(35, 32, 124, 0.015)';
    ctx.fillText('AAKA', 340, 370);

    // Logo Circle & Letter removed to load official logo image asynchronously

    // Logo Text Title (White in Navy Header)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 22px Outfit';
    ctx.fillText('ALL ASSAM KARATE ASSOCIATION', 110, 58);
    ctx.fillStyle = '#00B5ED';
    ctx.font = '700 11px Inter';
    ctx.fillText('OFFICIAL ACCREDITATION BADGE', 110, 78);

    // Card Chip (FIFA Orange/Yellow Gradient)
    const chipGrd = ctx.createLinearGradient(600, 40, 660, 88);
    chipGrd.addColorStop(0, '#F08C01');
    chipGrd.addColorStop(1, '#FDDB00');
    ctx.fillStyle = chipGrd;
    ctx.fillRect(600, 36, 60, 48);

    // Athlete Avatar Placeholder Box
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(40, 150, 128, 128);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 150, 128, 128);
    // Draw Unicode Karate Emoji
    ctx.font = '50px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('🥋', 104, 230);

    // Details Text (Navy/Gray)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#23207C';
    ctx.font = '800 32px Outfit';
    ctx.fillText(athlete.name, 190, 185);

    ctx.font = '700 16px Inter';
    ctx.fillStyle = '#64748b';
    ctx.fillText('Accreditation Type:', 190, 220);
    ctx.fillText('Accredited Grade:', 190, 250);
    ctx.fillText('District Unit:', 190, 280);

    ctx.fillStyle = '#00B5ED';
    ctx.font = '700 16px Inter';
    ctx.fillText('Accredited Athlete', 360, 220);
    ctx.fillText(athlete.belt, 360, 250);
    ctx.fillText(athlete.district, 360, 280);

    // Divider Line
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, 330);
    ctx.lineTo(720, 330);
    ctx.stroke();

    // Footer Card ID
    ctx.fillStyle = '#23207C';
    ctx.font = '700 24px monospace';
    ctx.fillText(athlete.id, 40, 380);

    // Draw Logo and QR Code on Canvas
    const logoImg = new Image();
    logoImg.crossOrigin = 'anonymous';
    logoImg.onload = function() {
      // Draw official AAKA Logo
      ctx.drawImage(logoImg, 44, 36, 48, 48);

      // Now load and draw the QR code
      const qrImg = new Image();
      qrImg.crossOrigin = 'anonymous';
      qrImg.onload = function() {
        ctx.drawImage(qrImg, 630, 335, 90, 90);
        triggerDownload();
      };
      qrImg.onerror = function() {
        ctx.fillStyle = '#000';
        ctx.fillRect(630, 335, 90, 90);
        triggerDownload();
      };
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=90x90&data=${athlete.id}`;
    };
    logoImg.onerror = function() {
      // Fallback: Draw circle 'A'
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(68, 60, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '800 24px Outfit';
      ctx.fillStyle = '#23207C';
      ctx.textAlign = 'center';
      ctx.fillText('A', 68, 68);

      // Now load and draw the QR code
      const qrImg = new Image();
      qrImg.crossOrigin = 'anonymous';
      qrImg.onload = function() {
        ctx.drawImage(qrImg, 630, 335, 90, 90);
        triggerDownload();
      };
      qrImg.onerror = function() {
        ctx.fillStyle = '#000';
        ctx.fillRect(630, 335, 90, 90);
        triggerDownload();
      };
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=90x90&data=${athlete.id}`;
    };
    logoImg.src = 'AAKA LOGO.png';

    function triggerDownload() {
      const link = document.createElement('a');
      link.download = `${athlete.name.replace(/\s+/g, '_')}_AAKA_ID.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  }

  // Membership Renewal Form Handler
  function setupRenewal() {
    const form = document.getElementById('membership-renew-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const state = window.AAKA.StateManager;

      const memberId = document.getElementById('renew-id').value;
      const years = document.getElementById('renew-years').value;

      if (!memberId) {
        alert('Please enter your Membership ID.');
        return;
      }

      // Check if athlete exists in state
      const athletes = state.getData('athletes') || [];
      const athlete = athletes.find(a => a.id === memberId);

      if (!athlete) {
        alert('Membership ID not found. Please register or verify the ID.');
        return;
      }

      const cost = years * 500;
      state.addTransaction({
        payer: athlete.name,
        type: 'Membership Renewal',
        amount: cost,
        method: 'UPI'
      });

      alert(`Success! Renewal transaction processed for ${athlete.name}.\nExpiry date has been extended by ${years} year(s).`);
      form.reset();
    });
  }

})();
