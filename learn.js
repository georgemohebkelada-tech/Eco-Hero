document.addEventListener('DOMContentLoaded', function () {

    // ==========================================================
    // 1. وظيفة الشاشة المنبثقة (Modal Pop-up)
    // * تتضمن حل مشكلة Error 153 في يوتيوب
    // ==========================================================

    const modal = document.getElementById('lessonModal');
    const closeBtn = document.querySelector('.close-btn');
    const lessonLinks = document.querySelectorAll('.card-link');
    const videoIframe = document.getElementById('modalVideo'); // جلب الـ iframe مرة واحدة

    // تعريف محتوى الدروس (البيانات)
    const lessonsData = {
        'دورة المياه والتوفير': {
            title: '💧 دورة المياه: الحفاظ على أغلى مورد',
            description: 'تعرف على المراحل الأربع لدورة المياه الطبيعية وكيف يؤثر التلوث والتبذير عليها. شاهد هذا الفيديو القصير لتعلم أهم تقنيات ترشيد الاستهلاك التي يمكنك تطبيقها اليوم.',
            // رابط يوتيوب بصيغة EMBED مع تشغيل تلقائي
            videoUrl: 'https://geo.dailymotion.com/player.html?video=x6d3rb2'
        },
        'قواعد إعادة التدوير الثلاثة': {
            title: '♻️ 3Rs: تقليل، إعادة استخدام، تدوير',
            description: 'القواعد الثلاثة هي سر الحفاظ على الموارد وتقليل النفايات. سنوضح لك معنى كل قاعدة وكيف تبدأ رحلة فرز النفايات في منزلك لإنقاذ كوكبنا.',
            videoUrl: 'https://geo.dailymotion.com/player.html?video=x6d3q2f'
        },
        'دور النباتات والبيئة': {
            title: '🌳 النباتات: رئة الكوكب والحياة البرية',
            description: 'تعلّم عن عملية التمثيل الضوئي وأهمية الأشجار في امتصاص ثاني أكسيد الكربون. هذه الوحدة توضح دورك في زراعة الأشجار وحماية الموائل الطبيعية.',
            videoUrl: 'https://geo.dailymotion.com/player.html?video=x96llu2'
        },
        'الطاقة النظيفة والتلوث الهوائي': {
            title: '💡 الطاقة الشمسية: مستقبل كوكبنا',
            description: 'تعرّف على مصادر الطاقة المتجددة مثل الشمس والرياح وكيف تساعد في تنظيف الهواء وتقليل تلوث المدن الكبيرة. اكتشف كيف يمكن لمصدر طاقة واحد أن يغير عالمنا.',
            videoUrl: 'https://geo.dailymotion.com/player.html?video=x9cdafg'
        }
    };

    // وظيفة فتح الـ Modal عند النقر على "ابدأ الدرس"
    lessonLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            const card = link.closest('.module-card');
            const lessonTitleKey = card.querySelector('h3').textContent.trim();

            const data = lessonsData[lessonTitleKey];

            if (data) {
                // ملء المحتوى النصي
                document.getElementById('modalTitle').textContent = data.title;
                document.getElementById('modalDescription').textContent = data.description;

                // تعيين الرابط وتحميل الفيديو
                videoIframe.src = data.videoUrl;

                // إظهار الـ Modal ومنع التمرير
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            } else {
                console.error(`بيانات الدرس غير موجودة: ${lessonTitleKey}`);
            }
        });
    });

    // وظيفة إغلاق الـ Modal بالزر (X)
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        // إيقاف تشغيل الفيديو (عن طريق مسح مصدر الـ iframe)
        videoIframe.src = '';
    });

    // وظيفة إغلاق الـ Modal بالضغط خارج النافذة
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            // إيقاف تشغيل الفيديو
            videoIframe.src = '';
        }
    });


    // ==========================================================
    // 2. تأثير ظهور العناصر عند التمرير (Scroll Reveal)
    // ==========================================================

    const revealElements = document.querySelectorAll('.slide-up, .fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        observer.observe(element);
    });

});