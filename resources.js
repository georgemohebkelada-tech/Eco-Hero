document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================
    // 1. FILTER FUNCTIONALITY (منطق الفلترة)
    // ==========================================================

    const categoryCards = document.querySelectorAll('.category-card');
    const resourceItems = document.querySelectorAll('.resource-item');
    const resourceListSection = document.getElementById('resource-list');

    /**
     * يقوم بتصفية الموارد المعروضة بناءً على نوع الفئة المختارة.
     * @param {string} filterType - نوع الفلتر (websites, videos, books, tools).
     */
    function filterResources(filterType) {
        resourceItems.forEach(item => {
            const itemType = item.dataset.type; // جلب نوع المورد من data-type

            if (filterType === 'all' || itemType === filterType) {
                item.style.display = 'block'; // إظهار المورد
            } else {
                item.style.display = 'none'; // إخفاء المورد
            }
        });
    }

    // إضافة مستمعي الأحداث على جميع بطاقات الأقسام
    categoryCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();

            const selectedFilter = e.currentTarget.dataset.category;

            // 1. تطبيق الفلترة
            filterResources(selectedFilter);

            // 2. التمرير السلس إلى قائمة الموارد
            // التمرير إلى قسم قائمة الموارد، وليس البطاقة نفسها
            resourceListSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // (اختياري) يمكن إضافة نمط 'active' للبطاقة هنا لتوضيح الفلتر النشط

        });
    });

    // تهيئة الصفحة عند التحميل: عرض جميع الموارد افتراضياً
    filterResources('all');


    // ==========================================================
    // 2. Scroll to Top Functionality (زر الصعود للأعلى - اختياري)
    // ==========================================================

    // يمكننا إضافة زر "الصعود للأعلى" للمساعدة في التنقل
    // سنستخدم كود بسيط لزر افتراضي (يمكنك إضافة أيقونة له في HTML و CSS)

    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="ri-arrow-up-line"></i>';
    scrollToTopBtn.classList.add('scroll-to-top');
    document.body.appendChild(scrollToTopBtn);

    scrollToTopBtn.style.position = 'fixed';
    scrollToTopBtn.style.bottom = '30px';
    scrollToTopBtn.style.left = '30px';
    scrollToTopBtn.style.background = '#FFD700'; /* Accent Gold */
    scrollToTopBtn.style.color = '#004D40';     /* Primary Dark */
    scrollToTopBtn.style.border = 'none';
    scrollToTopBtn.style.borderRadius = '50%';
    scrollToTopBtn.style.width = '50px';
    scrollToTopBtn.style.height = '50px';
    scrollToTopBtn.style.fontSize = '1.5rem';
    scrollToTopBtn.style.cursor = 'pointer';
    scrollToTopBtn.style.opacity = '0';
    scrollToTopBtn.style.transition = 'opacity 0.5s';
    scrollToTopBtn.style.zIndex = '1500';


    window.addEventListener('scroll', () => {
        // إظهار الزر بعد التمرير مسافة 300 بكسل
        if (window.scrollY > 300) {
            scrollToTopBtn.style.opacity = '1';
        } else {
            scrollToTopBtn.style.opacity = '0';
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});