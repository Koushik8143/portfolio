// Scroll Reveal Animation
const sections = document.querySelectorAll(".fade-in, .slide-up");

function revealOnScroll() {
    sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            sec.style.opacity = "1";
            sec.style.transform = "translateY(0)";
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// Contact Form Button (No Reload)
const sendBtn = document.getElementById("sendBtn");
const form = document.querySelector(".contact-form");

sendBtn.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
    form.reset();
});


//  Social Icons Click - Open Links
const socialIcons = document.querySelectorAll(".social-icons i");

socialIcons.forEach(icon => {
    icon.addEventListener("click", () => {
        if (icon.classList.contains("fa-instagram"))
            window.open("https://www.instagram.com/koushik_gourishetty_?utm_source=qr&igsh=ODJlNzBwcmQzd3J2", "_blank");

        if (icon.classList.contains("fa-linkedin"))
            window.open("https://www.linkedin.com/in/koushik-gourishetty-764041247?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", "_blank");

        if (icon.classList.contains("fa-github"))
            window.open("https://github.com/Koushik8143", "_blank");
    });
});


//  Navbar Active Highlight on Scroll
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    document.querySelectorAll("section").forEach(sec => {
        const top = window.scrollY;
        if (top >= sec.offsetTop - 200) {
            current = sec.getAttribute("id");
        }
    });

    navLinks.forEach(a => {
        a.classList.remove("active");
        if (a.getAttribute("href").includes(current)) {
            a.classList.add("active");
        }
    });
});













// ...............



// Scroll Animation
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".fade-in, .slide-up").forEach(el => observer.observe(el));

// Button Click Animation
document.getElementById("sendBtn").addEventListener("click", function(e){
    e.preventDefault();
    this.innerHTML = "Sending...";
    setTimeout(() => {
        this.innerHTML = 'Sent <i class="fa-solid fa-paper-plane"></i>';
    }, 1200);
});
