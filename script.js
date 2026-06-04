document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const themeToggle = document.getElementById('theme-toggle');
  const heroRole = document.getElementById('hero-role');
  const heroCard = document.querySelector('.hero-card');
  const heroSection = document.getElementById('hero');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const counterItems = document.querySelectorAll('[data-target]');
  const roles = ['Computer Science Student', 'Mobile Developer', 'UI/UX Designer', 'Future Software Engineer', 'Tech Innovator'];

  const state = {
    roleIndex: 0,
  };

  const typeRole = () => {
    const text = roles[state.roleIndex];
    let charIndex = 0;
    heroRole.textContent = '';
    const interval = setInterval(() => {
      heroRole.textContent += text[charIndex];
      charIndex += 1;
      if (charIndex === text.length) {
        clearInterval(interval);
        setTimeout(() => {
          state.roleIndex = (state.roleIndex + 1) % roles.length;
          typeRole();
        }, 1700);
      }
    }, 80);
  };

  const animateCounters = () => {
    counterItems.forEach((item) => {
      const target = Number(item.dataset.target);
      gsap.fromTo(item, { innerText: 0 }, {
        innerText: target,
        duration: 2.4,
        ease: 'power1.out',
        snap: { innerText: 1 },
        onUpdate: function () {
          item.textContent = Math.floor(this.targets()[0].innerText);
        }
      });
    });
  };

  const setActiveFilter = (filter) => {
    filterButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.filter === filter);
    });
    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const visible = filter === 'all' || category === filter;
      card.style.display = visible ? 'grid' : 'none';
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => setActiveFilter(button.dataset.filter));
  });

  setActiveFilter('all');
  typeRole();

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    themeToggle.textContent = document.body.classList.contains('light-mode') ? 'Light' : 'Dark';
  });

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  gsap.utils.toArray('.section-header, .glass-card, .timeline-item, .skill-card, .project-card, .flip-card, .service-card, .achievement-card, .testimonial-card, .contact-form').forEach((section) => {
    gsap.from(section, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 92%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  if (heroCard) {
    heroCard.addEventListener('mousemove', (event) => {
      const rect = heroCard.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
      gsap.to(heroCard, { rotationY: x, rotationX: -y, transformPerspective: 900, ease: 'power3.out', duration: 0.5 });
    });
    heroCard.addEventListener('mouseleave', () => {
      gsap.to(heroCard, { rotationY: 0, rotationX: 0, duration: 0.8, ease: 'power3.out' });
    });
  }

  if (heroSection) {
    heroSection.addEventListener('pointermove', (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 24;
      const y = (event.clientY / window.innerHeight - 0.5) * 24;
      gsap.to('#background-canvas', { x, y, duration: 0.8, ease: 'power2.out' });
    });
  }

  projectCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { y: -6, boxShadow: '0 40px 120px rgba(0,255,255,0.18)', duration: 0.35, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { y: 0, boxShadow: '0 24px 80px rgba(0,0,0,0.25)', duration: 0.35, ease: 'power2.out' });
    });
  });

  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (targetId.startsWith('#')) {
        event.preventDefault();
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          gsap.to(window, { duration: 1, scrollTo: targetSection, ease: 'power2.inOut' });
        }
      }
    });
  });

  let loaded = false;
  const preloadComplete = () => {
    if (loaded) return;
    loaded = true;
    preloader.classList.add('hidden');
    animateCounters();
  };

  window.addEventListener('load', preloadComplete);
  setTimeout(preloadComplete, 1800);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  const canvasContainer = document.getElementById('background-canvas');
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  canvasContainer.appendChild(renderer.domElement);
  camera.position.z = 20;

  const stars = new THREE.Group();
  scene.add(stars);

  const createStar = () => {
    const geometry = new THREE.SphereGeometry(Math.random() * 0.15 + 0.03, 10, 10);
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(`hsl(${Math.random() * 360}, 100%, 70%)`), transparent: true, opacity: 0.8 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 24, (Math.random() - 0.5) * 20);
    stars.add(mesh);
  };

  for (let i = 0; i < 120; i += 1) createStar();

  const orbitals = [];
  for (let i = 0; i < 12; i += 1) {
    const orbit = new THREE.Mesh(
      new THREE.RingGeometry(3 + i * 0.7, 3.1 + i * 0.7, 64),
      new THREE.MeshBasicMaterial({ color: i % 2 ? 0x00ffff : 0x9d00ff, transparent: true, opacity: 0.12 })
    );
    orbit.rotation.x = Math.PI / 2;
    orbitals.push(orbit);
    scene.add(orbit);
  }

  const animate = () => {
    requestAnimationFrame(animate);
    stars.rotation.y += 0.0009;
    orbitals.forEach((orbit, index) => {
      orbit.rotation.z += 0.0025 + index * 0.0004;
    });
    renderer.render(scene, camera);
  };

  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
});
