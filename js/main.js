// --- GLOBAL LAYOUT & COORDINATION SHELL ---
(function() {
  // Inject splash screen immediately as script executes
  initSplashScreen();

  document.addEventListener('DOMContentLoaded', function() {
    initPageSpecificTheme();
    initBackgroundParticles();
    initGlobalLayout();
    initWhatsAppWidget();
    initCallWidget();
    window.addEventListener('aakaStateChanged', updateHeaderAuth);
  });

  // Prepend and animate fullscreen splash screen
  function initSplashScreen() {
    const path = window.location.pathname;
    const pageName = path.split('/').pop() || 'index.html';
    
    // Only show splash screen on home page and portal/login screens
    const allowedPages = [
      'index.html',
      '',
      'login.html',
      'admin.html',
      'athlete-portal.html',
      'coach-portal.html',
      'referee-portal.html',
      'club-management.html'
    ];

    if (!allowedPages.includes(pageName)) {
      return; // Skip injection for general info pages to speed up sub-browsing
    }

    const splash = document.createElement('div');
    splash.id = 'site-splash-screen';
    splash.innerHTML = `
      <div class="splash-logo-container">
        <img src="AAKA LOGO.png" alt="AAKA Logo" class="splash-logo">
        <div class="splash-title">All Assam Karate Association</div>
        <div class="splash-loader-line"></div>
      </div>
    `;
    document.body.prepend(splash);

    let dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      setTimeout(() => {
        splash.classList.add('fade-out');
        setTimeout(() => {
          splash.remove();
        }, 400);
      }, 600); // 600ms ambient display time
    }

    // Dismiss as soon as window assets (images, stylesheets) are fully loaded
    window.addEventListener('load', dismiss);
    
    // Safety guard: force dismiss after 1.4 seconds in case of slow resources
    setTimeout(dismiss, 1400);
  }

  // Set page-specific body class for background styling
  function initPageSpecificTheme() {
    const path = window.location.pathname;
    const pageName = path.split('/').pop() || 'index.html';
    let bodyClass = 'page-home';

    if (pageName === 'index.html' || pageName === '') {
      bodyClass = 'page-home';
    } else if (pageName === 'about.html') {
      bodyClass = 'page-about';
    } else if (pageName === 'membership.html' || pageName === 'accreditation-apply.html' || pageName === 'apply-club.html' || pageName === 'join-dojo.html' || pageName === 'rate-club.html') {
      bodyClass = 'page-membership';
    } else if (pageName === 'tournaments.html' || pageName === 'events.html' || pageName === 'rankings.html' || pageName === 'belt-examination.html' || pageName === 'awards.html' || pageName === 'coaches-officials.html' || pageName === 'hall-of-fame.html') {
      bodyClass = 'page-competitions';
    } else if (pageName === 'news-media.html' || pageName === 'downloads.html' || pageName === 'resources.html' || pageName === 'faq.html' || pageName === 'sponsors.html') {
      bodyClass = 'page-resources';
    } else if (pageName === 'contact.html' || pageName === 'donate.html') {
      bodyClass = 'page-contact';
    } else if (pageName === 'athlete-portal.html' || pageName === 'coach-portal.html' || pageName === 'referee-portal.html' || pageName === 'admin.html' || pageName === 'login.html' || pageName === 'club-management.html') {
      bodyClass = 'page-portal';
    }

    document.body.className = bodyClass;
  }

  // Background Interactive Node-Garden (Lines and Dots) Particle Engine
  function initBackgroundParticles() {
    const canvas = document.createElement('canvas');
    canvas.id = 'bg-particle-canvas';
    canvas.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100vh; z-index:1; pointer-events:none;';
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;

    // Fetch primary accent color dynamically from CSS variables
    function getThemeColor() {
      return getComputedStyle(document.body).getPropertyValue('--color-primary').trim() || '#00B5ED';
    }

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    }

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.3; // Very slow, ambient movement
        this.vy = (Math.random() - 0.5) * 0.3;
        this.radius = Math.random() * 1.5 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce on boundaries
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = getThemeColor();
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      const density = Math.floor((canvas.width * canvas.height) / 22000); // Responsive density
      const maxCount = Math.min(density, 60); // Cap at 60 particles max to preserve resources
      for (let i = 0; i < maxCount; i++) {
        particles.push(new Particle());
      }
    }

    function drawLines() {
      const themeColor = getThemeColor();
      // Parse hex color to rgb so we can apply custom opacity
      let rgb = '0, 181, 237'; // Fallback
      if (themeColor.startsWith('#')) {
        const hex = themeColor.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        rgb = `${r}, ${g}, ${b}`;
      }

      const maxDist = 160; // Increased to make crossing lines longer
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.12; // Soft ambient opacity
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        // Removed p.draw() to eliminate the dots entirely
      });

      drawLines();
      animationFrameId = requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();
  }

  // Inject Header and Footer HTML dynamically
  function initGlobalLayout() {
    const headerContainer = document.getElementById('site-header');
    const footerContainer = document.getElementById('site-footer');

    // Get current filename to highlight active nav link
    const path = window.location.pathname;
    const pageName = path.split('/').pop() || 'index.html';

    if (headerContainer) {
      const state = window.AAKA.StateManager;
      const currentUser = state.getCurrentUser();
      
      let authBtn = '';
      if (currentUser) {
        let dashUrl = 'login.html';
        if (currentUser.role === 'Super Admin') dashUrl = 'admin.html';
        else if (currentUser.role === 'Athlete') dashUrl = 'athlete-portal.html';
        else if (currentUser.role === 'Coach') dashUrl = 'coach-portal.html';
        else if (currentUser.role === 'Referee') dashUrl = 'referee-portal.html';
        else if (currentUser.role === 'Club Admin') dashUrl = 'club-management.html';
        else if (currentUser.role === 'District Admin') dashUrl = 'district-association.html';

        authBtn = `
          <a href="${dashUrl}" class="btn btn-sm btn-primary">
            <i class="la la-tachometer-alt"></i> Dashboard
          </a>
          <button id="logout-trigger" class="btn btn-sm btn-secondary">
            <i class="la la-sign-out-alt"></i> Logout
          </button>
        `;
      } else {
        authBtn = `
          <a href="login.html" class="btn btn-sm btn-primary">
            <i class="la la-user-lock"></i> Portal Login
          </a>
        `;
      }

      headerContainer.innerHTML = `
        <div class="container header-container">
          <a href="index.html" class="logo-link">
            <img src="AAKA LOGO.png" alt="AAKA Logo" style="height: 38px; width: auto; object-fit: contain;">
            <div class="logo-text">
              <h1>AAKA</h1>
              <span>All Assam Karate Association</span>
            </div>
          </a>
          
          <nav class="nav-menu" id="nav-menu">
            <div class="nav-item">
              <a href="index.html" class="nav-link ${pageName === 'index.html' ? 'active' : ''}">Home</a>
            </div>
            
            <div class="nav-item">
              <a href="about.html" class="nav-link ${pageName === 'about.html' || pageName === 'coaches-officials.html' ? 'active' : ''}">About Us <i class="la la-angle-down" style="font-size: 8px; opacity:0.8;"></i></a>
              <div class="nav-dropdown">
                <a href="about.html#history" class="dropdown-link">History & Vision</a>
                <a href="about.html#leadership" class="dropdown-link">Leadership & Committees</a>
                <a href="coaches-officials.html" class="dropdown-link">Coaches & Officials</a>
                <a href="about.html#districts" class="dropdown-link">District Associations</a>
                <a href="about.html#clubs" class="dropdown-link">Affiliated Clubs</a>
                <a href="about.html#accreditation" class="dropdown-link">Federation Recognition</a>
                <a href="hall-of-fame.html" class="dropdown-link">Hall of Fame & Legacy</a>
              </div>
            </div>

            <div class="nav-item">
              <a href="membership.html" class="nav-link ${pageName === 'membership.html' || pageName === 'accreditation-apply.html' || pageName === 'apply-club.html' || pageName === 'join-dojo.html' || pageName === 'rate-club.html' ? 'active' : ''}">Membership <i class="la la-angle-down" style="font-size: 8px; opacity:0.8;"></i></a>
              <div class="nav-dropdown">
                <a href="membership.html#benefits" class="dropdown-link">Benefits & Types</a>
                <a href="accreditation-apply.html" class="dropdown-link">Apply for Accreditation</a>
                <a href="apply-club.html" class="dropdown-link">Apply for Dojo Affiliation</a>
                <a href="join-dojo.html" class="dropdown-link">Get Dojo Admission</a>
                <a href="rate-club.html" class="dropdown-link">Rate Your Dojo Club</a>
                <a href="membership.html#renew" class="dropdown-link">Membership Renewal</a>
                <a href="verification-center.html" class="dropdown-link">Verification Center</a>
              </div>
            </div>

            <div class="nav-item">
              <a href="tournaments.html" class="nav-link ${pageName === 'tournaments.html' || pageName === 'events.html' || pageName === 'belt-examination.html' || pageName === 'rankings.html' || pageName === 'awards.html' ? 'active' : ''}">Competitions <i class="la la-angle-down" style="font-size: 8px; opacity:0.8;"></i></a>
              <div class="nav-dropdown">
                <a href="tournaments.html" class="dropdown-link">Brackets & Scores</a>
                <a href="events.html" class="dropdown-link">Event Calendar</a>
                <a href="belt-examination.html" class="dropdown-link">Belt Examinations</a>
                <a href="rankings.html" class="dropdown-link">Accredited Rankings</a>
                <a href="awards.html" class="dropdown-link">Awards & Medals</a>
              </div>
            </div>

            <div class="nav-item">
              <a href="news-media.html" class="nav-link ${pageName === 'news-media.html' || pageName === 'downloads.html' || pageName === 'resources.html' || pageName === 'faq.html' ? 'active' : ''}">Resources <i class="la la-angle-down" style="font-size: 8px; opacity:0.8;"></i></a>
              <div class="nav-dropdown">
                <a href="news-media.html" class="dropdown-link">Latest News & Notices</a>
                <a href="downloads.html" class="dropdown-link">Downloads Center</a>
                <a href="resources.html" class="dropdown-link">Rules & Kata Library</a>
                <a href="faq.html" class="dropdown-link">FAQs</a>
                <a href="sponsors.html" class="dropdown-link">Sponsors & Partners</a>
              </div>
            </div>

            <div class="nav-item">
              <a href="contact.html" class="nav-link ${pageName === 'contact.html' || pageName === 'donate.html' ? 'active' : ''}">Contact <i class="la la-angle-down" style="font-size: 8px; opacity:0.8;"></i></a>
              <div class="nav-dropdown">
                <a href="contact.html" class="dropdown-link">Inquiry Desk</a>
                <a href="donate.html" class="dropdown-link">Donate & Support</a>
              </div>
            </div>
          </nav>

          <div class="nav-actions">
            <!-- Header Search Bar -->
            <div class="header-search-bar">
              <i class="la la-search" style="font-size:11px; color:rgba(255,255,255,0.5);"></i>
              <input type="text" class="header-search-input" placeholder="Search..." onkeydown="if(event.key==='Enter') { handleHeaderSearch(this.value); }">
            </div>

            <div class="auth-box-header" id="header-auth-box">
              ${authBtn}
            </div>
            <div class="btn-menu-toggle" id="menu-toggle-btn">
              <i class="la la-bars"></i>
            </div>
          </div>
        </div>
      `;

      // Wire Mobile Hamburger Toggle
      const mobileBtn = document.getElementById('menu-toggle-btn');
      const navMenu = document.getElementById('nav-menu');
      if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', function() {
          navMenu.classList.toggle('active');
          const isOpened = navMenu.classList.contains('active');
          mobileBtn.innerHTML = isOpened ? '<i class="la la-times"></i>' : '<i class="la la-bars"></i>';
        });
      }

      // Same-page smooth scroll & dropdown auto-close
      document.querySelectorAll('.dropdown-link, .nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
          const href = this.getAttribute('href');
          if (href && href.includes('#')) {
            const parts = href.split('#');
            const pagePath = parts[0];
            const targetId = parts[1];
            
            const currentPathName = window.location.pathname.split('/').pop() || 'index.html';
            const targetPageName = pagePath || 'index.html';
            
            if (currentPathName === targetPageName || (currentPathName === 'index.html' && targetPageName === '')) {
              const targetEl = document.getElementById(targetId);
              if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Close mobile menu if open
                if (navMenu) {
                  navMenu.classList.remove('active');
                  if (mobileBtn) mobileBtn.innerHTML = '<i class="la la-bars"></i>';
                }
                
                // Auto-close dropdown (desktop)
                const dropdown = this.closest('.nav-dropdown');
                if (dropdown) {
                  dropdown.style.opacity = '0';
                  dropdown.style.visibility = 'hidden';
                  setTimeout(() => {
                    dropdown.style.opacity = '';
                    dropdown.style.visibility = '';
                  }, 500);
                }
              }
            }
          }
        });
      });

      // Wire Logout Trigger
      wireLogoutButton();

      // Shrink Header on Scroll
      window.addEventListener('scroll', function() {
        if (window.scrollY > 40) {
          headerContainer.classList.add('header-scrolled');
        } else {
          headerContainer.classList.remove('header-scrolled');
        }
      });
    }

    if (footerContainer) {
      footerContainer.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col footer-about">
              <a href="index.html" class="logo-link">
                <img src="AAKA LOGO.png" alt="AAKA Logo" style="height: 36px; width: auto; object-fit: contain;">
                <div class="logo-text">
                  <h1 style="font-size: 16px;">AAKA</h1>
                  <span style="font-size: 8px;">All Assam Karate Association</span>
                </div>
              </a>
              <p>Governing body of Karate sports in Assam, dedicated to cultivating martial arts values, athlete development, and promoting state representations at national and world levels.</p>
              <div class="footer-socials">
                <a href="#" class="social-icon" title="Facebook"><i class="lab la-facebook-f"></i></a>
                <a href="#" class="social-icon" title="Instagram"><i class="lab la-instagram"></i></a>
                <a href="#" class="social-icon" title="YouTube"><i class="lab la-youtube"></i></a>
                <a href="#" class="social-icon" title="X (Twitter)"><i class="lab la-twitter"></i></a>
                <a href="#" class="social-icon" title="LinkedIn"><i class="lab la-linkedin-in"></i></a>
              </div>
              <div style="margin-top: 22px; display:flex; align-items:center; gap:16px;">
                <div style="text-align:left;">
                  <span style="font-size: 10px; text-transform: uppercase; color: var(--color-text-dim); display:block; margin-bottom: 12px; font-weight:700; letter-spacing:0.05em;">Affiliated & Recognized By</span>
                  <div style="display:flex; align-items:center; gap:16px;">
                    <!-- KAG Logo Frame -->
                    <div style="background: rgba(255,255,255,0.05); padding: 8px; border-radius: 10px; display:inline-flex; align-items:center; justify-content:center; width: 75px; height: 75px; filter: drop-shadow(0 0 8px rgba(0,243,255,0.2)); border: 1px solid rgba(255,255,255,0.03);">
                      <img src="KAG.png" alt="KAG Logo" style="max-height: 100%; max-width: 100%; object-fit: contain;">
                    </div>
                    <!-- Assam Olympic Logo Frame -->
                    <div style="background: rgba(255,255,255,0.05); padding: 8px; border-radius: 10px; display:inline-flex; align-items:center; justify-content:center; width: 75px; height: 75px; filter: drop-shadow(0 0 8px rgba(0,243,255,0.2)); border: 1px solid rgba(255,255,255,0.03);">
                      <img src="assam olympic.png" alt="Assam Olympic Logo" style="max-height: 100%; max-width: 100%; object-fit: contain;">
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="footer-col">
              <h3>Quick Links</h3>
              <ul class="footer-links">
                <li><a href="about.html">About AAKA</a></li>
                <li><a href="membership.html">Membership Portal</a></li>
                <li><a href="tournaments.html">Championships</a></li>
                <li><a href="events.html">Events & Seminars</a></li>
                <li><a href="news-media.html">News & circulars</a></li>
                <li><a href="downloads.html">Downloads Center</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>
            
            <div class="footer-col">
              <h3>Member Services</h3>
              <ul class="footer-links">
                <li><a href="membership.html#register">Online Registration</a></li>
                <li><a href="membership.html#renew">Renew Membership</a></li>
                <li><a href="verification-center.html">Verify Certificate</a></li>
                <li><a href="verification-center.html">Verify Membership</a></li>
                <li><a href="tournaments.html">Tournament Registration</a></li>
              </ul>
            </div>
            
            <div class="footer-col">
              <h3>Contact Information</h3>
              <div class="footer-contact-info">
                <p><i class="la la-map-marker"></i> AAKA Bhawan, Near Nehru Stadium, B. Baruah Road, Guwahati, Assam - 781007</p>
                <p><i class="la la-envelope"></i> info@allassamkarate.org</p>
                <p><i class="la la-phone"></i> +91 361 246 8899</p>
                <p><i class="la la-clock"></i> Office Hours: 10:00 AM - 5:00 PM (Mon-Sat)</p>
              </div>
            </div>
          </div>
          
          <div class="footer-bottom">
            <p>&copy; 2026 All Assam Karate Association (AAKA). All Rights Reserved.</p>
            <div class="footer-legal-links">
              <a href="resources.html#constitution">Constitution</a>
              <a href="faq.html">FAQ</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
            </div>
          </div>
        </div>
      `;
    }
  }

  function wireLogoutButton() {
    const logoutBtn = document.getElementById('logout-trigger');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.AAKA.StateManager.logout();
        alert('You have successfully logged out.');
        window.location.href = 'index.html';
      });
    }
  }

  function updateHeaderAuth() {
    const authBox = document.getElementById('header-auth-box');
    if (authBox) {
      const state = window.AAKA.StateManager;
      const currentUser = state.getCurrentUser();
      if (currentUser) {
        let dashUrl = 'login.html';
        if (currentUser.role === 'Super Admin') dashUrl = 'admin.html';
        else if (currentUser.role === 'Athlete') dashUrl = 'athlete-portal.html';
        else if (currentUser.role === 'Coach') dashUrl = 'coach-portal.html';
        else if (currentUser.role === 'Referee') dashUrl = 'referee-portal.html';
        else if (currentUser.role === 'Club Admin') dashUrl = 'club-management.html';
        else if (currentUser.role === 'District Admin') dashUrl = 'district-association.html';

        authBox.innerHTML = `
          <a href="${dashUrl}" class="btn btn-sm btn-primary">
            <i class="la la-tachometer-alt"></i> Dashboard
          </a>
          <button id="logout-trigger" class="btn btn-sm btn-secondary">
            <i class="la la-sign-out-alt"></i> Logout
          </button>
        `;
      } else {
        authBox.innerHTML = `
          <a href="login.html" class="btn btn-sm btn-primary">
            <i class="la la-user-lock"></i> Portal Login
          </a>
        `;
      }
      wireLogoutButton();
    }
  }

  // Global Header Search router
  window.handleHeaderSearch = function(query) {
    if (!query) return;
    const q = query.toLowerCase().trim();
    
    // Redirect to verification center if search looks like a Certificate ID or Athlete ID
    if (q.includes('cert') || q.includes('ath') || q.includes('aaka') || /\d/.test(q)) {
      window.location.href = `verification-center.html?search=${encodeURIComponent(query)}`;
      return;
    }
    
    // Redirect to news/media if searching news
    if (q.includes('news') || q.includes('notice') || q.includes('championship') || q.includes('event')) {
      window.location.href = `news-media.html?search=${encodeURIComponent(query)}`;
      return;
    }

    // Redirect to Rankings if searching belt or athletes
    if (q.includes('belt') || q.includes('black') || q.includes('dan') || q.includes('ranking') || q.includes('points')) {
      window.location.href = `rankings.html?search=${encodeURIComponent(query)}`;
      return;
    }

    // Default search action
    window.location.href = `about.html?search=${encodeURIComponent(query)}`;
  };

  // Floating WhatsApp Chat Support Widget
  function initWhatsAppWidget() {
    const waWidget = document.createElement('div');
    waWidget.id = 'whatsapp-widget';
    waWidget.innerHTML = `
      <div class="wa-button" id="wa-button" title="Chat on WhatsApp">
        <i class="lab la-whatsapp"></i>
      </div>
      <div class="wa-popup" id="wa-popup">
        <div class="wa-popup-header">
          <div class="wa-avatar">
            <i class="lab la-whatsapp"></i>
          </div>
          <div class="wa-header-info">
            <h4>AAKA Helpdesk</h4>
            <span>Typically replies within an hour</span>
          </div>
          <button class="wa-close-btn" id="wa-close-btn">&times;</button>
        </div>
        <div class="wa-popup-body">
          <p>Hello! Welcome to the All Assam Karate Association Helpdesk. How can we assist you today?</p>
        </div>
        <div class="wa-popup-footer">
          <a href="https://wa.me/913612468899?text=Hello%20AAKA%20Helpdesk%2C%20I%20have%20an%20inquiry%20regarding..." target="_blank" class="wa-chat-btn">
            <i class="lab la-whatsapp"></i> Start Chat
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(waWidget);

    const btn = document.getElementById('wa-button');
    const popup = document.getElementById('wa-popup');
    const closeBtn = document.getElementById('wa-close-btn');

    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      
      // Close Call popup if open to prevent overlaps
      const callPopup = document.getElementById('call-popup');
      if (callPopup) callPopup.classList.remove('active');

      popup.classList.toggle('active');
    });

    closeBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      popup.classList.remove('active');
    });

    // Close popup when clicking anywhere outside
    document.addEventListener('click', function(e) {
      if (!popup.contains(e.target) && !btn.contains(e.target)) {
        popup.classList.remove('active');
      }
    });
  }

  // Floating Voice Call Support Widget
  function initCallWidget() {
    const callWidget = document.createElement('div');
    callWidget.id = 'call-widget';
    callWidget.innerHTML = `
      <div class="call-button" id="call-button" title="Call voice Helpline">
        <i class="la la-phone"></i>
      </div>
      <div class="call-popup" id="call-popup">
        <div class="call-popup-header">
          <div class="call-avatar">
            <i class="la la-phone-volume"></i>
          </div>
          <div class="call-header-info">
            <h4>AAKA Voice Helpline</h4>
            <span>Mon-Sat: 10:00 AM - 5:00 PM</span>
          </div>
          <button class="call-close-btn" id="call-close-btn">&times;</button>
        </div>
        <div class="call-popup-body">
          <p>Would you like to dial our official voice helpline directly? Carrier rates may apply.</p>
          <div style="font-weight: 700; margin-top: 10px; font-size: 14px; color: var(--color-brand-yellow); text-align: center;">
            +91 361 246 8899
          </div>
        </div>
        <div class="call-popup-footer">
          <a href="tel:+913612468899" class="call-action-btn">
            <i class="la la-phone"></i> Call Now
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(callWidget);

    const btn = document.getElementById('call-button');
    const popup = document.getElementById('call-popup');
    const closeBtn = document.getElementById('call-close-btn');

    btn.addEventListener('click', function(e) {
      e.stopPropagation();

      // Close WhatsApp popup if open to prevent overlaps
      const waPopup = document.getElementById('wa-popup');
      if (waPopup) waPopup.classList.remove('active');

      popup.classList.toggle('active');
    });

    closeBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      popup.classList.remove('active');
    });

    // Close popup when clicking anywhere outside
    document.addEventListener('click', function(e) {
      if (!popup.contains(e.target) && !btn.contains(e.target)) {
        popup.classList.remove('active');
      }
    });
  }

})();
