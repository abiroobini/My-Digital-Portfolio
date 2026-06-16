/* ======================================
   TYPING ANIMATION
====================================== */

const text = document.querySelector(".typing");

const words = [

    "B.Sc. IT Student",

    "Web Developer",

    "Frontend Developer",

    "Programmer"

];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

function typeEffect() {

    let currentWord = words[wordIndex];

    if (!deleting) {

        text.textContent = currentWord.substring(0, charIndex);

        charIndex++;

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    }

    else {

        text.textContent = currentWord.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 70 : 120);

}

typeEffect();


/* ======================================
   SCROLL REVEAL
====================================== */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0px)";

        }

    });

},

{

    threshold:0.15

}

);

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(50px)";

    section.style.transition = "1s";

    observer.observe(section);

});


/* ======================================
   ACTIVE NAVBAR
====================================== */

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ======================================
   SCROLL TO TOP BUTTON
====================================== */

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

document.body.appendChild(topButton);

topButton.style.position = "fixed";

topButton.style.bottom = "25px";

topButton.style.right = "25px";

topButton.style.width = "50px";

topButton.style.height = "50px";

topButton.style.border = "none";

topButton.style.borderRadius = "50%";

topButton.style.background = "#00e5ff";

topButton.style.color = "#000";

topButton.style.fontSize = "24px";

topButton.style.cursor = "pointer";

topButton.style.display = "none";

topButton.style.boxShadow = "0 0 15px cyan";

topButton.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    }

    else {

        topButton.style.display = "none";

    }

});

topButton.onclick = () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};


/* ======================================
   SKILL CARD HOVER EFFECT
====================================== */

const skills = document.querySelectorAll(".skill-card");

skills.forEach(skill => {

    skill.addEventListener("mouseenter", () => {

        skill.style.transform = "translateY(-8px) scale(1.05)";

    });

    skill.addEventListener("mouseleave", () => {

        skill.style.transform = "translateY(0px) scale(1)";

    });

});


/* ======================================
   PROJECT CARD ANIMATION
====================================== */

const projects = document.querySelectorAll(".project-card");

projects.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


/* ======================================
   CONSOLE MESSAGE
====================================== */

console.log("Welcome to ABIROOBINI J Digital Portfolio");