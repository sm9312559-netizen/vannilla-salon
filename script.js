import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

// Your Firebase configuration (Replace this with your own config from the Firebase Console)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

(() => {
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector("#nav-links");
  const year = document.querySelector("#year");

  // Preloader Logic
  window.addEventListener("load", () => {
    const preloader = document.querySelector("#preloader");
    if (preloader) {
      preloader.classList.add("is-hidden");
      document.body.classList.add("is-loaded");
    }
  });

  // Footer year
  if (year) year.textContent = String(new Date().getFullYear());

  // Sticky header visual state
  const setScrolled = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  setScrolled();
  window.addEventListener("scroll", setScrolled, { passive: true });

  // Mobile menu
  const setMenuOpen = (open) => {
    if (!toggle || !links) return;
    toggle.setAttribute("aria-expanded", String(open));
    links.classList.toggle("is-open", open);
  };

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });
  }

  // Close menu on outside click (mobile)
  document.addEventListener("click", (e) => {
    if (!toggle || !links || !nav) return;
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    if (!isOpen) return;
    if (nav.contains(e.target)) return;
    setMenuOpen(false);
  });

  // Smooth scrolling + close menu when navigating
  const navAnchors = document.querySelectorAll('a[href^="#"]');
  navAnchors.forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      setMenuOpen(false);
      target.scrollIntoView({ behavior: "smooth", block: "start" });

      // Keep URL in sync without jump
      history.pushState(null, "", href);
    });
  });

  // Booking form submission
  const bookingForm = document.querySelector("#booking-form");
  const formSuccess = document.querySelector("#form-success");

  if (bookingForm && formSuccess) {
    bookingForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const formData = new FormData(bookingForm);
      const bookingData = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        service: formData.get("service"),
        date: formData.get("date"),
        time: formData.get("time"),
        createdAt: serverTimestamp()
      };

      try {
        // Disable button while loading
        const submitBtn = bookingForm.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerText = "Processing...";
        }

        // Save to Firestore
        await addDoc(collection(db, "appointments"), bookingData);

        // Show success
        bookingForm.classList.add("is-hidden");
        setTimeout(() => {
          formSuccess.classList.add("is-visible");
          formSuccess.setAttribute("aria-hidden", "false");
        }, 400);

      } catch (error) {
        console.error("Booking error:", error);
        alert("Something went wrong. Please try again later.");
        const submitBtn = bookingForm.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerText = "Request Appointment";
        }
      }
    });
  }

  // Escape key closes mobile menu
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    setMenuOpen(false);
  });

  // Scroll reveal (IntersectionObserver)
  const revealEls = Array.from(document.querySelectorAll('[class*="reveal-"]'));
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    ?.matches;

  if (!reduceMotion && revealEls.length) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-revealed"));
  }
  // Testimonial Slider
  const track = document.querySelector(".slider-track");
  const slides = Array.from(track?.children || []);
  const dots = Array.from(document.querySelectorAll(".dot"));
  let currentIdx = 0;
  let slideInterval;

  const updateSlider = (index) => {
    if (!track) return;
    currentIdx = index;
    track.style.transform = `translateX(-${currentIdx * 100}%)`;
    
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIdx);
    });
  };

  const nextSlide = () => {
    if (!slides.length) return;
    currentIdx = (currentIdx + 1) % slides.length;
    updateSlider(currentIdx);
  };

  const startAutoSlide = () => {
    slideInterval = setInterval(nextSlide, 5000);
  };

  const stopAutoSlide = () => {
    clearInterval(slideInterval);
  };

  if (track && slides.length) {
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        stopAutoSlide();
        updateSlider(i);
        startAutoSlide();
      });
    });

    startAutoSlide();
    track.addEventListener("mouseenter", stopAutoSlide);
    track.addEventListener("mouseleave", startAutoSlide);
  }

  // Lightbox Logic
  const lightbox = document.querySelector("#lightbox");
  const lightboxImg = lightbox?.querySelector(".lightbox__img");
  const lightboxCaption = lightbox?.querySelector(".lightbox__caption");
  const closeBtn = lightbox?.querySelector(".lightbox__close");
  const galleryItems = document.querySelectorAll(".gallery-item");

  const openLightbox = (item) => {
    const img = item.querySelector("img");
    const caption = item.querySelector(".gallery-img").alt;
    const src = img.src;

    if (lightboxImg && lightboxCaption && lightbox) {
      lightboxImg.src = src;
      lightboxCaption.textContent = caption;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
  };

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  closeBtn?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Comparison Slider Logic
  const comparisonSlider = document.querySelector(".comparison-slider");
  const comparisonAfter = comparisonSlider?.querySelector(".comparison-after");
  const comparisonHandle = comparisonSlider?.querySelector(".comparison-handle");

  if (comparisonSlider && comparisonAfter && comparisonHandle) {
    const handleMove = (e) => {
      const rect = comparisonSlider.getBoundingClientRect();
      const x = (e.pageX || e.touches?.[0].pageX) - rect.left;
      const position = Math.max(0, Math.min(x, rect.width));
      const percentage = (position / rect.width) * 100;

      comparisonAfter.style.width = `${percentage}%`;
      comparisonHandle.style.left = `${percentage}%`;
    };

    comparisonSlider.addEventListener("mousemove", (e) => {
      if (e.buttons === 1) handleMove(e);
    });
    comparisonSlider.addEventListener("touchmove", handleMove);
    comparisonSlider.addEventListener("mousedown", handleMove);
  }

  // Offer Modal Logic
  const offerModal = document.querySelector("#offer-modal");
  const modalClose = offerModal?.querySelector(".modal-close");
  const modalCta = offerModal?.querySelector(".modal-cta");

  const showModal = () => {
    if (offerModal && !localStorage.getItem("offerDismissed")) {
      offerModal.classList.add("is-visible");
      offerModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
  };

  const closeModal = () => {
    if (offerModal) {
      offerModal.classList.remove("is-visible");
      offerModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      localStorage.setItem("offerDismissed", "true");
    }
  };

  if (offerModal) {
    setTimeout(showModal, 3000);
    modalClose?.addEventListener("click", closeModal);
    modalCta?.addEventListener("click", closeModal);
    offerModal.addEventListener("click", (e) => {
      if (e.target === offerModal) closeModal();
    });
  }
})();

