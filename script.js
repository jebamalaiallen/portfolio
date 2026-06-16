/* ======================================================
   PORTFOLIO SCRIPT
   - Circuit canvas background (hero)
   - Typewriter effect
   - Navbar scroll behavior
   - Hamburger menu
   - Scroll reveal (IntersectionObserver)
   - Skill bar animation
   - Active nav link highlight
   ====================================================== */

(function () {
  "use strict";

  /* --------------------------------------------------
     1. CIRCUIT CANVAS BACKGROUND
  -------------------------------------------------- */
  const canvas = document.getElementById("circuitCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let nodes = [];
  let animFrameId = null;
  const NODE_COUNT = 55;
  const MAX_DIST = 160;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function randomBetween(a, b) {
    return a + Math.random() * (b - a);
  }

  function initNodes() {
    if (!canvas) return;
    nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: randomBetween(-0.25, 0.25),
        vy: randomBetween(-0.25, 0.25),
        r: randomBetween(1.5, 3),
      });
    }
  }

  function drawCircuit() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.45;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
          ctx.lineWidth = 0.6;

          // Draw orthogonal "circuit" lines
          const mx = (nodes[i].x + nodes[j].x) / 2;
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(mx, nodes[i].y);
          ctx.lineTo(mx, nodes[j].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    for (const node of nodes) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 212, 255, 0.7)";
      ctx.shadowBlur = 6;
      ctx.shadowColor = "#00D4FF";
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function updateNodes() {
    if (!canvas) return;
    for (const node of nodes) {
      node.x += node.vx;
      node.y += node.vy;
      if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
      if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
    }
  }

  function animateCircuit() {
    updateNodes();
    drawCircuit();
    animFrameId = requestAnimationFrame(animateCircuit);
  }

  if (canvas) {
    resizeCanvas();
    initNodes();
    animateCircuit();

    let resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resizeCanvas();
        initNodes();
      }, 150);
    });
  }

  /* --------------------------------------------------
     2. TYPEWRITER EFFECT
  -------------------------------------------------- */
  const typewriterEl = document.getElementById("typewriter");
  const phrases = [
    "Engineering student",
    "Embedded systems builder",
    "Open source contributor",
    "ML at the edge",
    "Coffee-driven coder",
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimer = null;

  function typewrite() {
    if (!typewriterEl) return;
    const current = phrases[phraseIndex];
    const displayed = isDeleting
      ? current.substring(0, charIndex - 1)
      : current.substring(0, charIndex + 1);

    typewriterEl.textContent = displayed;

    if (!isDeleting) {
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        typingTimer = setTimeout(typewrite, 1800);
        return;
      }
      typingTimer = setTimeout(typewrite, 65);
    } else {
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingTimer = setTimeout(typewrite, 400);
        return;
      }
      typingTimer = setTimeout(typewrite, 35);
    }
  }

  // Small delay before starting
  setTimeout(typewrite, 900);

  /* --------------------------------------------------
     3. NAVBAR SCROLL BEHAVIOR
  -------------------------------------------------- */
  const navbar = document.getElementById("navbar");

  function handleNavScroll() {
    if (!navbar) return;
    if (window.scrollY > 30) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleNavScroll, { passive: true });
  handleNavScroll(); // run on load

  /* --------------------------------------------------
     4. HAMBURGER MENU
  -------------------------------------------------- */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", function () {
      mobileMenu.classList.toggle("open");
    });

    // Close menu when clicking a link
    const mobLinks = mobileMenu.querySelectorAll(".mob-link");
    mobLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
      });
    });
  }

  /* --------------------------------------------------
     5. SCROLL REVEAL (IntersectionObserver)
  -------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          // Stagger siblings slightly
          const siblings = Array.from(
            entry.target.parentElement.querySelectorAll(".reveal")
          );
          const idx = siblings.indexOf(entry.target);
          const delay = idx * 80;
          setTimeout(function () {
            entry.target.classList.add("visible");
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* --------------------------------------------------
     6. SKILL BAR ANIMATION
  -------------------------------------------------- */
  const skillFills = document.querySelectorAll(".skill-fill");

  const skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const targetWidth = fill.getAttribute("data-width");
          if (targetWidth) {
            // Small delay for stagger effect within group
            const allFills = Array.from(
              fill.closest(".skill-bar-group").querySelectorAll(".skill-fill")
            );
            const idx = allFills.indexOf(fill);
            setTimeout(function () {
              fill.style.width = targetWidth + "%";
            }, idx * 120);
          }
          skillObserver.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );

  skillFills.forEach(function (fill) {
    skillObserver.observe(fill);
  });

  /* --------------------------------------------------
     7. ACTIVE NAV LINK HIGHLIGHT ON SCROLL
  -------------------------------------------------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinkEls = document.querySelectorAll(".nav-links a");

  function updateActiveNav() {
    let currentId = "";
    sections.forEach(function (section) {
      const top = section.getBoundingClientRect().top;
      if (top <= 100) {
        currentId = section.getAttribute("id");
      }
    });

    navLinkEls.forEach(function (link) {
      link.style.color = "";
      const href = link.getAttribute("href");
      if (href === "#" + currentId) {
        link.style.color = "#00D4FF";
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* --------------------------------------------------
     8. SMOOTH SCROLL FOR ALL ANCHOR LINKS
  -------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navH = navbar ? navbar.offsetHeight : 64;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  });

})();