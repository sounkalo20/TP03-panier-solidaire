/**
 * Interactions légères — Les Paniers Solidaires du Val
 * Compatible ouverture locale (file://), sans dépendance externe.
 */
(function () {
  "use strict";

  const FORMAT_LABELS = {
    S: "Panier S (petit foyer)",
    M: "Panier M (foyer intermédiaire)",
    L: "Panier L (grand foyer)"
  };

  const TRANCHE_LABELS = {
    solidaire: "Solidaire — 25 % du tarif plein",
    intermediaire: "Intermédiaire — 50 % du tarif plein",
    plein: "Plein — 100 % du tarif plein",
    urgence: "Urgence — 0 € (aide d'urgence)"
  };

  const PROFIL_LABELS = {
    famille: "Famille adhérente",
    benevole: "Bénévole"
  };

  /**
   * Calcule le temps restant jusqu'à la prochaine clôture du lundi à 12h00.
   */
  function getNextDeadlineText() {
    const now = new Date();
    const target = new Date(now);
    const day = now.getDay(); // 0 = dimanche, 1 = lundi
    let daysUntilMonday = (1 - day + 7) % 7;

    target.setDate(now.getDate() + daysUntilMonday);
    target.setHours(12, 0, 0, 0);

    if (target <= now) {
      target.setDate(target.getDate() + 7);
    }

    const diffMs = target - now;
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(totalHours / 24);
    const hours = totalHours % 24;

    if (days === 0) {
      return "Clôture aujourd'hui à 12h00 (" + hours + " h restante" + (hours > 1 ? "s" : "") + ")";
    }
    return "Prochaine clôture lundi 12h00 (dans " + days + " j " + hours + " h)";
  }

  /**
   * Affiche un message toast temporaire et accessible.
   */
  function showToast(message) {
    const toast = document.getElementById("app-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("hidden", "opacity-0", "translate-y-2");
    toast.classList.add("opacity-100", "translate-y-0");

    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-2");
      window.setTimeout(() => toast.classList.add("hidden"), 250);
    }, 2800);
  }

  /**
   * Initialisation des interactions de la page d'accueil (index.html).
   */
  function initIndexPage() {
    const deadlineEl = document.getElementById("deadline-badge");
    if (deadlineEl) {
      deadlineEl.textContent = getNextDeadlineText();
    }

    const formatCards = document.querySelectorAll("[data-select-format]");
    const trancheRows = document.querySelectorAll("[data-select-tranche]");
    const previewFormat = document.getElementById("preview-format");
    const previewTranche = document.getElementById("preview-tranche");
    const ctaLink = document.getElementById("cta-commande");

    if (!formatCards.length && !trancheRows.length) return;

    let selectedFormat = "";
    let selectedTranche = "";

    function refreshIndexSelection() {
      formatCards.forEach((card) => {
        const isActive = card.dataset.selectFormat === selectedFormat;
        card.setAttribute("aria-pressed", String(isActive));
        card.classList.toggle("ring-2", isActive);
        card.classList.toggle("ring-[#23533a]", isActive);
        card.classList.toggle("bg-emerald-100/70", isActive);
        card.classList.toggle("border-[#23533a]", isActive);
      });

      trancheRows.forEach((row) => {
        const isActive = row.dataset.selectTranche === selectedTranche;
        row.setAttribute("aria-pressed", String(isActive));
        row.classList.toggle("bg-emerald-100/70", isActive);
      });

      if (previewFormat) {
        previewFormat.textContent = selectedFormat
          ? FORMAT_LABELS[selectedFormat]
          : "Aucun format présélectionné";
      }

      if (previewTranche) {
        previewTranche.textContent = selectedTranche
          ? TRANCHE_LABELS[selectedTranche]
          : "Aucune tranche présélectionnée";
      }

      if (ctaLink) {
        const params = new URLSearchParams();
        if (selectedFormat) params.set("format", selectedFormat);
        if (selectedTranche) params.set("tranche", selectedTranche);
        const query = params.toString();
        ctaLink.setAttribute("href", query ? "commande.html?" + query : "commande.html");
      }
    }

    formatCards.forEach((card) => {
      card.addEventListener("click", () => {
        const val = card.dataset.selectFormat;
        selectedFormat = selectedFormat === val ? "" : val;
        refreshIndexSelection();
      });
    });

    trancheRows.forEach((row) => {
      row.addEventListener("click", () => {
        const val = row.dataset.selectTranche;
        selectedTranche = selectedTranche === val ? "" : val;
        refreshIndexSelection();
      });
      row.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          row.click();
        }
      });
    });
  }

  /**
   * Initialisation des interactions et de la modale sur commande.html.
   */
  function initCommandePage() {
    const form = document.getElementById("commande-form");
    if (!form) return;

    const deadlineEl = document.getElementById("deadline-badge");
    if (deadlineEl) {
      deadlineEl.textContent = getNextDeadlineText();
    }

    // Pré-remplissage depuis les paramètres d'URL (index.html -> commande.html)
    const params = new URLSearchParams(window.location.search);
    const urlFormat = params.get("format");
    const urlTranche = params.get("tranche");

    if (urlFormat && FORMAT_LABELS[urlFormat]) {
      const radio = form.querySelector('input[name="format_panier"][value="' + urlFormat + '"]');
      if (radio) radio.checked = true;
    }

    const trancheSelect = document.getElementById("tranche_qf");
    if (urlTranche && TRANCHE_LABELS[urlTranche] && trancheSelect) {
      trancheSelect.value = urlTranche;
    }

    // Éléments de l'aperçu en direct
    const progressBar = document.getElementById("form-progress-bar");
    const progressLabel = document.getElementById("form-progress-label");
    const liveDemandeur = document.getElementById("live-demandeur");
    const liveContact = document.getElementById("live-contact");
    const livePanier = document.getElementById("live-panier");
    const liveTarif = document.getElementById("live-tarif");
    const liveRetrait = document.getElementById("live-retrait");
    const liveRappels = document.getElementById("live-rappels");
    const smartHint = document.getElementById("smart-hint");

    function getFormState() {
      const data = new FormData(form);
      return {
        profil: (data.get("profil") || "").toString(),
        nom: (data.get("nom") || "").toString().trim(),
        prenom: (data.get("prenom") || "").toString().trim(),
        numeroAdherent: (data.get("numero_adherent") || "").toString().trim(),
        tailleFoyer: (data.get("taille_foyer") || "").toString().trim(),
        email: (data.get("email") || "").toString().trim(),
        telephone: (data.get("telephone") || "").toString().trim(),
        trancheQf: (data.get("tranche_qf") || "").toString(),
        formatPanier: (data.get("format_panier") || "").toString(),
        quantite: (data.get("quantite") || "1").toString(),
        creneauRetrait: (data.get("creneau_retrait") || "").toString(),
        commentaire: (data.get("commentaire") || "").toString().trim(),
        consentementRappels: form.querySelector("#consentement_rappels")?.checked || false,
        engagementReglement: form.querySelector("#engagement_reglement")?.checked || false
      };
    }

    function updateProgress(state) {
      const checks = [
        Boolean(state.profil),
        state.nom.length >= 2,
        state.prenom.length >= 2,
        Number(state.tailleFoyer) >= 1 && Number(state.tailleFoyer) <= 15,
        Boolean(state.email && document.getElementById("email").checkValidity()),
        Boolean(state.telephone && document.getElementById("telephone").checkValidity()),
        Boolean(state.trancheQf),
        Boolean(state.formatPanier),
        Number(state.quantite) >= 1 && Number(state.quantite) <= 2,
        Boolean(state.creneauRetrait),
        state.engagementReglement
      ];
      const completed = checks.filter(Boolean).length;
      const percent = Math.round((completed / checks.length) * 100);

      if (progressBar) progressBar.style.width = percent + "%";
      if (progressLabel) progressLabel.textContent = completed + "/" + checks.length + " requis (" + percent + " %)";
    }

    function updateLiveSummary() {
      const s = getFormState();
      updateProgress(s);

      if (liveDemandeur) {
        const fullName = [s.prenom, s.nom].filter(Boolean).join(" ");
        const profilText = PROFIL_LABELS[s.profil] || "Profil à choisir";
        const foyerText = s.tailleFoyer ? " · " + s.tailleFoyer + " pers." : "";
        const adherentText = s.numeroAdherent ? " (" + s.numeroAdherent + ")" : "";
        liveDemandeur.textContent = (fullName || "Demandeur non renseigné") + " — " + profilText + foyerText + adherentText;
      }

      if (liveContact) {
        const contactParts = [s.telephone, s.email].filter(Boolean);
        liveContact.textContent = contactParts.length ? contactParts.join(" · ") : "Coordonnées à compléter";
      }

      if (livePanier) {
        livePanier.textContent = s.formatPanier
          ? s.quantite + " × " + FORMAT_LABELS[s.formatPanier]
          : "Format à choisir (S, M ou L)";
      }

      if (liveTarif) {
        liveTarif.textContent = s.trancheQf
          ? TRANCHE_LABELS[s.trancheQf]
          : "Tranche QF à sélectionner";
      }

      if (liveRetrait) {
        liveRetrait.textContent = s.creneauRetrait
          ? "Jeudi " + s.creneauRetrait + " · Salle Jean-Moulin"
          : "Créneau du jeudi à choisir";
      }

      if (liveRappels) {
        liveRappels.textContent = s.consentementRappels
          ? "Rappels lundi/jeudi activés"
          : "Rappels non activés (facultatif)";
      }

      // Conseil contextuel léger non bloquant
      if (smartHint) {
        const foyer = Number(s.tailleFoyer);
        if (s.trancheQf === "urgence") {
          smartHint.textContent = "Aide d'urgence (0 €) : aucun justificatif fiscal à téléverser en ligne.";
          smartHint.classList.remove("hidden");
        } else if (foyer >= 5 && s.formatPanier === "S") {
          smartHint.textContent = "Conseil : pour un foyer de " + foyer + " personnes, le format M ou L est généralement plus adapté.";
          smartHint.classList.remove("hidden");
        } else if (s.profil === "benevole") {
          smartHint.textContent = "Mode bénévole : vous pouvez préciser le contexte dans le commentaire.";
          smartHint.classList.remove("hidden");
        } else {
          smartHint.classList.add("hidden");
        }
      }
    }

    form.addEventListener("input", updateLiveSummary);
    form.addEventListener("change", updateLiveSummary);
    form.addEventListener("reset", () => {
      window.setTimeout(() => {
        updateLiveSummary();
        showToast("Formulaire réinitialisé.");
      }, 0);
    });

    updateLiveSummary();

    // Gestion de la modale de confirmation
    const modal = document.getElementById("recap-modal");
    const modalBackdrop = document.getElementById("modal-backdrop");
    const modalRef = document.getElementById("modal-ref");
    const modalBody = document.getElementById("modal-summary-list");
    const btnCloseModal = document.getElementById("modal-close-btn");
    const btnCopyModal = document.getElementById("modal-copy-btn");
    const btnResetModal = document.getElementById("modal-reset-btn");

    let lastFocusedElement = null;
    let lastSummaryPlainText = "";

    function openModal(state) {
      if (!modal || !modalBody) return;
      lastFocusedElement = document.activeElement;

      const refCode = "PSV-" + String(Math.floor(1000 + Math.random() * 9000));
      if (modalRef) modalRef.textContent = "Référence indicative : " + refCode;

      const rows = [
        { label: "Profil", value: PROFIL_LABELS[state.profil] || state.profil },
        {
          label: "Bénéficiaire / Foyer",
          value: state.prenom + " " + state.nom + " (" + state.tailleFoyer + " pers.)" +
            (state.numeroAdherent ? " — N° " + state.numeroAdherent : "")
        },
        { label: "Contact", value: state.telephone + " · " + state.email },
        { label: "Panier réservé", value: state.quantite + " × " + (FORMAT_LABELS[state.formatPanier] || state.formatPanier) },
        { label: "Tarif QF appliqué", value: (TRANCHE_LABELS[state.trancheQf] || state.trancheQf) + " (sans CB en ligne)" },
        { label: "Retrait", value: "Jeudi " + state.creneauRetrait + " — Salle Jean-Moulin (clôture lundi 12h00)" },
        { label: "Rappels (EXG-12)", value: state.consentementRappels ? "Oui, rappels acceptés" : "Non demandés" }
      ];

      if (state.commentaire) {
        rows.push({ label: "Commentaire", value: state.commentaire });
      }

      modalBody.innerHTML = "";
      rows.forEach((item) => {
        const dt = document.createElement("dt");
        dt.className = "text-xs font-semibold uppercase tracking-wide text-slate-500";
        dt.textContent = item.label;

        const dd = document.createElement("dd");
        dd.className = "text-base font-medium text-slate-900 mb-2 last:mb-0";
        dd.textContent = item.value;

        const wrapper = document.createElement("div");
        wrapper.className = "rounded-lg bg-slate-50 border border-slate-200 px-3 py-2";
        wrapper.appendChild(dt);
        wrapper.appendChild(dd);
        modalBody.appendChild(wrapper);
      });

      lastSummaryPlainText = "Récapitulatif — Les Paniers Solidaires du Val (" + refCode + ")\n" +
        rows.map((r) => "- " + r.label + " : " + r.value).join("\n");

      modal.classList.remove("hidden");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("overflow-hidden");

      if (btnCloseModal) btnCloseModal.focus();
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.add("hidden");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("overflow-hidden");
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      openModal(getFormState());
    });

    if (btnCloseModal) btnCloseModal.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);

    if (btnResetModal) {
      btnResetModal.addEventListener("click", () => {
        form.reset();
        closeModal();
        showToast("Nouvelle réservation prête.");
      });
    }

    if (btnCopyModal) {
      btnCopyModal.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(lastSummaryPlainText);
          showToast("Récapitulatif copié dans le presse-papiers.");
        } catch (_err) {
          showToast("Copie automatique indisponible sur ce navigateur.");
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initIndexPage();
    initCommandePage();
  });
})();
