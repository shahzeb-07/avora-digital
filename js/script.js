/* =========================================================
   AVORA DIGITAL — SITE BEHAVIOUR
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  const reducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const supportsHover =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Site-wide: stops the browser's native smooth-scroll (e.g. CSS
  // `scroll-behavior: smooth`, or in-page #anchor jumps) for anyone
  // who asked the OS for reduced motion. JS-driven scrolls below
  // also check `reducedMotion` individually.
  if (reducedMotion) {
    document.documentElement.style.scrollBehavior = "auto";
  }

  const normalisePage = (value) => {
    const file = String(value || "")
      .split("?")[0]
      .split("#")[0]
      .replace(/\/+$/, "")
      .split("/")
      .pop();

    if (!file) return "index.html";
    return file.endsWith(".html") ? file : `${file}.html`;
  };

  const currentPage = normalisePage(window.location.pathname);

  // localStorage throws in some private / locked-down browsers.
  // Never let that stop the rest of the site from working.
  const store = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (e) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch (e) { /* ignore */ }
    },
  };

  const header = document.getElementById("siteHeader");
  const loader = document.getElementById("pageLoader");

  /* =========================================================
     PAGE LOADER
  ========================================================= */

  // Hide as soon as the DOM is ready. Waiting for window "load" (fonts,
  // analytics, etc.) kept every page blank for an extra second+.
  requestAnimationFrame(() => loader?.classList.add("loaded"));

  /* =========================================================
     CURRENT YEAR
  ========================================================= */

  document.querySelectorAll("#currentYear, #year").forEach((item) => {
    item.textContent = String(new Date().getFullYear());
  });

  /* =========================================================
     STICKY HEADER
  ========================================================= */

  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 30);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* =========================================================
     MOBILE NAVIGATION
     (single handler: aria-expanded + aria-label + link-close +
     outside-click + Escape, so nothing fires twice)
  ========================================================= */

  const menuButton = document.getElementById("menuToggle");
  const navigation = document.querySelector(
    "#mainNav, #mainNavigation, .nav-wrapper, .nav-menu"
  );

  const setMenuState = (isOpen) => {
    navigation?.classList.toggle("open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuButton?.setAttribute("aria-expanded", String(isOpen));
    menuButton?.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  };

  const closeMenu = () => setMenuState(false);

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = !navigation.classList.contains("open");
      setMenuState(isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (!navigation.classList.contains("open")) return;

      const clickedInside = navigation.contains(event.target);
      const clickedButton = menuButton.contains(event.target);

      if (!clickedInside && !clickedButton) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navigation.classList.contains("open")) {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  /* =========================================================
     SCROLL REVEALS
  ========================================================= */

  const reveals = document.querySelectorAll(".reveal");
  const revealShow = (el) => el.classList.add("is-visible", "show");

  if (reducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(revealShow);
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealShow(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach((item) => revealObserver.observe(item));
  }

  /* =========================================================
     COUNTERS
  ========================================================= */

  const animateCounter = (counter) => {
    const target = Number(counter.dataset.target);
    if (!Number.isFinite(target)) return;

    const suffix = counter.dataset.suffix || "";

    if (reducedMotion) {
      counter.textContent = `${target}${suffix}`;
      return;
    }

    const start = performance.now();

    const update = (time) => {
      const progress = Math.min((time - start) / 1500, 1);
      counter.textContent =
        String(Math.floor(target * (1 - Math.pow(1 - progress, 3)))) + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = `${target}${suffix}`;
      }
    };

    requestAnimationFrame(update);
  };

  const counters = document.querySelectorAll(".counter");

  if (counters.length && "IntersectionObserver" in window && !reducedMotion) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );

    // The HTML holds the real number (for search engines and AI crawlers
    // that don't run JS); reset to 0 only when we're about to animate.
    counters.forEach((item) => {
      item.textContent = `0${item.dataset.suffix || ""}`;
      counterObserver.observe(item);
    });
  } else {
    counters.forEach(animateCounter);
  }

  /* =========================================================
     DESKTOP VISUAL INTERACTIONS
     (mouse-driven — skipped on touch and for reduced motion)
  ========================================================= */

  if (supportsHover && !reducedMotion) {

    document.querySelectorAll(".magnetic").forEach((button) => {
      button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        button.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
      });

      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });
    });

    document
      .querySelectorAll(
        ".service-detail-card, .packaging-card, .tier-card, .pillar-card"
      )
      .forEach((card) => {
        card.addEventListener("mousemove", (event) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.transform =
            `perspective(1000px) rotateY(${x * 2}deg) rotateX(${y * -2}deg) translateY(-7px)`;
        });

        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      });

    const addParallax = (container, element, xAmount, yAmount) => {
      if (!container || !element) return;

      container.addEventListener("mousemove", (event) => {
        const rect = container.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        element.style.transform =
          `translate(${x * xAmount}px, ${y * yAmount}px)`;
      });

      container.addEventListener("mouseleave", () => {
        element.style.transform = "";
      });
    };

    addParallax(
      document.querySelector(".hero"),
      document.querySelector(".hero .hero-visual"),
      12, 8
    );

    addParallax(
      document.querySelector(".services-hero"),
      document.querySelector(".services-hero-grid"),
      10, 8
    );

    addParallax(
      document.querySelector(".pricing-hero"),
      document.querySelector(".pricing-hero-grid"),
      10, 8
    );

    const pageHero = document.querySelector(".about-hero, .contact-hero");
    addParallax(pageHero, pageHero?.querySelector(".hero-grid"), 18, 18);

    if (currentPage === "about.html") {
      const orbitOne = document.querySelector(".orbit-one");
      const orbitTwo = document.querySelector(".orbit-two");

      window.addEventListener(
        "mousemove",
        (event) => {
          const x = event.clientX / window.innerWidth - 0.5;
          const y = event.clientY / window.innerHeight - 0.5;

          if (orbitOne) {
            orbitOne.style.transform = `translate(${x * 12}px, ${y * 10}px)`;
          }
          if (orbitTwo) {
            orbitTwo.style.transform = `translate(${x * -10}px, ${y * -8}px)`;
          }
        },
        { passive: true }
      );
    }
  }

  /* =========================================================
     WORK FILTERS (work page)
  ========================================================= */

  const workFilters = document.querySelectorAll("[data-work-filter]");
  const workItems = document.querySelectorAll("[data-work-grid] .work-item[data-category]");

  workFilters.forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset.workFilter;

      workFilters.forEach((b) => {
        const active = b === button;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      workItems.forEach((item) => {
        item.hidden = value !== "all" && item.dataset.category !== value;
      });
    });
  });

  /* =========================================================
     FAQ ACCORDION
     Matches ".faq-question" (old_js markup) or a bare "button"
     (pricing_js markup) inside ".faq-item".
  ========================================================= */

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question, button");
    if (!question) return;

    question.addEventListener("click", () => {
      const shouldOpen = !item.classList.contains("open");

      faqItems.forEach((other) => {
        other.classList.remove("open");
        other
          .querySelector(".faq-question, button")
          ?.setAttribute("aria-expanded", "false");
      });

      if (shouldOpen) {
        item.classList.add("open");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* =========================================================
     SMOOTH ANCHORS
  ========================================================= */

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.getElementById(href.slice(1));
      if (!target) return;

      event.preventDefault();

      window.scrollTo({
        top:
          target.getBoundingClientRect().top +
          window.scrollY -
          (header?.offsetHeight || 0) -
          20,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    });
  });

  /* =========================================================
     EXTERNAL LINKS SECURITY
  ========================================================= */

  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    const rel = new Set(
      (link.getAttribute("rel") || "").split(/\s+/).filter(Boolean)
    );
    rel.add("noopener");
    rel.add("noreferrer");
    link.setAttribute("rel", [...rel].join(" "));
  });

  /* =========================================================
     ACTIVE NAVIGATION
  ========================================================= */

  document.querySelectorAll(".nav-links a, .nav-menu a").forEach((link) => {
    const rawHref = link.getAttribute("href") || "";
    if (/^(https?:|mailto:|tel:|#)/i.test(rawHref)) return;

    const href = normalisePage(rawHref);

    if (href === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  /* =========================================================
     GMAIL BUTTONS
  ========================================================= */

  const EMAIL_TO = "hello@avoradigital.online";

  const openGmailOrMailto = (subject, body) => {
    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL_TO)}` +
      `&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const gmailWindow = window.open(gmailUrl, "_blank", "noopener,noreferrer");

    // Popup blocked (common on mobile, and near-certain after an
    // await elsewhere) — fall back to the device's default mail app.
    if (!gmailWindow) {
      window.location.href =
        `mailto:${EMAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    return Boolean(gmailWindow);
  };

  document
    .querySelectorAll(
      ".gmail-button, [data-email-button], [href^='mailto:hello@avoradigital.online']"
    )
    .forEach((button) => {
      button.addEventListener("click", (event) => {
        const href = button.getAttribute("href") || "";
        if (href.startsWith("mailto:")) event.preventDefault();

        const subject =
          button.dataset.subject || "Project Inquiry — Avora Digital";
        const body =
          button.dataset.body ||
          "Hello Avora Digital,\n\nI would like to discuss a project.\n\n";

        openGmailOrMailto(subject, body);
      });
    });

  /* =========================================================
     CONTACT FORM
  ========================================================= */

  const form = document.getElementById("projectForm");

  if (form) {
    const service = document.getElementById("service");
    const message = document.getElementById("message");
    const characterCount = document.getElementById("characterCount");
    const submitButton = document.getElementById("submitButton");
    const successMessage = document.getElementById("formSuccess");

    const MAX_MESSAGE_LENGTH = 1200;

    if (message) {
      message.setAttribute("maxlength", String(MAX_MESSAGE_LENGTH));
    }

    // formSuccess doubles as the error panel via setStatus() below.
    // Screen reader users get told about it even without moving focus.
    successMessage?.setAttribute("aria-live", "polite");
    successMessage?.setAttribute("tabindex", "-1");

    const params = new URLSearchParams(window.location.search);

    const serviceMap = {
      shopify: "Shopify Development",
      "custom-web": "Custom Web Development",
      growth: "Optimization & Care",
      saas: "Business Software / SaaS",
      software: "Business Software / SaaS",
    };

    const packageMap = {
      "digital-launch":
        "Digital Launch package (Shopify or custom website, SEO foundations, and analytics setup)",
      "store-growth":
        "Store Growth package (audit, speed, conversion fixes, and technical SEO)",
      "ongoing-care":
        "Ongoing Care package (monthly updates, fixes, and improvements)",
    };

    const tierMap = {
      essential: "Essential",
      professional: "Professional",
      starter: "Starter",
      growth: "Growth",
      business: "Business",
      signature: "Signature",
      module: "Module",
      "business-system": "Business System",
      "custom-platform": "Custom Platform",
    };

    const solutionMap = {
      inventory: "Inventory Management",
      billing: "Billing & Invoicing",
      pos: "POS (Point of Sale)",
      clinic: "Clinic Management",
      salon: "Salon & Spa",
      restaurant: "Restaurant & Café",
      academy: "School & Academy",
      crm: "Real Estate & Sales CRM",
    };
    const selectedSolution = solutionMap[params.get("solution")];

    const selectedService = serviceMap[params.get("service")];
    const selectedPackage = packageMap[params.get("package")];
    const selectedTier = tierMap[params.get("tier")];

    if (service && selectedService) {
      service.value = selectedService;
    }

    // Pricing-page tier buttons (Essential / Professional / Signature) all
    // send the same ?service=... value — the tier itself isn't a form
    // field, so it's folded into the pre-filled brief text instead, the
    // same way the combined packages below are.
    if (selectedTier && selectedService && message && !message.value) {
      message.value = `I'm interested in the ${selectedTier} tier for ${selectedService}. Please share the next steps and a tailored quote.`;
    }

    if (selectedSolution && message && !message.value) {
      message.value = `I'm interested in ${selectedSolution} software for my business.\n\nMy business: \nWhat I use today (register, Excel, another app): \nNumber of branches / users: `;
    }

    if (params.get("intent") === "audit" && message && !message.value) {
      message.value =
        "I'd like the free Shopify store check.\n\nMy store URL: \nWhat I sell: \nMain problem I see: ";
    }

    if (params.get("intent") === "store" && message && !message.value) {
      message.value =
        "I saw your concept stores and want something like this for my brand.\n\nWhat I sell: \nWhere my customers are: \nShopify or custom build: ";
    }

    if (params.get("intent") === "speed" && message && !message.value) {
      message.value =
        "I'd like the free speed check for my store.\n\nMy store URL: \nWhat I sell: \nMain problem I see: ";
    }

    if (params.get("intent") === "abroad" && message && !message.value) {
      message.value =
        "I'd like the free export check for my store.\n\nMy store URL: \nCountries I want to sell to: \nWhat I sell: ";
    }

    if (params.get("intent") === "portfolio" && message && !message.value) {
      message.value =
        "I'd like to see examples of your past work relevant to my project. Here's what I'm planning:\n\n";
    }

    if (selectedPackage) {
      if (service && !selectedService) {
        service.value =
          params.get("package") === "digital-launch"
            ? "Other"
            : "Optimization & Care";
      }
      if (message && !message.value) {
        message.value = `I'm interested in the ${selectedPackage}. Please share the next steps and a tailored quote.`;
      }
    }

    /* ---------- character counter ---------- */

    const updateCharacterCount = () => {
      if (message && characterCount) {
        characterCount.textContent = `${message.value.length} / ${MAX_MESSAGE_LENGTH}`;
      }
    };

    updateCharacterCount();
    message?.addEventListener("input", updateCharacterCount);

    /* ---------- validation ---------- */

    const errorFor = (field) =>
      document.querySelector(`[data-error-for="${field.name}"]`);

    const showError = (field, text) => {
      field.closest(".form-field")?.classList.add("invalid");
      field.setAttribute("aria-invalid", "true");
      const error = errorFor(field);
      if (error) error.textContent = text;
    };

    const clearError = (field) => {
      field.closest(".form-field")?.classList.remove("invalid");
      field.removeAttribute("aria-invalid");
      const error = errorFor(field);
      if (error) error.textContent = "";
    };

    const validate = (field) => {
      const value = field.value.trim();

      if (field.required && !value) {
        showError(field, "This field is required.");
        return false;
      }

      if (
        field.type === "email" &&
        value &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ) {
        showError(field, "Enter a valid email address.");
        return false;
      }

      if (field === message && value.length > MAX_MESSAGE_LENGTH) {
        showError(
          field,
          `Please keep the message under ${MAX_MESSAGE_LENGTH} characters.`
        );
        return false;
      }

      clearError(field);
      return true;
    };

    form
      .querySelectorAll("input[required], select[required], textarea[required]")
      .forEach((field) => {
        field.addEventListener("blur", () => validate(field));
        field.addEventListener("input", () => {
          if (field.closest(".form-field.invalid")) validate(field);
        });
      });

    /* ---------- submission (FormSubmit AJAX, with a real fallback) ---------- */

    // FIRST-TIME SETUP: formsubmit.co requires a one-time activation —
    // either submit this form once normally, or click the confirmation
    // link it emails to hello@avoradigital.online — before AJAX
    // submissions will actually deliver mail. If "it sends but nobody
    // receives it", check that inbox before touching this code.
    const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL_TO}`;

    const setStatus = (text, state) => {
      if (!successMessage) return;

      const heading = successMessage.querySelector("h3");
      const paragraph = successMessage.querySelector("p");

      if (heading) heading.textContent = state === "error" ? "Request not sent" : "Request sent";
      if (paragraph) paragraph.textContent = text;
      else successMessage.textContent = text;

      successMessage.classList.add("show");
      successMessage.classList.toggle("is-error", state === "error");
      successMessage.focus();
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const requiredFields = [...form.querySelectorAll("[required]")];

      if (!requiredFields.every(validate)) {
        form
          .querySelector(
            ".form-field.invalid input, .form-field.invalid select, .form-field.invalid textarea"
          )
          ?.focus();
        return;
      }

      const data = new FormData(form);
      const readField = (key) => String(data.get(key) || "").trim();

      // Spam trap: real people never see or fill this field.
      if (readField("_honey")) {
        form.reset();
        setStatus("Thanks — your project request has been sent.", "success");
        return;
      }

      const name = readField("name");
      const email = readField("email");
      const whatsappNumber = readField("whatsapp");
      const company = readField("company");
      const selectedServiceValue = readField("service");
      const budget = readField("budget");
      const projectMessage = readField("message");

      const originalHtml = submitButton ? submitButton.innerHTML : "";

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.setAttribute("aria-busy", "true");
        submitButton.innerHTML = "<span>Sending request...</span><span>↗</span>";
      }

      const payload = {
        _subject: `New Project Request — ${name}`,
        _template: "table",
        _captcha: "false",
        _replyto: email,
        Name: name,
        Email: email,
        "Company / Brand": company || "Not provided",
        Service: selectedServiceValue || "Not specified",
        Budget: budget || "Not specified",
        "Project Details": projectMessage,
      };

      if (whatsappNumber) payload["Phone / WhatsApp"] = whatsappNumber;

      let emailSent = false;
      let failureReason = "";

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });

        const result = await response.json().catch(() => ({}));
        // FormSubmit's docs don't pin down whether `success` comes back as
        // the string "false" or the boolean false on failure, so both are
        // treated as failure here rather than assuming one or the other.
        emailSent =
          response.ok &&
          result.success !== "false" &&
          result.success !== false;

        if (!emailSent) {
          failureReason = result.message || `HTTP ${response.status}`;
          console.error("Avora Digital email error:", failureReason);
        }
      } catch (error) {
        failureReason = "network";
        console.error("Avora Digital email request failed:", error);
      }

      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute("aria-busy");
        submitButton.innerHTML = originalHtml;
      }

      if (emailSent) {
        setStatus(
          "Thanks — your project request has been sent. We usually reply within one business day.",
          "success"
        );

        form.reset();
        updateCharacterCount();

        form
          .querySelectorAll(".form-field.invalid")
          .forEach((field) => field.classList.remove("invalid"));
        form
          .querySelectorAll(".field-error")
          .forEach((error) => (error.textContent = ""));

        successMessage?.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "center",
        });

        return;
      }

      // BUG FIX: the old code called window.open() here and told the user
      // "an email draft has been opened" even when the popup was blocked
      // (very likely, since this runs after an await). Now it actually
      // checks, and falls back to mailto: if the popup didn't open.
      const fallbackBody = [
        `Name: ${name}`,
        `Email: ${email}`,
        whatsappNumber ? `Phone: ${whatsappNumber}` : null,
        company ? `Company / Brand: ${company}` : null,
        `Service: ${selectedServiceValue || "Not specified"}`,
        `Budget: ${budget || "Not specified"}`,
        "",
        "Project Details:",
        projectMessage,
      ]
        .filter((line) => line !== null)
        .join("\n");

      const opened = openGmailOrMailto(
        `New Project Request — ${name}`,
        fallbackBody
      );

      setStatus(
        opened
          ? "We could not send the request automatically. An email draft has been opened — please press send, or write to hello@avoradigital.online."
          : "We could not send the request automatically. Please email hello@avoradigital.online directly with your details.",
        "error"
      );
    });
  }

  /* =========================================================
     PRICING — CURRENCY TOGGLE
     No-op on pages without .price-value / .currency-btn.
  ========================================================= */

  /* Prices are read directly from each element's data-usd, data-gbp,
     data-eur, data-aed, data-sar and data-pkr attributes in the HTML.
     USD is the base price; the others are set in the HTML so the
     rounding stays under our control. */

  const currencySettings = {
    USD: { symbol: "$", locale: "en-US" },
    GBP: { symbol: "£", locale: "en-GB" },
    EUR: { symbol: "€", locale: "en-IE" },
    AED: { symbol: "AED\u00a0", locale: "en-US" },
    SAR: { symbol: "SAR\u00a0", locale: "en-US" },
    PKR: { symbol: "Rs\u00a0", locale: "en-PK" },
  };

  /* First visit: pick a currency from the visitor's time zone.
     Anything unknown stays on USD. A saved choice always wins. */
  const guessCurrency = () => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (tz === "Europe/London" || tz === "Europe/Belfast") return "GBP";
      if (tz === "Asia/Karachi") return "PKR";
      if (tz === "Asia/Dubai") return "AED";
      if (tz === "Asia/Riyadh") return "SAR";
      const euro = ["Amsterdam", "Athens", "Berlin", "Bratislava", "Brussels", "Dublin", "Helsinki", "Lisbon", "Ljubljana", "Luxembourg", "Madrid", "Malta", "Monaco", "Paris", "Riga", "Rome", "Tallinn", "Vienna", "Vilnius", "Zagreb", "Andorra", "San_Marino", "Vatican", "Nicosia"];
      if (tz.startsWith("Europe/") && euro.includes(tz.slice(7))) return "EUR";
    } catch (e) {
      /* ignore */
    }
    return "USD";
  };

  const currencyButtons = document.querySelectorAll(".currency-btn");
  const priceElements = document.querySelectorAll(".price-value");
  const currencySymbols = document.querySelectorAll(".currency-symbol");

  const savedCurrency = store.get("avoraCurrency");
  let currentCurrency =
    savedCurrency && currencySettings[savedCurrency] ? savedCurrency : guessCurrency();

  const formatPrice = (value, currency, rawString) => {
    // Preserve exact cents if the HTML actually specified them
    // (e.g. data-usd="129.99"); otherwise show a clean whole number.
    const hasCents =
      typeof rawString === "string" && rawString.includes(".");
    const digits = { minimumFractionDigits: hasCents ? 2 : 0, maximumFractionDigits: hasCents ? 2 : 0 };

    const settings = currencySettings[currency];
    return settings ? Number(value).toLocaleString(settings.locale, digits) : value;
  };

  const updatePrices = () => {
    const currency = currencySettings[currentCurrency];

    priceElements.forEach((priceElement) => {
      const raw = priceElement.dataset[currentCurrency.toLowerCase()];

      if (raw === undefined || raw === "") {
        if (priceElement.dataset.priceId) {
          console.warn(
            `Avora Digital: "${priceElement.dataset.priceId}" has no data-${currentCurrency.toLowerCase()} attribute in the HTML`
          );
        }
        return;
      }

      priceElement.textContent = formatPrice(Number(raw), currentCurrency, raw);
    });

    currencySymbols.forEach((symbolElement) => {
      symbolElement.textContent = currency.symbol;
    });

    document.querySelectorAll("[data-pkr-note]").forEach((note) => {
      note.hidden = currentCurrency !== "PKR";
    });

    currencyButtons.forEach((button) => {
      const isActive = button.dataset.currency === currentCurrency;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    store.set("avoraCurrency", currentCurrency);
  };

  currencyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.currency;
      if (!selected || selected === currentCurrency) return;

      currentCurrency = selected;
      updatePrices();
    });
  });

  updatePrices();

  /* ---------------------------------------------------------
     LIVE EXCHANGE RATES
     USD prices are fixed. GBP, EUR, AED, SAR and PKR follow the
     daily rate from ExchangeRate-API (free, no key, attribution
     link on the pricing page). Rates are cached for 12 hours.
     If the request fails, the rounded values already in the
     HTML are used, so prices never disappear.
  --------------------------------------------------------- */

  const FX_URL = "https://open.er-api.com/v6/latest/USD";
  const FX_CACHE_KEY = "avoraFxRates";
  const FX_MAX_AGE = 12 * 60 * 60 * 1000;
  const FX_CODES = ["GBP", "EUR", "AED", "SAR", "PKR"];

  // Sanity ranges per 1 USD: anything outside is treated as bad data.
  const FX_LIMITS = {
    GBP: [0.4, 1.5],
    EUR: [0.5, 1.5],
    AED: [3.5, 3.8],
    SAR: [3.6, 3.9],
    PKR: [150, 600],
  };

  // Same rounding style as the HTML values.
  const roundPrice = (value, code) => {
    if (code === "GBP" || code === "EUR") return (Math.ceil(value) - 0.01).toFixed(2);
    if (code === "AED" || code === "SAR") return String(Math.ceil((value + 1) / 10) * 10 - 1);
    if (code === "PKR") return String(Math.round(value / 500) * 500 - 1);
    return String(value);
  };

  const ratesAreValid = (rates) =>
    rates &&
    FX_CODES.every((code) => {
      const rate = Number(rates[code]);
      const [min, max] = FX_LIMITS[code];
      return Number.isFinite(rate) && rate >= min && rate <= max;
    });

  const fxNote = document.querySelector("[data-fx-updated]");

  const applyRates = (rates, updatedAt) => {
    if (!ratesAreValid(rates)) return;

    priceElements.forEach((priceElement) => {
      const usd = Number(priceElement.dataset.usd);
      if (!Number.isFinite(usd)) return;
      FX_CODES.forEach((code) => {
        // PKR can be a fixed local price (data-pkr-fixed): keep it as set in the HTML.
        if (code === "PKR" && priceElement.hasAttribute("data-pkr-fixed")) return;
        priceElement.dataset[code.toLowerCase()] = roundPrice(usd * Number(rates[code]), code);
      });
    });

    if (fxNote && updatedAt) {
      const date = new Date(updatedAt);
      if (!Number.isNaN(date.getTime())) {
        fxNote.textContent = date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
      }
    }

    updatePrices();
  };

  const loadRates = async () => {
    if (!priceElements.length) return;

    let cached = null;
    try {
      cached = JSON.parse(store.get(FX_CACHE_KEY) || "null");
    } catch (e) {
      cached = null;
    }

    if (cached && Date.now() - cached.savedAt < FX_MAX_AGE && ratesAreValid(cached.rates)) {
      applyRates(cached.rates, cached.updatedAt);
      return;
    }

    if (!window.fetch) return;
    const controller = window.AbortController ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 5000) : null;

    try {
      const response = await fetch(FX_URL, controller ? { signal: controller.signal } : {});
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (data.result !== "success" || !ratesAreValid(data.rates)) throw new Error("Bad rate data");

      const updatedAt = (data.time_last_update_unix || 0) * 1000 || Date.now();
      const rates = {};
      FX_CODES.forEach((code) => { rates[code] = Number(data.rates[code]); });

      store.set(FX_CACHE_KEY, JSON.stringify({ rates, updatedAt, savedAt: Date.now() }));
      applyRates(rates, updatedAt);
    } catch (e) {
      // Keep the fallback prices from the HTML; still use an old cache if we have one.
      if (cached && ratesAreValid(cached.rates)) applyRates(cached.rates, cached.updatedAt);
    } finally {
      if (timer) clearTimeout(timer);
    }
  };

  loadRates();

  /* =========================================================
     COOKIE CONSENT
  ========================================================= */

  const cookieBanner = document.getElementById("cookieBanner");
  const cookieAccept = document.getElementById("cookieAccept");
  const cookieReject = document.getElementById("cookieReject");
  const cookieSettings = document.getElementById("cookieSettings");

  const COOKIE_KEY = "avora_cookie_consent";

  const showCookieBanner = () => cookieBanner?.classList.add("show");
  const hideCookieBanner = () => cookieBanner?.classList.remove("show");
  const showCookieSettings = () => cookieSettings?.classList.add("show");

  const acceptAnalytics = () => {
    store.set(COOKIE_KEY, "accepted");
    if (typeof gtag === "function") {
      gtag("consent", "update", { analytics_storage: "granted" });
    }
    if (typeof window.loadGoogleAnalytics === "function") {
      window.loadGoogleAnalytics();
    }
    hideCookieBanner();
    showCookieSettings();
  };

  const rejectAnalytics = () => {
    store.set(COOKIE_KEY, "rejected");
    if (typeof gtag === "function") {
      gtag("consent", "update", { analytics_storage: "denied" });
    }
    hideCookieBanner();
    showCookieSettings();
  };

  cookieAccept?.addEventListener("click", acceptAnalytics);
  cookieReject?.addEventListener("click", rejectAnalytics);
  cookieSettings?.addEventListener("click", showCookieBanner);

  const existingConsent = store.get(COOKIE_KEY);
  if (!existingConsent) {
    window.setTimeout(showCookieBanner, 700);
  } else {
    showCookieSettings();
  }

});