
/* MOBILE MENU */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuBtn.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";

});


document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});


/* SCROLL REVEAL */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});


/* PARTICLE BACKGROUND */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let width = 0;
let height = 0;

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createParticles();

}


function createParticles() {

    particles = [];

    const count = Math.min(
        65,
        Math.floor((width * height) / 18000)
    );

    for (let i = 0; i < count; i++) {

        particles.push({

            x: Math.random() * width,
            y: Math.random() * height,

            size: Math.random() * 1.5 + .5,
            speed: Math.random() * .3 + .1,
            opacity: Math.random() * .4 + .1

        });

    }

}


function animateParticles() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {

        if (!reduceMotion) {

            p.y -= p.speed;

            if (p.y < 0) {

                p.y = height;
                p.x = Math.random() * width;

            }

        }

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(79, 195, 247, ${p.opacity})`;

        ctx.shadowBlur = 8;
        ctx.shadowColor = "#4FC3F7";

        ctx.fill();

    });

    ctx.shadowBlur = 0;

    if (!reduceMotion) {
        requestAnimationFrame(animateParticles);
    }

}


resizeCanvas();

if (!reduceMotion) {
    animateParticles();
} else {
    animateParticles();
}

window.addEventListener("resize", resizeCanvas);


/* CLOSE MOBILE MENU WHEN CLICKING OUTSIDE */

document.addEventListener("click", (event) => {

    if (
        !navLinks.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";

    }

});

function downloadJarvis() {
    const link = document.createElement("a");
    link.href = "Jarvis.exe";
    link.download = "Jarvis.exe";
    link.click();
}