document.addEventListener('DOMContentLoaded', () => {

    // 1. تعريف عناصر الـ Modal
    const modal = document.getElementById("projectModal");
    const closeModalBtn = document.querySelector(".close-btn");
    const projectBtns = document.querySelectorAll(".btn-view-steps");
    const modalTitle = document.getElementById("modal-title");
    const modalBadge = document.getElementById("modal-badge");
    const modalSteps = document.getElementById("modal-steps");

    // 2. وظيفة فتح الـ Modal وتحميل المحتوى
    const openModal = (projectData) => {
        // تحديث محتوى الـ Modal
        modalTitle.textContent = projectData.title;
        modalBadge.textContent = projectData.badge;
        modalSteps.innerHTML = ''; // تفريغ الخطوات السابقة

        // تقسيم وعرض الخطوات
        const stepsArray = projectData.steps.split('؛'); // استخدمنا الفاصلة المنقوطة كفاصل
        stepsArray.forEach(stepText => {
            if (stepText.trim()) {
                const li = document.createElement('li');
                // إضافة أيقونة أمام الخطوة لتعزيز الجاذبية
                li.innerHTML = `<i class="ri-check-line"></i> ${stepText.trim()}`;
                modalSteps.appendChild(li);
            }
        });

        modal.style.display = "block";
        document.body.style.overflow = 'hidden'; // لمنع التمرير في الخلفية
    };

    // 3. وظيفة إغلاق الـ Modal
    const closeModel = () => {
        modal.style.display = "none";
        document.body.style.overflow = 'auto';
    };

    // 4. ربط أحداث النقر بأزرار المشاريع
    projectBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();

            // الوصول إلى بيانات المشروع من العنصر الأب (card) عبر data-attributes
            const card = button.closest('.project-card');
            if (card) {
                const projectData = {
                    title: card.dataset.projectTitle,
                    badge: card.dataset.projectBadge,
                    steps: card.dataset.steps
                };
                openModal(projectData);
            }
        });
    });

    // 5. أحداث إغلاق الـ Modal (بالزر وبالنقر خارج الإطار)
    closeModalBtn.addEventListener('click', closeModel);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModel();
        }
    });

    // 6. ScrollReveal (تأثير الظهور)
    if (typeof ScrollReveal !== 'undefined') {
        const sr = ScrollReveal({
            distance: '50px',
            duration: 1200,
            easing: 'ease-in-out',
            origin: 'bottom',
            reset: false
        });

        sr.reveal('.action-hero h1, .action-hero p, .btn-discover', { interval: 150, origin: 'left' });
        sr.reveal('.section-title', { origin: 'top' });
        sr.reveal('.projects-grid .card', { interval: 150 });
        sr.reveal('.cta-section', { distance: '30px', scale: 0.95 });
    }
});