const yearElement = document.querySelector("#year");
yearElement.textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
});

const canvas = document.querySelector("#hero-canvas");
const ctx = canvas.getContext("2d");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const symbols = ["HTML", "CSS", "JS", "Java", "Python", "{ }", "</>", "=>"];
let width = 0;
let height = 0;
let particles = [];

function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const total = Math.max(24, Math.floor((width * height) / 26000));
    particles = Array.from({ length: total }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        text: symbols[index % symbols.length],
        speed: 0.16 + Math.random() * 0.38,
        size: 13 + Math.random() * 18,
        alpha: 0.18 + Math.random() * 0.22
    }));
}

function drawParticles() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#15201f";
    ctx.fillRect(0, 0, width, height);

    particles.forEach((particle) => {
        ctx.font = `700 ${particle.size}px Arial`;
        ctx.fillStyle = `rgba(255, 250, 242, ${particle.alpha})`;
        ctx.fillText(particle.text, particle.x, particle.y);

        if (!prefersReducedMotion) {
            particle.y += particle.speed;
            particle.x += Math.sin((particle.y + particle.size) * 0.01) * 0.16;
        }

        if (particle.y > height + 30) {
            particle.y = -20;
            particle.x = Math.random() * width;
        }
    });

    if (!prefersReducedMotion) {
        requestAnimationFrame(drawParticles);
    }
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawParticles();
