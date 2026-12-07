/**
 * ============================================================
 *  CUSTOMIZE YOUR 6-MONTH ANNIVERSARY GIFT HERE
 *  Edit names, your start date, letter paragraphs, timeline,
 *  photos, and reasons. Save and refresh the browser!
 * ============================================================
 */
const GIFT_CONFIG = {
  partnerName: "Isha ji",
  yourName: "Your Lucha",
  // Format: YYYY-MM-DDTHH:mm:ss (local time)
  startDate: "2026-06-08T00:00:00",
  letterDate: "December 8, 2026",
  heroSubtitle:
    "From nervous beginnings on June 8 to becoming your “lucha”—half a year with you, my Riya, my babe, my jaan.",
  letterParagraphs: [
    "My dearest Isha ji—my Riya, my baby, my jaan—six months ago today I was all nerves. Somewhere along the way, those nerves turned into late-night talks, our first meet, our first real date, and you calling me “lucha” like it was the most natural thing in the world.",
    "We haven’t had a fairytale without bumps. We’ve had small conflicts in August, big fights in November, SAT pressure, and an October where I was buried in work and sickness—yet through all of it, you stayed right beside me and proved that nothing is ever bigger than “us.”",
    "From dreaming about USA undergrad together to hiding your face over fuchka and lassi, every piece of these six months feels like a lifetime I never want to trade. Happy 6-month anniversary, jaan—here’s to us growing even stronger."
  ],
  timeline: [
    {
      date: "June 8, 2026",
      title: "From Nervousness to “Lucha”",
      description:
        "The day we started. All the early nervousness slowly melted into comfort, teasing, and you giving me my favorite nickname."
    },
    {
      date: "July 2026",
      title: "Late-Night Talks & Our First Real Date",
      description:
        "Hours disappearing on late-night calls, getting closer, finally meeting, and having our first real date together."
    },
    {
      date: "August 2026",
      title: "Nothing Is Bigger Than “Us”",
      description:
        "A few small conflicts came our way, and we learned early on that choosing each other matters more than winning an argument."
    },
    {
      date: "September 2026",
      title: "Dreaming of USA Undergrad Together",
      description:
        "Planning our future out loud—dreaming about undergrad in the USA and imagining all the miles we’d cross side by side."
    },
    {
      date: "October 2026",
      title: "You Stayed Beside Me",
      description:
        "A month of almost total busyness and sickness for me—and even when I had little to give, you never left my side."
    },
    {
      date: "November 2026",
      title: "My SAT, Big Fights & Growing Stronger",
      description:
        "Heavy SAT prep and some of our biggest fights yet—but instead of breaking us, it only made us hold on tighter."
    },
    {
      date: "December 8, 2026",
      title: "Happy Six Months (Feels Like Six Years)",
      description:
        "Half a year of loving you, Riya. Thank you for being my peace, my chaos, and my favorite person."
    }
  ],
  photos: [
    {
      image: "./Images/fuchka-date.jpeg",
      caption: "Fuchka, lassi & your shy hands",
      date: "Street-side evening",
      tilt: "-2.5deg"
    },
    {
      image: "./Images/pasta-date.jpeg",
      caption: "Us, pasta & my favorite smile",
      date: "Date night together",
      tilt: "2deg"
    },
    {
      image: "./Images/jhumka-smile.jpeg",
      caption: "Those jhumkas & that look, Riya",
      date: "My jaan",
      tilt: "-1.5deg"
    },
    {
      image: "./Images/bunny-phone.jpeg",
      caption: "Peeking behind the bunny phone",
      date: "Caught being adorable",
      tilt: "2.6deg"
    }
  ],
  reasons: [
    {
      tag: "Your Nickname for Me",
      quote: "How “lucha” sounds like the sweetest word in the world when it comes from you.",
      subtext: "Only you get to call me that, babe."
    },
    {
      tag: "October",
      quote: "The way you stayed right beside me when I was sick, exhausted, and buried in work.",
      subtext: "I’ll never forget how cared for you made me feel."
    },
    {
      tag: "Shy Moments",
      quote: "Hiding your face behind your hands over fuchka—or peeking behind your bunny phone.",
      subtext: "You’re effortlessly cute without even trying."
    },
    {
      tag: "Our Resilience",
      quote: "Even after August’s small bumps and November’s big fights, we always choose “us.”",
      subtext: "Nothing is bigger than us, jaan."
    },
    {
      tag: "Big Dreams",
      quote: "Dreaming about USA undergrad together and building a future that has both of us in it.",
      subtext: "Every goal feels better when you’re part of it."
    },
    {
      tag: "That Smile",
      quote: "Your warm smile in jhumkas—the one that makes my whole heart go quiet.",
      subtext: "My favorite view, every single time."
    },
    {
      tag: "Late Nights",
      quote: "Our July late-night talks where time stopped making sense and everything felt close.",
      subtext: "I could stay up talking to you forever."
    },
    {
      tag: "All of You",
      quote: "Whether I’m calling you Isha ji, Riya, babe, baby, or jaan—you’re home to me.",
      subtext: "Happy 6 months, my love."
    }
  ]
};

/* ============================================================
 *  INITIALIZATION & INTERACTIONS
 * ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  hydrateContent();
  initAmbientPetals();
  initScrollProgressFallback();
  initScrollRevealFallback();
  initEnvelope();
  initLiveCounter();
  initPolaroidGallery();
  initReasonsDeck();
});

function hydrateContent() {
  document.getElementById("hero-partner-name").textContent = GIFT_CONFIG.partnerName;
  document.getElementById("hero-subtitle").textContent = GIFT_CONFIG.heroSubtitle;
  document.getElementById("letter-date").textContent = GIFT_CONFIG.letterDate;
  document.getElementById("letter-salutation").textContent = `Dearest ${GIFT_CONFIG.partnerName},`;
  document.getElementById("letter-signature").textContent = GIFT_CONFIG.yourName;

  const letterBody = document.getElementById("letter-body");
  GIFT_CONFIG.letterParagraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterBody.appendChild(p);
  });

  const timelineList = document.getElementById("timeline-list");
  GIFT_CONFIG.timeline.forEach((item) => {
    const li = document.createElement("li");
    li.className = "timeline-item reveal-on-scroll";
    li.innerHTML = `
      <article class="timeline-card">
        <span class="timeline-date"></span>
        <h3></h3>
        <p></p>
      </article>
    `;
    li.querySelector(".timeline-date").textContent = item.date;
    li.querySelector("h3").textContent = item.title;
    li.querySelector("p").textContent = item.description;
    timelineList.appendChild(li);
  });
}

function initAmbientPetals() {
  const container = document.getElementById("ambient-petals");
  const toggleBtn = document.getElementById("motion-toggle");
  const toggleLabel = document.getElementById("motion-toggle-label");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reducedMotion) {
    const petalCount = 14;
    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${(i * 7.3 + (i % 3) * 2.1) % 100}%`;
      petal.style.setProperty("--size", `${10 + (i % 4) * 3}px`);
      petal.style.setProperty("--dur", `${14 + (i % 5) * 3}s`);
      petal.style.setProperty("--delay", `${-(i * 1.4)}s`);
      petal.style.setProperty("--sway", `${(i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 12)}px`);
      petal.style.setProperty("--alpha", `${0.2 + (i % 3) * 0.1}`);
      container.appendChild(petal);
    }
  }

  toggleBtn.addEventListener("click", () => {
    const isPaused = container.classList.toggle("is-paused");
    toggleBtn.classList.toggle("is-paused", isPaused);
    toggleLabel.textContent = isPaused ? "Play petals" : "Pause petals";
  });
}

function initScrollProgressFallback() {
  if (CSS.supports("animation-timeline", "scroll()")) return;
  const progress = document.getElementById("scroll-progress");

  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initScrollRevealFallback() {
  const supportsViewTimeline = CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
  const prefersNoMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

  if (supportsViewTimeline || !prefersNoMotion) return;

  const elements = document.querySelectorAll(".reveal-on-scroll");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => {
    el.classList.add("io-ready");
    observer.observe(el);
  });
}

function initEnvelope() {
  const wrapper = document.getElementById("envelope-wrapper");
  const sealBtn = document.getElementById("wax-seal-btn");
  const toggleBtn = document.getElementById("toggle-envelope-btn");
  const paper = document.getElementById("letter-paper");

  const setEnvelopeState = (open) => {
    wrapper.dataset.open = String(open);
    sealBtn.setAttribute("aria-expanded", String(open));
    paper.setAttribute("aria-hidden", String(!open));
    toggleBtn.textContent = open ? "Seal Envelope" : "Open Envelope";
  };

  sealBtn.addEventListener("click", () => setEnvelopeState(true));
  toggleBtn.addEventListener("click", () => {
    const isOpen = wrapper.dataset.open === "true";
    setEnvelopeState(!isOpen);
  });
}

function initLiveCounter() {
  const start = new Date(GIFT_CONFIG.startDate);
  const sinceLabel = document.getElementById("counter-since-label");
  sinceLabel.textContent = `Counting every moment since ${start.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  })}`;

  const monthsEl = document.getElementById("count-months");
  const daysEl = document.getElementById("count-days");
  const hoursEl = document.getElementById("count-hours");
  const minutesEl = document.getElementById("count-minutes");
  const secondsEl = document.getElementById("count-seconds");
  const statsRibbon = document.getElementById("stats-ribbon");

  const updateCounter = () => {
    const now = new Date();
    const diffMs = Math.max(0, now - start);

    const totalSeconds = Math.floor(diffMs / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);

    let months =
      (now.getFullYear() - start.getFullYear()) * 12 +
      (now.getMonth() - start.getMonth());
    if (now.getDate() < start.getDate()) months -= 1;
    months = Math.max(0, months);

    monthsEl.textContent = months.toLocaleString();
    daysEl.textContent = totalDays.toLocaleString();
    hoursEl.textContent = (totalHours % 24).toString().padStart(2, "0");
    minutesEl.textContent = (totalMinutes % 60).toString().padStart(2, "0");
    secondsEl.textContent = (totalSeconds % 60).toString().padStart(2, "0");

    return totalDays;
  };

  const days = updateCounter();
  setInterval(updateCounter, 1000);

  const stats = [
    { value: `${(days * 24).toLocaleString()}+`, label: "Hours in each other's orbit" },
    { value: `${Math.max(1, Math.round(days / 7)).toLocaleString()}`, label: "Weekends together" },
    { value: "∞", label: "Reasons to keep smiling" }
  ];

  stats.forEach((stat) => {
    const div = document.createElement("div");
    div.className = "stat-pill";
    div.innerHTML = `<strong></strong><span></span>`;
    div.querySelector("strong").textContent = stat.value;
    div.querySelector("span").textContent = stat.label;
    statsRibbon.appendChild(div);
  });
}

function createPlaceholderVisual(caption) {
  const box = document.createElement("div");
  box.className = "polaroid-placeholder";
  box.innerHTML = `
    <div>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
        <path d="M12 21s-7-4.5-9.5-9.2C.8 8.6 2.6 4.8 6.4 4.2c2.1-.3 4.2.7 5.6 2.4 1.4-1.7 3.5-2.7 5.6-2.4 3.8.6 5.6 4.4 3.9 7.6C19 16.5 12 21 12 21z"/>
      </svg>
      <span>Add your favorite photo here</span>
    </div>
  `;
  box.setAttribute("aria-label", caption);
  return box;
}

function initPolaroidGallery() {
  const grid = document.getElementById("polaroid-grid");
  const dialog = document.getElementById("photo-lightbox");
  const lightboxMedia = document.getElementById("lightbox-media");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxDate = document.getElementById("lightbox-date");

  GIFT_CONFIG.photos.forEach((photo) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "polaroid-card reveal-on-scroll";
    btn.style.setProperty("--tilt", photo.tilt || "0deg");

    const frame = document.createElement("div");
    frame.className = "polaroid-frame";

    if (photo.image) {
      const img = document.createElement("img");
      img.src = encodeURI(photo.image);
      img.alt = photo.caption;
      img.decoding = "async";
      frame.appendChild(img);
    } else {
      frame.appendChild(createPlaceholderVisual(photo.caption));
    }

    const caption = document.createElement("span");
    caption.className = "polaroid-caption";
    caption.textContent = photo.caption;

    const date = document.createElement("span");
    date.className = "polaroid-date";
    date.textContent = photo.date;

    btn.append(frame, caption, date);
    btn.addEventListener("click", () => {
      lightboxMedia.innerHTML = "";
      if (photo.image) {
        const img = document.createElement("img");
        img.src = encodeURI(photo.image);
        img.alt = photo.caption;
        lightboxMedia.appendChild(img);
      } else {
        lightboxMedia.appendChild(createPlaceholderVisual(photo.caption));
      }
      lightboxCaption.textContent = photo.caption;
      lightboxDate.textContent = photo.date;
      dialog.showModal();
    });

    grid.appendChild(btn);
  });

  // Fallback for browsers without native dialog closedby="any" (e.g. Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  }
}

function initReasonsDeck() {
  const reasons = GIFT_CONFIG.reasons;
  let currentIndex = 0;

  const card = document.getElementById("reason-card");
  const numberEl = document.getElementById("reason-number");
  const tagEl = document.getElementById("reason-tag");
  const quoteEl = document.getElementById("reason-quote");
  const subtextEl = document.getElementById("reason-subtext");

  const renderCard = (animate = true) => {
    const item = reasons[currentIndex];
    const applyText = () => {
      numberEl.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(reasons.length).padStart(2, "0")}`;
      tagEl.textContent = item.tag;
      quoteEl.textContent = `“${item.quote}”`;
      subtextEl.textContent = item.subtext;
    };

    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyText();
      return;
    }

    card.classList.add("is-switching");
    setTimeout(() => {
      applyText();
      card.classList.remove("is-switching");
    }, 150);
  };

  const go = (delta) => {
    currentIndex = (currentIndex + delta + reasons.length) % reasons.length;
    renderCard(true);
  };

  document.getElementById("prev-reason-btn").addEventListener("click", () => go(-1));
  document.getElementById("next-reason-btn").addEventListener("click", () => go(1));
  document.getElementById("shuffle-reason-btn").addEventListener("click", () => {
    if (reasons.length <= 1) return;
    let next = currentIndex;
    while (next === currentIndex) {
      next = Math.floor(Math.random() * reasons.length);
    }
    currentIndex = next;
    renderCard(true);
  });

  card.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  });

  // Touch / pointer swipe support for mobile & iPad
  let startX = null;
  let startY = null;
  card.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
    startY = e.clientY;
  });
  card.addEventListener("pointerup", (e) => {
    if (startX === null || startY === null) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    startX = null;
    startY = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? 1 : -1);
    }
  });

  renderCard(false);
}
