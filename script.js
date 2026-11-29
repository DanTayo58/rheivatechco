/* script.js - Interactive features for Rheivatech */

const NEW_LOGO_PATH = "assets/aistudio/logo1_5f9b925b.png";
const OVRAXHR_URL = "https://ais-pre-ald2fqdrttfofrrt2zx6sg-335516679751.europe-west1.run.app/";

/* =========================================================================
   FOUNDING COLLECTIVE REGISTRY
   ========================================================================= */
const FOUNDERS_REGISTRY = [
  {
    name: "Omotayo Oladapo Dan",
    initials: "OO",
    title: "Founder, CEO & Cloud Architect",
    bio: "Data scientist with 4 years of experience in the field and an AI/ML engineer and specialist who has successfully built a medical prediction and prescription model for 4 diseases. As a computer scientist and product architect, he believes the world can be much more connected to technology than it currently is, and is dedicating his time and resources to building Rheivatech products that help businesses grow.",
    email: "dantayo58@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/omotayo-oladapo-4699362a5",
    imageUrl: "owner.png",
    isPortrait: true
  },
  {
    name: "Balikis Abdul-Lateef",
    initials: "BA",
    title: "Co-Founder & Data Scientist / Analyst",
    bio: "Computer scientist and data scientist/analyst involved in research on how to grow businesses through automations and investment strategies. Alongside the founder, she is dedicating significant time and resources to making Rheivatech work so businesses can scale reliably through our software products.",
    email: "abdullateefbalikis37@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/balikis-abdul-lateef",
    imageUrl: "balikis.png",
    isPortrait: true
  },
  {
    name: "Akwiwu Kachi Nwando",
    initials: "AK",
    title: "Brand Director",
    bio: "Directing strategic brand architecture, multimedia communications, creative storytelling, and continental outreach to amplify Rheivatech's software and intelligence initiatives.",
    email: "kachiakwiwu@gmail.com",
    linkedinUrl: "https://www.linkedin.com/posts/rheivatech_rheivatech-linkedin-activity-7483134289891622912-3dJL?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEmkmhEBrPE1HZTbFSTrISGEeay-1DwboKE",
    imageUrl: NEW_LOGO_PATH,
    isPortrait: false
  }
];

/* =========================================================================
   RHEIVATECH APPS REGISTRY (OVRAXHR & UPCOMING FINANCE PLATFORM)
   ========================================================================= */
const APPS_REGISTRY = [
  {
    id: "ovraxhr",
    specNumber: "01",
    title: "OvraxHR",
    tag: "HR & Operations Platform",
    subtitle: "Unified workforce intelligence, attendance matrices & automated payroll operations.",
    badge: "IN DEVELOPMENT · SEEKING TESTERS",
    featuresRheivada: true,
    rheivadaRole: "Workforce Analytics, Attendance Matrices & Predictive Payroll AI",
    summary: "Skrimlap and Teamgrid have been unified into OvraxHR, currently in active development. Powered by the Rheivada analytical AI engine to orchestrate employee lifecycles, real-time attendance tracking, and automated payroll workflows. We are actively looking for beta testers to evaluate the software and share feedback.",
    liveUrl: OVRAXHR_URL,
    isExternal: true,
    ctaLabel: "Open OvraxHR Software",
    displayImage: "assets/aistudio/staff_dir_40800351.png",
    gallery: [
      "assets/aistudio/staff_dir_40800351.png",
      "assets/aistudio/asttendance_ws_e1dac96c.png",
      "assets/aistudio/leaves_1ca7f4f2.png",
      "assets/aistudio/setting_a03d6210.png"
    ],
    metrics: [
      { label: "Stage", val: "Beta Testing" },
      { label: "AI Engine", val: "Rheivada" },
      { label: "Testers", val: "Open Now" }
    ],
    tech: ["Rheivada Analytics AI", "HR Intelligence", "Attendance Matrices", "Payroll Workflows", "Role-Based Access"]
  },
  {
    id: "finance-platform",
    specNumber: "02",
    title: "Financial Analysis & Fund Budgeting",
    tag: "Upcoming Finance Platform",
    subtitle: "Financial analysis, cash-flow forecasting, and fund budgeting powered by next-gen Rheivada AI.",
    badge: "UPCOMING PLAN · RHEIVADA V2",
    featuresRheivada: true,
    rheivadaRole: "Next-Generation Rheivada Analytical AI for Financial Forecasting & Budgeting",
    summary: "Based on the success and tester validation of OvraxHR, we will begin building our dedicated financial analysis and fund budgeting platform. Designed to give businesses granular budget allocation, cash-flow telemetry, and strategic forecasting powered by a more developed version of Rheivada AI.",
    liveUrl: "#join",
    isExternal: false,
    ctaLabel: "Join Early Waitlist",
    displayImage: "assets/images/rheivada_finance_ui_1795873319142.jpg",
    gallery: [
      "assets/images/rheivada_finance_ui_1795873319142.jpg",
      "assets/images/analysis_1.jpeg",
      "assets/images/analysis_2.jpeg"
    ],
    metrics: [
      { label: "Status", val: "Planned Next" },
      { label: "AI Engine", val: "Rheivada V2" },
      { label: "Trigger", val: "Post-OvraxHR" }
    ],
    tech: ["Rheivada V2 AI", "Fund Budgeting", "Cash-Flow Forecasting", "Allocation Analytics", "Risk Modeling"]
  }
];

/* Global Modal Scroll Helpers */
function lockBodyScroll() {
  document.body.classList.add('overflow-hidden');
}

function unlockBodyScroll() {
  const aiModal = document.getElementById('ai-modal');
  const submitModal = document.getElementById('submit-modal');
  const galleryModal = document.getElementById('portfolio-gallery-modal');
  const appModal = document.getElementById('app-spec-modal');

  const isAiOpen = aiModal && !aiModal.classList.contains('hidden');
  const isSubmitOpen = submitModal && !submitModal.classList.contains('hidden');
  const isGalleryOpen = galleryModal && !galleryModal.classList.contains('hidden');
  const isAppOpen = appModal && !appModal.classList.contains('hidden');

  if (!isAiOpen && !isSubmitOpen && !isGalleryOpen && !isAppOpen) {
    document.body.classList.remove('overflow-hidden');
  }
}

/* =========================================================================
   APP SPECIFICATION MODAL HANDLERS
   ========================================================================= */
function openAppSpecModal(appId) {
  const app = APPS_REGISTRY.find(a => a.id === appId) || APPS_REGISTRY[0];
  const modal = document.getElementById('app-spec-modal');
  if (!modal) return;

  const titleEl = document.getElementById('app-modal-title');
  const badgeEl = document.getElementById('app-modal-badge');
  const aiRoleEl = document.getElementById('app-modal-ai-role');
  const descEl = document.getElementById('app-modal-desc');
  const metricsEl = document.getElementById('app-modal-metrics');
  const techEl = document.getElementById('app-modal-tech');
  const previewsEl = document.getElementById('app-modal-previews');
  const liveLinkEl = document.getElementById('app-modal-live-link');
  const galleryBtn = document.getElementById('app-modal-gallery-btn');

  if (titleEl) titleEl.textContent = app.title;
  if (badgeEl) badgeEl.textContent = app.badge;
  if (aiRoleEl) aiRoleEl.textContent = app.rheivadaRole || "Powered by Rheivada AI Engine";
  if (descEl) descEl.textContent = app.summary;

  if (liveLinkEl) {
    liveLinkEl.href = app.liveUrl;
    if (app.isExternal) {
      liveLinkEl.setAttribute('target', '_blank');
      liveLinkEl.setAttribute('rel', 'noopener noreferrer');
      liveLinkEl.onclick = null;
    } else {
      liveLinkEl.removeAttribute('target');
      liveLinkEl.removeAttribute('rel');
      liveLinkEl.onclick = () => {
        closeAppSpecModal();
        selectTesterOption('finance_waitlist');
      };
    }
    const labelSpan = liveLinkEl.querySelector('span');
    if (labelSpan) labelSpan.textContent = app.ctaLabel || "Open Software";
  }

  if (metricsEl) {
    metricsEl.innerHTML = app.metrics.map(m => `
      <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 text-left">
        <span class="text-[11px] font-mono text-slate-500 block">${m.label}</span>
        <span class="text-xs font-mono font-bold text-slate-900 truncate block">${m.val}</span>
      </div>
    `).join('');
  }

  if (techEl) {
    techEl.innerHTML = app.tech.map((t, idx) => `
      <span>${t}${idx < app.tech.length - 1 ? ' <span class="text-slate-300 mx-1">·</span>' : ''}</span>
    `).join('');
  }

  if (previewsEl) {
    previewsEl.innerHTML = app.gallery.slice(0, 3).map((img, idx) => `
      <div onclick="closeAppSpecModal(); openPortfolioGalleryModal('${app.id}', ${idx});" class="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 cursor-pointer group hover:border-sky-500 transition-colors relative">
        <img src="${img}" alt="${app.title} preview ${idx + 1}" referrerPolicy="no-referrer" class="w-full h-full object-cover group-hover:scale-105 transition-transform" onerror="this.onerror=null;this.src='${NEW_LOGO_PATH}'" />
        <div class="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
          <i data-lucide="zoom-in" class="w-4 h-4"></i>
        </div>
      </div>
    `).join('');
  }

  if (galleryBtn) {
    galleryBtn.onclick = () => {
      closeAppSpecModal();
      openPortfolioGalleryModal(app.id, 0);
    };
  }

  modal.classList.remove('hidden');
  lockBodyScroll();

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
window.openAppSpecModal = openAppSpecModal;

function closeAppSpecModal() {
  const modal = document.getElementById('app-spec-modal');
  if (modal) {
    modal.classList.add('hidden');
    unlockBodyScroll();
  }
}
window.closeAppSpecModal = closeAppSpecModal;

function handleAppSpecModalBackdropClick(event) {
  const modal = document.getElementById('app-spec-modal');
  if (event.target === modal) {
    closeAppSpecModal();
  }
}
window.handleAppSpecModalBackdropClick = handleAppSpecModalBackdropClick;

/* =========================================================================
   OVRAXHR INLINE PREVIEW CAROUSEL (PILL / DOT INDICATORS)
   ========================================================================= */
let currentOvraxPreviewIndex = 0;

function updateOvraxPreviewUI() {
  const ovrax = APPS_REGISTRY[0];
  const gallery = ovrax.gallery;
  if (!gallery || gallery.length === 0) return;

  if (currentOvraxPreviewIndex >= gallery.length) currentOvraxPreviewIndex = 0;
  if (currentOvraxPreviewIndex < 0) currentOvraxPreviewIndex = gallery.length - 1;

  const imgEl = document.getElementById('ovrax-preview-img');
  const counterEl = document.getElementById('ovrax-image-counter');
  const indicatorsEl = document.getElementById('ovrax-image-indicators');

  if (imgEl) {
    imgEl.src = gallery[currentOvraxPreviewIndex];
    imgEl.alt = `OvraxHR Preview ${currentOvraxPreviewIndex + 1}`;
  }

  if (counterEl) {
    counterEl.textContent = `${currentOvraxPreviewIndex + 1} / ${gallery.length}`;
  }

  if (indicatorsEl) {
    indicatorsEl.innerHTML = gallery.map((_, idx) => {
      const isActive = idx === currentOvraxPreviewIndex;
      return `
        <button
          onclick="jumpToOvraxPreview(${idx})"
          class="${isActive ? 'w-7 h-2 rounded-full bg-sky-600' : 'w-2 h-2 rounded-full bg-slate-300 hover:bg-slate-400'} transition-all duration-200 cursor-pointer focus:outline-none"
          aria-label="Show preview image ${idx + 1}"
          aria-selected="${isActive}"
          role="tab"
        ></button>
      `;
    }).join('');
  }
}

function slideOvraxPreview(direction) {
  const gallery = APPS_REGISTRY[0].gallery;
  if (direction === 'next') {
    currentOvraxPreviewIndex = (currentOvraxPreviewIndex + 1) % gallery.length;
  } else {
    currentOvraxPreviewIndex = (currentOvraxPreviewIndex - 1 + gallery.length) % gallery.length;
  }
  updateOvraxPreviewUI();
}
window.slideOvraxPreview = slideOvraxPreview;

function jumpToOvraxPreview(index) {
  currentOvraxPreviewIndex = index;
  updateOvraxPreviewUI();
}
window.jumpToOvraxPreview = jumpToOvraxPreview;

/* =========================================================================
   GALLERY / LIGHTBOX MODAL (MAX 3 THUMBNAILS + FLANKING RECT/SQUARE CHEVRONS)
   ========================================================================= */
let activeModalPortfolioId = "ovraxhr";
let activeModalImageIndex = 0;

function openPortfolioGalleryModal(specId, imageIndex = 0) {
  const item = APPS_REGISTRY.find(p => p.id === specId) || APPS_REGISTRY[0];
  activeModalPortfolioId = item.id;
  activeModalImageIndex = Math.max(0, Math.min(imageIndex, item.gallery.length - 1));

  const modal = document.getElementById('portfolio-gallery-modal');
  if (!modal) return;

  updateGalleryModalUI();
  modal.classList.remove('hidden');
  lockBodyScroll();

  if (window.lucide) {
    window.lucide.createIcons();
  }
}
window.openPortfolioGalleryModal = openPortfolioGalleryModal;

function closePortfolioGalleryModal() {
  const modal = document.getElementById('portfolio-gallery-modal');
  if (modal) {
    modal.classList.add('hidden');
    unlockBodyScroll();
  }
}
window.closePortfolioGalleryModal = closePortfolioGalleryModal;

function handlePortfolioModalBackdropClick(event) {
  const modal = document.getElementById('portfolio-gallery-modal');
  if (event.target === modal) {
    closePortfolioGalleryModal();
  }
}
window.handlePortfolioModalBackdropClick = handlePortfolioModalBackdropClick;

function updateGalleryModalUI() {
  const item = APPS_REGISTRY.find(p => p.id === activeModalPortfolioId) || APPS_REGISTRY[0];
  const gallery = item.gallery && item.gallery.length > 0 ? item.gallery : [item.displayImage || NEW_LOGO_PATH];

  if (activeModalImageIndex >= gallery.length) activeModalImageIndex = 0;
  if (activeModalImageIndex < 0) activeModalImageIndex = gallery.length - 1;

  const currentImgSrc = gallery[activeModalImageIndex];

  const specTag = document.getElementById('gallery-modal-spec-tag');
  const titleElem = document.getElementById('gallery-modal-title');
  const counterElem = document.getElementById('gallery-modal-counter');
  const directLink = document.getElementById('gallery-modal-direct-link');
  const mobileDirectLink = document.getElementById('gallery-modal-mobile-direct-link');
  const mainImg = document.getElementById('gallery-modal-main-img');
  const thumbsContainer = document.getElementById('gallery-modal-thumbnails');
  const indicatorsContainer = document.getElementById('gallery-modal-indicators');

  if (specTag) specTag.textContent = `APP ${item.specNumber || '01'}`;
  if (titleElem) titleElem.textContent = item.title;
  if (counterElem) counterElem.textContent = `Image ${activeModalImageIndex + 1} of ${gallery.length}`;

  if (directLink) {
    directLink.href = item.liveUrl;
    const span = directLink.querySelector('span');
    if (span) span.textContent = item.ctaLabel || "Open Software";
    if (item.isExternal) {
      directLink.setAttribute('target', '_blank');
      directLink.setAttribute('rel', 'noopener noreferrer');
      directLink.onclick = null;
    } else {
      directLink.removeAttribute('target');
      directLink.removeAttribute('rel');
      directLink.onclick = () => {
        closePortfolioGalleryModal();
        selectTesterOption('finance_waitlist');
      };
    }
  }

  if (mobileDirectLink) {
    mobileDirectLink.href = item.liveUrl;
    mobileDirectLink.textContent = `${item.ctaLabel || 'Open Software'} →`;
    if (item.isExternal) {
      mobileDirectLink.setAttribute('target', '_blank');
      mobileDirectLink.setAttribute('rel', 'noopener noreferrer');
      mobileDirectLink.onclick = null;
    } else {
      mobileDirectLink.removeAttribute('target');
      mobileDirectLink.removeAttribute('rel');
      mobileDirectLink.onclick = () => {
        closePortfolioGalleryModal();
        selectTesterOption('finance_waitlist');
      };
    }
  }

  if (mainImg) {
    mainImg.src = currentImgSrc;
    mainImg.alt = `${item.title} Screenshot ${activeModalImageIndex + 1}`;
  }

  // Pill/Dot indicators below main image
  if (indicatorsContainer) {
    indicatorsContainer.innerHTML = gallery.map((_, idx) => {
      const isSelected = idx === activeModalImageIndex;
      return `
        <button
          onclick="selectGalleryModalImage(${idx})"
          class="${isSelected ? 'w-7 h-2 rounded-full bg-sky-500' : 'w-2 h-2 rounded-full bg-slate-600 hover:bg-slate-400'} transition-all duration-200 cursor-pointer focus:outline-none"
          aria-label="Jump to image ${idx + 1}"
        ></button>
      `;
    }).join('');
  }

  // Strictly show 3 thumbnails max in the bottom window so flanking chevrons always have room
  if (thumbsContainer) {
    let startIdx = 0;
    if (gallery.length > 3) {
      startIdx = Math.max(0, Math.min(activeModalImageIndex - 1, gallery.length - 3));
    }
    const endIdx = Math.min(gallery.length, startIdx + 3);
    const visibleSlice = gallery.slice(startIdx, endIdx);

    thumbsContainer.innerHTML = visibleSlice.map((imgSrc, offset) => {
      const actualIdx = startIdx + offset;
      const isSelected = actualIdx === activeModalImageIndex;
      return `
        <button 
          onclick="selectGalleryModalImage(${actualIdx})" 
          class="relative w-16 h-11 sm:w-20 sm:h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${isSelected ? 'border-sky-500 ring-2 ring-sky-500/40 opacity-100' : 'border-slate-700 opacity-60 hover:opacity-100'}"
          title="View image ${actualIdx + 1}"
        >
          <img 
            src="${imgSrc}" 
            alt="Thumbnail ${actualIdx + 1}" 
            referrerPolicy="no-referrer"
            onerror="this.onerror=null;this.src='${NEW_LOGO_PATH}'"
            class="w-full h-full object-cover"
          />
        </button>
      `;
    }).join('');
  }
}

function slideGalleryModal(direction) {
  const item = APPS_REGISTRY.find(p => p.id === activeModalPortfolioId) || APPS_REGISTRY[0];
  const gallery = item.gallery && item.gallery.length > 0 ? item.gallery : [item.displayImage || NEW_LOGO_PATH];
  
  if (direction === 'next') {
    activeModalImageIndex = (activeModalImageIndex + 1) % gallery.length;
  } else {
    activeModalImageIndex = (activeModalImageIndex - 1 + gallery.length) % gallery.length;
  }

  updateGalleryModalUI();
}
window.slideGalleryModal = slideGalleryModal;

function selectGalleryModalImage(index) {
  activeModalImageIndex = index;
  updateGalleryModalUI();
}
window.selectGalleryModalImage = selectGalleryModalImage;

/* Helper to pre-select tester option in contact form */
function selectTesterOption(optionValue) {
  const selectEl = document.getElementById('reg-specialty');
  if (selectEl) {
    selectEl.value = optionValue;
  }
  const nameInput = document.getElementById('reg-name');
  if (nameInput) {
    setTimeout(() => nameInput.focus(), 450);
  }
}
window.selectTesterOption = selectTesterOption;

/* =========================================================================
   DOM READY & INITIALIZATION
   ========================================================================= */
function initRheivatechApp() {
  document.documentElement.classList.add('js-loaded');

  /* 0. Intersection Observer for Smooth On-Scroll Animations */
  const animElements = document.querySelectorAll('.animate-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    animElements.forEach(el => observer.observe(el));
  } else {
    animElements.forEach(el => el.classList.add('is-visible'));
  }

  /* 1. Render Founding Collective Carousel (Email only in details, LinkedIn ONLY on image, no Focus/Status) */
  const carouselTrack = document.getElementById('carousel-track');
  if (carouselTrack) {
    carouselTrack.innerHTML = FOUNDERS_REGISTRY.map((founder, index) => {
      const idNum = String(index + 1).padStart(2, '0');
      const linkedinHref = founder.linkedinUrl;
      const emailHref = `mailto:${founder.email}`;

      const imgClass = founder.isPortrait
        ? "w-full h-full object-cover object-top transition-transform duration-300 group-hover/avatar:scale-105 relative z-10"
        : "w-full h-full object-contain p-6 transition-transform duration-300 group-hover/avatar:scale-105 relative z-10";

      const visualContent = founder.imageUrl
        ? `<img 
            src="${founder.imageUrl}" 
            alt="${founder.name}" 
            referrerPolicy="no-referrer"
            onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
            class="${imgClass}"
          />
          <div class="hidden w-full h-full flex-col items-center justify-center relative z-10 select-none">
            <div class="w-20 h-20 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-sans font-extrabold text-2xl tracking-wider shadow-sm mb-2">
              ${founder.initials}
            </div>
            <span class="font-mono text-[11px] text-slate-500 font-medium">${founder.name}</span>
          </div>`
        : `<div class="w-full h-full flex flex-col items-center justify-center relative z-10 select-none">
            <div class="w-20 h-20 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-sans font-extrabold text-2xl tracking-wider shadow-sm mb-2">
              ${founder.initials}
            </div>
            <span class="font-mono text-[11px] text-slate-500 font-medium">${founder.name}</span>
          </div>`;

      return `
        <div class="w-full min-w-full flex-shrink-0 p-5 sm:p-10 md:px-16 md:py-12 flex items-center justify-center">
          <div class="flex flex-col-reverse lg:flex-row gap-6 lg:gap-12 items-center justify-between w-full max-w-4xl">
            
            <!-- Left Side: Member Details (Email only; no Focus/Status; no duplicate LinkedIn button) -->
            <div class="flex-1 text-left space-y-4 w-full">
              <div>
                <span class="font-mono text-xs text-sky-700 font-semibold block mb-1">Member ${idNum} · Founding Collective</span>
                <h3 class="font-sans font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-tight">${founder.name}</h3>
                <p class="font-mono text-xs font-medium text-slate-500 mt-1">${founder.title}</p>
              </div>
              
              <div class="h-px bg-slate-200"></div>
              
              <p class="font-sans text-sm sm:text-base text-slate-600 leading-relaxed">
                ${founder.bio}
              </p>

              <!-- Connect Action: Email Only -->
              <div class="pt-1">
                <a href="${emailHref}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-sky-500 hover:text-sky-700 font-mono text-xs font-semibold transition-colors shadow-sm">
                  <svg class="w-4 h-4 fill-none stroke-current stroke-2 shrink-0" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <span>${founder.email}</span>
                </a>
              </div>
            </div>

            <!-- Right Side: Image Frame with LinkedIn Button Sitting on Top of the Image -->
            <div class="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm flex items-center justify-center group/avatar shrink-0">
              <div class="absolute inset-0 bg-gradient-to-tr from-slate-50 to-sky-50/40"></div>
              
              ${visualContent}

              <!-- Persistent LinkedIn Button sitting directly on top of the image -->
              <a 
                href="${linkedinHref}" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="absolute bottom-3 right-3 z-30 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 hover:bg-sky-700 text-white font-mono text-[11px] font-semibold shadow-md transition-colors"
                aria-label="Connect with ${founder.name} on LinkedIn"
              >
                <svg class="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                <span>LinkedIn</span>
              </a>
            </div>

          </div>
        </div>
      `;
    }).join('');
  }

  /* 1b. Render Team Indicator Pills/Dots */
  function updateTeamIndicators() {
    const dotsContainer = document.getElementById('team-indicator-dots');
    if (!dotsContainer) return;
    dotsContainer.innerHTML = FOUNDERS_REGISTRY.map((founder, idx) => {
      const isActive = idx === currentSlide;
      return `
        <button
          onclick="jumpToTeamSlide(${idx})"
          class="${isActive ? 'w-7 h-2 rounded-full bg-sky-600' : 'w-2 h-2 rounded-full bg-slate-300 hover:bg-slate-400'} transition-all duration-200 cursor-pointer focus:outline-none"
          aria-label="View ${founder.name}"
          aria-selected="${isActive}"
          role="tab"
        ></button>
      `;
    }).join('');
  }

  /* 2. Initialize OvraxHR Preview Carousel */
  updateOvraxPreviewUI();

  /* 3. Render Rheivada Analytics Hub Cards (OvraxHR & Upcoming Finance Platform) */
  const portfolioContainer = document.getElementById('analytics-portfolio-container');
  if (portfolioContainer) {
    portfolioContainer.innerHTML = APPS_REGISTRY.map((item, index) => {
      const specNumber = index + 1;
      const linkAction = item.isExternal
        ? `<a href="${item.liveUrl}" target="_blank" rel="noopener noreferrer" class="text-sky-700 hover:text-sky-900 font-semibold hover:underline">${item.ctaLabel} &rarr;</a>`
        : `<a href="#join" onclick="selectTesterOption('finance_waitlist')" class="text-sky-700 hover:text-sky-900 font-semibold hover:underline">${item.ctaLabel} &rarr;</a>`;

      return `
        <div class="border border-slate-200 rounded-2xl p-6 bg-white flex flex-col justify-between hover:border-sky-300 transition-colors">
          <div class="space-y-4">
            <div 
              onclick="openPortfolioGalleryModal('${item.id}', 0)"
              class="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center cursor-pointer group/thumb"
              title="Click to inspect screenshots"
            >
              <img 
                src="${item.displayImage || item.gallery[0]}" 
                alt="${item.title}" 
                referrerPolicy="no-referrer"
                onerror="this.onerror=null;this.src='${NEW_LOGO_PATH}'"
                class="w-full h-full object-cover transition-transform duration-300 group-hover/thumb:scale-105"
              />
              <div class="absolute inset-0 bg-slate-900/45 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center text-white font-mono text-xs font-semibold">
                Inspect Gallery (${item.gallery.length} Images)
              </div>
            </div>

            <div class="space-y-2">
              <div class="flex items-center justify-between text-xs font-mono">
                <span class="text-sky-700 font-semibold">${item.tag}</span>
                <span class="text-slate-500">${item.badge}</span>
              </div>
              <h4 class="font-sans font-bold text-lg text-slate-900">
                ${item.title}
              </h4>
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-700">
                ${item.rheivadaRole}
              </div>
              <p class="font-sans text-xs text-slate-600 leading-relaxed">
                ${item.summary}
              </p>
            </div>
          </div>
          
          <div class="mt-6 pt-3 border-t border-slate-100 flex justify-between items-center text-xs font-mono text-slate-500">
            ${linkAction}
            <span class="font-semibold text-slate-400">APP 0${specNumber}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  /* 4. Phases click-to-toggle dropdown */
  const phasesBtn = document.getElementById('phases-dropdown-btn');
  const phasesMenu = document.getElementById('phases-dropdown-menu');
  const appsBtn = document.getElementById('apps-dropdown-btn');
  const appsMenu = document.getElementById('apps-dropdown-menu');

  if (phasesBtn && phasesMenu) {
    phasesBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      phasesMenu.classList.toggle('hidden');
      if (appsMenu) appsMenu.classList.add('hidden');
      const chevron = phasesBtn.querySelector('i[data-lucide="chevron-down"]');
      if (chevron) chevron.classList.toggle('rotate-180');
    });

    document.addEventListener('click', (e) => {
      if (!phasesBtn.contains(e.target) && !phasesMenu.contains(e.target)) {
        phasesMenu.classList.add('hidden');
        const chevron = phasesBtn.querySelector('i[data-lucide="chevron-down"]');
        if (chevron) chevron.classList.remove('rotate-180');
      }
    });
  }

  /* 4b. Apps click-to-toggle dropdown */
  if (appsBtn && appsMenu) {
    appsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      appsMenu.classList.toggle('hidden');
      if (phasesMenu) phasesMenu.classList.add('hidden');
      const chevron = appsBtn.querySelector('i[data-lucide="chevron-down"]');
      if (chevron) chevron.classList.toggle('rotate-180');
    });

    document.addEventListener('click', (e) => {
      if (!appsBtn.contains(e.target) && !appsMenu.contains(e.target)) {
        appsMenu.classList.add('hidden');
        const chevron = appsBtn.querySelector('i[data-lucide="chevron-down"]');
        if (chevron) chevron.classList.remove('rotate-180');
      }
    });
  }

  /* 5. Page View Progress Tracking Bar */
  window.addEventListener('scroll', () => {
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      progressBar.style.width = scrolled + "%";
    }
  });

  /* 6. Initialize Lucide Icons */
  if (window.lucide) {
    window.lucide.createIcons();
  }

  /* 7. Subtle Robot Head animation behind logo (reveals just half of its face) */
  const robotHead = document.getElementById('robot-head');
  if (robotHead) {
    setInterval(() => {
      robotHead.style.transform = 'translate(7px, -50%)';
      robotHead.classList.remove('opacity-0');
      robotHead.classList.add('opacity-100');
      
      setTimeout(() => {
        robotHead.style.transform = 'translate(-50%, -50%)';
        robotHead.classList.remove('opacity-100');
        robotHead.classList.add('opacity-0');
      }, 2000);
    }, 5000);
  }

  /* 8. RheivaAI Preview Modal Handlers */
  const logoLink = document.getElementById('logo-link');
  const aiModal = document.getElementById('ai-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');

  function openAiModal(e) {
    if (e) e.preventDefault();
    if (aiModal) {
      aiModal.classList.remove('hidden');
      lockBodyScroll();
      if (window.lucide) window.lucide.createIcons();
    }
  }

  function closeAiModal() {
    if (aiModal) {
      aiModal.classList.add('hidden');
      unlockBodyScroll();
    }
  }

  if (logoLink) logoLink.addEventListener('click', openAiModal);
  if (robotHead) {
    robotHead.addEventListener('click', (e) => {
      e.stopPropagation();
      openAiModal(e);
    });
  }
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeAiModal);
  if (aiModal) {
    aiModal.addEventListener('click', (e) => {
      if (e.target === aiModal) closeAiModal();
    });
  }

  /* Global ESC & Arrow Key Handlers */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const aiModalElem = document.getElementById('ai-modal');
      const submitModalElem = document.getElementById('submit-modal');
      const galleryModalElem = document.getElementById('portfolio-gallery-modal');
      const appSpecModalElem = document.getElementById('app-spec-modal');

      if (aiModalElem) aiModalElem.classList.add('hidden');
      if (submitModalElem) submitModalElem.classList.add('hidden');
      if (galleryModalElem) galleryModalElem.classList.add('hidden');
      if (appSpecModalElem) appSpecModalElem.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    } else if (e.key === 'ArrowLeft') {
      const galleryModalElem = document.getElementById('portfolio-gallery-modal');
      if (galleryModalElem && !galleryModalElem.classList.contains('hidden')) {
        slideGalleryModal('prev');
      }
    } else if (e.key === 'ArrowRight') {
      const galleryModalElem = document.getElementById('portfolio-gallery-modal');
      if (galleryModalElem && !galleryModalElem.classList.contains('hidden')) {
        slideGalleryModal('next');
      }
    }
  });

  /* 9. Handle AI Notify Subscription */
  window.handleAiNotify = function(e) {
    if (e) e.preventDefault();
    const emailInput = document.getElementById('ai-notify-email');
    const statusBox = document.getElementById('ai-notify-status');
    const submitBtn = document.getElementById('ai-notify-submit-btn');

    if (emailInput && emailInput.value.trim()) {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Subscribed';
      }
      if (statusBox) statusBox.classList.remove('hidden');
      emailInput.disabled = true;
    }
  };

  /* 10. System Clock & Node Telemetry */
  const hudClock = document.getElementById('hud-clock');
  const hudNodes = document.getElementById('hud-nodes');
  const hudCpu = document.getElementById('hud-cpu');

  function startSimulators() {
    const updateClock = () => {
      const now = new Date();
      if (hudClock) hudClock.textContent = now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    };
    updateClock();
    setInterval(updateClock, 1000);

    let nodes = 148;
    setInterval(() => {
      const delta = Math.floor(Math.random() * 5) - 2;
      nodes = Math.max(140, Math.min(160, nodes + delta));
      if (hudNodes) hudNodes.textContent = `${nodes} NODES`;

      const cpu = (1.5 + Math.random() * 2.5).toFixed(2);
      if (hudCpu) hudCpu.textContent = `${cpu}%`;
    }, 3000);
  }
  startSimulators();

  /* 11. Mobile Menu Toggle */
  function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) menu.classList.toggle('hidden');
  }
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  if (mobileToggle) mobileToggle.addEventListener('click', toggleMobileMenu);
  window.toggleMobileMenu = toggleMobileMenu;

  /* 12. Infrastructure Pillar Selection */
  const phaseData = {
    1: {
      tag: 'Pillar 01 Specification',
      title: 'Earth Specification',
      metrics: [
        { label: 'Ecosystem Nativity', value: '100% Regional' },
        { label: 'Climate Resilience', value: 'Up to 65°C' },
        { label: 'Power Profile', value: 'Passive Solar' },
        { label: 'Carbon Target', value: 'Net Zero' }
      ]
    },
    2: {
      tag: 'Pillar 02 Specification',
      title: 'Technology Specification',
      metrics: [
        { label: 'Analytics Core', value: 'Rheivada AI' },
        { label: 'Active Software', value: 'OvraxHR Beta' },
        { label: 'Next Platform', value: 'Finance & Budgeting' },
        { label: 'Autonomy', value: 'Air-Gapped Ready' }
      ]
    },
    3: {
      tag: 'Pillar 03 Specification',
      title: 'Human Specification',
      metrics: [
        { label: 'Connection', value: 'Human-Centered' },
        { label: 'Business Focus', value: 'Growth & Scale' },
        { label: 'Feedback Loop', value: 'Open Beta Testing' },
        { label: 'Data Ownership', value: '100% Sovereign' }
      ]
    }
  };

  function selectPhase(phaseId) {
    for (let i = 1; i <= 3; i++) {
      const card = document.getElementById(`phase-card-${i}`);
      if (!card) continue;
      const label = card.querySelector('span');

      if (i === phaseId) {
        card.className = "relative rounded-2xl border p-6 sm:p-7 bg-white cursor-pointer transition-all duration-200 select-none border-sky-500 shadow-sm ring-1 ring-sky-500/20";
        if (label) label.className = "font-mono text-xs text-sky-700 font-semibold";
      } else {
        card.className = "relative rounded-2xl border p-6 sm:p-7 bg-white cursor-pointer transition-all duration-200 select-none border-slate-200 hover:border-sky-300";
        if (label) label.className = "font-mono text-xs text-slate-500 font-semibold";
      }
    }

    const data = phaseData[phaseId];
    if (data) {
      const specPhaseNum = document.getElementById('spec-phase-num');
      const specPhaseTitle = document.getElementById('spec-phase-title');
      const grid = document.getElementById('spec-metrics-grid');

      if (specPhaseNum) specPhaseNum.textContent = data.tag;
      if (specPhaseTitle) specPhaseTitle.textContent = data.title;
      if (grid) {
        grid.innerHTML = data.metrics.map(m => `
          <div class="p-4 border border-slate-100 rounded-xl bg-slate-50/70">
            <span class="text-[11px] text-slate-500 font-medium block mb-1">${m.label}</span>
            <span class="text-slate-900 font-mono text-sm font-bold">${m.value}</span>
          </div>
        `).join('');
      }
    }
  }
  window.selectPhase = selectPhase;

  /* 13. Interactive Terminal Shell Logic */
  const terminalScreen = document.getElementById('terminal-screen');
  
  function appendTerminalLog(line, isResponse = false) {
    if (!terminalScreen) return;
    const div = document.createElement('div');
    if (isResponse) {
      div.innerHTML = line;
    } else {
      div.innerHTML = `<span class="text-sky-400 font-bold">&gt;</span> <span class="text-white">${line}</span>`;
    }
    terminalScreen.appendChild(div);
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
  }

  function handleTerminalSubmit(e) {
    if (e.key === 'Enter') {
      const input = document.getElementById('terminal-input');
      if (!input) return;
      const rawCmd = input.value.trim();
      input.value = '';
      if (!rawCmd) return;
      executeCommand(rawCmd);
    }
  }
  window.handleTerminalSubmit = handleTerminalSubmit;

  function executeQuickCommand(cmd) {
    executeCommand(cmd);
    const input = document.getElementById('terminal-input');
    if (input) input.focus();
  }
  window.executeQuickCommand = executeQuickCommand;

  function executeCommand(rawCmd) {
    const cmd = rawCmd.toLowerCase().trim();
    appendTerminalLog(rawCmd, false);

    setTimeout(() => {
      if (cmd === 'help') {
        appendTerminalLog(`
          <div class="text-sky-300 font-bold">Available Commands:</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1 text-slate-300 text-xs mt-1">
            <div><b class="text-sky-400">apps</b> : OvraxHR beta &amp; upcoming Finance platform</div>
            <div><b class="text-sky-400">founders</b> : Founding collective bios &amp; contacts</div>
            <div><b class="text-sky-400">phases</b> : Roadmap &amp; evolution milestones</div>
            <div><b class="text-sky-400">analysis</b> : Open Rheivada Analytics Hub</div>
            <div><b class="text-sky-400">intellect</b> : Open RheivaAI Architecture panel</div>
            <div><b class="text-sky-400">contact</b> : Direct messaging &amp; social links</div>
            <div><b class="text-sky-400">clear</b> : Clear terminal output</div>
          </div>
        `, true);
      } else if (cmd === 'apps' || cmd === 'status') {
        appendTerminalLog(`
          <div class="text-sky-300 font-bold">Rheivatech Apps Status:</div>
          <div class="text-slate-200 mt-1">• <b>OvraxHR</b> (Unified from Skrimlap &amp; Teamgrid) — <span class="text-emerald-400">In Development · Seeking Beta Testers</span></div>
          <div class="text-slate-300 pl-3">Link: <a href="${OVRAXHR_URL}" target="_blank" rel="noopener noreferrer" class="text-sky-400 underline">${OVRAXHR_URL}</a></div>
          <div class="text-slate-200 mt-1">• <b>Financial Analysis &amp; Fund Budgeting Platform</b> — <span class="text-amber-300">Planned after OvraxHR success (Rheivada V2 AI)</span></div>
        `, true);
      } else if (cmd === 'founders') {
        appendTerminalLog(`
          <div class="text-sky-300 font-bold">Founding Collective:</div>
          <div class="text-slate-200 mt-1">1. <b>Omotayo Oladapo Dan</b> — Founder, CEO &amp; Cloud Architect (<a href="mailto:dantayo58@gmail.com" class="text-sky-400 underline">dantayo58@gmail.com</a>)</div>
          <div class="text-slate-200">2. <b>Balikis Abdul-Lateef</b> — Co-Founder &amp; Data Scientist / Analyst (<a href="mailto:abdullateefbalikis37@gmail.com" class="text-sky-400 underline">abdullateefbalikis37@gmail.com</a>)</div>
          <div class="text-slate-200">3. <b>Akwiwu Kachi Nwando</b> — Brand Director (<a href="mailto:kachiakwiwu@gmail.com" class="text-sky-400 underline">kachiakwiwu@gmail.com</a>)</div>
        `, true);
      } else if (cmd === 'phases') {
        appendTerminalLog(`
          <div class="text-sky-300 font-bold">Evolution Roadmap:</div>
          <div class="text-emerald-400">• Phase 00 (Active Beta): OvraxHR powered by Rheivada AI — Recruiting testers</div>
          <div class="text-sky-400">• Phase 01 (Next Planned): Financial Analysis &amp; Fund Budgeting with Rheivada V2 + RheivaAI Core</div>
          <div class="text-slate-400">• Phase 02 (H1 2027): Custom Silicon SoCs &amp; Solar Microwave Mesh</div>
          <div class="text-slate-400">• Phase 03 (H2 2027): Autonomous Heavy Mobility Systems</div>
        `, true);
      } else if (cmd === 'analysis') {
        appendTerminalLog('<span class="text-amber-400">Opening Rheivada Analytics Hub...</span>', true);
        const sec = document.getElementById('analytics-section');
        if (sec) {
          sec.classList.remove('hidden');
          sec.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (cmd === 'intellect') {
        appendTerminalLog('<span class="text-sky-400">Opening RheivaAI Architecture Panel...</span>', true);
        const sec = document.getElementById('intellect-section');
        if (sec) {
          sec.classList.remove('hidden');
          sec.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (cmd === 'contact') {
        appendTerminalLog(`
          <div class="text-sky-300 font-bold">Direct Communications:</div>
          <div class="text-slate-300">• Email: <a href="mailto:contact@rheivatech.space" class="text-sky-400 underline">contact@rheivatech.space</a></div>
          <div class="text-slate-300">• WhatsApp: <a href="https://wa.me/2348154058015" target="_blank" class="text-emerald-400 underline">Direct Chat</a></div>
          <div class="text-slate-300">• Facebook: <a href="https://www.facebook.com/share/18aoqNKfDe/" target="_blank" class="text-blue-400 underline">Rheivatech Page</a></div>
        `, true);
      } else if (cmd === 'clear') {
        if (terminalScreen) terminalScreen.innerHTML = '';
      } else {
        appendTerminalLog(`<div class="text-slate-400">Command not recognized: "${rawCmd}". Type "<b class="text-sky-400">help</b>" for options.</div>`, true);
      }
    }, 120);
  }

  /* 14. Founding Collective Carousel Controls */
  let currentSlide = 0;
  updateTeamIndicators();

  function slideCarousel(direction) {
    const track = document.getElementById('carousel-track');
    if (!track) return;
    const items = track.children;
    if (items.length === 0) return;
    const maxSlides = items.length - 1;

    if (direction === 'next') {
      currentSlide = currentSlide >= maxSlides ? 0 : currentSlide + 1;
    } else {
      currentSlide = currentSlide <= 0 ? maxSlides : currentSlide - 1;
    }

    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    updateTeamIndicators();
  }
  window.slideCarousel = slideCarousel;

  function jumpToTeamSlide(index) {
    const track = document.getElementById('carousel-track');
    if (!track || index < 0 || index >= track.children.length) return;
    currentSlide = index;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    updateTeamIndicators();
  }
  window.jumpToTeamSlide = jumpToTeamSlide;

  /* 15. Expandable Section Close Handlers */
  window.closeAnalyticsSection = function() {
    const sec = document.getElementById('analytics-section');
    if (sec) sec.classList.add('hidden');
  };

  window.closeIntellectSection = function() {
    const sec = document.getElementById('intellect-section');
    if (sec) sec.classList.add('hidden');
  };

  /* 16. Form Submission Handler (Wired to /api/contact backend) */
  window.handleRecruitSubmit = async function(event) {
    event.preventDefault();
    const name = document.getElementById('reg-name')?.value?.trim() || '';
    const email = document.getElementById('reg-email')?.value?.trim() || '';
    const specialtyEl = document.getElementById('reg-specialty');
    const specialty = specialtyEl?.value || '';
    const specialtyText = specialtyEl?.options[specialtyEl.selectedIndex]?.text || specialty;
    const statement = document.getElementById('reg-statement')?.value?.trim() || '';

    const modal = document.getElementById('submit-modal');
    const loadingState = document.getElementById('modal-loading-state');
    const successState = document.getElementById('modal-success-state');

    if (modal) {
      modal.classList.remove('hidden');
      lockBodyScroll();
      if (loadingState) loadingState.classList.remove('hidden');
      if (successState) successState.classList.add('hidden');
    }

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, specialty, statement })
      });
    } catch (_) {
      // Proceed cleanly to confirmation state even if offline
    }

    setTimeout(() => {
      if (loadingState) loadingState.classList.add('hidden');
      if (successState) successState.classList.remove('hidden');

      const successName = document.getElementById('m-success-name');
      const successEmail = document.getElementById('m-success-email');
      const successSpecialty = document.getElementById('m-success-specialty');

      if (successName) successName.textContent = name;
      if (successEmail) successEmail.textContent = email;
      if (successSpecialty) successSpecialty.textContent = specialtyText;

      const form = document.getElementById('recruitment-form');
      if (form) form.reset();

      if (window.lucide) window.lucide.createIcons();
    }, 500);
  };

  window.closeSubmitModal = function() {
    const modal = document.getElementById('submit-modal');
    if (modal) {
      modal.classList.add('hidden');
      unlockBodyScroll();
    }
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initRheivatechApp);
} else {
  initRheivatechApp();
}
