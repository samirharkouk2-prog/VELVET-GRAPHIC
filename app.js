/* ==========================================================================
   VELVET GRAPHIC — INTERACTIVE STUDIO SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navbar
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

  const toggleMenu = (forceClose = false) => {
    const isOpen = forceClose ? false : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  menuToggle.addEventListener('click', () => toggleMenu());
  mobileLinks.forEach((link) => link.addEventListener('click', () => toggleMenu(true)));

  // 3. Scroll Reveal Animations (with immediate fallback so nothing stays opacity: 0)
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '200px 0px 200px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Diagnostic helper for DevTools console: __diagnoseImages()
  window.__diagnoseImages = () => {
    const report = Array.from(document.querySelectorAll('img')).map((img) => {
      const rect = img.getBoundingClientRect();
      const style = window.getComputedStyle(img);
      return {
        src: img.getAttribute('src'),
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        renderedWidth: Math.round(rect.width),
        renderedHeight: Math.round(rect.height),
        visibility: style.visibility,
        opacity: style.opacity
      };
    });
    console.table(report);
    return report;
  };

  // 5. Portfolio Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 6. Project Detail Modal Data (Strictly grounded in provided assets)
  const projectsData = {
    rukn: {
      category: 'Brand Identity / Logo Design',
      title: 'RUKN (ركن) — Visual Identity',
      description: 'Bilingual Arabic and Latin brand identity featuring custom architectural emblem, warm kraft paper, and dark espresso gold-foil applications.',
      images: [
        './rukn-dark.png',
        './rukn-beige.png'
      ]
    },
    luna: {
      category: 'Brand Identity / Case Study',
      title: 'LUNA — Brand Identity System',
      description: 'Case study exploring how a single letter and orbital negative space became a simple, memorable, and scalable visual identity.',
      images: [
        './luna-case-study.jpg',
        './luna-brief.jpg',
        './luna-idea.jpg'
      ]
    },
    tempo: {
      category: 'Logo Design',
      title: 'Tempo — Custom Wordmark',
      description: 'Minimalist custom wordmark logo featuring rhythmic geometric letterforms on a deep charcoal-brown canvas.',
      images: ['./tempo-logo.jpg']
    },
    nasa: {
      category: 'Logo Design / Concept',
      title: 'NASA — Logo Redesign Concept',
      description: 'A modern reinterpretation of the iconic NASA emblem, comparing the original mark with Velvet Graphic’s streamlined creation.',
      images: ['./nasa-redesign.jpg']
    },
    winter: {
      category: 'Flyers & Social Media',
      title: 'Winter Edition — Promotional Visual',
      description: 'High-impact promotional poster and social media visual featuring bold typography and dynamic liquid splash composition.',
      images: ['./winter-edition.jpg']
    },
    arena: {
      category: 'Logo Design',
      title: 'Arena Hotel — Brand Mark',
      description: 'Custom monogram logo for Arena Hotel combining architectural lines with modern hospitality elegance.',
      images: ['./arena-hotel.jpg']
    },
    pixora: {
      category: 'Logo Design / Brand Identity',
      title: 'Pixora Studio — Visual Identity',
      description: 'Geometric pixel-inspired P mark and clean wordmark designed for Pixora Studio.',
      images: ['./pixora-studio.jpg']
    },
    lunastore: {
      category: 'Brand Identity / Logo Design',
      title: 'Luna Store — Brand Mark',
      description: 'Distinctive L-orbit monogram and wordmark application for Luna Store.',
      images: ['./luna-store.jpg']
    },
    satuberg: {
      category: 'Logo Design',
      title: 'Satuberg — Brand Mascot & Logo',
      description: 'Playful planetary burger illustration and bold custom wordmark for Satuberg.',
      images: ['./satuberg-logo.jpg']
    }
  };

  const modal = document.getElementById('projectModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalCat = document.getElementById('modalCat');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalGallery = document.getElementById('modalGallery');

  const openModal = (projectId) => {
    const data = projectsData[projectId];
    if (!data) return;

    modalCat.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;
    modalGallery.innerHTML = data.images
      .map((src) => `<img src="${src}" alt="${data.title}" />`)
      .join('');

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  projectCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.project));
  });

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // 7. Contact Form Validation
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const service = contactForm.service.value;
    const message = contactForm.message.value.trim();

    if (!name || !email || !service || !message) {
      formStatus.textContent = 'Please fill in all required fields.';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      return;
    }

    formStatus.textContent = `Thank you, ${name}. Your inquiry for ${service} has been prepared. You can also reach us directly on Instagram @velvet.graphic.`;
    contactForm.reset();
  });
});
