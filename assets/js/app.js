"use strict";

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const API = {
  mockCategories: [
    { id: "akb", title: "АКБ" },
    { id: "gaz", title: "ГАЗ, УАЗ" },
    { id: "tools", title: "Инструменты" },
    { id: "metizy", title: "Метизы" },
    { id: "oils", title: "Масла" },
    { id: "coolant", title: "Охлаждающая жидкость" },
    { id: "rti", title: "РТИ" },
    { id: "smazki", title: "Смазки" },
    { id: "filtra", title: "Фильтра" },
    { id: "elektrika", title: "Электрика" },
    { id: "acc", title: "Сопутствующие товары" },
    { id: "cars", title: "Машины" },
  ],
  mockCards: Array.from({ length: 24 }, (_, i) => ({
    id: i + 1,
    title: "Масло фильтрованное Лукойл",
    description:
      i % 4 === 0
        ? "Высококачественное фильтровое масло для промышленных и автомобильных систем."
        : "",
    article: `LUK-${1000 + i}`,
    price: 1200 + i * 150,
    category: i % 2 === 0 ? "oils" : "smazki",
    inStock: i % 3 !== 0,
    withService: i % 2 === 0,
    image: `assets/images/goods/good-${(i % 6) + 1}.webp`,
  })),
  mockPromos: [
    {
      id: 1,
      title: "Скидка всем 5%",
      image: "assets/images/promo/slide1.png",
      content: `<div class="promo-modal__image-wrapper">
        <img src="assets/images/promo/slide1.png" alt="Скидка 5% всем льготным категориям" class="promo-modal__image" loading="lazy" />
      </div>
      <div class="promo-modal__details">
        <h3>Скидка в 5% предоставляется:</h3>
        <ul>
          <li>Многодетным семьям</li>
          <li>Пенсионерам</li>
          <li>Инвалидам</li>
          <li>Участникам ВОВ</li>
          <li>Участникам СВО и их семьям</li>
        </ul>
        <p>*Скидка действует при предоставлении подтверждающего документа</p>
        <p>*Скидка не действует для юридических лиц</p>
        <p>*При предоставлении скидки, бонусные карты не применяются</p>
        <h3>Скидки не распространяются:</h3>
        <ul>
          <li>На товары, участвующие в других акциях</li>
          <li>На уценённый товар</li>
          <li>На товар, участвующий в распродаже</li>
        </ul>
      </div>`,
    },
    {
      id: 2,
      title: "Бесплатная диагностика",
      image: "assets/images/promo/slide2.png",
      content: `<div class="promo-modal__image-wrapper">
        <img src="assets/images/promo/slide2.png" alt="Бесплатная диагностика при заказе от 5000 ₽" class="promo-modal__image" loading="lazy" />
      </div>
      <div class="promo-modal__details">
        <h3>Условия акции:</h3>
        <ul>
          <li>Компьютерная диагностика автомобиля в подарок</li>
          <li>При заказе запчастей от 5 000 ₽</li>
          <li>Запись на СТО в течение 7 дней</li>
        </ul>
        <p>*Акция действует до конца месяца</p>
      </div>`,
    },
    {
      id: 3,
      title: "Масла со скидкой 10%",
      image: "assets/images/promo/slide3.png",
      content: `<div class="promo-modal__image-wrapper">
        <img src="assets/images/promo/slide3.png" alt="Скидка 10% на все моторные масла" class="promo-modal__image" loading="lazy" />
      </div>
      <div class="promo-modal__details">
        <h3>Скидка 10% на все моторные масла:</h3>
        <ul>
          <li>Лукойл, Роснефть, Shell, Mobil</li>
          <li>Трансмиссионные и моторные масла</li>
          <li>Объём от 1 до 20 литров</li>
        </ul>
        <p>*Скидки не суммируются с другими акциями</p>
      </div>`,
    },
  ],
  async getCards(category = null) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return category
      ? this.mockCards.filter((c) => c.category === category)
      : this.mockCards;
  },
  async getPromos() {
    return this.mockPromos;
  },
  async submitForm(data) {
    if (data.email === "error@test.com") throw new Error("Mock Error");
    return { success: true };
  },
  async subscribe(email) {
    if (email === "error@test.com") throw new Error("Mock Subscribed Error");
    return { success: true };
  },
};

const SafeStorage = {
  get(key) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (e) {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {}
  },
};

const YandexMetrika = {
  isInitialized: false,
  init() {
    if (this.isInitialized) return;
    try {
      (function (m, e, t, r, i, k, a) {
        m[i] =
          m[i] ||
          function () {
            (m[i].a = m[i].a || []).push(arguments);
          };
        m[i].l = 1 * new Date();
        for (var j = 0; j < document.scripts.length; j++) {
          if (document.scripts[j].src === r) return;
        }
        ((k = e.createElement(t)),
          (a = e.getElementsByTagName(t)[0]),
          (k.async = 1),
          (k.src = r),
          a.parentNode.insertBefore(k, a));
      })(
        window,
        document,
        "script",
        "https://mc.yandex.ru/metrika/tag.js?id=109740637",
        "ym",
      );
      ym(109740637, "init", {
        ssr: true,
        webvisor: true,
        clickmap: true,
        ecommerce: "dataLayer",
        referrer: document.referrer,
        url: location.href,
        accurateTrackBounce: true,
        trackLinks: true,
      });
      this.isInitialized = true;
    } catch (e) {}
  },
};

class PhoneMask {
  constructor(input) {
    this.input = input;
    this.bind();
  }

  bind() {
    this.input.addEventListener("focus", () => {
      if (!this.input.value) this.input.value = "+7 ";
    });

    this.input.addEventListener("input", () => {
      let digits = this.input.value.replace(/\D/g, "");
      if (digits.startsWith("8")) digits = "7" + digits.slice(1);
      if (!digits.startsWith("7")) digits = "7" + digits;
      digits = digits.slice(0, 11);

      let formatted = "+7 ";
      if (digits.length > 1) formatted += "(" + digits.slice(1, 4);
      if (digits.length >= 5) formatted += ") " + digits.slice(4, 7);
      if (digits.length >= 8) formatted += "-" + digits.slice(7, 9);
      if (digits.length >= 10) formatted += "-" + digits.slice(9, 11);

      this.input.value = formatted;
    });

    this.input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && this.input.value.length <= 4) {
        e.preventDefault();
      }
    });

    this.input.addEventListener("blur", () => {
      if (this.input.value === "+7 ") this.input.value = "";
    });
  }

  getCleanValue() {
    return this.input.value.replace(/\D/g, "");
  }

  isValid() {
    return this.getCleanValue().length === 11;
  }
}

class FormValidator {
  constructor(form) {
    this.form = form;
    this.fields = {};
    this.init();
  }

  init() {
    this.form
      .querySelectorAll(
        "input[required], input[type='email'], input[type='tel']",
      )
      .forEach((input) => {
        const errorId = input.getAttribute("aria-describedby");
        const errorEl = errorId ? document.getElementById(errorId) : null;
        const block = input.closest(".input-group__block");

        this.fields[input.id || input.name] = {
          input,
          errorEl,
          block,
        };

        input.addEventListener("input", () => this.clearError(input));
        input.addEventListener("blur", () => this.validateField(input));
      });

    this.form.querySelectorAll('input[type="tel"]').forEach((input) => {
      if (!input._phoneMask) {
        input._phoneMask = new PhoneMask(input);
      }
    });

    this.form.addEventListener("submit", (e) => {
      if (!this.validateAll()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const firstInvalidBlock = this.form.querySelector(
          ".input-group__block.is-invalid",
        );
        if (firstInvalidBlock) {
          const input = firstInvalidBlock.querySelector(".input-group__input");
          if (input) input.focus();
        }
      }
    });
  }

  validateField(input) {
    const field = this.fields[input.id || input.name];
    if (!field) return true;

    let message = "";
    const value = input.value.trim();

    if (input.required && !value) {
      message = "Это поле обязательно для заполнения";
    } else if (input.type === "email" && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        message = "Введите корректный email";
      }
    } else if (input.type === "tel" && value) {
      const digits = value.replace(/\D/g, "");
      if (digits.length !== 11) {
        message = "Введите полный номер телефона";
      }
    } else if (input.minLength > 0 && value.length < input.minLength) {
      message = `Минимум ${input.minLength} символов`;
    }

    if (message) {
      this.showError(input, message);
      return false;
    } else {
      this.clearError(input);
      return true;
    }
  }

  showError(input, message) {
    const field = this.fields[input.id || input.name];
    if (field.block) {
      field.block.classList.add("is-invalid");
    }
    input.setAttribute("aria-invalid", "true");
    if (field.errorEl) {
      field.errorEl.textContent = message;
      field.errorEl.classList.add("is-visible");
    }
  }

  clearError(input) {
    const field = this.fields[input.id || input.name];
    if (field.block) {
      field.block.classList.remove("is-invalid");
    }
    input.removeAttribute("aria-invalid");
    if (field.errorEl) {
      field.errorEl.textContent = "";
      field.errorEl.classList.remove("is-visible");
    }
  }

  validateAll() {
    let isValid = true;
    Object.values(this.fields).forEach(({ input }) => {
      if (!this.validateField(input)) isValid = false;
    });
    return isValid;
  }

  reset() {
    Object.values(this.fields).forEach(({ input }) => {
      this.clearError(input);
    });
  }
}

class NewsletterPopup {
  constructor() {
    this.forms = document.querySelectorAll('form[data-form-type="newsletter"]');
    if (this.forms.length === 0) return;
    this.init();
  }

  init() {
    this.forms.forEach((form) => {
      const input = form.querySelector('input[name="email"]');
      const popup = form.parentElement.querySelector(".footer__popup");

      if (!input || !popup) return;

      input.addEventListener("input", () => {
        if (input.value.trim().length > 0) {
          popup.classList.add("is-visible");
        } else {
          popup.classList.remove("is-visible");
        }
      });

      input.addEventListener("focus", () => {
        if (input.value.trim().length > 0) {
          popup.classList.add("is-visible");
        }
      });

      input.addEventListener("blur", () => {
        setTimeout(() => {
          popup.classList.remove("is-visible");
        }, 150);
      });

      form.addEventListener("submit", () => {
        popup.classList.remove("is-visible");
      });

      form.addEventListener("reset", () => {
        popup.classList.remove("is-visible");
      });
    });
  }
}

class ModalManager {
  constructor() {
    this.activeModal = null;
    this.lastFocusedElement = null;
    this.init();
  }

  init() {
    document
      .querySelectorAll("[data-close]")
      .forEach((btn) => btn.addEventListener("click", () => this.close()));
    document.querySelectorAll(".modal").forEach((modal) =>
      modal.addEventListener("click", (e) => {
        if (e.target === modal) this.close();
      }),
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.activeModal) this.close();
    });
  }

  trapFocus(modal) {
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    if (focusableElements.length === 0) return;

    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    const handleTab = (e) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    };

    modal.addEventListener("keydown", handleTab);
    modal._trapFocusHandler = handleTab;
  }

  open(id) {
    const modal = document.getElementById(`modal-${id}`);
    if (!modal) return;
    this.lastFocusedElement = document.activeElement;
    if (this.activeModal) this.close();

    modal.classList.add("is-active");
    modal.setAttribute("aria-hidden", "false");
    const modalsWrap = document.getElementById("modals");
    if (modalsWrap) modalsWrap.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    this.activeModal = modal;

    this.trapFocus(modal);

    const focusable = modal.querySelector(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    if (focusable) setTimeout(() => focusable.focus(), 100);
  }

  close() {
    if (!this.activeModal) return;

    if (this.activeModal._trapFocusHandler) {
      this.activeModal.removeEventListener(
        "keydown",
        this.activeModal._trapFocusHandler,
      );
    }

    this.activeModal.classList.remove("is-active");
    this.activeModal.setAttribute("aria-hidden", "true");
    const modalsWrap = document.getElementById("modals");
    if (modalsWrap) modalsWrap.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (this.lastFocusedElement) this.lastFocusedElement.focus();
    this.activeModal = null;
  }
}

class FormHandler {
  constructor(modalManager) {
    this.modalManager = modalManager;
    this.lastData = null;
    this.validators = new Map();
    this.init();
  }

  init() {
    document.querySelectorAll("form[data-form-type]").forEach((form) => {
      this.validators.set(form, new FormValidator(form));
    });

    document.addEventListener("submit", this.handleSubmit.bind(this));
    document
      .getElementById("error-retry-btn")
      ?.addEventListener("click", () => this.retry());
    this.restore();
  }

  async handleSubmit(e) {
    if (!e.target.matches("form[data-form-type]")) return;
    e.preventDefault();

    const form = e.target;
    const validator = this.validators.get(form);

    if (validator && !validator.validateAll()) {
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    const type = form.dataset.formType;

    const telInputs = form.querySelectorAll('input[type="tel"]');
    telInputs.forEach((input) => {
      const digits = input.value.replace(/\D/g, "");
      if (input.name) data[input.name] = digits;
    });

    try {
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerText;
      submitBtn.disabled = true;
      submitBtn.innerText = "Отправка...";

      if (type === "main-contact") {
        SafeStorage.set("pendingForm", data);
        window.location.href = "additional.html#delivery";
        return;
      }

      if (type === "newsletter") {
        await API.subscribe(data.email);
        this.modalManager.open("success-newsletter");
      } else {
        await API.submitForm(data);
        this.modalManager.open("success");
      }

      form.reset();
      if (validator) validator.reset();

      submitBtn.disabled = false;
      submitBtn.innerText = originalText;
    } catch (err) {
      this.lastData = { form, data, type };

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerText = "Попробовать снова";
      }

      this.modalManager.open(
        type === "newsletter" ? "error-newsletter" : "error",
      );
    }
  }

  async retry() {
    if (!this.lastData) return;
    try {
      const { form, data, type } = this.lastData;
      if (type === "newsletter") await API.subscribe(data.email);
      else await API.submitForm(data);
      this.modalManager.open(
        type === "newsletter" ? "success-newsletter" : "success",
      );
      form.reset();
      const validator = this.validators.get(form);
      if (validator) validator.reset();
      this.lastData = null;
    } catch (err) {}
  }

  restore() {
    const saved = SafeStorage.get("pendingForm");
    if (saved) {
      const form = document.querySelector('form[data-form-type="delivery"]');
      if (form) {
        Object.keys(saved).forEach((k) => {
          if (form.elements[k]) form.elements[k].value = saved[k];
        });
      }
      SafeStorage.remove("pendingForm");
    }
  }
}

class CatalogManager {
  constructor(modalManager) {
    this.modalManager = modalManager;
    this.currentCategory = null;
    this.init();
  }

  init() {
    const searchInput = document.getElementById("catalog-search");
    const availabilitySelect = document.getElementById("catalog-availability");
    const serviceSelect = document.getElementById("catalog-service");
    const priceFrom = document.getElementById("price-from");
    const priceTo = document.getElementById("price-to");

    const filterHandler = () => this.applyFilters();

    if (searchInput) searchInput.addEventListener("input", filterHandler);
    if (availabilitySelect)
      availabilitySelect.addEventListener("change", filterHandler);
    if (serviceSelect) serviceSelect.addEventListener("change", filterHandler);
    if (priceFrom) priceFrom.addEventListener("input", filterHandler);
    if (priceTo) priceTo.addEventListener("input", filterHandler);

    this.setupSelectPlaceholder(availabilitySelect);
    this.setupSelectPlaceholder(serviceSelect);

    this.bindCategoryButtons();

    const orderBtn = document.getElementById("catalog-order-btn");
    if (orderBtn) {
      orderBtn.addEventListener("click", () => {
        this.modalManager.close();
        window.location.href = "additional.html#delivery";
      });
    }
  }

  setupSelectPlaceholder(select) {
    if (!select || select.options.length === 0) return;
    const defaultOption = select.options[0];

    if (!defaultOption.dataset.defaultText) {
      defaultOption.dataset.defaultText = defaultOption.textContent;
    }

    const showPlaceholder = () => {
      defaultOption.textContent = "Не выбрано";
    };

    const resetPlaceholder = () => {
      defaultOption.textContent = defaultOption.dataset.defaultText;
    };

    select.addEventListener("mousedown", showPlaceholder);
    select.addEventListener("focus", showPlaceholder);
    select.addEventListener("change", resetPlaceholder);
    select.addEventListener("blur", resetPlaceholder);
  }

  bindCategoryButtons() {
    const container = document.getElementById("catalog-categories");
    if (!container || container.dataset.bound === "true") return;
    container.dataset.bound = "true";

    container.querySelectorAll(".catalog__category").forEach((btn) => {
      btn.addEventListener("click", () => {
        container
          .querySelectorAll(".catalog__category")
          .forEach((b) => b.classList.remove("catalog__category--active"));
        btn.classList.add("catalog__category--active");
        this.currentCategory =
          btn.dataset.cat === "all" ? null : btn.dataset.cat;
        this.applyFilters();
      });
    });
  }

  async applyFilters() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const search =
      document.getElementById("catalog-search")?.value.toLowerCase() || "";
    const availability =
      document.getElementById("catalog-availability")?.value || "all";
    const service = document.getElementById("catalog-service")?.value || "all";
    const priceFromVal =
      parseFloat(document.getElementById("price-from")?.value) || 0;
    const priceToVal =
      parseFloat(document.getElementById("price-to")?.value) || Infinity;

    const allCards = await API.getCards(this.currentCategory);
    const filtered = allCards.filter((c) => {
      const matchesSearch =
        c.title.toLowerCase().includes(search) ||
        c.article.toLowerCase().includes(search);
      const matchesAvailability =
        availability === "all" ||
        (availability === "in-stock" ? c.inStock : !c.inStock);
      const matchesService =
        service === "all" ||
        (service === "with-service" ? c.withService : !c.withService);
      const matchesPrice = c.price >= priceFromVal && c.price <= priceToVal;
      return (
        matchesSearch && matchesAvailability && matchesService && matchesPrice
      );
    });

    this.renderCards(filtered, grid);
  }

  renderCards(cards, grid) {
    grid.setAttribute("role", "list");

    if (cards.length === 0) {
      grid.innerHTML =
        '<p style="margin:0 auto; text-align: center; padding: 40px; color: var(--color-dark);">Товары не найдены</p>';
      return;
    }

    grid.innerHTML = cards
      .map((c) => {
        const isOutOfStock = !c.inStock;
        const hasService = c.withService;
        const hasDesc = c.description;
        const classes = [
          "card",
          isOutOfStock ? "card--out-of-stock" : "",
          hasDesc ? "card--with-desc" : "",
          "card--hidden-info",
        ]
          .filter(Boolean)
          .join(" ");

        const priceHtml = isOutOfStock
          ? `<div class="card__notify"><span class="visually-hidden">Товар появится позже, цена: </span>от ${c.price} ₽</div>`
          : `<div class="card__price"><span class="visually-hidden">Цена: </span>от ${c.price} ₽</div>`;

        return `
        <article class="${classes}" role="listitem">
          <div class="card__image">
            <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.title)}" loading="lazy" />
            <span class="card__article-badge"><span class="visually-hidden">Артикул: </span>${escapeHtml(c.article)}</span>
            ${hasService ? '<span class="card__service-badge">Можно с обслуживанием</span>' : ""}
            ${isOutOfStock ? '<div class="card__tag">Товар появится позже</div>' : ""}
          </div>
          <div class="card__content">
            <h3 class="card__title">${escapeHtml(c.title)}</h3>
            ${hasDesc ? `<p class="card__subtitle" tabindex="0">${escapeHtml(c.description)}</p>` : ""}
            ${priceHtml}
          </div>
        </article>
      `;
      })
      .join("");
  }

  open(category = null) {
    this.currentCategory = category;
    const search = document.getElementById("catalog-search");
    if (search) search.value = "";
    const priceFrom = document.getElementById("price-from");
    if (priceFrom) priceFrom.value = "";
    const priceTo = document.getElementById("price-to");
    if (priceTo) priceTo.value = "";

    const container = document.getElementById("catalog-categories");
    if (container) {
      container.querySelectorAll(".catalog__category").forEach((btn) => {
        btn.classList.toggle(
          "catalog__category--active",
          btn.dataset.cat === category ||
            (category === null && btn.dataset.cat === "all"),
        );
      });
    }

    this.applyFilters();
    this.modalManager.open("catalog");
  }
}

class UIManager {
  constructor() {
    this.initBurger();
    this.initScrollTop();
    this.initFadeIn();
    this.initAboutToggle();
    this.initCatalogFiltersToggle();
    this.initCategoriesToggle();
    this.initBrokenImagesHandler();
  }

  initBurger() {
    const burger = document.getElementById("burger-btn");
    const menu = document.getElementById("nav-menu");
    const overlay = document.getElementById("nav-overlay");
    if (!burger || !menu) return;

    const openMenu = () => {
      burger.setAttribute("aria-expanded", "true");
      burger.setAttribute("aria-label", "Закрыть меню");
      burger.classList.add("is-active");
      menu.classList.add("is-active");
      menu.setAttribute("aria-hidden", "false");
      if (overlay) {
        overlay.classList.add("is-active");
        overlay.setAttribute("aria-hidden", "false");
      }
      document.body.style.overflow = "hidden";
      setTimeout(() => menu.querySelector(".nav__link")?.focus(), 100);
    };

    const closeMenu = () => {
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Открыть меню");
      burger.classList.remove("is-active");
      menu.classList.remove("is-active");
      menu.setAttribute("aria-hidden", "true");
      if (overlay) {
        overlay.classList.remove("is-active");
        overlay.setAttribute("aria-hidden", "true");
      }
      document.body.style.overflow = "";
      burger.focus();
    };

    burger.addEventListener("click", () => {
      burger.getAttribute("aria-expanded") === "true"
        ? closeMenu()
        : openMenu();
    });

    if (overlay) overlay.addEventListener("click", closeMenu);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-active")) {
        closeMenu();
      }
    });

    menu
      .querySelectorAll(".nav__link")
      .forEach((link) => link.addEventListener("click", closeMenu));
  }

  initAboutToggle() {
    const toggleBtn = document.getElementById("about-toggle");
    const expandedBlock = document.getElementById("about-expanded");

    if (toggleBtn && expandedBlock) {
      const toggleState = () => {
        const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
        toggleBtn.setAttribute("aria-expanded", !isExpanded);
        expandedBlock.classList.toggle("is-active");
        toggleBtn.classList.toggle("is-active");
      };

      toggleBtn.addEventListener("click", toggleState);

      toggleBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleState();
        }
      });
    }
  }

  initScrollTop() {
    const btn = document.getElementById("scroll-top");
    if (!btn) return;
    let ticking = false;
    const update = () => {
      const scrollTop = window.scrollY;
      btn.classList.toggle("is-visible", scrollTop > 300);
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true },
    );
    btn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    update();
  }

  initFadeIn() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );
    document
      .querySelectorAll(".fade-in-section")
      .forEach((section) => observer.observe(section));
  }

  initBrokenImagesHandler() {
    document.addEventListener(
      "error",
      (e) => {
        if (e.target.tagName === "IMG") {
          e.target.setAttribute("data-error", "true");
        }
      },
      true,
    );
  }

  initCatalogFiltersToggle() {
    const btn = document.querySelector(".catalog__filters-button");
    const filters =
      document.getElementById("catalog-filters-block") ||
      document.querySelector(".catalog__filters");
    if (!btn || !filters) return;

    const toggleState = () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", !isExpanded);
      btn.classList.toggle("is-active");
      filters.classList.toggle("is-active");
    };

    btn.addEventListener("click", toggleState);
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleState();
      }
    });
  }

  initCategoriesToggle() {
    const btn = document.getElementById("categories-toggle");
    const grid = document.getElementById("categories-grid");
    if (!btn || !grid) return;

    const toggleState = () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      const willExpand = !isExpanded;

      btn.setAttribute("aria-expanded", willExpand);
      btn.classList.toggle("is-active");
      grid.classList.toggle("is-expanded");

      btn.setAttribute(
        "aria-label",
        willExpand ? "Свернуть категории" : "Развернуть категории",
      );

      if (!willExpand) {
        setTimeout(() => {
          const categoriesSection = document.querySelector(".categories");
          if (categoriesSection) {
            const offset = 100;
            const elementPosition =
              categoriesSection.getBoundingClientRect().top;
            const offsetPosition =
              elementPosition + window.pageYOffset - offset;

            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth",
            });
          }
        }, 100);
      }
    };

    btn.addEventListener("click", toggleState);
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleState();
      }
    });
  }
}

class ConsentBanner {
  constructor() {
    this.banner = document.getElementById("consent-banner");
    this.acceptBtn = document.getElementById("consent-accept");
    this.declineBtn = document.getElementById("consent-decline");
    this.closeBtn = document.getElementById("consent-close");
    this.storageKey = "patriot_consent";
    if (!this.banner) return;
    this.init();
  }

  init() {
    const existingConsent = SafeStorage.get(this.storageKey);

    if (existingConsent && existingConsent.accepted) {
      if (existingConsent.analytics) {
        YandexMetrika.init();
      }
      return;
    }

    setTimeout(() => this.show(), 1500);
    this.acceptBtn?.addEventListener("click", () => this.accept());
    this.declineBtn?.addEventListener("click", () => this.decline());
    this.closeBtn?.addEventListener("click", () => this.decline());
  }

  show() {
    this.banner.hidden = false;
    void this.banner.offsetHeight;
    this.banner.classList.add("is-visible");
  }

  hide() {
    this.banner.classList.remove("is-visible");
    setTimeout(() => {
      this.banner.hidden = true;
    }, 350);
  }

  accept() {
    SafeStorage.set(this.storageKey, {
      accepted: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
    });
    YandexMetrika.init();
    this.hide();
  }

  decline() {
    SafeStorage.set(this.storageKey, {
      accepted: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
    });
    this.hide();
  }
}

class Ticker {
  constructor() {
    const track = document.getElementById("ticker-track");
    const wrapper = document.querySelector(".ticker__wrapper");
    if (!track || !wrapper) return;

    this.track = track;
    this.wrapper = wrapper;
    this.currentIndex = 0;
    this.intervalId = null;
    this.isPaused = false;
    this.cardsCache = null;
    this.resizeTimeout = null;
    this.cachedGap = 24; // Значение по умолчанию, будет обновлено после рендера

    this.getVisibleCount = () => {
      const width = window.innerWidth;
      if (width <= 425) return 2;
      if (width <= 1024) return 3;
      return 6;
    };

    API.getCards().then((cards) => {
      this.cardsCache = cards.slice(0, 12);
      this.render();
      this.cacheGap(); // Кэшируем gap после рендера
      this.startAutoPlay();
    });

    this.wrapper.addEventListener("mouseenter", () => this.stopAutoPlay());
    this.wrapper.addEventListener("mouseleave", () => this.startAutoPlay());

    window.addEventListener("resize", () => {
      clearTimeout(this.resizeTimeout);
      this.resizeTimeout = setTimeout(() => {
        this.currentIndex = 0;
        this.cacheGap(); // Обновляем кэш при resize
        this.updatePosition();
      }, 150);
    });
  }

  // Новый метод для кэширования gap
  cacheGap() {
    this.cachedGap = parseFloat(getComputedStyle(this.track).gap) || 24;
  }

  render() {
    if (!this.cardsCache) return;
    this.track.setAttribute("role", "list");
    this.track.innerHTML = this.cardsCache
      .map((c) => this.renderCard(c))
      .join("");
  }

  renderCard(c) {
    const isOutOfStock = !c.inStock;
    const hasService = c.withService;
    const hasDesc = c.description;
    const classes = [
      "card",
      isOutOfStock ? "card--out-of-stock" : "",
      hasDesc ? "card--with-desc" : "",
    ]
      .filter(Boolean)
      .join(" ");

    const priceHtml = isOutOfStock
      ? `<div class="card__notify"><span class="visually-hidden">Товар появится позже, цена: </span>от ${c.price} ₽</div>`
      : `<div class="card__price"><span class="visually-hidden">Цена: </span>от ${c.price} ₽</div>`;

    return `
      <article class="${classes}" role="listitem">
        <div class="card__image">
          <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.title)}" loading="lazy" />
          <span class="card__article-badge"><span class="visually-hidden">Артикул: </span>${escapeHtml(c.article)}</span>
          ${hasService ? '<span class="card__service-badge">Можно с обслуживанием</span>' : ""}
          ${isOutOfStock ? '<div class="card__tag">Товар появится позже</div>' : ""}
        </div>
        <div class="card__content">
          <h3 class="card__title">${escapeHtml(c.title)}</h3>
          ${hasDesc ? `<p class="card__subtitle" tabindex="0">${escapeHtml(c.description)}</p>` : ""}
          ${priceHtml}
        </div>
      </article>
    `;
  }

  startAutoPlay() {
    if (prefersReducedMotion) return;
    this.stopAutoPlay();
    this.intervalId = setInterval(() => this.next(), 1000);
  }

  stopAutoPlay() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  next() {
    const visibleCount = this.getVisibleCount();
    const maxIndex = Math.max(0, this.cardsCache.length - visibleCount);

    this.currentIndex++;
    if (this.currentIndex > maxIndex) {
      this.currentIndex = 0;
    }

    this.updatePosition();
  }

  updatePosition() {
    const cards = this.track.querySelectorAll(".card");
    if (cards.length === 0) return;

    const card = cards[0];
    const gap = this.cachedGap; // Используем кэшированное значение вместо getComputedStyle
    const cardWidth = card.offsetWidth + gap;
    const offset = -this.currentIndex * cardWidth;

    this.track.style.transform = `translateX(${offset}px)`;
  }

  destroy() {
    this.stopAutoPlay();
  }
}

class Slider {
  constructor(modalManager) {
    this.modalManager = modalManager;
    this.current = 0;
    this.slides = [];
    this.track = document.getElementById("promo-track");
    this.dots = document.getElementById("promo-dots");
    this.autoPlayInterval = null;
    this.sliderContainer = this.track ? this.track.parentElement : null;

    if (!this.track) return;

    API.getPromos().then((promos) => {
      this.slides = promos;
      this.track.innerHTML = promos
        .map(
          (p) => `
        <div class="promo__slide" role="group" aria-label="${escapeHtml(p.title)}" data-promo-id="${p.id}">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" class="promo__slide-image" loading="lazy" />
        </div>
      `,
        )
        .join("");

      this.dots.innerHTML = promos
        .map(
          (_, i) => `
        <button class="promo__dot ${
          i === 0 ? "promo__dot--active" : ""
        }" data-i="${i}" aria-label="Слайд ${i + 1}" role="tab" aria-selected="${
          i === 0
        }"></button>
      `,
        )
        .join("");

      this.bindEvents();
      this.startAutoPlay();
    });
  }

  bindEvents() {
    this.dots.querySelectorAll(".promo__dot").forEach((d) =>
      d.addEventListener("click", (e) => {
        this.goTo(+e.target.dataset.i);
        this.resetAutoPlay();
      }),
    );
    document.getElementById("promo-next")?.addEventListener("click", () => {
      this.next();
      this.resetAutoPlay();
    });
    document.getElementById("promo-prev")?.addEventListener("click", () => {
      this.prev();
      this.resetAutoPlay();
    });

    if (this.sliderContainer) {
      this.sliderContainer.addEventListener("mouseenter", () =>
        this.stopAutoPlay(),
      );
      this.sliderContainer.addEventListener("mouseleave", () =>
        this.startAutoPlay(),
      );
    }

    this.track.querySelectorAll(".promo__slide").forEach((slide) => {
      slide.addEventListener("click", () =>
        this.openPromoModal(+slide.dataset.promoId),
      );
    });

    document
      .getElementById("promo-modal-next")
      ?.addEventListener("click", () => {
        this.next();
        this.openPromoModal(this.slides[this.current].id);
      });
    document
      .getElementById("promo-modal-prev")
      ?.addEventListener("click", () => {
        this.prev();
        this.openPromoModal(this.slides[this.current].id);
      });
  }

  startAutoPlay() {
    if (prefersReducedMotion) return;
    this.stopAutoPlay();
    this.autoPlayInterval = setInterval(() => this.next(), 5000);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }

  resetAutoPlay() {
    this.stopAutoPlay();
    this.startAutoPlay();
  }

  next() {
    this.current = (this.current + 1) % this.slides.length;
    this.update();
  }

  prev() {
    this.current = (this.current - 1 + this.slides.length) % this.slides.length;
    this.update();
  }

  goTo(i) {
    this.current = i;
    this.update();
  }

  update() {
    this.track.style.transform = `translateX(-${this.current * 100}%)`;
    this.dots.querySelectorAll(".promo__dot").forEach((d, i) => {
      const isActive = i === this.current;
      d.classList.toggle("promo__dot--active", isActive);
      d.setAttribute("aria-selected", isActive);
    });
  }

  openPromoModal(id) {
    const idx = this.slides.findIndex((s) => s.id === id);
    if (idx !== -1) this.current = idx;
    const content = document.getElementById("promo-modal-content");
    if (content && this.slides[this.current]) {
      content.innerHTML = this.slides[this.current].content;
    }
    this.modalManager.open("promo");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const modalManager = new ModalManager();
  window.modalManager = modalManager;

  new FormHandler(modalManager);
  const catalogManager = new CatalogManager(modalManager);
  new UIManager();
  new NewsletterPopup();

  if (document.getElementById("ticker-track")) new Ticker();
  if (document.getElementById("promo-track")) new Slider(modalManager);

  document.querySelectorAll(".category-card").forEach((card) => {
    const openHandler = () => catalogManager.open(card.dataset.category);
    card.addEventListener("click", openHandler);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHandler();
      }
    });
  });

  document
    .getElementById("select-part-btn")
    ?.addEventListener("click", () => catalogManager.open());
  document
    .getElementById("sto-btn")
    ?.addEventListener("click", () => modalManager.open("sto"));

  document.querySelectorAll("[data-modal]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      modalManager.open(link.getAttribute("data-modal"));
    });
    link.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        modalManager.open(link.getAttribute("data-modal"));
      }
    });
  });

  new ConsentBanner();
});
