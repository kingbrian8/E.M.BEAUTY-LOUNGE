document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');

  // Sticky Navbar Logic
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Scroll Reveal Animation using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => revealObserver.observe(el));

  // Interactive Parallax for Hero
  const hero = document.querySelector('.hero');
  const heroContent = document.querySelector('.hero-content');
  
  if (hero && heroContent) {
    hero.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 30;
      const yPos = (clientY / window.innerHeight - 0.5) * 30;
      
      heroContent.style.transform = `translate(${xPos}px, ${yPos}px)`;
    });
  }

  // Smooth Scroll for Anchor Links (Multi-page aware)
  document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      
      // If it's a cross-page link with a hash (e.g., gallery.html#contact), let it refresh
      if (href.includes('.html') && !window.location.pathname.endsWith(href.split('#')[0])) {
          return;
      }

      if (href.startsWith('#')) {
        const targetId = href;
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Appointment Form Submission Handler
  const appointmentForm = document.getElementById('appointmentForm');
  const formSuccess = document.getElementById('formSuccess');
  const userNameInput = document.getElementById('userName');
  const displayUserName = document.getElementById('displayUserName');

  if (appointmentForm && formSuccess) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Personalize the success message
      const name = userNameInput ? userNameInput.value : 'there';
      if (displayUserName) displayUserName.textContent = name;
      
      // Hide form and show success message with animation
      appointmentForm.style.opacity = '0';
      setTimeout(() => {
        appointmentForm.style.display = 'none';
        formSuccess.style.display = 'flex';
        formSuccess.style.animation = 'reveal 0.8s forwards';
      }, 300);
    });
  }
});
