// AOS Library Initialization
AOS.init({ once: true, offset: 100 });

// Vanilla Tilt 3D Animation initialization
VanillaTilt.init(document.querySelectorAll(".skill-box, .project-card, .box, .cert-card, .activity-card, .platform-card"), {
  max: 15,
  speed: 400,
  glare: true,
  "max-glare": 0.2,
});
