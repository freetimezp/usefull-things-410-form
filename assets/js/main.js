/* =================================
   ELEMENTS
================================= */

const container = document.querySelector(".container");
const image = document.querySelector(".imgBox img");
const imageContent = document.querySelector(".imageContent");

const glassLight = document.querySelector(".glass-light");
const glassShine = document.querySelector(".glass-shine");

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
const cursorGlow = document.querySelector(".cursor-glow");

const submitButton = document.querySelector(".submitButton");

const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector(".passwordToggle");
const passwordIcon = passwordToggle.querySelector("i");

const orbs = document.querySelectorAll(".orb");
const particles = document.querySelectorAll(".particles span");

/* =================================
   GSAP
================================= */

gsap.defaults({
    ease: "power3.out",
});

/* =================================
   INTRO
================================= */

const intro = gsap.timeline();

intro
    .set(container, {
        opacity: 1,
    })

    .from(".imgBox img", {
        scale: 1.3,
        duration: 2,
        ease: "power4.out",
    })

    .from(
        ".imageOverlay",
        {
            opacity: 0,
            duration: 1.5,
        },
        "-=1.5",
    )

    .from(
        ".imageContent .eyebrow",
        {
            y: 30,
            opacity: 0,
            duration: 0.8,
        },
        "-=0.8",
    )

    .from(
        ".imageContent h1",
        {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
        },
        "-=0.5",
    )

    .from(
        ".imageContent p",
        {
            y: 25,
            opacity: 0,
            duration: 0.7,
        },
        "-=0.5",
    )

    .from(
        ".imageFooter",
        {
            y: 20,
            opacity: 0,
            duration: 0.6,
        },
        "-=0.3",
    )

    .from(
        ".loginBox",
        {
            x: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out",
        },
        "-=1.2",
    )

    .from(
        ".loginHeader",
        {
            y: 25,
            opacity: 0,
            duration: 0.7,
        },
        "-=0.5",
    )

    .from(
        ".intro",
        {
            y: 15,
            opacity: 0,
            duration: 0.5,
        },
        "-=0.3",
    )

    .from(
        ".inputBox",
        {
            y: 20,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6,
        },
        "-=0.2",
    )

    .from(
        ".formOptions",
        {
            opacity: 0,
            duration: 0.5,
        },
        "-=0.2",
    )

    .from(
        ".submitButton",
        {
            y: 20,
            opacity: 0,
            duration: 0.7,
        },
        "-=0.2",
    )

    .from(
        ".divider, .socialLogin, .signup",
        {
            y: 15,
            opacity: 0,
            stagger: 0.1,
            duration: 0.5,
        },
        "-=0.2",
    );

/* =================================
   MOUSE
================================= */

let mouseX = innerWidth / 2;
let mouseY = innerHeight / 2;

let ringX = mouseX;
let ringY = mouseY;

let glowX = mouseX;
let glowY = mouseY;

window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    /* Cursor dot */

    gsap.to(cursorDot, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: "none",
    });

    /* Container bounds */

    const rect = container.getBoundingClientRect();

    const inside =
        mouseX >= rect.left &&
        mouseX <= rect.right &&
        mouseY >= rect.top &&
        mouseY <= rect.bottom;

    if (inside) {
        const x = mouseX - rect.left;

        const y = mouseY - rect.top;

        /* =================================
           GLASS LIGHT
        ================================= */

        gsap.to(glassLight, {
            x,
            y,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
        });

        /* =================================
           LIGHT STREAK
        ================================= */

        gsap.to(glassShine, {
            opacity: 1,
            backgroundPosition: `${50 + (x / rect.width) * 50}% 0%`,
            duration: 1,
        });

        /* =================================
           3D TILT
        ================================= */

        const tiltX = (x / rect.width - 0.5) * 6;

        const tiltY = (y / rect.height - 0.5) * -6;

        gsap.to(container, {
            rotateY: tiltX,
            rotateX: tiltY,
            duration: 1.2,
            ease: "power3.out",
        });

        /* =================================
           IMAGE PARALLAX
        ================================= */

        const moveX = (x / rect.width - 0.5) * -25;

        const moveY = (y / rect.height - 0.5) * -25;

        gsap.to(image, {
            x: moveX,
            y: moveY,
            scale: 1.1,
            duration: 1.4,
            ease: "power3.out",
        });

        /* =================================
           CONTENT DEPTH
        ================================= */

        gsap.to(imageContent, {
            x: moveX * -0.25,
            y: moveY * -0.25,
            duration: 1,
        });
    }
});

/* =================================
   MOUSE LEAVE
================================= */

container.addEventListener("mouseleave", () => {
    gsap.to(glassLight, {
        opacity: 0,
        duration: 0.8,
    });

    gsap.to(glassShine, {
        opacity: 0,
        duration: 0.8,
    });

    gsap.to(container, {
        rotateX: 0,
        rotateY: 0,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
    });

    gsap.to(image, {
        x: 0,
        y: 0,
        scale: 1.05,
        duration: 1.4,
        ease: "power3.out",
    });

    gsap.to(imageContent, {
        x: 0,
        y: 0,
        duration: 1,
    });
});

/* =================================
   SMOOTH CURSOR
================================= */

gsap.ticker.add(() => {
    ringX += (mouseX - ringX) * 0.12;

    ringY += (mouseY - ringY) * 0.12;

    glowX += (mouseX - glowX) * 0.06;

    glowY += (mouseY - glowY) * 0.06;

    gsap.set(cursorRing, {
        x: ringX,
        y: ringY,
    });

    gsap.set(cursorGlow, {
        x: glowX,
        y: glowY,
    });
});

/* =================================
   CURSOR INTERACTION
================================= */

document.querySelectorAll("a, button, input, label").forEach((element) => {
    element.addEventListener("mouseenter", () => {
        cursorRing.classList.add("active");

        gsap.to(cursorRing, {
            scale: 1.3,
            duration: 0.3,
        });
    });

    element.addEventListener("mouseleave", () => {
        cursorRing.classList.remove("active");

        gsap.to(cursorRing, {
            scale: 1,
            duration: 0.3,
        });
    });
});

/* =================================
   MAGNETIC BUTTON
================================= */

submitButton.addEventListener("mousemove", (e) => {
    const rect = submitButton.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;

    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(submitButton, {
        x: x * 0.2,
        y: y * 0.3,
        duration: 0.4,
    });
});

submitButton.addEventListener("mouseleave", () => {
    gsap.to(submitButton, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.4)",
    });
});

/* =================================
   AMBIENT ORBS
================================= */

orbs.forEach((orb, index) => {
    gsap.to(orb, {
        x: index === 0 ? 120 : -120,

        y: index === 0 ? 80 : -80,

        scale: 1.3,

        duration: 8 + index * 2,

        repeat: -1,
        yoyo: true,

        ease: "sine.inOut",
    });
});

/* =================================
   PARTICLES
================================= */

particles.forEach((particle, index) => {
    gsap.to(particle, {
        opacity: gsap.utils.random(0.2, 0.8),

        y: gsap.utils.random(-30, 30),

        x: gsap.utils.random(-20, 20),

        scale: gsap.utils.random(0.5, 1.5),

        duration: gsap.utils.random(2, 5),

        repeat: -1,

        yoyo: true,

        delay: index * 0.3,

        ease: "sine.inOut",
    });
});

/* =================================
   TEXT GLOW REVEAL
================================= */

gsap.to(".title-line", {
    scale: 1,
    duration: 1.2,
    delay: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
});

/* =================================
   PASSWORD TOGGLE
================================= */

passwordToggle.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    passwordIcon.classList.toggle("fa-eye", !isPassword);

    passwordIcon.classList.toggle("fa-eye-slash", isPassword);
});

/* =================================
   FORM SUBMIT
================================= */

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const text = submitButton.querySelector("span");

    const icon = submitButton.querySelector("i");

    gsap.timeline()

        .to(submitButton, {
            scale: 0.96,
            duration: 0.15,
        })

        .to(submitButton, {
            scale: 1,
            duration: 0.4,
            ease: "elastic.out(1, 0.5)",
        });

    text.textContent = "Authenticating...";

    icon.className = "fa-solid fa-spinner fa-spin";

    setTimeout(() => {
        text.textContent = "Welcome back";

        icon.className = "fa-solid fa-check";
    }, 1500);
});
