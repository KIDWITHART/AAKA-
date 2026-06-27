# All Assam Karate Association (AAKA) - Official Federation Portal

A premium, state-of-the-art web portal built for the **All Assam Karate Association (AAKA)**. This digital ecosystem facilitates student enrollments, club dojo affiliations, technical grade verifications, and real-time tournament operations.

---

## 🌟 Key Features

1. **Brand Aesthetics (Glow & Neon style)**:
   - High-contrast, glassmorphic dark theme styled in **Neon Blue**, **Neon Green**, and **Neon Yellow** for visual appeal.
   - Global typography powered by the **Poppins** typeface.
   - Interactive crossing line canvas particles engine (ambient background node garden).

2. **Dojo Club Management & Enrollment**:
   - **Admission Portal**: Dedicated student admission pipeline (`join-dojo.html`) featuring a custom scrollable date picker and dynamic district selectors.
   - **Dojo Affiliation Form**: Dedicated page for dojos to apply for state-level affiliation (`apply-club.html`) with transaction record triggers.

3. **Public Registries & directories**:
   - Searchable, district-filterable public list of **Certified Coaches** and **Accredited Referees** (`coaches-officials.html`).
   - Integrated **Dojo Rating System** (`rate-club.html`) where athletes log in with their registered AAKA ID to rate dojo instruction quality. Average ratings reflect dynamically in the Dojo registries.

4. **Dynamic News Updates & Tickers**:
   - Seamless, infinite **Vertical Scrolling News Ticker** on the homepage to display circulars, grading notices, and federation declarations.
   - Centralized news catalog with tags and read-more anchors.

5. **Integrated Helpline Chat widgets**:
   - Stacking floating help widgets (WhatsApp support chat card and direct Voice Helpline dialer).
   - Smart coordination to close overlapping widgets automatically.

6. **Admin Dashboard Control**:
   - Super Admin management dashboard (`admin.html`) featuring athlete registries, tournament scoring console overrides, inquiry message inbox, security audit trails, and approvals lists for pending clubs or student admissions.

---

## 🛠️ Technology Stack

- **Frontend**: Semantic HTML5, Vanilla CSS3 (custom variable design systems), and ES6+ Vanilla JavaScript.
- **Iconography**: Line Awesome outline vector line icons.
- **Database & State**: LocalStorage-driven centralized database wrapper (`state.js`) facilitating cross-tab state mutations and transaction logs.
- **Animations**: CSS hardware-accelerated translations (`translate3d`), hardware keyframes, and HTML5 Canvas API.

---

## 📂 Folder Structure

```
├── AAKA LOGO.png               # Official AAKA Logo
├── KAG.png                     # Karate Association of Guwahati Logo
├── assam olympic.png           # Assam Olympic Association Logo
├── index.html                  # Homepage (includes vertical news ticker)
├── about.html                  # About Us, History, & Leadership structure
├── membership.html             # Online general registrations & renewals
├── accreditation-apply.html    # Member technical accreditation form
├── apply-club.html             # Dojo club affiliation request form
├── join-dojo.html              # Dojo student enrollment application form
├── coaches-officials.html      # Public searchable registry
├── rate-club.html              # Athlete rating form for Dojo clubs
├── verification-center.html    # ID & Certificate verification engine
├── admin.html                  # Admin Dashboard interface
├── css/
│   └── style.css               # Central stylesheet (Variables, animations)
└── js/
    ├── state.js                # LocalStorage Database Management Wrapper
    ├── main.js                 # Global Header/Footer & canvas particles engine
    └── pages/
        ├── admin.js            # Admin Dashboard logic
        ├── coaches-officials.js# Searchable tables & tabs switcher
        ├── home.js             # Homepage stats counter & vertical ticker loader
        └── membership.js       # Athlete ID Card canvas generation engine
```

---

## 🚀 Running Locally

To run the application locally without browser CORS restrictions for local JSON/modules:

1. Clone this repository to your local system.
2. Spin up a local static server in the project folder:
   ```bash
   # Using Node's http-server
   npx http-server -p 8000 -c-1
   
   # Or using Python 3
   python -m http.server 8000
   ```
3. Open [http://localhost:8000](http://localhost:8000) in your web browser.

---

## 🔐 Administrative Credentials

To access the Super Admin Dashboard (`admin.html`):
- **Username**: `admin`
- **Password**: `password` (any password input)
