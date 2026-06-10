/* ==========================================
   ASvybe Health Clinic - Interactive Script
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Mobile Navigation Drawer ---
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-booking-btn');

  function toggleMobileMenu() {
    const isOpen = mobileNav.classList.contains('open');
    if (isOpen) {
      mobileNav.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    } else {
      mobileNav.classList.add('open');
      mobileToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling when menu is open
    }
  }

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });

    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (mobileNav.classList.contains('open') && !mobileNav.contains(e.target) && !mobileToggle.contains(e.target)) {
        mobileNav.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }


  // --- 2. Floating Quick Action Bar (Mobile Only) ---
  const mobileActionBar = document.getElementById('mobile-action-bar');
  
  if (mobileActionBar) {
    window.addEventListener('scroll', () => {
      // Show action bar after scrolling down 350px, only on mobile viewports (< 768px)
      if (window.innerWidth <= 768) {
        if (window.scrollY > 350) {
          mobileActionBar.classList.add('visible');
        } else {
          mobileActionBar.classList.remove('visible');
        }
      } else {
        mobileActionBar.classList.remove('visible');
      }
    });
  }


  // --- 3. Doctors Carousel Controller ---
  const carouselTrack = document.getElementById('doctors-track');
  const btnPrev = document.getElementById('carousel-prev');
  const btnNext = document.getElementById('carousel-next');
  const swipeDots = document.querySelectorAll('.swipe-dot');

  if (carouselTrack) {
    // Desktop navigation click triggers
    if (btnPrev && btnNext) {
      btnNext.addEventListener('click', () => {
        const cardWidth = carouselTrack.querySelector('.doctor-card').offsetWidth;
        const gap = parseInt(window.getComputedStyle(carouselTrack).gap) || 0;
        carouselTrack.scrollBy({ left: cardWidth + gap, behavior: 'smooth' });
      });

      btnPrev.addEventListener('click', () => {
        const cardWidth = carouselTrack.querySelector('.doctor-card').offsetWidth;
        const gap = parseInt(window.getComputedStyle(carouselTrack).gap) || 0;
        carouselTrack.scrollBy({ left: -(cardWidth + gap), behavior: 'smooth' });
      });
    }

    // Scroll listener to sync pagination dots on mobile swipe
    carouselTrack.addEventListener('scroll', () => {
      const scrollLeft = carouselTrack.scrollLeft;
      const width = carouselTrack.clientWidth;
      const scrollWidth = carouselTrack.scrollWidth;
      
      // Calculate which item is currently in view
      const activeIndex = Math.round((scrollLeft / (scrollWidth - width)) * (swipeDots.length - 1)) || 0;
      
      swipeDots.forEach((dot, index) => {
        if (index === activeIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    });
  }


  // --- 4. Booking Form Validation & WhatsApp Redirect ---
  const appointmentForm = document.getElementById('appointment-form');

  if (appointmentForm) {
    // Set min date of date picker to today
    const dateInput = document.getElementById('preferred-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }

    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form inputs
      const name = document.getElementById('patient-name').value.trim();
      const phone = document.getElementById('patient-phone').value.trim();
      const specialty = document.getElementById('doctor-specialty').value;
      const date = document.getElementById('preferred-date').value;
      const slot = document.getElementById('preferred-slot').value;

      // Basic length validation
      if (!name || !phone || !specialty || !date || !slot) {
        alert('Please fill out all fields correctly.');
        return;
      }

      if (phone.length !== 10 || isNaN(phone)) {
        alert('Please enter a valid 10-digit phone number.');
        return;
      }

      // Format clinical message for WhatsApp
      const whatsappNumber = '919876543210'; // Clinic official booking line
      const formattedMessage = `Hello ASvybe Health, I would like to book an appointment:
- Name: ${name}
- Phone: ${phone}
- Specialty/Doctor: ${specialty}
- Date: ${date}
- Preferred Time: ${slot}`;

      // URL encode the message content
      const encodedText = encodeURIComponent(formattedMessage);
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

      // Open in a new tab/window
      window.open(whatsappURL, '_blank');
    });
  }

  // Bind booking CTA buttons to pre-populate form options (optional user experience polish)
  const bookLinkRajesh = document.getElementById('book-link-rajesh');
  const bookLinkSneha = document.getElementById('book-link-sneha');
  const bookLinkAmit = document.getElementById('book-link-amit');
  const specialtySelect = document.getElementById('doctor-specialty');

  if (specialtySelect) {
    if (bookLinkRajesh) {
      bookLinkRajesh.addEventListener('click', () => {
        specialtySelect.value = 'Cardiology (Dr. Rajesh Sharma)';
      });
    }
    if (bookLinkSneha) {
      bookLinkSneha.addEventListener('click', () => {
        specialtySelect.value = 'Pediatrics (Dr. Sneha Patel)';
      });
    }
    if (bookLinkAmit) {
      bookLinkAmit.addEventListener('click', () => {
        specialtySelect.value = 'Dental Surgery (Dr. Amit Verma)';
      });
    }
  }
});
