// ===== Helpers =====
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initActiveLinkOnScroll();
  initThemeToggle();
  initPortfolioTabs();
  initTestimonialsCarousel();
  initSettingsSidebar();
  initScrollToTop();
  initCustomSelects();
  initContactForm();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

// ===== Mobile Menu =====
function initMobileMenu() {
  const navLinks = document.querySelector(".nav-links");
  const container = document.querySelector("#header .container");
  if (!navLinks || !container) return;

  const btn = document.createElement("button");
  btn.className = "mobile-menu-btn lg:hidden text-slate-900 dark:text-white text-2xl focus:outline-none";
  btn.setAttribute("aria-label", "فتح القائمة");
  btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  container.appendChild(btn);

  function closeMenu() {
    navLinks.classList.remove("active");
    btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    btn.setAttribute("aria-label", "فتح القائمة");
  }

  btn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    btn.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    btn.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
  });

  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
}

// ===== 1) Active Link On Scroll =====
function initActiveLinkOnScroll() {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateActiveLink() {
    let currentId = "";

    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 100) {
        currentId = section.id;
      }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
      currentId = sections[sections.length - 1].id;
    }

    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", debounce(updateActiveLink, 50));
  updateActiveLink();
}

// ===== 2) Dark / Light Theme =====
function initThemeToggle() {
  const btn = document.getElementById("theme-toggle-button");
  const html = document.documentElement;
  if (!btn) return;

  const savedTheme = localStorage.getItem("theme") || "dark";
  if (savedTheme === "dark") {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }

  btn.addEventListener("click", () => {
    const isDark = html.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

// ===== 3) Portfolio Tabs =====
function initPortfolioTabs() {
  const filters = document.querySelectorAll(".portfolio-filter");
  const items = document.querySelectorAll(".portfolio-item");
  if (!filters.length || !items.length) return;

  const activeClasses = ["active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50"];
  const inactiveClasses = ["bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700"];

  items.forEach((item) => {
    item.style.transition = "opacity 0.3s ease, transform 0.3s ease";
  });

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filters.forEach((f) => {
        f.classList.remove(...activeClasses);
        f.classList.add(...inactiveClasses);
      });
      btn.classList.remove(...inactiveClasses);
      btn.classList.add(...activeClasses);

      items.forEach((item) => {
        item.style.opacity = "0";
        item.style.transform = "scale(0.8)";
      });

      setTimeout(() => {
        items.forEach((item) => {
          const show = filter === "all" || item.dataset.category === filter;
          item.style.display = show ? "block" : "none";
        });

        setTimeout(() => {
          items.forEach((item) => {
            if (item.style.display !== "none") {
              item.style.opacity = "1";
              item.style.transform = "scale(1)";
            }
          });
        }, 50);
      }, 300);
    });
  });
}

// ===== 4) Testimonials Carousel =====
function initTestimonialsCarousel() {
  const track = document.getElementById("testimonials-carousel");
  const prevBtn = document.getElementById("prev-testimonial");
  const nextBtn = document.getElementById("next-testimonial");
  const cards = document.querySelectorAll(".testimonial-card");
  const firstDot = document.querySelector(".carousel-indicator");
  if (!track || !prevBtn || !nextBtn || !cards.length || !firstDot) return;

  const dotsContainer = firstDot.parentElement;
  const dotTemplate = firstDot.cloneNode();
  let currentIndex = 0;

  function cardsPerView() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function maxIndex() {
    return cards.length - cardsPerView();
  }

  function renderDots() {
    dotsContainer.innerHTML = "";
    for (let i = 0; i <= maxIndex(); i++) {
      const dot = dotTemplate.cloneNode();
      dot.dataset.index = i;
      dot.setAttribute("aria-label", `الانتقال للشريحة ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateCarousel() {
    if (currentIndex > maxIndex()) currentIndex = maxIndex();
    if (currentIndex < 0) currentIndex = 0;

    const step = 100 / cardsPerView();
    track.style.transform = `translateX(${currentIndex * step}%)`;

    dotsContainer.querySelectorAll(".carousel-indicator").forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add("active", "bg-accent", "scale-125");
        dot.classList.remove("bg-slate-400", "dark:bg-slate-600");
      } else {
        dot.classList.remove("active", "bg-accent", "scale-125");
        dot.classList.add("bg-slate-400", "dark:bg-slate-600");
      }
    });
  }

  function goTo(index) {
    currentIndex = index;
    updateCarousel();
  }

  function next() {
    currentIndex = currentIndex < maxIndex() ? currentIndex + 1 : 0;
    updateCarousel();
  }

  function prev() {
    currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex();
    updateCarousel();
  }

  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);

  let touchStartX = 0;
  track.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) < 50) return;
    diff > 0 ? next() : prev();
  });

  let lastPerView = cardsPerView();
  window.addEventListener("resize", debounce(() => {
    if (cardsPerView() !== lastPerView) {
      lastPerView = cardsPerView();
      renderDots();
    }
    updateCarousel();
  }, 150));

  renderDots();
  updateCarousel();
}

// ===== 5) Settings Sidebar (Colors & Fonts) =====
function initSettingsSidebar() {
  const sidebar = document.getElementById("settings-sidebar");
  const toggleBtn = document.getElementById("settings-toggle");
  const closeBtn = document.getElementById("close-settings");
  const resetBtn = document.getElementById("reset-settings");
  const fontOptions = document.querySelectorAll(".font-option");
  const colorsGrid = document.getElementById("theme-colors-grid");
  if (!sidebar || !toggleBtn) return;

  const themes = [
    { name: "Purple Blue", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
    { name: "Pink Orange", primary: "#ec4899", secondary: "#f97316", accent: "#fb923c" },
    { name: "Green Emerald", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
    { name: "Blue Cyan", primary: "#3b82f6", secondary: "#06b6d4", accent: "#22d3ee" },
    { name: "Red Rose", primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
    { name: "Amber Orange", primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" },
  ];
  const ringClasses = ["ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900"];

  function openSidebar() {
    sidebar.classList.remove("translate-x-full");
    toggleBtn.style.right = sidebar.offsetWidth + "px";
  }

  function closeSidebar() {
    sidebar.classList.add("translate-x-full");
    toggleBtn.style.right = "0";
  }

  toggleBtn.addEventListener("click", () => {
    sidebar.classList.contains("translate-x-full") ? openSidebar() : closeSidebar();
  });
  closeBtn.addEventListener("click", closeSidebar);

  document.addEventListener("click", (e) => {
    const isOpen = !sidebar.classList.contains("translate-x-full");
    if (isOpen && !sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
      closeSidebar();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSidebar();
  });

  function applyFont(font) {
    document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    document.body.classList.add(`font-${font}`);

    fontOptions.forEach((option) => {
      if (option.dataset.font === font) {
        option.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
        option.classList.remove("border-slate-200", "dark:border-slate-700");
      } else {
        option.classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
        option.classList.add("border-slate-200", "dark:border-slate-700");
      }
    });

    localStorage.setItem("selectedFont", font);
  }

  fontOptions.forEach((option) => {
    option.addEventListener("click", () => applyFont(option.dataset.font));
  });

  function applyColors(theme) {
    const root = document.documentElement.style;
    root.setProperty("--color-primary", theme.primary);
    root.setProperty("--color-secondary", theme.secondary);
    root.setProperty("--color-accent", theme.accent);

    colorsGrid.querySelectorAll("button").forEach((btn) => {
      const isSelected = btn.dataset.primary === theme.primary;
      ringClasses.forEach((c) => btn.classList.toggle(c, isSelected));
    });
  }

  colorsGrid.innerHTML = "";
  themes.forEach((theme) => {
    const btn = document.createElement("button");
    btn.className = "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";
    btn.style.background = `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`;
    btn.title = theme.name;
    btn.setAttribute("aria-label", theme.name);
    btn.dataset.primary = theme.primary;

    btn.addEventListener("click", () => {
      applyColors(theme);
      localStorage.setItem("selectedTheme", JSON.stringify(theme));
    });

    colorsGrid.appendChild(btn);
  });

  resetBtn.addEventListener("click", () => {
    localStorage.removeItem("selectedTheme");
    localStorage.removeItem("selectedFont");
    applyFont("tajawal");
    applyColors(themes[0]);
    closeSidebar();
  });

  applyFont(localStorage.getItem("selectedFont") || "tajawal");

  let savedTheme = themes[0];
  try {
    const stored = JSON.parse(localStorage.getItem("selectedTheme"));
    if (stored && stored.primary) savedTheme = stored;
  } catch (err) {
    localStorage.removeItem("selectedTheme");
  }
  applyColors(savedTheme);
}

// ===== 6) Scroll To Top =====
function initScrollToTop() {
  const btn = document.getElementById("scroll-to-top");
  if (!btn) return;

  function toggleButton() {
    if (window.scrollY > 300) {
      btn.classList.remove("opacity-0", "invisible");
      btn.classList.add("opacity-100", "visible");
    } else {
      btn.classList.remove("opacity-100", "visible");
      btn.classList.add("opacity-0", "invisible");
    }
  }

  window.addEventListener("scroll", debounce(toggleButton, 100));
  toggleButton();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== Custom Selects (Contact Form) =====
function initCustomSelects() {
  const selects = document.querySelectorAll(".custom-select");

  function closeAll(except) {
    document.querySelectorAll(".custom-options").forEach((list) => {
      if (list === except) return;
      list.classList.add("hidden");
      list.previousElementSibling.querySelector(".fa-chevron-down").style.transform = "rotate(0deg)";
    });
  }

  selects.forEach((select) => {
    const text = select.querySelector(".selected-text");
    const arrow = select.querySelector(".fa-chevron-down");
    const list = select.nextElementSibling;
    const options = list.querySelectorAll(".custom-option");

    select.addEventListener("click", (e) => {
      e.stopPropagation();
      closeAll(list);
      list.classList.toggle("hidden");
      arrow.style.transform = list.classList.contains("hidden") ? "rotate(0deg)" : "rotate(180deg)";
    });

    options.forEach((option) => {
      option.addEventListener("click", (e) => {
        e.stopPropagation();
        text.textContent = option.dataset.value;
        text.classList.remove("text-slate-400", "text-slate-500", "dark:text-slate-400");
        text.classList.add("text-slate-800", "dark:text-white");
        select.dataset.selected = option.dataset.value;
        select.classList.remove("border-red-500");

        const error = select.parentElement.querySelector(".error-message");
        if (error) error.remove();

        options.forEach((o) => o.classList.remove("bg-primary/10"));
        option.classList.add("bg-primary/10");
        list.classList.add("hidden");
        arrow.style.transform = "rotate(0deg)";
      });
    });
  });

  document.addEventListener("click", () => closeAll(null));
}

// ===== Contact Form Validation =====
function initContactForm() {
  const form = document.querySelector("#contact form");
  if (!form) return;

  const fields = form.querySelectorAll("input, textarea");
  const names = ["name", "email", "phone", "message"];

  fields.forEach((field, i) => {
    if (!names[i]) return;
    field.id = `contact-${names[i]}`;
    const label = field.previousElementSibling;
    if (label && label.tagName === "LABEL") label.setAttribute("for", field.id);

    field.addEventListener("input", () => {
      field.classList.remove("border-red-500");
      const error = field.parentElement.querySelector(".error-message");
      if (error) error.remove();
    });
  });

  function showError(el, message) {
    const p = document.createElement("p");
    p.className = "error-message text-red-400 text-sm mt-1";
    p.textContent = message;

    if (el.classList.contains("custom-select-wrapper")) {
      el.querySelector(".custom-select").classList.add("border-red-500");
      el.appendChild(p);
    } else {
      el.classList.add("border-red-500");
      el.parentElement.appendChild(p);
    }
  }

  function showSuccess() {
    const popup = document.createElement("div");
    popup.className = "fixed inset-0 flex items-center justify-center z-50 bg-slate-950/80 backdrop-blur-sm";
    popup.innerHTML = `
      <div class="bg-slate-800 rounded-2xl p-8 max-w-md mx-4 text-center border border-slate-700 shadow-2xl transform animate-fade-in">
        <div class="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <i class="fa-solid fa-check text-4xl text-white"></i>
        </div>
        <h3 class="text-2xl font-bold mb-3 text-white">تم إرسال رسالتك بنجاح!</h3>
        <p class="text-slate-400 mb-6">شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.</p>
        <button class="success-popup-close bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300">
          حسناً
        </button>
      </div>
    `;
    document.body.appendChild(popup);

    const remove = () => popup.remove();
    popup.querySelector(".success-popup-close").addEventListener("click", remove);
    popup.addEventListener("click", (e) => {
      if (e.target === popup) remove();
    });
    setTimeout(remove, 5000);
  }

  function resetSelects() {
    form.querySelectorAll(".custom-select").forEach((select) => {
      const text = select.querySelector(".selected-text");
      delete select.dataset.selected;
      text.classList.add("text-slate-500", "dark:text-slate-400");
      text.classList.remove("text-slate-800", "dark:text-white");
      text.textContent = select.dataset.name === "budget" ? "اختر الميزانية" : "اختر نوع المشروع";
      select.nextElementSibling.querySelectorAll(".custom-option").forEach((o) => o.classList.remove("bg-primary/10"));
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    form.querySelectorAll(".error-message").forEach((el) => el.remove());
    form.querySelectorAll(".border-red-500").forEach((el) => el.classList.remove("border-red-500"));

    const name = form.querySelector('input[type="text"]');
    const email = form.querySelector('input[type="email"]');
    const phone = form.querySelector('input[type="tel"]');
    const message = form.querySelector("textarea");
    const projectType = form.querySelector('.custom-select[data-name="project-type"]');

    if (!name.value.trim()) {
      showError(name, "يرجى إدخال الاسم الكامل");
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      showError(email, "يرجى إدخال البريد الإلكتروني");
      isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
      showError(email, "يرجى إدخال بريد إلكتروني صحيح");
      isValid = false;
    }

    const phonePattern = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (phone && phone.value.trim() && !phonePattern.test(phone.value.replace(/\s/g, ""))) {
      showError(phone, "يرجى إدخال رقم هاتف صحيح");
      isValid = false;
    }

    if (projectType && !projectType.dataset.selected) {
      showError(projectType.closest(".custom-select-wrapper"), "يرجى اختيار نوع المشروع");
      isValid = false;
    }

    if (!message.value.trim()) {
      showError(message, "يرجى إدخال تفاصيل المشروع");
      isValid = false;
    } else if (message.value.trim().length < 10) {
      showError(message, "يرجى إدخال المزيد من التفاصيل");
      isValid = false;
    }

    if (isValid) {
      showSuccess();
      form.reset();
      resetSelects();
    }
  });
}
