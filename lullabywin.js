"use strict";

(function () {
  var THEME_KEY = "lullabywin_theme";
  var LANG_KEY = "lullabywin_lang";
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var themeIcon = document.getElementById("theme-icon");
  var themeColorMeta = document.getElementById("theme-color-meta");
  var langSelect = document.getElementById("lang-select");
  var appsGrid = document.getElementById("apps-grid");
  var footerNav = document.getElementById("footer-nav");
  var dialog = document.getElementById("app-dialog");
  var dialogClose = document.getElementById("dialog-close");
  var legalDialog = document.getElementById("legal-dialog");
  var privacyDialog = document.getElementById("privacy-dialog");
  var dialogImg = document.getElementById("dialog-img");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogPkg = document.getElementById("dialog-pkg");
  var dialogSummary = document.getElementById("dialog-summary");
  var dialogCategory = document.getElementById("dialog-category");
  var dialogVersion = document.getElementById("dialog-version");
  var dialogCompat = document.getElementById("dialog-compat");
  var dialogPrivacy = document.getElementById("dialog-privacy");
  var dialogFeatures = document.getElementById("dialog-features");
  var i18nNodes = document.querySelectorAll("[data-i18n]");

  var UI_TEXT = {
    fr: {
      skip_link: "Aller au contenu principal",
      hero_eyebrow: "Suite Windows native · C++20 & Clang",
      hero_title: "Des outils Windows natifs, sobres et rapides au quotidien.",
      hero_lead: "LullabyWin rassemble huit utilitaires desktop natifs pour Windows 10/11 conçus pour démarrer sans latence, fonctionner hors-ligne et préserver les ressources système.",
      hero_cta_primary: "Explorer les 8 applications",
      hero_cta_secondary: "Voir les avantages",
      apps_eyebrow: "Catalogue Windows",
      apps_title: "Les applications LullabyWin",
      badge_available: "Disponible",
      btn_download: "Télécharger",
      btn_specs: "Fiche technique",
      app_ardoise_name: "Ardoise",
      app_ardoise_desc: "Éditeur de dessin matriciel natif Win32/GDI+ avec aperçu en direct des formes, placement interactif du texte, transparence active et raccourcis clavier.",
      app_ardoise_h1: "Crayon, pinceau, marqueur, aérographe, gomme, pot, pipette et texte",
      app_ardoise_h2: "Prévisualisation réelle des formes et contrainte Shift",
      app_ardoise_h3: "Export PNG, JPG et BMP · Annuler et rétablir",
      app_fader_name: "Fader",
      app_fader_desc: "Mélangeur de volume par application léger dans la zone de notification avec démarrage automatique Windows configurable et indicateurs de crête.",
      app_fader_h1: "Volume et sourdine par session audio",
      app_fader_h2: "Icône persistante dans la zone de notification et molette",
      app_fader_h3: "Activation ou désactivation du démarrage automatique",
      app_md_name: "Markdown Viewer",
      app_md_desc: "Visionneuse native rapide de fichiers Markdown pour consulter titres, listes, citations et blocs de code avec une empreinte mémoire réduite.",
      app_md_h1: "Lecture fluide des fichiers .md et .markdown",
      app_md_h2: "Thèmes clair et sombre synchronisés",
      app_md_h3: "Zéro dépendance externe superflue",
      app_metric_name: "Metric",
      app_metric_desc: "Calculatrice native en modes Standard, Programmeur (HEX, DEC, OCT, BIN, QWORD/DWORD/WORD/BYTE) et Convertisseur de bases avec listes déroulantes.",
      app_metric_h1: "Racine carrée, racine cubique, carré, inverse et négation",
      app_metric_h2: "Convertisseur de bases HEX, DEC, OCT et BIN avec inversion",
      app_metric_h3: "Mise en page responsive et raccourcis clavier",
      app_noted_name: "Noted",
      app_noted_desc: "Alternative légère au Bloc-notes Windows avec recherche/remplacement, atteindre la ligne, zoom et intégration dans « Ouvrir avec... » (.txt, .md, .json, .log, .ini, code).",
      app_noted_h1: "Ouverture et édition rapides des fichiers texte et Markdown",
      app_noted_h2: "Détecté dans « Ouvrir avec... » pour les formats texte",
      app_noted_h3: "Barre d'état ligne/colonne, encodage et fin de ligne",
      app_ping_name: "Ping",
      app_ping_desc: "Utilitaire natif de diagnostic réseau sur Windows pour contrôler rapidement la disponibilité et la latence des hôtes.",
      app_ping_h1: "Vérification de connectivité et de latence",
      app_ping_h2: "Interface claire en modes clair et sombre",
      app_ping_h3: "Exécution locale rapide et sobre",
      app_platine_name: "Platine",
      app_platine_desc: "Lecteur audio natif C++ pour Windows pensé pour la réactivité et l'écoute locale sans surcouche lourde.",
      app_platine_h1: "Lecture audio locale rapide",
      app_platine_h2: "Support bilingue FR/EN et thèmes clair/sombre",
      app_platine_h3: "Architecture native sans runtime web",
      app_viewer_name: "Viewer",
      app_viewer_desc: "Visionneuse native ultra-rapide pour consulter vos fichiers sur Windows avec une consommation système minimale.",
      app_viewer_h1: "Affichage natif fluide et réactif",
      app_viewer_h2: "Options de thème et de langue intégrées",
      app_viewer_h3: "Compilation C++20 sous Clang",
      benefits_eyebrow: "Standard technique",
      benefits_title: "Pourquoi choisir LullabyWin",
      pillar1_title: "100 % Natif C++20 & Clang",
      pillar1_desc: "Compilé avec clang++ et lld sans runtime lourd, pour une réactivité immédiate et une empreinte mémoire réduite.",
      pillar2_title: "Hors-ligne & Sans télémétrie",
      pillar2_desc: "Aucune publicité, aucun traceur et persistance locale propre via session.json dans le dossier de l'exécutable.",
      pillar3_title: "DPI-Aware & Bilingue",
      pillar3_desc: "Mise à l'échelle PerMonitorV2, thèmes clair et sombre avec barre de titre adaptée et interface Français / English.",
      evo_eyebrow: "Dépôt officiel",
      evo_title: "Suite LullabyWin",
      evo_desc: "Retrouvez les sources, builds et publications de la suite LullabyWin (Ardoise, Fader, Markdown Viewer, Metric, Noted, Ping, Platine et Viewer) sur le dépôt officiel.",
      btn_github: "Github",
      btn_lullabyapps: "LullabyApps",
      btn_close: "Fermer",
      dlg_cat: "Catégorie",
      dlg_status: "Version",
      dlg_compat: "Plateforme",
      dlg_privacy: "Confidentialité",
      dlg_highlights: "Points forts",
      footer_legal: "Mentions légales",
      footer_privacy: "Politique de confidentialité",
      footer_copy: "Suite desktop native Windows · Sans télémétrie.",
      legal_eyebrow: "Informations réglementaires",
      legal_title: "Mentions légales",
      legal_h1: "Éditeur et objet du portail",
      legal_p1: "Le portail LullabyWin est édité à titre indépendant sous la marque logicielle Lullaby. Ce site statique présente et centralise les applications desktop natives Windows 10/11 de la suite.",
      legal_h2: "Distribution et intégrité",
      legal_p2: "Les exécutables et installeurs de la suite LullabyWin sont référencés depuis les liens officiels du dépôt LullabyWin.",
      legal_h3: "Propriété intellectuelle",
      legal_p3: "L'ensemble des contenus présents sur ce portail est protégé par Lullaby.",
      priv_eyebrow: "Protection des données",
      priv_title: "Politique de confidentialité",
      priv_h1: "Principe général : zéro collecte",
      priv_p1: "Ni ce site web ni les applications desktop LullabyWin ne collectent ou ne transmettent de données personnelles à des tiers.",
      priv_h2: "Navigation et préférences locales",
      priv_p2: "Vos préférences d'affichage (thème clair ou sombre et langue) sont enregistrées localement dans votre navigateur et session.json.",
      priv_h3: "Fonctionnement local",
      priv_p3: "Les applications fonctionnent hors-ligne et conservent vos données et réglages localement sur votre machine.",
      aria_to_dark: "Activer le mode sombre",
      aria_to_light: "Activer le mode clair"
    },
    en: {
      skip_link: "Skip to main content",
      hero_eyebrow: "Native Windows suite · C++20 & Clang",
      hero_title: "Native Windows tools built for speed, restraint, and daily utility.",
      hero_lead: "LullabyWin brings together eight native Windows 10/11 desktop utilities designed to start without delay, run offline, and keep system overhead low.",
      hero_cta_primary: "Explore all 8 apps",
      hero_cta_secondary: "See the architecture",
      apps_eyebrow: "Windows Catalog",
      apps_title: "LullabyWin Applications",
      badge_available: "Available",
      btn_download: "Download",
      btn_specs: "Technical sheet",
      app_ardoise_name: "Ardoise",
      app_ardoise_desc: "Native Win32/GDI+ raster paint editor with live shape previews, interactive on-canvas text placement, active transparency toggle, and keyboard shortcuts.",
      app_ardoise_h1: "Pencil, brush, marker, spray, eraser, bucket, pipette, and text",
      app_ardoise_h2: "Live shape preview with Shift constraint",
      app_ardoise_h3: "PNG, JPG, and BMP export · Undo and redo",
      app_fader_name: "Fader",
      app_fader_desc: "Lightweight per-application volume mixer in the Windows notification tray with configurable Windows startup and peak meters.",
      app_fader_h1: "Per-application volume and mute control",
      app_fader_h2: "Persistent notification tray icon and mouse wheel support",
      app_fader_h3: "Toggleable Windows auto-start",
      app_md_name: "Markdown Viewer",
      app_md_desc: "Fast native viewer for Markdown files to inspect headings, lists, quotes, and code blocks with low memory usage.",
      app_md_h1: "Smooth reading for .md and .markdown documents",
      app_md_h2: "Synchronized light and dark themes",
      app_md_h3: "Zero unnecessary external dependencies",
      app_metric_name: "Metric",
      app_metric_desc: "Native calculator featuring Standard, Programmer (HEX, DEC, OCT, BIN, QWORD/DWORD/WORD/BYTE), and base Converter modes with dropdown selectors.",
      app_metric_h1: "Square root, cube root, square, reciprocal, and sign toggle",
      app_metric_h2: "HEX, DEC, OCT, and BIN base converter with instant swap",
      app_metric_h3: "Responsive layout and keyboard shortcuts",
      app_noted_name: "Noted",
      app_noted_desc: "Lightweight alternative to Windows Notepad with find/replace, go to line, zoom, and Windows Open With integration (.txt, .md, .json, .log, .ini, code).",
      app_noted_h1: "Fast opening and editing for text and Markdown files",
      app_noted_h2: "Listed in Windows Open With for text extensions",
      app_noted_h3: "Status bar with line/column, encoding, and line endings",
      app_ping_name: "Ping",
      app_ping_desc: "Native Windows network diagnostic utility to check host reachability and latency quickly.",
      app_ping_h1: "Connectivity and latency checks",
      app_ping_h2: "Clean light and dark interfaces",
      app_ping_h3: "Fast local execution with low overhead",
      app_platine_name: "Platine",
      app_platine_desc: "Native C++ audio player for Windows built for responsiveness and local playback without UI bloat.",
      app_platine_h1: "Fast local audio playback",
      app_platine_h2: "Bilingual FR/EN support and light/dark themes",
      app_platine_h3: "Native design with zero web runtime",
      app_viewer_name: "Viewer",
      app_viewer_desc: "Ultra-fast native viewer for inspecting files on Windows with minimal system impact.",
      app_viewer_h1: "Smooth and responsive native display",
      app_viewer_h2: "Built-in theme and language options",
      app_viewer_h3: "C++20 built with Clang",
      benefits_eyebrow: "Architecture",
      benefits_title: "Technical foundations",
      pillar1_title: "100% Native C++20 & Clang",
      pillar1_desc: "Built with clang++ and lld without Electron or heavy layers for immediate startup.",
      pillar2_title: "Zero telemetry",
      pillar2_desc: "No ad tracking or hidden data collection. Preferences remain local in session.json.",
      pillar3_title: "DPI-Aware & Bilingual",
      pillar3_desc: "PerMonitorV2 scaling, light/dark themes with matching title bars, and French / English switching.",
      evo_eyebrow: "Official repository",
      evo_title: "LullabyWin Suite",
      evo_desc: "Find sources, builds, and releases for the LullabyWin suite (Ardoise, Fader, Markdown Viewer, Metric, Noted, Ping, Platine, and Viewer) in the official repository.",
      btn_github: "Github",
      btn_lullabyapps: "LullabyApps",
      btn_close: "Close",
      dlg_cat: "Category",
      dlg_status: "Version",
      dlg_compat: "Platform",
      dlg_privacy: "Privacy",
      dlg_highlights: "Key highlights",
      footer_legal: "Legal notice",
      footer_privacy: "Privacy policy",
      footer_copy: "Native Windows desktop suite · Zero telemetry.",
      legal_eyebrow: "Regulatory information",
      legal_title: "Legal notice",
      legal_h1: "Publisher and scope",
      legal_p1: "The LullabyWin portal is published independently under the Lullaby brand to present and centralize the native Windows 10/11 desktop applications in the suite.",
      legal_h2: "Distribution and integrity",
      legal_p2: "Executables and installers for LullabyWin are distributed through the official LullabyWin repository.",
      legal_h3: "Intellectual property",
      legal_p3: "All content published on this portal is protected by Lullaby.",
      priv_eyebrow: "Data protection",
      priv_title: "Privacy policy",
      priv_h1: "Core principle: zero collection",
      priv_p1: "Neither this website nor the LullabyWin desktop applications collect or transmit personal data to third parties.",
      priv_h2: "Browsing and local settings",
      priv_p2: "Display preferences (light or dark theme and language) are stored locally in your browser and session.json.",
      priv_h3: "Local operation",
      priv_p3: "Applications run offline and keep your data and settings locally on your machine.",
      aria_to_dark: "Switch to dark mode",
      aria_to_light: "Switch to light mode"
    }
  };

  var SPECS = {
    fr: {
      ardoise: { name: "Ardoise", pkg: "LullabyWin · Windows 10/11", cat: "Graphisme & Dessin", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Hors-ligne · Sans télémétrie", summary: "Éditeur de dessin matriciel natif Win32/GDI+ avec prévisualisation temps réel des formes et placement interactif du texte.", features: ["Outils crayon, pinceau, marqueur, aérographe, gomme, pot, pipette et texte", "Aperçu réel des formes et raccourcis clavier", "Export PNG, JPG, BMP"] },
      fader: { name: "Fader", pkg: "LullabyWin · Windows 10/11", cat: "Audio & Système", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Hors-ligne · Sans télémétrie", summary: "Mélangeur de volume par application dans la zone de notification avec option de démarrage automatique Windows.", features: ["Volume et sourdine par session audio", "Icône de zone de notification persistante", "Démarrage automatique Windows activable/désactivable"] },
      markdownviewer: { name: "Markdown Viewer", pkg: "LullabyWin · Windows 10/11", cat: "Documents", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Hors-ligne · Sans télémétrie", summary: "Visionneuse native rapide et légère pour documents Markdown.", features: ["Lecture fluide des fichiers Markdown", "Thèmes clair et sombre", "Interface bilingue FR/EN"] },
      metric: { name: "Metric", pkg: "LullabyWin · Windows 10/11", cat: "Calculatrice", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Hors-ligne · Sans télémétrie", summary: "Calculatrice native en modes Standard, Programmeur et Convertisseur de bases avec listes déroulantes.", features: ["Racine carrée, racine cubique, carré, inverse, signe", "HEX, DEC, OCT, BIN et QWORD/DWORD/WORD/BYTE", "Convertisseur avec listes déroulantes"] },
      noted: { name: "Noted", pkg: "LullabyWin · Windows 10/11", cat: "Édition de texte", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Hors-ligne · Sans télémétrie", summary: "Alternative légère au Bloc-notes Windows enregistrée dans « Ouvrir avec... ».", features: ["Recherche, remplacer, atteindre la ligne, zoom", "Intégration « Ouvrir avec... » (.txt, .md, .json, .log, .ini, code)", "Barre d'état détaillée"] },
      ping: { name: "Ping", pkg: "LullabyWin · Windows 10/11", cat: "Réseau", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Hors-ligne · Sans télémétrie", summary: "Outil natif de diagnostic réseau sur Windows.", features: ["Tests de connectivité et latence", "Thèmes clair et sombre", "Exécutable natif léger"] },
      platine: { name: "Platine", pkg: "LullabyWin · Windows 10/11", cat: "Audio", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Hors-ligne · Sans télémétrie", summary: "Lecteur audio natif C++ pour Windows.", features: ["Lecture locale réactive", "Interface sobre et bilingue", "Sans dépendance web"] },
      viewer: { name: "Viewer", pkg: "LullabyWin · Windows 10/11", cat: "Visionneuse", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Hors-ligne · Sans télémétrie", summary: "Visionneuse native ultra-rapide pour Windows.", features: ["Affichage natif fluide", "Thèmes clair et sombre", "Compilation Clang/LLVM"] }
    },
    en: {
      ardoise: { name: "Ardoise", pkg: "LullabyWin · Windows 10/11", cat: "Graphics & Paint", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Offline · Zero telemetry", summary: "Native Win32/GDI+ raster paint editor with live shape previews and interactive on-canvas text placement.", features: ["Pencil, brush, marker, spray, eraser, bucket, pipette, and text tools", "Live shape preview and keyboard shortcuts", "PNG, JPG, and BMP export"] },
      fader: { name: "Fader", pkg: "LullabyWin · Windows 10/11", cat: "Audio & System", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Offline · Zero telemetry", summary: "Per-application volume mixer in the notification tray with toggleable Windows startup.", features: ["Per-app volume and mute control", "Persistent system tray icon", "Toggleable Windows startup"] },
      markdownviewer: { name: "Markdown Viewer", pkg: "LullabyWin · Windows 10/11", cat: "Documents", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Offline · Zero telemetry", summary: "Fast lightweight native viewer for Markdown files.", features: ["Smooth Markdown reading", "Light and dark themes", "Bilingual EN/FR UI"] },
      metric: { name: "Metric", pkg: "LullabyWin · Windows 10/11", cat: "Calculator", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Offline · Zero telemetry", summary: "Native calculator with Standard, Programmer, and base Converter modes with dropdowns.", features: ["Square root, cube root, square, reciprocal, sign", "HEX, DEC, OCT, BIN and QWORD/DWORD/WORD/BYTE", "Converter with dropdown selectors"] },
      noted: { name: "Noted", pkg: "LullabyWin · Windows 10/11", cat: "Text Editor", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Offline · Zero telemetry", summary: "Lightweight native alternative to Windows Notepad registered in Open With.", features: ["Find, replace, go to line, zoom", "Windows Open With support (.txt, .md, .json, .log, .ini, code)", "Detailed status bar"] },
      ping: { name: "Ping", pkg: "LullabyWin · Windows 10/11", cat: "Network", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Offline · Zero telemetry", summary: "Native Windows network diagnostic utility.", features: ["Connectivity and latency checks", "Light and dark themes", "Lightweight native binary"] },
      platine: { name: "Platine", pkg: "LullabyWin · Windows 10/11", cat: "Audio", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Offline · Zero telemetry", summary: "Native C++ audio player for Windows.", features: ["Responsive local playback", "Clean bilingual UI", "No web runtime"] },
      viewer: { name: "Viewer", pkg: "LullabyWin · Windows 10/11", cat: "Viewer", ver: "v2.4.2", plat: "Windows 10/11 (x64)", priv: "Offline · Zero telemetry", summary: "Ultra-fast native viewer for Windows.", features: ["Smooth native display", "Light and dark themes", "Built with Clang/LLVM"] }
    }
  };

  var currentTheme = "light";
  var currentLang = "fr";
  var hasManualTheme = false;
  var darkMediaQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function readStorage(key) {
    try {
      var val = window.localStorage.getItem(key);
      if (val !== null) {
        return val;
      }
    } catch (err) {
      val = null;
    }
    try {
      return window.sessionStorage.getItem(key);
    } catch (err2) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      try {
        window.sessionStorage.setItem(key, value);
      } catch (err2) {
        return;
      }
    }
  }

  function updateThemeButton() {
    var isDark = currentTheme === "dark";
    var dict = UI_TEXT[currentLang] || UI_TEXT.fr;
    if (themeIcon) {
      themeIcon.src = isDark ? "images/clair.png" : "images/sombre.png";
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
      themeToggle.setAttribute("aria-label", isDark ? dict.aria_to_light : dict.aria_to_dark);
    }
  }

  function applyTheme(theme) {
    var target = theme === "dark" ? "dark" : "light";
    currentTheme = target;
    root.setAttribute("data-theme", target);
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", target === "dark" ? "#0c0d10" : "#fbfbfa");
    }
    updateThemeButton();
  }

  function applyLanguage(lang) {
    var target = lang === "en" ? "en" : "fr";
    currentLang = target;
    root.setAttribute("lang", target);
    var dict = UI_TEXT[target];
    var i = 0;
    for (i = 0; i < i18nNodes.length; i += 1) {
      var node = i18nNodes[i];
      var key = node.getAttribute("data-i18n");
      if (key && dict[key]) {
        node.textContent = dict[key];
      }
    }
    if (langSelect) {
      langSelect.value = target;
    }
    updateThemeButton();
  }

  var savedTheme = readStorage(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    hasManualTheme = true;
    applyTheme(savedTheme);
  } else if (darkMediaQuery && darkMediaQuery.matches) {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }

  if (darkMediaQuery && typeof darkMediaQuery.addEventListener === "function") {
    darkMediaQuery.addEventListener("change", function (event) {
      if (!hasManualTheme) {
        applyTheme(event.matches ? "dark" : "light");
      }
    });
  }

  window.addEventListener("storage", function (event) {
    if (event.key === THEME_KEY && (event.newValue === "dark" || event.newValue === "light")) {
      hasManualTheme = true;
      applyTheme(event.newValue);
    } else if (event.key === LANG_KEY && (event.newValue === "fr" || event.newValue === "en")) {
      applyLanguage(event.newValue);
    }
  });

  var savedLang = readStorage(LANG_KEY);
  if (savedLang === "en" || savedLang === "fr") {
    applyLanguage(savedLang);
  } else {
    applyLanguage("fr");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var nextTheme = currentTheme === "dark" ? "light" : "dark";
      hasManualTheme = true;
      applyTheme(nextTheme);
      writeStorage(THEME_KEY, nextTheme);
    });
  }

  if (langSelect) {
    langSelect.addEventListener("change", function () {
      var nextLang = langSelect.value === "en" ? "en" : "fr";
      applyLanguage(nextLang);
      writeStorage(LANG_KEY, nextLang);
    });
  }

  function showDialog(el) {
    if (!el) {
      return;
    }
    if (typeof el.showModal === "function") {
      if (!el.open) {
        el.showModal();
      }
    } else {
      el.setAttribute("open", "");
    }
  }

  function hideDialog(el) {
    if (!el) {
      return;
    }
    if (typeof el.close === "function") {
      if (el.open) {
        el.close();
      }
    } else {
      el.removeAttribute("open");
    }
  }

  function bindDialogClose(el) {
    if (!el) {
      return;
    }
    el.addEventListener("click", function (event) {
      if (event.target === el) {
        hideDialog(el);
        return;
      }
      var closeBtn = event.target && event.target.closest ? event.target.closest("[data-close-dialog]") : null;
      if (closeBtn) {
        hideDialog(el);
      }
    });
  }

  function openAppDialog(appId) {
    var langCatalog = SPECS[currentLang] || SPECS.fr;
    var item = langCatalog[appId];
    if (!item || !dialog) {
      return;
    }
    dialogImg.src = "images/logo.webp";
    dialogImg.alt = item.name;
    dialogTitle.textContent = item.name;
    dialogPkg.textContent = item.pkg;
    dialogSummary.textContent = item.summary;
    dialogCategory.textContent = item.cat;
    dialogVersion.textContent = item.ver;
    dialogCompat.textContent = item.plat;
    dialogPrivacy.textContent = item.priv;

    var fragment = document.createDocumentFragment();
    var i = 0;
    for (i = 0; i < item.features.length; i += 1) {
      var li = document.createElement("li");
      li.textContent = item.features[i];
      fragment.appendChild(li);
    }
    dialogFeatures.textContent = "";
    dialogFeatures.appendChild(fragment);
    showDialog(dialog);
  }

  if (appsGrid) {
    appsGrid.addEventListener("click", function (event) {
      var target = event.target && event.target.closest ? event.target.closest("[data-open-app]") : null;
      if (!target) {
        return;
      }
      var appId = target.getAttribute("data-open-app");
      if (appId) {
        openAppDialog(appId);
      }
    });
  }

  if (footerNav) {
    footerNav.addEventListener("click", function (event) {
      var target = event.target && event.target.closest ? event.target.closest("[data-open-dialog]") : null;
      if (!target) {
        return;
      }
      var targetId = target.getAttribute("data-open-dialog");
      if (targetId === "legal-dialog") {
        showDialog(legalDialog);
      } else if (targetId === "privacy-dialog") {
        showDialog(privacyDialog);
      }
    });
  }

  if (dialogClose && dialog) {
    dialogClose.addEventListener("click", function () {
      hideDialog(dialog);
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        hideDialog(dialog);
      }
    });
  }

  bindDialogClose(legalDialog);
  bindDialogClose(privacyDialog);
})();
