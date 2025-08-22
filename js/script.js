// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // Mobile menu toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('nav ul');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
  });

  // Close mobile menu when a link is clicked
  const navLinks = document.querySelectorAll('nav ul li a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show');
    });
  });

  // Animate skills on scroll
  function animateSkillBars() {
    const skillLevels = document.querySelectorAll('.skill-level');
    const triggerBottom = window.innerHeight / 5 * 4;

    skillLevels.forEach(skill => {
      const skillTop = skill.getBoundingClientRect().top;
      if(skillTop < triggerBottom) {
        skill.style.width = skill.getAttribute('data-level');
      }
    });
  }

  window.addEventListener('scroll', animateSkillBars);
  window.addEventListener('load', animateSkillBars);

  // Lazy loading for images
  const images = document.querySelectorAll('img');
  const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.src; // Trigger image load
        imageObserver.unobserve(img);
      }
    });
  }, options);

  images.forEach(img => {
    imageObserver.observe(img);
  });

  // Handle form submission
  // const contactForm = document.getElementById('contact-form');
  // contactForm.addEventListener('submit', (e) => {
  //   e.preventDefault();
  //   alert('Merci pour votre message. Je vous répondrai dans les plus brefs délais.');
  //   contactForm.reset();
  // });

  // Initialize and add the map
  function initMap() {
    const paris = { lat: 48.8566, lng: 2.3522 };
    const map = new google.maps.Map(document.getElementById("map"), {
      zoom: 11,
      center: paris,
    });
    const marker = new google.maps.Marker({
      position: paris,
      map: map,
    });
  }

  // Load Google Maps API
  const script = document.createElement('script');
  script.src = 'https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap';
  script.async = true;
  document.head.appendChild(script);

  //display img
  document.addEventListener("DOMContentLoaded", () => {
    const viewButtons = document.querySelectorAll(".view-btn");
    const imageCard = document.getElementById("image-card");
    const certificationImage = document.getElementById("certification-image");
    const closeBtn = document.getElementById("close-btn");
  
    viewButtons.forEach(button => {
      button.addEventListener("click", () => {
        const imageSrc = button.getAttribute("data-image");
        certificationImage.src = imageSrc;
        imageCard.classList.add("visible");
      });
    });
  
    closeBtn.addEventListener("click", () => {
      imageCard.classList.remove("visible");
    });
  });
  

  const form = document.getElementById('contact-form');
  const responseMessage = document.getElementById('response-message');

  form.addEventListener('submit', function(event) {
    // event.preventDefault();  // Empêche la soumission classique du formulaire
    
    const formData = new FormData(form);

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        responseMessage.innerHTML = "<p style='color: green;'>Message envoyé avec succès !</p>";
        form.reset();  // Réinitialise le formulaire
      } else {
        responseMessage.innerHTML = "<p style='color: red;'>Une erreur est survenue. Veuillez réessayer.</p>";
      }
    })
    .catch(error => {
      responseMessage.innerHTML = "<p style='color: red;'>Erreur de connexion. Essayez plus tard.</p>";
    });
  });