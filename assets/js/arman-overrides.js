(function () {
  const replacements = new Map([
    ["K — W", "A — K"],
    ["KIM", "ARMAN"],
    ["WONG", "KATIA"],
    ["ABOUT KIM WONG", "ABOUT ARMAN KATIA"],
    ["about kim wong", "about arman katia"],
    ["창의적인 디자이너", "DEVELOPER • CYBER SECURITY • DESIGNER • MARKETING"],
    ["멀티 스킬 크리에이터", "DEVELOPER • CYBER SECURITY • DESIGNER • MARKETING"],
    ["안녕", "ALWAYS LEARNING"],
    ["환희", "ARMAN"],
    ["A PREMIUM FRAMER TEMPLATE BY JP", "DEVELOPER • CYBER SECURITY • DESIGNER • MARKETING"],
    ["Buy template - $59", "Work with ARMAN"],
    ["Kim Wong", "Arman Katia"],
    ["@kimwong", "@_maverick_295"],
    ["contact@arman.dev", "akaykatia9@gmail.com"],
    ["behance", "linkedin"],
    ["Behance", "LinkedIn"],
    ["BEHANCE", "LINKEDIN"],
    ["dribbble", "email"],
    ["Dribbble", "Email"],
    ["DRIBBBLE", "EMAIL"],
    ["DRIBBLE", "EMAIL"],
    ["SELECTED WORKS • 2024", "SELECTED WORKS"],
    ["selected works (2024)", "selected works"],
    ["2024© Arman Katia", "© Arman Katia"],
    ["ARMAN KATIA • BRAND DESIGNER", "ARMAN KATIA • DEVELOPER • CYBER SECURITY • DESIGNER • MARKETING"],
    ["ARMAN KATIA • DEVELOPER • DESIGNER", "ARMAN KATIA • DEVELOPER • CYBER SECURITY • DESIGNER • MARKETING"],
    ["DEVELOPMENT, DESIGN, CYBERSECURITY, VIDEO EDITING, AND MARKETING", "DEVELOPMENT, CYBER SECURITY, DESIGN, AND MARKETING"],
    ["development, design, cybersecurity, video editing, and marketing", "development, cyber security, design, and marketing"],
    ["development, graphic design, cybersecurity, video editing, and marketing", "development, cyber security, design, and marketing"],
    [
      "Kim Wong is a visionary designer who bridges cultures through her innovative design philosophy",
      "",
    ],
    [
      "ARMAN is a visionary designer who bridges cultures through her innovative design philosophy",
      "",
    ],
    [
      "a multi-disciplinary creative with a passion for exploring the intersections of art and technology. Outside the studio, she finds joy in hiking, experimenting with digital art, and diving into the world of sci-fi literature",
      "a developer-first creative still learning every day, growing across cyber security, design, and marketing while building practical digital experiences",
    ],
    [
      "Arman Katia is a developer-first creative working across cyber security, design, and marketing to build practical digital experiences",
      "I am a developer-first creative still learning every day, growing across cyber security, design, and marketing while building practical digital experiences",
    ],
    [
      "ARMAN is a developer-first creative still learning every day, growing across cyber security, design, and marketing while building practical digital experiences",
      "I am a developer-first creative still learning every day, growing across cyber security, design, and marketing while building practical digital experiences",
    ],
    [
      "Arman Katia is a developer-first creative still learning every day, growing across cyber security, design, and marketing while building practical digital experiences",
      "I am a developer-first creative still learning every day, growing across cyber security, design, and marketing while building practical digital experiences",
    ],
    [
      "I am a developer-first creative still learning every day, growing across cyber security, design, and marketing while building practical digital experiences",
      "I am a developer-first creative still learning every day, growing across cyber security, design, and marketing while building practical digital experiences",
    ],
  ]);

  function replaceTextNode(node) {
    let value = node.nodeValue;
    for (const [from, to] of replacements) {
      value = value.split(from).join(to);
    }
    if (value !== node.nodeValue) node.nodeValue = value;
  }

  function walk(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      replaceTextNode(node);
      node = walker.nextNode();
    }
  }

  function rewriteLinks(root) {
    const links = root.querySelectorAll ? root.querySelectorAll("a[href]") : [];
    for (const link of links) {
      const href = link.getAttribute("href");
      if (!href) continue;
      if (href.includes("instagram.com/jp.webflow") || href.includes("instagram.com/jp.works")) {
        link.setAttribute("href", "https://www.instagram.com/_maverick_295/");
      }
      if (href.includes("behance.net/joaopaulots") || href.includes("linkedin.com/in/joaopaulots")) {
        link.setAttribute("href", "https://www.linkedin.com/in/arman-katia/");
      }
      if (href.includes("contact@arman.dev") || href.includes("jp-works.lemonsqueezy.com")) {
        link.setAttribute("href", "mailto:akaykatia9@gmail.com");
      }
      if (href.includes("dribbble.com") || href.includes("dribble.com")) {
        link.setAttribute("href", "mailto:akaykatia9@gmail.com");
      }
    }
  }

  function updateSlot(slot, label, href) {
    slot.style.display = "";

    const link = slot.matches("a[href]") ? slot : slot.querySelector("a[href]");
    if (link) link.setAttribute("href", href);

    const walker = document.createTreeWalker(slot, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      if (node.nodeValue.trim().toLowerCase() === "linkedin") {
        node.nodeValue = label;
      }
      node = walker.nextNode();
    }
  }

  function convertDuplicateLinkedInToGitHub() {
    const githubUrl = "https://github.com/akayyt786";

    for (const footerLinks of document.querySelectorAll(".framer-JTy2b .framer-n3wrna, .framer-Sg9xm .framer-1qj4a3i")) {
      const linkedInSlots = Array.from(footerLinks.children).filter((slot) =>
        slot.textContent.toLowerCase().includes("linkedin")
      );
      linkedInSlots.slice(1).forEach((slot) => updateSlot(slot, "github", githubUrl));
    }

    for (const slot of document.querySelectorAll(".framer-kaye1e, .framer-1r4ydq8")) {
      if (slot.textContent.toLowerCase().includes("linkedin")) {
        updateSlot(slot, "github", githubUrl);
      }
    }
  }

  function setAllText(root, label) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      if (node.nodeValue.trim()) node.nodeValue = label;
      node = walker.nextNode();
    }
  }

  function normalizeMenu() {
    const header = document.querySelector(".framer-JX9us");
    if (!header) return;

    const menuSocialSlots = Array.from(header.querySelectorAll(".framer-1ph6pv8 > *"));
    const socials = [
      ["instagram", "https://www.instagram.com/_maverick_295/"],
      ["linkedin", "https://www.linkedin.com/in/arman-katia/"],
      ["github", "https://github.com/akayyt786"],
      ["email", "mailto:akaykatia9@gmail.com"],
    ];

    menuSocialSlots.forEach((slot, index) => {
      const config = socials[index];
      if (!config) return;
      const [label, href] = config;
      const link = slot.matches("a[href]") ? slot : slot.querySelector("a[href]");
      if (link) link.setAttribute("href", href);
      setAllText(slot, label);
    });

    const menuLinks = Array.from(header.querySelectorAll("a[href]"));
    for (const link of menuLinks) {
      const text = link.textContent.trim().toLowerCase();
      if (text === "about") link.setAttribute("href", "#about");
      if (text === "works") link.setAttribute("href", "#works");
      if (text === "contact") link.setAttribute("href", "mailto:akaykatia9@gmail.com");
    }
  }

  let lastY = window.scrollY;
  let energy = 0;
  let glassY = 42;
  let raf = 0;

  const paint = () => {
    const veil = document.querySelector('.ak-frosted-veil');
    const frame = document.querySelector('.ak-glass-frame');
    if (!veil || !frame) return;

    energy *= 0.86;
    if (energy < 0.01) energy = 0;

    document.documentElement.style.setProperty("--ak-glass-y", `${glassY.toFixed(2)}%`);
    
    const maxScroll = window.innerHeight * 0.6;
    const scrollProgress = Math.min(1, window.scrollY / maxScroll);
    const targetOpacity = 0.34 * (1 - scrollProgress);
    const targetBlur = 24 * (1 - scrollProgress);
    
    const veilOpacity = Math.max(0, targetOpacity - energy * 0.22).toFixed(3);
    const veilBlur = Math.max(0, targetBlur - energy * 5).toFixed(2);
    const glassOpacity = Math.max(0.0, (0.18 + energy * 0.7) * (1 - scrollProgress)).toFixed(3);
    
    document.documentElement.style.setProperty("--ak-veil-opacity", veilOpacity);
    document.documentElement.style.setProperty("--ak-veil-blur", `${veilBlur}px`);
    document.documentElement.style.setProperty("--ak-glass-opacity", glassOpacity);
    
    veil.style.opacity = veilOpacity;
    veil.style.backdropFilter = `blur(${veilBlur}px) saturate(.82) contrast(.96)`;
    veil.style.webkitBackdropFilter = `blur(${veilBlur}px) saturate(.82) contrast(.96)`;

    
    frame.style.top = `${glassY.toFixed(2)}%`;
    frame.style.opacity = glassOpacity;

    if (energy) raf = requestAnimationFrame(paint);
    else raf = 0;
  };

  const onScroll = () => {
    const veil = document.querySelector('.ak-frosted-veil');
    const frame = document.querySelector('.ak-glass-frame');
    if (!veil || !frame) return;

    const currentY = window.scrollY;
    const velocity = currentY - lastY;
    lastY = currentY;

    energy = Math.min(1, Math.abs(velocity) * 0.018 + 0.18);
    glassY = Math.max(14, Math.min(84, glassY + velocity * 0.12));

    document.documentElement.style.setProperty("--ak-glass-y", `${glassY.toFixed(2)}%`);
    
    const maxScroll = window.innerHeight * 0.6;
    const scrollProgress = Math.min(1, currentY / maxScroll);
    const targetOpacity = 0.34 * (1 - scrollProgress);
    const targetBlur = 24 * (1 - scrollProgress);
    
    const veilOpacity = Math.max(0, targetOpacity - energy * 0.22).toFixed(3);
    const veilBlur = Math.max(0, targetBlur - energy * 5).toFixed(2);
    const glassOpacity = Math.max(0.0, (0.18 + energy * 0.7) * (1 - scrollProgress)).toFixed(3);
    
    document.documentElement.style.setProperty("--ak-veil-opacity", veilOpacity);
    document.documentElement.style.setProperty("--ak-veil-blur", `${veilBlur}px`);
    document.documentElement.style.setProperty("--ak-glass-opacity", glassOpacity);
    
    veil.style.opacity = veilOpacity;
    veil.style.backdropFilter = `blur(${veilBlur}px) saturate(.82) contrast(.96)`;
    veil.style.webkitBackdropFilter = `blur(${veilBlur}px) saturate(.82) contrast(.96)`;

    
    frame.style.top = `${glassY.toFixed(2)}%`;
    frame.style.opacity = glassOpacity;

    if (!raf) raf = requestAnimationFrame(paint);
  };

  function installGlassReveal() {
    const hero = document.querySelector('.framer-qpkx60');
    if (!hero) return;

    // Move slider container to the beginning of hero if not already there
    const slider = hero.querySelector('.framer-12hk2tz-container');
    if (slider && hero.firstChild !== slider) {
      hero.insertBefore(slider, hero.firstChild);
    }

    if (hero.querySelector('.ak-frosted-veil')) return;

    const veil = document.createElement('div');
    veil.className = 'ak-frosted-veil';
    const frame = document.createElement('div');
    frame.className = 'ak-glass-frame';
    
    hero.appendChild(veil);
    hero.appendChild(frame);
    
    onScroll();
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  function applyOverrides() {
    document.title = document.title
      .replace("Kim Wong", "Arman Katia")
      .replace("Developer, Designer & Cybersecurity", "Developer, Cyber Security, Designer & Marketing");
    walk(document.body);
    rewriteLinks(document);
    convertDuplicateLinkedInToGitHub();
    normalizeMenu();
    installGlassReveal();
  }

  document.addEventListener("DOMContentLoaded", applyOverrides);
  window.addEventListener("load", applyOverrides);

  new MutationObserver((mutations) => {
    installGlassReveal();
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.TEXT_NODE) replaceTextNode(node);
        if (node.nodeType === Node.ELEMENT_NODE) {
          walk(node);
          rewriteLinks(node);
          convertDuplicateLinkedInToGitHub();
          normalizeMenu();
        }
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
