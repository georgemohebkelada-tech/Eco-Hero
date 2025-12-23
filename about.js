document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================
    // 1. ANIMATION ON SCROLL (تأثير الظهور أثناء التمرير)
    // ==========================================================

    // العناصر التي نريد تطبيق تأثير الظهور عليها:
    // (تشمل بطاقات Mission, Steps, Fun Facts, و Team Members)
    const elementsToObserve = document.querySelectorAll('.animate-target');

    // خيارات Intersection Observer
    const observerOptions = {
        root: null, // استخدام إطار الرؤية كـ Root
        rootMargin: '0px',
        threshold: 0.2 // ظهور العنصر بنسبة 20% لتشغيل التأثير
    };

    /**
     * وظيفة المعالجة عند تقاطع العناصر مع إطار الرؤية.
     * @param {IntersectionObserverEntry[]} entries
     * @param {IntersectionObserver} observer
     */
    function handleIntersection(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // إذا دخل العنصر ضمن إطار الرؤية، نضيف كلاس 'visible'
                entry.target.classList.add('visible');

                // نتوقف عن مراقبة هذا العنصر بعد ظهوره
                observer.unobserve(entry.target);
            }
        });
    }

    // إنشاء الـ Observer
    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    // تطبيق المراقبة على جميع العناصر المحددة
    elementsToObserve.forEach(element => {
        observer.observe(element);
    });

    // ==========================================================
    // 2. CTA Button Bounce (تأثير الارتداد التلقائي)
    // ==========================================================

    const ctaButton = document.querySelector('.cta-btn');

    if (ctaButton) {
        // وظيفة تشغل وتوقف تأثير الارتداد
        function startBounce() {
            // نستخدم الكلاس 'bounce-active' الذي تم تعريفه في CSS
            ctaButton.classList.add('bounce-active');
            setTimeout(() => {
                ctaButton.classList.remove('bounce-active');
            }, 1500); // مدة التأثير (1.5 ثانية)
        }

        // تشغيل التأثير عند تحميل الصفحة أول مرة
        startBounce();

        // تكرار التأثير كل 7 ثواني لتشجيع النقر
        setInterval(startBounce, 7000);
    }

});