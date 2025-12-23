// ==========================
// home.js
// ==========================

// ---------- نصائح اليوم ديناميكية ----------
const tips = [
    "أطفئ الأضواء عند مغادرة الغرفة لتوفير الطاقة.",
    "استخدم كوب عند غسل الأسنان لتقليل استهلاك الماء.",
    "إعادة تدوير الورق والبلاستيك تساعد على الحفاظ على البيئة.",
    "زرع شجرة يوميًا يساهم في تنقية الهواء حولنا."
];

const tipElement = document.querySelector(".eco-tips-dynamic");

function loadDailyTip() {
    const randomIndex = Math.floor(Math.random() * tips.length);
    tipElement.textContent = tips[randomIndex];
}

// تحميل نصيحة عند فتح الصفحة
window.addEventListener("DOMContentLoaded", loadDailyTip);

// ---------- navbar active link highlight ----------
const navLinks = document.querySelectorAll(".nav-links a");
const currentPath = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
    const linkPath = link.getAttribute("href");
    if (linkPath === currentPath) {
        link.classList.add("active");
    }
});

// ---------- Scroll Reveal (Slide Up) ----------
const slideElements = document.querySelectorAll(".slide-up");

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    slideElements.forEach(el => {
        const elTop = el.getBoundingClientRect().top;

        if (elTop < triggerBottom) {
            el.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("DOMContentLoaded", revealOnScroll);
