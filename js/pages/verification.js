// --- VERIFICATION CENTER CONTROLLER ---
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('verification-page-indicator')) {
      setupSearch();
    }
  });

  function setupSearch() {
    const searchBtn = document.getElementById('btn-verify-search');
    const searchInput = document.getElementById('verification-query');
    const resultBox = document.getElementById('verification-result-box');

    if (!searchBtn || !searchInput) return;

    const performSearch = () => {
      const query = searchInput.value.trim().toUpperCase();
      if (!query) {
        alert('Please enter a valid Registration ID, Certificate Number, or License ID.');
        return;
      }

      const state = window.AAKA.StateManager;
      let record = null;
      let type = '';

      // 1. Search Certificates Table
      const certs = state.getData('certificates') || [];
      record = certs.find(c => c.id === query || c.number === query);
      if (record) {
        type = 'Certificate';
        renderCertificateModal(record.holderName, record.type, record.number, record.date, record.id);
        return;
      }

      // 2. Search Athletes Table (e.g. AAKA-ATH-001)
      const athletes = state.getData('athletes') || [];
      record = athletes.find(a => a.id === query);
      if (record) {
        type = 'Athlete';
        if (record.status !== 'Active') {
          showPendingRecord(record, 'Athlete Member');
        } else {
          renderCertificateModal(record.name, 'Registered Athlete Member', record.id, record.dob, record.id);
        }
        return;
      }

      // 3. Search Coaches Table (e.g. AAKA-COA-201)
      const coaches = state.getData('coaches') || [];
      record = coaches.find(c => c.id === query);
      if (record) {
        type = 'Coach';
        renderCertificateModal(record.name, record.license + ` (${record.qualification})`, record.id, record.renewDate, record.id);
        return;
      }

      // 4. Search Referees Table (e.g. AAKA-REF-301)
      const referees = state.getData('referees') || [];
      record = referees.find(r => r.id === query);
      if (record) {
        type = 'Referee';
        renderCertificateModal(record.name, 'Official Licensed Referee - ' + record.license, record.id, record.renewDate, record.id);
        return;
      }

      // 5. Search Clubs Table (e.g. AAKA-CLU-401)
      const clubs = state.getData('clubs') || [];
      record = clubs.find(c => c.id === query);
      if (record) {
        type = 'Club';
        renderCertificateModal(record.chiefInstructor, `Affiliated Club Leader - ${record.name}`, record.id, '2026-12-31', record.id);
        return;
      }

      // Search failed
      resultBox.innerHTML = `
        <div class="glass-card" style="border-color: var(--color-danger); text-align:center; padding:30px;">
          <i class="la la-exclamation-triangle" style="font-size:36px; color:var(--color-danger); margin-bottom:12px;"></i>
          <h3>Credential Record Not Found</h3>
          <p style="font-size:14px; color:var(--color-text-muted); margin-top:8px;">
            The registration or license key <strong>"${query}"</strong> is not active or verified in the state database. Please check spelling or contact the secretariat.
          </p>
        </div>
      `;
    };

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') performSearch();
    });
  }

  function showPendingRecord(record, roleTitle) {
    const resultBox = document.getElementById('verification-result-box');
    resultBox.innerHTML = `
      <div class="glass-card" style="border-color: var(--color-warning); text-align:center; padding:30px;">
        <i class="la la-clock" style="font-size:36px; color:var(--color-warning); margin-bottom:12px;"></i>
        <h3>Registration Pending Approval</h3>
        <p style="font-size:14px; color:var(--color-text-muted); margin-top:8px;">
          Record found for <strong>${record.name}</strong> (${roleTitle}), but is currently awaiting administrator validation.
        </p>
      </div>
    `;
  }

  // Inject and render a printable digital certificate overlay modal
  function renderCertificateModal(recipient, certTitle, certNo, date, verifyId) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.id = 'certificate-render-modal';

    modal.innerHTML = `
      <div class="modal-content-cert">
        <button class="cert-close-btn" id="btn-cert-close"><i class="la la-times"></i></button>
        <div class="cert-watermark">A A K A</div>
        
        <div class="cert-header">
          <div class="cert-logo-container">A</div>
          <h2>ALL ASSAM KARATE ASSOCIATION</h2>
          <h3>Recognized by Sports Authority of Assam & Olympic Association</h3>
        </div>
        
        <div class="cert-title">Certificate of Accreditation</div>
        
        <div class="cert-body">
          <p>This is to officially verify and certify that</p>
          <div class="cert-recipient">${recipient}</div>
          <p>has been registered and accredited by the Technical Board as a verified</p>
          <p class="cert-highlight" style="font-size: 18px; margin: 10px 0;">${certTitle}</p>
          <p>under the jurisdiction and bylaws of the All Assam Karate Association.</p>
        </div>
        
        <div class="cert-footer">
          <div class="cert-meta-info">
            <div>License No: <span>${certNo}</span></div>
            <div>Issue Date: <span>${date}</span></div>
            <div>Verification: <span style="color:var(--color-success);">SECURE VERIFIED</span></div>
            <div style="font-size:8px; opacity:0.6; font-family:monospace; margin-top:4px;">ID: ${verifyId}</div>
          </div>
          
          <div class="cert-seal">
            Official<br>AAKA Seal<br>Assam
          </div>
          
          <div class="cert-signatures">
            <div class="cert-signature-box">
              <div class="cert-sig-drawing">Diganta Kalita</div>
              <div>President</div>
            </div>
            <div class="cert-signature-box">
              <div class="cert-sig-drawing">H. K. Das</div>
              <div>General Secretary</div>
            </div>
          </div>
        </div>

        <div class="cert-actions">
          <button id="btn-cert-print" class="btn btn-primary"><i class="la la-print"></i> Print Official Copy</button>
          <button id="btn-cert-dismiss" class="btn btn-secondary">Close Window</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Event Wire
    const dismiss = () => modal.remove();
    document.getElementById('btn-cert-close').addEventListener('click', dismiss);
    document.getElementById('btn-cert-dismiss').addEventListener('click', dismiss);
    document.getElementById('btn-cert-print').addEventListener('click', () => {
      window.print();
    });
  }

})();
