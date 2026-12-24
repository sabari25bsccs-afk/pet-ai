// ============================================================
// Pet & Animal Care — Main App Logic (Clean & Readable Code)
// ============================================================
// This file controls:
//   - Switching between pages (Home, Guide, Symptoms, Vets, Kit, Download)
//   - Searching emergency guides and choosing Dog / Cat steps
//   - Step checklists and built-in countdown timers
//   - Saving vets and calling the nearest vet with one tap
//   - Offline Service Worker & PWA install support
// ============================================================

'use strict';

// Load our emergency data and step SVG illustrations
const APP_DATA = window.PET_CARE_DATA;
const STEP_IMAGES = window.STEP_SVGS;

// Names used to save data inside the browser's localStorage
const STORAGE_KEYS = {
  savedVets: 'pac_saved_vets_v1',
  country: 'pac_region_v1',
  firstAidKit: 'pac_kit_checked_v1',
  completedSteps: 'pac_steps_done_v1'
};

// Grab important HTML elements once
const mainContent = document.getElementById('appMain');
const statusPill = document.getElementById('offlineStatus');
const toastBox = document.getElementById('toast');

let hideToastTimer = null;

// ============================================================
// 1. App State (keeps track of what is currently on screen)
// ============================================================

const appState = {
  currentPage: 'home',         // 'home' | 'guide' | 'triage' | 'vets' | 'kit' | 'download'
  selectedGuideId: null,       // e.g. 'choking', 'snake-bite', 'heat-stroke', 'poisoning', 'wounds'
  searchText: '',              // text typed into the search bar
  selectedSpecies: 'all',      // home filter: 'all' | 'dog' | 'cat'
  guideSpeciesTab: {},         // remembers Dog vs Cat tab for each guide
  selectedCountry: loadSavedData(STORAGE_KEYS.country, 'IN'),
  savedVets: loadSavedData(STORAGE_KEYS.savedVets, []),
  checkedKitItems: loadSavedData(STORAGE_KEYS.firstAidKit, {}),
  completedSteps: loadSavedData(STORAGE_KEYS.completedSteps, {}),
  nearbyVets: [],              // results returned by GPS search
  nearbyStatus: 'idle',        // 'idle' | 'loading' | 'ready' | 'offline' | 'error'
  nearbyErrorMessage: '',
  installPromptEvent: null,    // saved browser "Install App" prompt
  offlineWorkerReady: false,
  activeTimers: {}             // stores running countdown timers
};

// ============================================================
// 2. Simple Helper Functions
// ============================================================

// Read saved JSON data from localStorage safely
function loadSavedData(key, defaultValue) {
  try {
    const rawText = localStorage.getItem(key);
    return rawText ? JSON.parse(rawText) : defaultValue;
  } catch (error) {
    return defaultValue;
  }
}

// Save JSON data to localStorage safely
function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Ignore if storage is full or blocked
  }
}

// Escape HTML characters so user input cannot break the page layout
function safeText(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Keep only numbers and '+' when creating a phone dial link (tel:)
function cleanPhoneNumber(phone) {
  return String(phone ?? '').replace(/[^+\d]/g, '');
}

// Show a small popup message near the top of the screen
function showMessage(message) {
  toastBox.textContent = message;
  toastBox.classList.add('show');
  clearTimeout(hideToastTimer);
  hideToastTimer = setTimeout(function () {
    toastBox.classList.remove('show');
  }, 2800);
}

// Play a gentle beep sound when an emergency timer hits 00:00
function playTimerBeep() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    const audioContext = new AudioContextClass();
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = 660;
    volume.gain.value = 0.08;

    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start();

    setTimeout(function () {
      oscillator.stop();
      audioContext.close();
    }, 350);
  } catch (error) {
    // Ignore if audio is blocked on the device
  }
}

// Return the user's primary saved vet (or the first saved vet, if any)
function getPrimaryVet() {
  const primary = appState.savedVets.find(function (vet) {
    return vet.primary === true;
  });
  return primary || appState.savedVets[0] || null;
}

// Update the green/amber "Online / Offline Ready" badge in the top bar
function updateOnlineStatusBadge() {
  const isOnline = navigator.onLine;
  const label = statusPill.querySelector('.status-text');

  statusPill.classList.toggle('offline', !isOnline);

  if (isOnline) {
    label.textContent = appState.offlineWorkerReady ? 'Offline Ready' : 'Online';
  } else {
    label.textContent = 'Offline Mode';
  }
}

// Check if the app is served over http:// or https:// (needed for Service Worker)
function isWebServerMode() {
  return location.protocol === 'http:' || location.protocol === 'https:';
}

// ============================================================
// 3. Offline Service Worker & PWA Install
// ============================================================

if ('serviceWorker' in navigator && isWebServerMode()) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js')
      .then(function () {
        appState.offlineWorkerReady = true;
        updateOnlineStatusBadge();
      })
      .catch(function () {
        updateOnlineStatusBadge();
      });
  });
}

window.addEventListener('online', function () {
  updateOnlineStatusBadge();
  showMessage('Back online — GPS vet lookup is available');
});

window.addEventListener('offline', function () {
  updateOnlineStatusBadge();
  showMessage('Offline mode active — all guides still work');
});

// Save the browser install prompt so our "Install App" button can trigger it
window.addEventListener('beforeinstallprompt', function (event) {
  event.preventDefault();
  appState.installPromptEvent = event;
  if (appState.currentPage === 'download') {
    renderPage();
  }
});

window.addEventListener('appinstalled', function () {
  appState.installPromptEvent = null;
  showMessage('Pet & Animal Care installed!');
  if (appState.currentPage === 'download') {
    renderPage();
  }
});

// ============================================================
// 4. Page Navigation (uses URL hashes like #/guide/choking)
// ============================================================

function readCurrentUrlHash() {
  const rawHash = (location.hash || '#/').replace(/^#\/?/, '');

  if (!rawHash) {
    return { page: 'home', guideId: null };
  }

  const parts = rawHash.split('/');
  if (parts[0] === 'guide' && parts[1]) {
    return { page: 'guide', guideId: parts[1] };
  }

  const knownPages = ['triage', 'vets', 'kit', 'download'];
  if (knownPages.includes(parts[0])) {
    return { page: parts[0], guideId: null };
  }

  return { page: 'home', guideId: null };
}

function goToPage(hashUrl) {
  if (location.hash === hashUrl) {
    handleUrlChange();
  } else {
    location.hash = hashUrl;
  }
}

function handleUrlChange() {
  const route = readCurrentUrlHash();
  appState.currentPage = route.page;
  appState.selectedGuideId = route.guideId;

  window.scrollTo({ top: 0, behavior: 'instant' });
  highlightActiveNavButton();
  renderPage();
}

function highlightActiveNavButton() {
  const buttons = document.querySelectorAll('.nav-item');
  buttons.forEach(function (button) {
    const targetRoute = button.getAttribute('data-route');
    const isHomeSection = targetRoute === 'home' && (appState.currentPage === 'home' || appState.currentPage === 'guide');
    const isActive = isHomeSection || targetRoute === appState.currentPage;
    button.classList.toggle('active', isActive);
  });
}

// ============================================================
// 5. One-Tap Emergency Calling & Countdown Timers
// ============================================================

function callPrimaryVet() {
  const vet = getPrimaryVet();
  if (vet && vet.phone) {
    showMessage('Dialing ' + vet.name + '...');
    window.location.href = 'tel:' + cleanPhoneNumber(vet.phone);
  } else {
    showMessage('Add your local vet below for one-tap calling');
    goToPage('#/vets');
  }
}

// Format seconds as MM:SS (for example, 180 -> "03:00")
function formatTimer(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
}

function getOrCreateTimer(timerKey, durationSeconds) {
  if (!appState.activeTimers[timerKey]) {
    appState.activeTimers[timerKey] = {
      remainingSeconds: durationSeconds,
      totalSeconds: durationSeconds,
      isRunning: false,
      intervalId: null
    };
  }
  return appState.activeTimers[timerKey];
}

function toggleTimer(timerKey, durationSeconds) {
  const timer = getOrCreateTimer(timerKey, durationSeconds);

  if (timer.isRunning) {
    clearInterval(timer.intervalId);
    timer.isRunning = false;
  } else {
    if (timer.remainingSeconds <= 0) {
      timer.remainingSeconds = durationSeconds;
    }
    timer.isRunning = true;
    timer.intervalId = setInterval(function () {
      timer.remainingSeconds -= 1;

      if (timer.remainingSeconds <= 0) {
        timer.remainingSeconds = 0;
        timer.isRunning = false;
        clearInterval(timer.intervalId);
        playTimerBeep();
        showMessage('Timer finished — check your pet now!');
      }

      updateTimerDisplay(timerKey, timer);
    }, 1000);
  }

  updateTimerDisplay(timerKey, timer);
}

function resetTimer(timerKey, durationSeconds) {
  const timer = getOrCreateTimer(timerKey, durationSeconds);
  clearInterval(timer.intervalId);
  timer.isRunning = false;
  timer.remainingSeconds = durationSeconds;
  updateTimerDisplay(timerKey, timer);
}

function updateTimerDisplay(timerKey, timer) {
  const readout = document.querySelector('[data-timer-readout="' + timerKey + '"]');
  const button = document.querySelector('[data-timer-toggle="' + timerKey + '"]');

  if (readout) {
    readout.textContent = formatTimer(timer.remainingSeconds);
  }

  if (button) {
    if (timer.isRunning) {
      button.textContent = 'Pause';
    } else if (timer.remainingSeconds === 0) {
      button.textContent = 'Restart';
    } else if (timer.remainingSeconds === timer.totalSeconds) {
      button.textContent = 'Start';
    } else {
      button.textContent = 'Resume';
    }
  }
}

// ============================================================
// 6. GPS Nearest Vet Finder (uses OpenStreetMap when online)
// ============================================================

function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const earthRadiusKm = 6371;
  const toRadians = function (degrees) {
    return degrees * Math.PI / 180;
  };

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function searchNearbyVets() {
  if (!navigator.onLine) {
    appState.nearbyStatus = 'offline';
    appState.nearbyErrorMessage = 'You are offline. Saved vets and poison helplines below work without internet.';
    renderPage();
    return;
  }

  if (!navigator.geolocation) {
    appState.nearbyStatus = 'error';
    appState.nearbyErrorMessage = 'Location services are not supported on this device. Use Google Maps or save your local vet below.';
    renderPage();
    return;
  }

  appState.nearbyStatus = 'loading';
  appState.nearbyErrorMessage = '';
  renderPage();

  navigator.geolocation.getCurrentPosition(
    async function (position) {
      const userLat = position.coords.latitude;
      const userLon = position.coords.longitude;
      const overpassQuery =
        '[out:json][timeout:12];(' +
        'node["amenity"="veterinary"](around:15000,' + userLat + ',' + userLon + ');' +
        'way["amenity"="veterinary"](around:15000,' + userLat + ',' + userLon + ');' +
        ');out center 15;';

      try {
        const response = await fetch('https://overpass-api.de/api/interpreter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
          body: 'data=' + encodeURIComponent(overpassQuery)
        });

        if (!response.ok) {
          throw new Error('Directory request failed');
        }

        const result = await response.json();
        const places = result.elements || [];

        appState.nearbyVets = places
          .map(function (place) {
            const tags = place.tags || {};
            const lat = place.lat ?? (place.center && place.center.lat);
            const lon = place.lon ?? (place.center && place.center.lon);
            const phone = tags.phone || tags['contact:phone'] || tags['contact:mobile'] || '';
            const address = [tags['addr:street'], tags['addr:housenumber'], tags['addr:city']]
              .filter(Boolean)
              .join(' ');

            return {
              name: tags.name || 'Veterinary Clinic',
              phone: phone,
              address: address || tags['addr:full'] || 'View directions in Maps',
              hours: tags.opening_hours || '',
              lat: lat,
              lon: lon,
              distanceKm: (lat && lon) ? calculateDistanceKm(userLat, userLon, lat, lon) : 999
            };
          })
          .sort(function (a, b) { return a.distanceKm - b.distanceKm; })
          .slice(0, 10);

        appState.nearbyStatus = 'ready';
        renderPage();
      } catch (error) {
        appState.nearbyStatus = 'error';
        appState.nearbyErrorMessage = 'Could not reach the clinic directory right now. Tap "Open Google Maps" below or call your saved vet.';
        renderPage();
      }
    },
    function () {
      appState.nearbyStatus = 'error';
      appState.nearbyErrorMessage = 'Location permission was denied. Allow location access or use Google Maps below.';
      renderPage();
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
  );
}

// ============================================================
// 7. Page Builders (return the HTML for each screen)
// ============================================================

// --- Page 1: Home / Emergency Guide Cards ---
function buildHomePageHtml() {
  const query = appState.searchText.trim().toLowerCase();

  // Filter guides by search text (title, summary, keywords, and toxins)
  const matchingGuides = APP_DATA.guides.filter(function (guide) {
    if (!query) return true;

    const toxinText = (guide.commonToxins || [])
      .map(function (toxin) { return toxin.name + ' ' + toxin.desc; })
      .join(' ');

    const searchableText = [
      guide.title,
      guide.summary,
      guide.warningBanner,
      (guide.keywords || []).join(' '),
      toxinText
    ].join(' ').toLowerCase();

    return searchableText.includes(query);
  });

  const primaryVet = getPrimaryVet();
  const callButtonLabel = primaryVet
    ? 'Call ' + safeText(primaryVet.name)
    : 'Set Up & Call Nearest Vet';

  // Build HTML for each emergency card
  const cardsHtml = matchingGuides.map(function (guide) {
    const severityClass = guide.severity === 'critical' ? 'sev-critical' : 'sev-urgent';
    const speciesLabel = guide.speciesNote === 'dog-cat' ? 'Dog & Cat steps' : 'All pets';

    return `
      <button class="emergency-card" data-open-guide="${guide.id}" type="button">
        <div class="card-media">
          <img src="${guide.image}" alt="${safeText(guide.title)} pet first-aid illustration" loading="lazy" />
          <span class="severity-badge ${severityClass}">${safeText(guide.severityLabel)}</span>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3 class="card-title">${safeText(guide.title)}</h3>
            <span class="card-arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </span>
          </div>
          <p class="card-desc">${safeText(guide.summary)}</p>
          <div class="card-meta">
            <span class="meta-chip time">${safeText(guide.timeBadge)}</span>
            <span class="meta-chip">${speciesLabel}</span>
          </div>
        </div>
      </button>
    `;
  }).join('');

  return `
    <section class="hero-card">
      <div class="hero-top">
        <div>
          <div class="hero-badge">
            <span>●</span> Offline-First Pet Emergency Guide
          </div>
          <h1>Stay calm. Follow clear steps.</h1>
          <p>Instant illustrated first-aid for choking, snake bites, heat stroke, poisoning, and wounds — works completely offline with one-tap vet calling.</p>
        </div>
      </div>
      <div class="hero-cta-row">
        <button class="btn btn-red" id="heroCallVetBtn" type="button">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <span>${callButtonLabel}</span>
        </button>
        <button class="btn btn-ghost-white" data-nav="#/triage" type="button">Check Symptoms</button>
        <button class="btn btn-ghost-white" data-nav="#/download" type="button">Install / APK Kit</button>
      </div>
    </section>

    <div class="controls-row">
      <div class="search-wrap">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input id="searchInput" class="search-input" type="search" placeholder="Search emergency, symptom, or toxin (e.g. lily, panting, cut)..." value="${safeText(appState.searchText)}" aria-label="Search emergency guides" />
        ${appState.searchText ? '<button class="search-clear" id="clearSearchBtn" type="button" aria-label="Clear search">✕</button>' : ''}
      </div>

      <div class="segmented" role="tablist" aria-label="Default pet species">
        <button class="seg-btn ${appState.selectedSpecies === 'all' ? 'active' : ''}" data-species="all" type="button">All Pets</button>
        <button class="seg-btn ${appState.selectedSpecies === 'dog' ? 'active' : ''}" data-species="dog" type="button">Dogs</button>
        <button class="seg-btn ${appState.selectedSpecies === 'cat' ? 'active' : ''}" data-species="cat" type="button">Cats</button>
      </div>
    </div>

    <div class="section-head">
      <h2>Emergency Guides</h2>
      <span>${matchingGuides.length} of ${APP_DATA.guides.length} shown</span>
    </div>

    ${matchingGuides.length > 0 ? `
      <div class="cards-grid">${cardsHtml}</div>
    ` : `
      <div class="empty-state">
        <p><strong>No matching emergency guide found.</strong></p>
        <p>Try searching "choking", "snake", "heat", "chocolate", "lily", or "bleeding" — or call your vet directly.</p>
        <button class="btn btn-teal" id="emptyClearBtn" type="button">Show All 5 Guides</button>
      </div>
    `}

    <div class="info-strip">
      <button class="mini-panel" data-nav="#/vets" type="button">
        <div class="mini-icon red">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        </div>
        <div>
          <h3>Nearest Vet &amp; Contacts</h3>
          <p>${appState.savedVets.length ? appState.savedVets.length + ' saved contact(s) ready offline.' : 'Save your local 24/7 vet for instant offline dialing.'}</p>
        </div>
      </button>

      <button class="mini-panel" data-nav="#/kit" type="button">
        <div class="mini-icon amber">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>
        </div>
        <div>
          <h3>Pet First-Aid Kit Checklist</h3>
          <p>Check off gauze, saline, thermometer &amp; essentials before an emergency.</p>
        </div>
      </button>
    </div>

    <div class="disclaimer-note">
      <strong>Medical Disclaimer:</strong> Pet &amp; Animal Care provides first-aid stabilization guidance only and does not replace professional veterinary diagnosis or emergency treatment. Whenever possible, have someone call your veterinarian while you stabilize your pet.
    </div>
  `;
}

// --- Page 2: Step-by-Step Emergency Guide ---
function buildGuidePageHtml(guideId) {
  const guide = APP_DATA.guides.find(function (item) {
    return item.id === guideId;
  });
  if (!guide) {
    return buildHomePageHtml();
  }

  const hasDogCatTabs = guide.speciesNote === 'dog-cat';
  const defaultTab = appState.selectedSpecies === 'cat' ? 'cat' : 'dog';
  const activeTab = hasDogCatTabs
    ? (appState.guideSpeciesTab[guide.id] || defaultTab)
    : 'all';

  const steps = guide.steps[activeTab] || guide.steps.dog || guide.steps.all;
  const stepGroupKey = guide.id + '_' + activeTab;
  const doneMap = appState.completedSteps[stepGroupKey] || {};
  const completedCount = steps.filter(function (_, index) {
    return Boolean(doneMap[index]);
  }).length;
  const progressPercent = Math.round((completedCount / steps.length) * 100);

  const stepsHtml = steps.map(function (step, index) {
    const isDone = Boolean(doneMap[index]);
    const timerKey = stepGroupKey + '_' + index;
    const timerHtml = step.timer ? buildTimerHtml(timerKey, step.timer) : '';

    return `
      <div class="step-card ${isDone ? 'done' : ''}">
        <div class="step-visual">
          ${STEP_IMAGES[step.svg] || ''}
        </div>
        <div class="step-content">
          <div class="step-top">
            <div class="step-head-group">
              <span class="step-num">${isDone ? '✓' : index + 1}</span>
              <h2 class="step-title">${safeText(step.title)}</h2>
            </div>
            <button class="step-check-btn" data-toggle-step="${index}" data-step-group="${stepGroupKey}" type="button">
              ${isDone ? 'Done' : 'Mark done'}
            </button>
          </div>
          <p class="step-text">${safeText(step.text)}</p>
          ${step.tip ? `<div class="step-tip"><strong>Tip:</strong> ${safeText(step.tip)}</div>` : ''}
          ${timerHtml}
        </div>
      </div>
    `;
  }).join('');

  const toxinsHtml = guide.commonToxins ? `
    <section class="panel-card">
      <h3>Common Household Pet Toxins</h3>
      <p class="sub">Save the package or snap a photo before calling the vet or poison hotline.</p>
      <div class="toxin-grid">
        ${guide.commonToxins.map(function (toxin) {
          return `
            <div class="toxin-item">
              <h4>${safeText(toxin.name)} <span class="toxin-tag">${safeText(toxin.tag)}</span></h4>
              <p>${safeText(toxin.desc)}</p>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  ` : '';

  return `
    <div class="back-bar">
      <button class="back-btn" data-nav="#/" type="button">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        All Guides
      </button>
      <button class="small-btn" id="resetStepsBtn" data-step-group="${stepGroupKey}" type="button">Reset Checklist</button>
    </div>

    <article class="guide-hero">
      <div class="guide-hero-img">
        <img src="${guide.image}" alt="${safeText(guide.title)} emergency guide illustration" />
        <span class="severity-badge ${guide.severity === 'critical' ? 'sev-critical' : 'sev-urgent'}">${safeText(guide.severityLabel)} · ${safeText(guide.timeBadge)}</span>
      </div>
      <div class="guide-hero-body">
        <h1>${safeText(guide.title)}</h1>
        <p>${safeText(guide.summary)}</p>
      </div>
    </article>

    <div class="alert-banner" role="alert">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      <div>${safeText(guide.warningBanner)}</div>
    </div>

    ${hasDogCatTabs ? `
      <div class="species-tabs" role="tablist" aria-label="Choose pet type">
        <button class="species-tab ${activeTab === 'dog' ? 'active' : ''}" data-guide-species="dog" type="button">🐕 Dog Instructions</button>
        <button class="species-tab ${activeTab === 'cat' ? 'active' : ''}" data-guide-species="cat" type="button">🐈 Cat Instructions</button>
      </div>
    ` : ''}

    <div class="progress-wrap">
      <div class="progress-track"><div class="progress-fill" style="width:${progressPercent}%"></div></div>
      <div class="progress-label">${completedCount} / ${steps.length} steps done</div>
    </div>

    <section class="steps-list" aria-label="Step-by-step instructions">
      ${stepsHtml}
    </section>

    ${toxinsHtml}

    <div class="do-dont-grid">
      <div class="dd-card do">
        <h3>✓ DO</h3>
        <ul class="dd-list">
          ${guide.dos.map(function (item) {
            return `<li><span class="dd-mark">✓</span><span>${safeText(item)}</span></li>`;
          }).join('')}
        </ul>
      </div>
      <div class="dd-card dont">
        <h3>✕ DO NOT</h3>
        <ul class="dd-list">
          ${guide.donts.map(function (item) {
            return `<li><span class="dd-mark">✕</span><span>${safeText(item)}</span></li>`;
          }).join('')}
        </ul>
      </div>
    </div>

    <section class="red-flag-card">
      <h3>🚨 Rush to Emergency Vet Immediately If You See:</h3>
      <ul class="red-flag-list">
        ${guide.redFlags.map(function (flag) { return `<li>${safeText(flag)}</li>`; }).join('')}
      </ul>
      <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px;">
        <button class="btn btn-red" data-call-primary type="button">Call Nearest Vet Now</button>
        <button class="btn btn-outline" data-nav="#/vets" type="button">View Vet Directory &amp; Helplines</button>
      </div>
    </section>
  `;
}

function buildTimerHtml(timerKey, timerConfig) {
  const timer = getOrCreateTimer(timerKey, timerConfig.seconds);
  let buttonLabel = 'Start';
  if (timer.isRunning) buttonLabel = 'Pause';
  else if (timer.remainingSeconds < timerConfig.seconds) buttonLabel = 'Resume';

  return `
    <div class="timer-box">
      <div>
        <div class="timer-readout" data-timer-readout="${timerKey}">${formatTimer(timer.remainingSeconds)}</div>
        <div class="timer-label">${safeText(timerConfig.label)}</div>
      </div>
      <div class="timer-controls">
        <button class="timer-btn" data-timer-toggle="${timerKey}" data-timer-total="${timerConfig.seconds}" type="button">${buttonLabel}</button>
        <button class="timer-btn secondary" data-timer-reset="${timerKey}" data-timer-total="${timerConfig.seconds}" type="button">Reset</button>
      </div>
    </div>
  `;
}

// --- Page 3: Quick Symptom Checker ---
function buildSymptomsPageHtml() {
  const buttonsHtml = APP_DATA.triageOptions.map(function (option) {
    const targetUrl = option.guideId === 'vets' ? '#/vets' : '#/guide/' + option.guideId;
    return `
      <button class="triage-btn" data-nav="${targetUrl}" type="button">
        <strong>${safeText(option.symptom)}</strong>
        <span>${safeText(option.label)} →</span>
      </button>
    `;
  }).join('');

  return `
    <div class="section-head" style="margin-top:0">
      <h2>Quick Symptom Checker</h2>
      <span>Tap what you see</span>
    </div>
    <div class="alert-banner teal">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      <div>Not sure which emergency this is? Choose the closest symptom below to jump straight to step-by-step instructions.</div>
    </div>
    <div class="triage-grid">${buttonsHtml}</div>
  `;
}

// --- Page 4: Nearest Vets, Saved Contacts & Helplines ---
function buildVetsPageHtml() {
  const primary = getPrimaryVet();
  const countryInfo = APP_DATA.helplines[appState.selectedCountry] || APP_DATA.helplines.IN;

  const nearbyResultsHtml = appState.nearbyVets.map(function (vet, index) {
    const distanceLabel = vet.distanceKm < 100 ? vet.distanceKm.toFixed(1) + ' km' : '';
    return `
      <div class="vet-row">
        <div class="vet-info">
          <h4>${safeText(vet.name)} <span class="meta-chip">${distanceLabel}</span></h4>
          <p>${safeText(vet.address)}${vet.hours ? ' · ' + safeText(vet.hours) : ''}</p>
        </div>
        <div class="vet-actions">
          ${vet.phone ? `<a class="call-chip" href="tel:${cleanPhoneNumber(vet.phone)}">Call</a>` : ''}
          ${vet.phone ? `<button class="small-btn" data-save-nearby="${index}" type="button">Save Offline</button>` : ''}
          <a class="small-btn" href="https://www.google.com/maps/dir/?api=1&destination=${vet.lat},${vet.lon}" target="_blank" rel="noopener noreferrer">Directions</a>
        </div>
      </div>
    `;
  }).join('');

  const savedVetsHtml = appState.savedVets.map(function (vet, index) {
    return `
      <div class="vet-row ${vet.primary ? 'primary' : ''}">
        <div class="vet-info">
          <h4>${safeText(vet.name)} ${vet.primary ? '<span class="dl-tag">Primary</span>' : ''}</h4>
          <p>${safeText(vet.phone)}${vet.note ? ' · ' + safeText(vet.note) : ''}</p>
        </div>
        <div class="vet-actions">
          <a class="call-chip" href="tel:${cleanPhoneNumber(vet.phone)}">Call</a>
          ${!vet.primary ? `<button class="small-btn" data-set-primary="${index}" type="button">Set Primary</button>` : ''}
          <button class="small-btn danger" data-delete-vet="${index}" type="button">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  const countryOptionsHtml = Object.entries(APP_DATA.helplines).map(function (entry) {
    const code = entry[0];
    const info = entry[1];
    return `<option value="${code}" ${appState.selectedCountry === code ? 'selected' : ''}>${safeText(info.country)}</option>`;
  }).join('');

  const helplinesHtml = countryInfo.lines.map(function (line) {
    return `
      <div class="vet-row">
        <div class="vet-info">
          <h4>${safeText(line.name)}</h4>
          <p><strong>${safeText(line.display)}</strong> — ${safeText(line.note)}</p>
        </div>
        <div class="vet-actions">
          <a class="call-chip" href="tel:${cleanPhoneNumber(line.phone)}">Call</a>
        </div>
      </div>
    `;
  }).join('');

  return `
    <section class="primary-vet-card">
      <div class="eyebrow">One-Tap Emergency Calling</div>
      ${primary ? `
        <h2>${safeText(primary.name)}</h2>
        <p>${safeText(primary.phone)}${primary.note ? ' · ' + safeText(primary.note) : ''}</p>
        <a class="btn btn-white" style="color:#B91C1C" href="tel:${cleanPhoneNumber(primary.phone)}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          Tap to Call Now
        </a>
      ` : `
        <h2>No Primary Vet Saved Yet</h2>
        <p>Save your nearest 24/7 veterinary clinic below so one-tap calling works even without internet or GPS.</p>
        <a class="btn btn-white" style="color:#B91C1C" href="https://www.google.com/maps/search/24+hour+emergency+vet+near+me" target="_blank" rel="noopener noreferrer">Find 24/7 Vet on Maps</a>
      `}
    </section>

    <section class="panel-card">
      <h3>Find Nearby Vets (GPS)</h3>
      <p class="sub">When online, locates veterinary clinics within 15 km using OpenStreetMap and offers one-tap calling or map directions.</p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <button class="btn btn-teal" id="findNearbyBtn" type="button">${appState.nearbyStatus === 'loading' ? 'Searching Nearby...' : 'Find Nearest Vets'}</button>
        <a class="btn btn-outline" href="https://www.google.com/maps/search/emergency+vet+near+me" target="_blank" rel="noopener noreferrer">Open Google Maps</a>
      </div>
      ${appState.nearbyStatus === 'offline' || appState.nearbyStatus === 'error' ? `<div class="alert-banner amber" style="margin-bottom:0">${safeText(appState.nearbyErrorMessage)}</div>` : ''}
      ${appState.nearbyStatus === 'ready' && appState.nearbyVets.length === 0 ? `<div class="alert-banner amber" style="margin-bottom:0">No veterinary clinics returned within 15 km. Try "Open Google Maps" above.</div>` : ''}
      ${appState.nearbyVets.length > 0 ? `<div class="vet-list" style="margin-top:12px">${nearbyResultsHtml}</div>` : ''}
    </section>

    <section class="panel-card">
      <h3>My Saved Vets (Works Offline)</h3>
      <p class="sub">Stored privately on this device. Your Primary vet is dialed by the red "Call Vet" button on every screen.</p>
      ${appState.savedVets.length > 0 ? `<div class="vet-list" style="margin-bottom:16px">${savedVetsHtml}</div>` : `<p style="font-size:0.88rem;color:var(--text-muted);margin:0 0 14px">No vets saved yet. Add your clinic and a 24/7 backup hospital now.</p>`}

      <div class="divider"></div>
      <h4 style="margin:0 0 10px;font-size:0.95rem;">Add Vet or Emergency Contact</h4>
      <form id="addVetForm" class="form-grid">
        <div class="field">
          <label for="vetName">Clinic / Vet Name *</label>
          <input id="vetName" type="text" placeholder="e.g. City 24/7 Animal Hospital" required />
        </div>
        <div class="field">
          <label for="vetPhone">Phone Number *</label>
          <input id="vetPhone" type="tel" placeholder="e.g. +91 98765 43210" required />
        </div>
        <div class="field full">
          <label for="vetNote">Hours / Address Note (optional)</label>
          <input id="vetNote" type="text" placeholder="e.g. Open 24/7, 10 min drive, gate B" />
        </div>
        <div class="field full">
          <button class="btn btn-teal" type="submit" style="justify-self:start">Save Vet Offline</button>
        </div>
      </form>
    </section>

    <section class="panel-card">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">
        <div>
          <h3 style="margin:0">Poison Control &amp; Reference Helplines</h3>
          <p class="sub" style="margin:2px 0 0">Official reference hotlines by country. Verify local availability.</p>
        </div>
        <select id="regionSelect" aria-label="Select country" style="min-height:40px;padding:0 12px;border-radius:10px;border:1.5px solid var(--border);background:#FFF;font-weight:700;">
          ${countryOptionsHtml}
        </select>
      </div>
      <div class="vet-list">${helplinesHtml}</div>
    </section>
  `;
}

// --- Page 5: Pet First-Aid Kit Checklist ---
function buildKitPageHtml() {
  const items = APP_DATA.firstAidKit;
  const checkedCount = items.filter(function (_, index) {
    return Boolean(appState.checkedKitItems[index]);
  }).length;
  const percent = Math.round((checkedCount / items.length) * 100);

  const checklistHtml = items.map(function (item, index) {
    const isChecked = Boolean(appState.checkedKitItems[index]);
    return `
      <label class="kit-item ${isChecked ? 'checked' : ''}">
        <input type="checkbox" data-kit-idx="${index}" ${isChecked ? 'checked' : ''} />
        <span>${safeText(item)}</span>
      </label>
    `;
  }).join('');

  return `
    <div class="section-head" style="margin-top:0">
      <h2>Pet First-Aid Kit Checklist</h2>
      <span>${checkedCount} / ${items.length} packed</span>
    </div>
    <div class="progress-wrap">
      <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
      <div class="progress-label">${percent}% ready</div>
    </div>
    <section class="panel-card">
      <p class="sub">Keep these essentials together in a labeled waterproof pouch at home and a compact copy in your car.</p>
      <div style="display:flex;flex-direction:column;gap:8px">${checklistHtml}</div>
      <div style="margin-top:14px">
        <button class="small-btn" id="resetKitBtn" type="button">Uncheck All</button>
      </div>
    </section>
  `;
}

// --- Page 6: Install App & APK Build Kit ---
function buildDownloadPageHtml() {
  const canInstallDirectly = Boolean(appState.installPromptEvent);

  return `
    <div class="section-head" style="margin-top:0">
      <h2>App Install &amp; Android APK Hub</h2>
      <span>Offline packages</span>
    </div>

    <div class="alert-banner amber">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      <div>
        <strong>Honest APK Build Status:</strong> This PC does not have <strong>Java JDK</strong> or the <strong>Android SDK</strong> installed, so a real signed <code>.apk</code> file could not be compiled here. Below you can install the app as a PWA, download the offline bundle, or download the ready-to-build Android APK kit.
      </div>
    </div>

    <div class="download-grid">
      <div class="dl-card featured">
        <span class="dl-tag">Works Right Now</span>
        <h3>1. Install as Offline App (PWA)</h3>
        <p>Installs Pet &amp; Animal Care directly onto your phone or desktop with its own launcher icon and full offline caching.</p>
        ${canInstallDirectly ? `
          <button class="btn btn-teal" id="pwaInstallBtn" type="button">Install App Now</button>
        ` : `
          <p style="font-size:0.82rem;background:var(--surface-muted);padding:10px 12px;border-radius:10px;margin:0">
            <strong>Android Chrome:</strong> Tap menu (⋮) → <em>Add to Home screen / Install app</em>.<br/>
            <strong>iPhone Safari:</strong> Tap Share → <em>Add to Home Screen</em>.
          </p>
        `}
      </div>

      <div class="dl-card">
        <span class="dl-tag">Localhost ZIP</span>
        <h3>2. Download Offline Bundle (.zip)</h3>
        <p>Contains the complete standalone offline web app (<code>www/</code>) with all 5 guides, illustrations, icons, and Service Worker. <em>(Run <code>node server.mjs</code> to download from localhost.)</em></p>
        <a class="btn btn-teal" href="/download/pet-care-offline.zip" download>Download Offline ZIP</a>
      </div>

      <div class="dl-card" style="grid-column:1 / -1">
        <span class="dl-tag amber">Real Native APK Builder</span>
        <h3>3. Download Android APK Project Kit (.zip)</h3>
        <p>Includes <code>capacitor.config.json</code>, <code>package.json</code>, <code>BUILD_APK.md</code>, and a <code>.github/workflows/build-apk.yml</code> cloud builder that produces a real installable <code>app-debug.apk</code> when pushed to GitHub.</p>
        <div style="display:flex;flex-wrap:wrap;gap:10px">
          <a class="btn btn-outline" href="/download/pet-care-android-apk-kit.zip" download>Download APK Project Kit (.zip)</a>
        </div>
        <pre class="code-block">npm install
npx cap add android
npx cap sync android
cd android &amp;&amp; ./gradlew assembleDebug
# Output APK: android/app/build/outputs/apk/debug/app-debug.apk</pre>
      </div>
    </div>
  `;
}

// ============================================================
// 8. Render Active Page & Attach Button Click Handlers
// ============================================================

function renderPage() {
  if (appState.currentPage === 'home') {
    mainContent.innerHTML = buildHomePageHtml();
  } else if (appState.currentPage === 'guide') {
    mainContent.innerHTML = buildGuidePageHtml(appState.selectedGuideId);
  } else if (appState.currentPage === 'triage') {
    mainContent.innerHTML = buildSymptomsPageHtml();
  } else if (appState.currentPage === 'vets') {
    mainContent.innerHTML = buildVetsPageHtml();
  } else if (appState.currentPage === 'kit') {
    mainContent.innerHTML = buildKitPageHtml();
  } else if (appState.currentPage === 'download') {
    mainContent.innerHTML = buildDownloadPageHtml();
  }

  attachPageEventHandlers();
}

function attachPageEventHandlers() {
  // Links and buttons that switch pages
  mainContent.querySelectorAll('[data-nav]').forEach(function (element) {
    element.addEventListener('click', function () {
      goToPage(element.getAttribute('data-nav'));
    });
  });

  // Emergency guide cards on Home page
  mainContent.querySelectorAll('[data-open-guide]').forEach(function (card) {
    card.addEventListener('click', function () {
      goToPage('#/guide/' + card.getAttribute('data-open-guide'));
    });
  });

  // Any "Call Nearest Vet Now" button
  mainContent.querySelectorAll('[data-call-primary]').forEach(function (button) {
    button.addEventListener('click', callPrimaryVet);
  });

  // Home page Call Vet button
  const heroCallButton = document.getElementById('heroCallVetBtn');
  if (heroCallButton) {
    heroCallButton.addEventListener('click', callPrimaryVet);
  }

  // Home search box
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', function (event) {
      appState.searchText = event.target.value;
      const cursorPosition = event.target.selectionStart;
      renderPage();

      // Put cursor back inside the search box after re-rendering
      const updatedInput = document.getElementById('searchInput');
      if (updatedInput) {
        updatedInput.focus();
        updatedInput.setSelectionRange(cursorPosition, cursorPosition);
      }
    });
  }

  // Clear search button
  const clearSearchButton = document.getElementById('clearSearchBtn') || document.getElementById('emptyClearBtn');
  if (clearSearchButton) {
    clearSearchButton.addEventListener('click', function () {
      appState.searchText = '';
      renderPage();
    });
  }

  // Home species filter buttons (All Pets / Dogs / Cats)
  mainContent.querySelectorAll('[data-species]').forEach(function (button) {
    button.addEventListener('click', function () {
      appState.selectedSpecies = button.getAttribute('data-species');
      renderPage();
    });
  });

  // Guide page Dog / Cat tabs
  mainContent.querySelectorAll('[data-guide-species]').forEach(function (button) {
    button.addEventListener('click', function () {
      appState.guideSpeciesTab[appState.selectedGuideId] = button.getAttribute('data-guide-species');
      renderPage();
    });
  });

  // Step "Mark done" buttons
  mainContent.querySelectorAll('[data-toggle-step]').forEach(function (button) {
    button.addEventListener('click', function () {
      const groupKey = button.getAttribute('data-step-group');
      const stepIndex = button.getAttribute('data-toggle-step');
      if (!appState.completedSteps[groupKey]) {
        appState.completedSteps[groupKey] = {};
      }
      appState.completedSteps[groupKey][stepIndex] = !appState.completedSteps[groupKey][stepIndex];
      saveData(STORAGE_KEYS.completedSteps, appState.completedSteps);
      renderPage();
    });
  });

  // Reset checklist button inside a guide
  const resetStepsButton = document.getElementById('resetStepsBtn');
  if (resetStepsButton) {
    resetStepsButton.addEventListener('click', function () {
      const groupKey = resetStepsButton.getAttribute('data-step-group');
      appState.completedSteps[groupKey] = {};
      saveData(STORAGE_KEYS.completedSteps, appState.completedSteps);
      renderPage();
    });
  }

  // Countdown timer Start / Pause / Reset buttons
  mainContent.querySelectorAll('[data-timer-toggle]').forEach(function (button) {
    button.addEventListener('click', function () {
      toggleTimer(
        button.getAttribute('data-timer-toggle'),
        Number(button.getAttribute('data-timer-total'))
      );
    });
  });

  mainContent.querySelectorAll('[data-timer-reset]').forEach(function (button) {
    button.addEventListener('click', function () {
      resetTimer(
        button.getAttribute('data-timer-reset'),
        Number(button.getAttribute('data-timer-total'))
      );
    });
  });

  // Vets page: GPS Find Nearest Vets button
  const findNearbyButton = document.getElementById('findNearbyBtn');
  if (findNearbyButton) {
    findNearbyButton.addEventListener('click', searchNearbyVets);
  }

  // Vets page: Save a nearby GPS result for offline calling
  mainContent.querySelectorAll('[data-save-nearby]').forEach(function (button) {
    button.addEventListener('click', function () {
      const vet = appState.nearbyVets[Number(button.getAttribute('data-save-nearby'))];
      if (!vet) return;

      const alreadySaved = appState.savedVets.some(function (saved) {
        return cleanPhoneNumber(saved.phone) === cleanPhoneNumber(vet.phone);
      });
      if (alreadySaved) {
        showMessage('Already saved offline');
        return;
      }

      appState.savedVets.push({
        name: vet.name,
        phone: vet.phone,
        note: vet.address,
        primary: appState.savedVets.length === 0
      });
      saveData(STORAGE_KEYS.savedVets, appState.savedVets);
      showMessage(vet.name + ' saved offline!');
      renderPage();
    });
  });

  // Vets page: Set Primary vet
  mainContent.querySelectorAll('[data-set-primary]').forEach(function (button) {
    button.addEventListener('click', function () {
      const targetIndex = Number(button.getAttribute('data-set-primary'));
      appState.savedVets = appState.savedVets.map(function (vet, index) {
        return {
          name: vet.name,
          phone: vet.phone,
          note: vet.note,
          primary: index === targetIndex
        };
      });
      saveData(STORAGE_KEYS.savedVets, appState.savedVets);
      showMessage('Primary emergency vet updated');
      renderPage();
    });
  });

  // Vets page: Delete a saved vet
  mainContent.querySelectorAll('[data-delete-vet]').forEach(function (button) {
    button.addEventListener('click', function () {
      const targetIndex = Number(button.getAttribute('data-delete-vet'));
      const wasPrimary = appState.savedVets[targetIndex] && appState.savedVets[targetIndex].primary;
      appState.savedVets.splice(targetIndex, 1);

      if (wasPrimary && appState.savedVets.length > 0) {
        appState.savedVets[0].primary = true;
      }
      saveData(STORAGE_KEYS.savedVets, appState.savedVets);
      renderPage();
    });
  });

  // Vets page: Add new vet form
  const addVetForm = document.getElementById('addVetForm');
  if (addVetForm) {
    addVetForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const name = document.getElementById('vetName').value.trim();
      const phone = document.getElementById('vetPhone').value.trim();
      const note = document.getElementById('vetNote').value.trim();

      if (!name || !phone) return;

      appState.savedVets.push({
        name: name,
        phone: phone,
        note: note,
        primary: appState.savedVets.length === 0
      });
      saveData(STORAGE_KEYS.savedVets, appState.savedVets);
      showMessage(name + ' saved for offline calling!');
      renderPage();
    });
  }

  // Vets page: Country selector for poison helplines
  const countrySelect = document.getElementById('regionSelect');
  if (countrySelect) {
    countrySelect.addEventListener('change', function (event) {
      appState.selectedCountry = event.target.value;
      saveData(STORAGE_KEYS.country, appState.selectedCountry);
      renderPage();
    });
  }

  // First-Aid Kit page: checkboxes
  mainContent.querySelectorAll('[data-kit-idx]').forEach(function (checkbox) {
    checkbox.addEventListener('change', function () {
      appState.checkedKitItems[checkbox.getAttribute('data-kit-idx')] = checkbox.checked;
      saveData(STORAGE_KEYS.firstAidKit, appState.checkedKitItems);
      renderPage();
    });
  });

  const resetKitButton = document.getElementById('resetKitBtn');
  if (resetKitButton) {
    resetKitButton.addEventListener('click', function () {
      appState.checkedKitItems = {};
      saveData(STORAGE_KEYS.firstAidKit, appState.checkedKitItems);
      renderPage();
    });
  }

  // Download page: browser PWA install button
  const installButton = document.getElementById('pwaInstallBtn');
  if (installButton) {
    installButton.addEventListener('click', async function () {
      if (!appState.installPromptEvent) return;
      appState.installPromptEvent.prompt();
      await appState.installPromptEvent.userChoice;
      appState.installPromptEvent = null;
      renderPage();
    });
  }
}

// ============================================================
// 9. Static Navigation Bar Buttons (always visible on screen)
// ============================================================

document.querySelectorAll('.nav-item').forEach(function (button) {
  button.addEventListener('click', function () {
    const targetRoute = button.getAttribute('data-route');
    goToPage(targetRoute === 'home' ? '#/' : '#/' + targetRoute);
  });
});

document.getElementById('oneTapCallBtn').addEventListener('click', callPrimaryVet);
document.getElementById('openDownloadBtn').addEventListener('click', function () {
  goToPage('#/download');
});
window.addEventListener('hashchange', handleUrlChange);

// ============================================================
// 10. Start the App
// ============================================================

updateOnlineStatusBadge();
handleUrlChange();
