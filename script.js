document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile menu toggle
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const isExpanded = mobileToggle.getAttribute("aria-expanded") === "true";
      mobileToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileMenu.hidden = isExpanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  // Shared filter helper for tabbed card grids
  function setupCategoryFilter({ buttonSelector, cardSelector, filterAttr, cardAttr }) {
    const buttons = document.querySelectorAll(buttonSelector);
    const cards = document.querySelectorAll(cardSelector);

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset[filterAttr];

        buttons.forEach((btn) => {
          btn.classList.remove("active");
          btn.setAttribute("aria-selected", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-selected", "true");

        cards.forEach((card) => {
          const rawValue = card.dataset[cardAttr] || "";
          const categories = rawValue.split(/\s+/).filter(Boolean);
          const shouldShow = selected === "all" || categories.includes(selected);
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  setupCategoryFilter({
    buttonSelector: ".filter-btn",
    cardSelector: ".service-card",
    filterAttr: "filter",
    cardAttr: "category"
  });

  setupCategoryFilter({
    buttonSelector: ".client-filter-btn",
    cardSelector: ".client-card",
    filterAttr: "clientFilter",
    cardAttr: "clientSector"
  });

  // Proposal enquiry form & WhatsApp summary generator
  const proposalForm = document.getElementById("proposal-form");
  const formError = document.getElementById("form-error");
  const formSuccess = document.getElementById("form-success");
  const summaryPreview = document.getElementById("summary-preview");
  const whatsappLink = document.getElementById("whatsapp-link");
  const resetFormBtn = document.getElementById("reset-form-btn");

  if (proposalForm && formError && formSuccess && summaryPreview && whatsappLink) {
    proposalForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formError.hidden = true;
      formError.textContent = "";

      const orgName = document.getElementById("org-name").value.trim();
      const contactPerson = document.getElementById("contact-person").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const location = document.getElementById("location").value.trim();
      const serviceType = document.getElementById("service-type").value.trim();
      const headcount = document.getElementById("headcount").value;
      const notes = document.getElementById("notes").value.trim();

      if (!orgName || !contactPerson || !phone || !location || !serviceType) {
        formError.textContent =
          "Please fill in all required fields (Organization, Contact Person, Phone, Location, and Service).";
        formError.hidden = false;
        return;
      }

      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 10) {
        formError.textContent = "Please enter a valid 10-digit phone number.";
        formError.hidden = false;
        return;
      }

      const lines = [
        "Enquiry for New Tanishka Enterprises",
        `Organization: ${orgName}`,
        `Contact Person: ${contactPerson}`,
        `Phone: ${phone}`,
        `Site Location: ${location}`,
        `Service Required: ${serviceType}`,
        `Estimated Headcount: ${headcount}`
      ];

      if (notes) {
        lines.push(`Notes: ${notes}`);
      }

      const summaryText = lines.join("\n");
      summaryPreview.textContent = summaryText;

      const encodedMessage = encodeURIComponent(summaryText);
      whatsappLink.href = `https://wa.me/919822289545?text=${encodedMessage}`;

      proposalForm.hidden = true;
      formSuccess.hidden = false;
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener("click", () => {
        formSuccess.hidden = true;
        proposalForm.hidden = false;
      });
    }
  }
});
