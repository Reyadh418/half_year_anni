/**
 * ============================================================
 *  CUSTOMIZE YOUR 6-MONTH ANNIVERSARY GIFT HERE
 *  Edit names, your start date, letter paragraphs, timeline,
 *  photos, and reasons. Save and refresh the browser!
 * ============================================================
 */
const GIFT_CONFIG = {
  partnerName: "My Love",
  yourName: "Yours Always",
  // Format: YYYY-MM-DDTHH:mm:ss (local time)
  startDate: "2026-06-08T00:00:00",
  letterDate: "December 8, 2026",
  heroSubtitle:
    "Half a year of quiet mornings, inside jokes, and my favorite moments—all because of you.",
  letterParagraphs: [
    "Six months ago, my favorite chapter quietly began. What I love most isn’t just the big milestones—it’s how effortless everything feels when you’re around.",
    "Thank you for every laugh we’ve shared, every late-night conversation, and every little moment where you made an ordinary day feel unforgettable.",
    "This page is just a small keepsake to remind you how deeply appreciated, admired, and loved you are—today and in every month waiting for us."
  ],
  timeline: [
    {
      date: "Month 1 • June",
      title: "Where It All Started",
      description:
        "The day we decided to take a chance on us—and I still remember how nervous and happy I felt."
    },
    {
      date: "Month 2 • July",
      title: "Our First Late-Night Talks",
      description:
        "Hours felt like minutes. Somewhere between the jokes and quiet pauses, you became my favorite person to talk to."
    },
    {
      date: "Month 3 • August",
      title: "Learning Your Little Habits",
      description:
        "Your favorite coffee order, the way your eyes light up when you’re excited, and all the tiny details I adore."
    },
    {
      date: "Month 4 • September",
      title: "Our Favorite Adventure",
      description:
        "Getting a little lost, laughing through it anyway, and realizing anywhere feels right as long as we’re together."
    },
    {
      date: "Month 5 • October",
      title: "Cozy Evenings & Comfort",
      description:
        "By month five, being with you felt like home—warm, calm, and endlessly reassuring."
    },
    {
      date: "Month 6 • December",
      title: "Half a Year of Us",
      description:
        "183+ days later, I’m even more grateful for you than on day one. Happy 6 months, my love."
    }
  ],
  photos: [
    {
      // Replace `image: ""` with a path like "assets/photo1.jpg"
      image: "",
      caption: "Day one & butterflies",
      date: "June 2026",
      tilt: "-2.5deg"
    },
    {
      image: "",
      caption: "My favorite smile",
      date: "July 2026",
      tilt: "2deg"
    },
    {
      image: "",
      caption: "Golden hour together",
      date: "September 2026",
      tilt: "-1.5deg"
    },
    {
      image: "",
      caption: "Six months & counting",
      date: "December 2026",
      tilt: "2.6deg"
    }
  ],
  reasons: [
    {
      tag: "Your Laugh",
      quote: "The way your laugh can turn my worst day around in half a second.",
      subtext: "Honestly, it’s my favorite sound in the world."
    },
    {
      tag: "Kindness",
      quote: "How gently and thoughtfully you care for the people around you.",
      subtext: "You make everyone feel seen."
    },
    {
      tag: "Comfort",
      quote: "How quiet moments with you never feel empty—they feel peaceful.",
      subtext: "Just sitting next to you is enough."
    },
    {
      tag: "Inside Jokes",
      quote: "Our ridiculous inside jokes that nobody else would ever understand.",
      subtext: "And how we still laugh at them every time."
    },
    {
      tag: "Your Mind",
      quote: "Listening to you talk about the things you love and care about.",
      subtext: "I could listen to you for hours."
    },
    {
      tag: "Support",
      quote: "The way you believe in me, even on days when I’m doubting myself.",
      subtext: "You make me want to be my best self."
    },
    {
      tag: "Little Things",
      quote: "Every good-morning text, warm hug, and small check-in you send.",
      subtext: "You never let me forget I’m on your mind."
    },
    {
      tag: "Our Future",
      quote: "How excited I am for every month, season, and memory still ahead of us.",
      subtext: "Six months is just the beginning."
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
      img.src = photo.image;
      img.alt = photo.caption;
      img.loading = "lazy";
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
        img.src = photo.image;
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

  renderCard(false);
}
