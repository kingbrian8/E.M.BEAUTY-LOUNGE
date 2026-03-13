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

  // Phone Number Formatting (+27 XX XXX XXXX)
  const phoneInput = document.getElementById('phoneNumber');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.startsWith('27')) {
        value = '+' + value;
      } else if (value.length > 0) {
        value = '+27' + value;
      }
      
      // Basic formatting logic for +27 XX XXX XXXX
      let formattedValue = '';
      if (value.length > 0) {
        formattedValue = value.substring(0, 3); // +27
        if (value.length > 3) {
          formattedValue += ' ' + value.substring(3, 5); // XX
        }
        if (value.length > 5) {
          formattedValue += ' ' + value.substring(5, 8); // XXX
        }
        if (value.length > 8) {
          formattedValue += ' ' + value.substring(8, 12); // XXXX
        }
      }
      e.target.value = formattedValue.trim();
    });
  }

  // Voice Recording Logic
  const startRecordingBtn = document.getElementById('startRecording');
  const stopRecordingBtn = document.getElementById('stopRecording');
  const recordingStatus = document.getElementById('recordingStatus');
  const audioPlayback = document.getElementById('audioPlayback');
  const voiceAttachInput = document.getElementById('voiceAttach');
  const triggerUpload = document.getElementById('triggerUpload');

  let mediaRecorder;
  let audioChunks = [];
  let recordedBlob;

  if (startRecordingBtn && stopRecordingBtn) {
    startRecordingBtn.addEventListener('click', async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);
        audioChunks = [];

        mediaRecorder.ondataavailable = (event) => {
          audioChunks.push(event.data);
        };

        mediaRecorder.onstop = () => {
          recordedBlob = new Blob(audioChunks, { type: 'audio/wav' });
          const audioUrl = URL.createObjectURL(recordedBlob);
          audioPlayback.src = audioUrl;
          audioPlayback.style.display = 'block';
          
          // Create a file and update the hidden input (optional but good for consistency)
          const file = new File([recordedBlob], 'voice_note.wav', { type: 'audio/wav' });
          const container = new DataTransfer();
          container.items.add(file);
          voiceAttachInput.files = container.files;
        };

        mediaRecorder.start();
        
        // UI Updates
        startRecordingBtn.style.display = 'none';
        stopRecordingBtn.style.display = 'block';
        recordingStatus.style.display = 'inline-block';
        audioPlayback.style.display = 'none';
      } catch (err) {
        console.error('Error accessing microphone:', err);
        alert('Microphone access denied or not available.');
      }
    });

    stopRecordingBtn.addEventListener('click', () => {
      if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
        
        // UI Updates
        startRecordingBtn.style.display = 'block';
        startRecordingBtn.innerHTML = '<i class="fa-solid fa-redo"></i> Re-record';
        stopRecordingBtn.style.display = 'none';
        recordingStatus.style.display = 'none';
      }
    });
  }

  if (triggerUpload && voiceAttachInput) {
    triggerUpload.addEventListener('click', () => {
      voiceAttachInput.click();
    });
    
    voiceAttachInput.addEventListener('change', () => {
      if (voiceAttachInput.files.length > 0) {
        const file = voiceAttachInput.files[0];
        const audioUrl = URL.createObjectURL(file);
        audioPlayback.src = audioUrl;
        audioPlayback.style.display = 'block';
        startRecordingBtn.innerHTML = '<i class="fa-solid fa-microphone"></i> Record';
      }
    });
  }

  // Appointment Form Submission Handler
  const appointmentForm = document.getElementById('appointmentForm');
  const formSuccess = document.getElementById('formSuccess');

  if (appointmentForm && formSuccess) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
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
