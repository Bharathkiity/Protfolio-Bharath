  document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const el = entry.target;
        const animation = el.dataset.animate || 'fade-in-up';
        const delay = parseInt(el.dataset.delay) || 0;

        el.style.transitionDelay = `${delay}ms`;

        if (entry.isIntersecting) {
          el.classList.remove('fade-out-down');
          el.classList.add(animation);
        } else {
          el.classList.remove(animation);
          el.classList.add('fade-out-down');
        }
      });
    }, {
      root: null,
      threshold: 0.25
    });

    elements.forEach(el => observer.observe(el));
  });

  // portfolio section 
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('#portfolio .col-md-6.col-lg-4');
  const header = document.querySelector('#portfolio .text-center.mb-5');

  function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top < window.innerHeight && rect.bottom > 0
    );
  }

  function toggleVisibility() {
    // Toggle cards
    cards.forEach((card) => {
      if (isInViewport(card)) {
        card.classList.add('visible');
      } else {
        card.classList.remove('visible');
      }
    });

    // Toggle header
    if (header) {
      if (isInViewport(header)) {
        header.classList.add('visible');
      } else {
        header.classList.remove('visible');
      }
    }
  }

  toggleVisibility();

  window.addEventListener('scroll', toggleVisibility);
  window.addEventListener('resize', toggleVisibility);
});


// about section

  document.addEventListener('DOMContentLoaded', () => {
    const aboutItems = document.querySelectorAll(
      '#about .from-left-about, #about .from-right-about, #about .from-top-about'
    );

    function isInViewport(el) {
      const rect = el.getBoundingClientRect();
      return (
        rect.top < window.innerHeight &&
        rect.bottom > 0
      );
    }

    function toggleAboutVisibility() {
      aboutItems.forEach(el => {
        if (isInViewport(el)) {
          el.classList.add('visible');
        } else {
          el.classList.remove('visible');
        }
      });
    }

    // Initial check
    toggleAboutVisibility();

    // Toggle on scroll and resize
    window.addEventListener('scroll', toggleAboutVisibility);
    window.addEventListener('resize', toggleAboutVisibility);
  });

  // navigation bar js
    document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    function onScroll() {
      let current = "";
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
          current = section.getAttribute("id");
        }
      });

      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active");
        }
      });
    }

    window.addEventListener("scroll", onScroll);
  });