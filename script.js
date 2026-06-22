document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header shrink on scroll
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('shrink');
    } else {
      header.classList.remove('shrink');
    }
  });

  // 2. Mobile Menu Navigation toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function toggleMenu() {
    menuToggle.classList.toggle('active');
    mobileNavOverlay.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  }

  if (menuToggle && mobileNavOverlay) {
    menuToggle.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileNavOverlay.classList.contains('active')) {
          toggleMenu();
        }
      });
    });
  }

  // 3. Scroll spy - Highlight active nav item
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobLinks = document.querySelectorAll('.mobile-link');

  function updateActiveNavLink() {
    const scrollY = window.pageYOffset + 120; // offset for sticky header

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        // Desktop nav active class
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
        
        // Mobile nav active class
        mobLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink);

  // 4. Booking Modal Toggle
  const openBookingBtns = document.querySelectorAll('.open-booking-modal');
  const bookingModal = document.getElementById('bookingModal');
  const bookingModalBackdrop = document.getElementById('bookingModalBackdrop');
  const bookingModalClose = document.getElementById('bookingModalClose');

  function openModal() {
    bookingModal.classList.add('active');
    bookingModalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden'; // prevent page scroll
    
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateInput = document.getElementById('bookDate');
    if (dateInput) {
      dateInput.min = tomorrow.toISOString().split('T')[0];
      dateInput.value = tomorrow.toISOString().split('T')[0];
    }
  }

  function closeModal() {
    bookingModal.classList.remove('active');
    bookingModalBackdrop.classList.remove('active');
    document.body.style.overflow = ''; // restore page scroll
  }

  if (openBookingBtns.length > 0) {
    openBookingBtns.forEach(btn => {
      btn.addEventListener('click', openModal);
    });
  }

  if (bookingModalClose) {
    bookingModalClose.addEventListener('click', closeModal);
  }
  if (bookingModalBackdrop) {
    bookingModalBackdrop.addEventListener('click', closeModal);
  }

  // Close modal on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bookingModal && bookingModal.classList.contains('active')) {
      closeModal();
    }
  });

  // 5. Booking Form Submission & WhatsApp payload generation
  const bookingForm = document.getElementById('bookingModalForm');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get input values
      const name = document.getElementById('bookName').value.trim();
      const phone = document.getElementById('bookPhone').value.trim();
      const email = document.getElementById('bookEmail').value.trim() || 'N/A';
      const service = document.getElementById('bookService').value;
      const date = document.getElementById('bookDate').value;
      const time = document.getElementById('bookTime').value;
      const notes = document.getElementById('bookNotes').value.trim() || 'No additional notes';

      // Format WhatsApp Message
      const whatsappNumber = '919953565215'; // SMiLE sync WhatsApp number (+91 99535 65215)
      const message = `Hello SMiLE sync, I would like to request an appointment.

*Patient Details:*
• *Name:* ${name}
• *Phone:* ${phone}
• *Email:* ${email}

*Appointment Details:*
• *Treatment:* ${service}
• *Preferred Date:* ${date}
• *Preferred Time:* ${time}

*Notes/Symptoms:*
${notes}`;

      // Encode text to URI format
      const encodedText = encodeURIComponent(message);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`;

      // Redirect to WhatsApp in a new tab
      window.open(whatsappUrl, '_blank');

      // Close the modal and reset form
      closeModal();
      bookingForm.reset();
    });
  }
});
