
// ===============================
// Typing Animation
// ===============================
if (document.querySelector("#typing")) {

    new Typed("#typing", {

        strings: [
            "Accounting Student",
            "Microsoft Excel Expert",
            "Future Financial Analyst",
            "Frontend Learner"
        ],

        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 1500,
        loop: true

    });

}
// ===============================
// Scroll To Top Button
// ===============================

const scrollTopBtn = document.getElementById("scrollTop");

function toggleScrollTop() {

    if (!scrollTopBtn) return;

    if (window.scrollY > 300) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

}


// ===============================
// Dark / Light Mode
// ===============================

const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const icon = themeToggle.querySelector("i");

        if (document.body.classList.contains("light-mode")) {

            icon.classList.replace("fa-moon", "fa-sun");

            localStorage.setItem("theme", "light");

        } else {

            icon.classList.replace("fa-sun", "fa-moon");

            localStorage.setItem("theme", "dark");

        }

    });

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {

        document.body.classList.add("light-mode");

        themeToggle.querySelector("i").classList.replace("fa-moon", "fa-sun");

    }

}

/*==========================
PRELOADER
==========================*/

window.addEventListener("load", function () {

    document.getElementById("preloader").style.display = "none";

});


/*==========================
COUNTER ANIMATION ON SCROLL
==========================*/

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function startCounter() {

    if (counterStarted) return;

 const statsSection = document.querySelector(".stats");

if (!statsSection) return;

const sectionTop = statsSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const updateCounter = () => {

                const target = +counter.dataset.target;

                const current = +counter.innerText;

                const increment = Math.ceil(target / 100);

                if (current < target) {

                    counter.innerText = current + increment;

                    setTimeout(updateCounter, 20);

                } else {

                    counter.innerText = target;

                }

            };

        });

    }

}


/*==========================
SCROLL PROGRESS BAR
==========================*/

const progressBar = document.getElementById("progress-bar");

function updateProgressBar() {

    if (!progressBar) return;

    let scrollTop = document.documentElement.scrollTop;

    let scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

}


// Navbar Scroll Effect

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 80) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");


// ===============================
// Mobile Menu
// ===============================
if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        navbar.classList.toggle("active");
        menuToggle.classList.toggle("active");

    });

}

/*==========================
ACTIVE NAVBAR
==========================*/

function activeNav() {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

}

/*==========================
SKILLS ANIMATION
==========================*/

function animateSkills() {

    if (skillsAnimated) return;

    const sectionTop = skillSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100) {

        skillsAnimated = true;

        skillBars.forEach(bar => {

            if (bar.classList.contains("excel")) bar.style.width = "95%";
            if (bar.classList.contains("word")) bar.style.width = "90%";
            if (bar.classList.contains("ppt")) bar.style.width = "90%";
            if (bar.classList.contains("html")) bar.style.width = "85%";
            if (bar.classList.contains("css")) bar.style.width = "80%";
            if (bar.classList.contains("js")) bar.style.width = "70%";

        });

    }

}


window.addEventListener("scroll", () => {

    toggleScrollTop();
    startCounter();
    updateProgressBar();
    activeNav();
    animateSkills();

    const header = document.querySelector("header");

    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 80);
    }

});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

const skillSection = document.querySelector(".skills");
const skillBars = document.querySelectorAll(".progress-bar");

let skillsAnimated = false;
