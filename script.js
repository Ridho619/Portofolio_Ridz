// 1. Deklarasi roles
const roles = [
  "IT Support",
  "Network Engineer",
];

//Variabel untuk typing animation
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleTextElement = document.getElementById("roleText");
const typingSpeed = 50;
const deletingSpeed = 100;
const delayBetweenRoles = 1500;
const delayBeforeTyping = 500;

// 3. Fungsi typeRole() - LENGKAP TANPA TITIK-TITIK
function typeRole() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    charIndex++;
    roleTextElement.textContent = currentRole.substring(0, charIndex);
    roleTextElement.classList.add("typing");
    roleTextElement.classList.remove("deleting");

    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeRole, delayBetweenRoles);
      return;
    }

    setTimeout(typeRole, typingSpeed);
  } else {
    if (charIndex > 0) {
      if (charIndex === currentRole.length) {
        roleTextElement.classList.add("deleting");
        roleTextElement.classList.remove("typing");
        setTimeout(() => {
          charIndex = 0;
          roleTextElement.textContent = "";
          typeRole();
        }, 500);
      } else {
        setTimeout(typeRole, deletingSpeed);
      }
    } else {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      roleTextElement.classList.remove("deleting");
      setTimeout(typeRole, delayBeforeTyping);
    }
  }
}

// Start animation
setTimeout(typeRole, 1000);

// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Close menu when link is clicked
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Particles Animation
const particlesContainer = document.getElementById("particles");
for (let i = 0; i < 20; i++) {
  const particle = document.createElement("div");
  particle.className = "particle";
  particle.style.width = Math.random() * 10 + 5 + "px";
  particle.style.height = particle.style.width;
  particle.style.left = Math.random() * 100 + "%";
  particle.style.top = Math.random() * 100 + "%";
  particle.style.animationDelay = Math.random() * 6 + "s";
  particle.style.opacity = Math.random() * 0.5 + 0.1;
  particlesContainer.appendChild(particle);
}

// Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

document.querySelectorAll(".fade-in").forEach((el) => {
  observer.observe(el);
});

// Download CV Button
document.getElementById("downloadCV").addEventListener("click", (e) => {
  e.preventDefault();

  // Langsung download tanpa buka tab baru
  const link = document.createElement("a");
  link.href = "CV_Muhammad Ridho Firdaus.pdf"; // Path ke foto CV kamu
  link.download = "CV_Muhammad Ridho Firdaus.pdf"; // Nama file saat di-download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// Navbar Background on Scroll
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 100) {
    nav.style.background = "rgba(15, 23, 42, 0.98)";
  } else {
    nav.style.background = "rgba(15, 23, 42, 0.95)";
  }
});

// Lightbox Functions
function openLightbox(type, src) {
  const lightbox = document.getElementById("lightbox");
  const content = document.getElementById("lightboxContent");

  content.innerHTML = "";

  if (type === "img") {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Sertifikat";
    content.appendChild(img);

    const downloadBtn = document.createElement("a");
    downloadBtn.href = src;
    downloadBtn.download = "sertifikat.jpg";
    downloadBtn.className = "lightbox-download";
    downloadBtn.innerHTML = "Download";
    lightbox.appendChild(downloadBtn);
  } else if (type === "pdf") {
    const iframe = document.createElement("iframe");
    iframe.src = src;
    content.appendChild(iframe);

    const downloadBtn = document.createElement("a");
    downloadBtn.href = src;
    downloadBtn.download = "sertifikat.pdf";
    downloadBtn.target = "_blank";
    downloadBtn.className = "lightbox-download";
    downloadBtn.innerHTML = "Download PDF";
    lightbox.appendChild(downloadBtn);
  }

  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox(event) {
  if (
    !event ||
    event.target.id === "lightbox" ||
    event.target.classList.contains("lightbox-close")
  ) {
    const lightbox = document.getElementById("lightbox");
    lightbox.classList.remove("active");
    document.body.style.overflow = "auto";

    const downloadBtn = lightbox.querySelector(".lightbox-download");
    if (downloadBtn) downloadBtn.remove();
  }
}

// Close lightbox dengan tombol ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
  }
});

// Project Modal Functions
let currentSlide = 0;
let currentProjectImages = [];

function openProjectModal(project) {
  const modal = document.getElementById("projectModal");
  const title = document.getElementById("projectModalTitle");
  const desc = document.getElementById("projectModalDesc");
  const tags = document.getElementById("projectModalTags");
  const carouselContainer = document.getElementById("carouselContainer");
  const dotsContainer = document.getElementById("carouselDots");

  // Set content
  title.textContent = project.title;
  desc.textContent = project.description;

  // Set tags
  tags.innerHTML = "";
  project.tags.forEach((tag) => {
    const tagEl = document.createElement("span");
    tagEl.className = "tag";
    tagEl.textContent = tag;
    tags.appendChild(tagEl);
  });

  // Set images
  currentProjectImages = project.images;
  currentSlide = 0;

  // Generate carousel slides
  carouselContainer.innerHTML = "";
  project.images.forEach((img, index) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    slide.innerHTML = `<img src="${img}" alt="Project ${
      index + 1
    }" onclick="zoomImage('${img}')">`;
    carouselContainer.appendChild(slide);
  });

  // Generate dots
  dotsContainer.innerHTML = "";
  project.images.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.className = `dot ${index === 0 ? "active" : ""}`;
    dot.onclick = () => goToSlide(index);
    dotsContainer.appendChild(dot);
  });

  // Hide/show navigation controls based on image count
  const prevBtn = document.querySelector(".carousel-btn.prev");
  const nextBtn = document.querySelector(".carousel-btn.next");

  if (project.images.length <= 1) {
    // Sembunyikan tombol prev/next dan dots jika cuma 1 gambar
    if (prevBtn) prevBtn.style.display = "none";
    if (nextBtn) nextBtn.style.display = "none";
    dotsContainer.style.display = "none";
  } else {
    // Tampilkan tombol prev/next dan dots jika lebih dari 1 gambar
    if (prevBtn) prevBtn.style.display = "block";
    if (nextBtn) nextBtn.style.display = "block";
    dotsContainer.style.display = "flex";
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  updateCarousel();
}

function closeProjectModal(event) {
  if (
    !event ||
    event.target.id === "projectModal" ||
    event.target.classList.contains("project-modal-close")
  ) {
    const modal = document.getElementById("projectModal");
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}

function changeSlide(direction) {
  currentSlide += direction;
  if (currentSlide < 0) currentSlide = currentProjectImages.length - 1;
  if (currentSlide >= currentProjectImages.length) currentSlide = 0;
  updateCarousel();
}

function goToSlide(index) {
  currentSlide = index;
  updateCarousel();
}

function updateCarousel() {
  const container = document.getElementById("carouselContainer");
  const dots = document.querySelectorAll(".dot");

  container.style.transform = `translateX(-${currentSlide * 100}%)`;

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}

function zoomImage(src) {
  const overlay = document.getElementById("zoomOverlay");
  const img = document.getElementById("zoomedImage");
  img.src = src;
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeZoom() {
  const overlay = document.getElementById("zoomOverlay");
  overlay.classList.remove("active");
  document.body.style.overflow = "hidden"; // Tetap hidden karena modal masih terbuka
}

// Close modal dengan ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProjectModal();
    closeZoom();
  }
});

// Keyboard navigation untuk carousel
document.addEventListener("keydown", (e) => {
  const modal = document.getElementById("projectModal");
  if (modal.classList.contains("active")) {
    if (e.key === "ArrowLeft") changeSlide(-1);
    if (e.key === "ArrowRight") changeSlide(1);
  }
});

// Form Submission dengan FormSubmit AJAX 👈 TAMBAHIN INI
document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const btn = document.querySelector('.submit-btn');
  const originalText = btn.textContent;
  btn.textContent = 'Mengirim...';
  btn.disabled = true;
  
  const formData = new FormData(e.target);
  
  try {
    const response = await fetch('https://formsubmit.co/ajax/dhorido130708@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
      })
    });
    
    const data = await response.json();
    
    if (data.success) {
      alert('Terima kasih! Pesan Anda telah terkirim ke email saya. 🚀');
      e.target.reset();
    } else {
      alert('Oops! Terjadi kesalahan. Coba lagi ya.');
    }
  } catch (error) {
    alert('Oops! Terjadi kesalahan koneksi. Pastikan internet aktif.');
    console.error(error);
  }
  
  btn.textContent = originalText;
  btn.disabled = false;
});