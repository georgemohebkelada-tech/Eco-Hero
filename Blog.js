document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================
    // 1. MODAL Functionality (منطق النافذة المنبثقة)
    // ==========================================================

    // تعريف عناصر النموذج
    const modal = document.getElementById('article-modal');
    const closeBtn = document.querySelector('.close-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalImg = document.getElementById('modal-img');
    const modalFullText = document.getElementById('modal-full-text');
    const modalActionButton = document.querySelector('.btn-modal-action');

    // البيانات الكاملة للمقالات (يجب أن تكون هذه البيانات متطابقة مع data-article-id في HTML)
    const articlesData = {
        1: {
            title: "🌳 كيف تزرع شجرة صغيرة وتعتني بها؟ دليل EcoHero",
            image: "../img/featured-blog.jpg",
            text: "الزراعة هي أول خطوة لتكون بطلاً بيئياً حقيقياً! لتحقيق ذلك، تحتاج إلى تربة جيدة، ماء، وضوء شمس كافٍ. ابدأ بغرس البذرة أو الشتلة الصغيرة في حفرة أعمق قليلاً من حجمها. تأكد من ريها فوراً ثم بشكل منتظم، خاصة في الأيام الحارة. تذكر: النباتات الصغيرة تحتاج عناية مستمرة وحماية من الرياح القوية أو الحيوانات. استمتع برؤية شجرتك تكبر كل يوم!",
            challengeUrl: "Challenges.html?challenge=tree-planting" // رابط التحدي الخاص بهذا المقال
        },
        2: {
            title: "كيف نحول زجاجة بلاستيكية إلى لعبة ممتعة؟",
            image: "../img/blog-card-1.jpg",
            text: "إعادة التدوير الإبداعي (Upcycling) ممتعة جداً! يمكنك تحويل زجاجة بلاستيكية فارغة إلى مقلمة مكتبية أو حتى إلى قارب سباق صغير. اغسل الزجاجة جيداً، واقطع الجزء العلوي بحذر (بمساعدة شخص بالغ). استخدم الألوان واللاصق لتزيينها بالعيون والأجنحة. هذه طريقة رائعة لتقليل البلاستيك في القمامة وتحويله إلى شيء مفيد!",
            challengeUrl: "Challenges.html?challenge=recycling-fun"
        },
        3: {
            title: "3 عادات بسيطة لتوفير المياه في المنزل",
            image: "../img/blog-card-2.jpg",
            text: "لحماية المياه، اتبع هذه العادات الثلاث: أولاً، لا تترك الصنبور مفتوحاً أثناء تنظيف أسنانك. ثانياً، استخدم كوباً من الماء عند الحاجة بدلاً من إبقاء الماء جارياً. ثالثاً، اطلب من والديك فحص أي صنابير أو مواسير تسرب المياه، حتى القطرات الصغيرة تضيع الكثير على مدار اليوم. تذكر أن المياه هي الحياة!",
            challengeUrl: "Challenges.html?challenge=water-saving-habits"
        },
        4: {
            title: "ما هي الطاقة الشمسية وكيف تعمل؟",
            image: "../img/blog-card-3.jpg",
            text: "الطاقة الشمسية هي طاقة نظيفة تأتي مباشرة من الشمس! يتم التقاطها بواسطة ألواح زرقاء كبيرة تسمى الخلايا الشمسية. هذه الخلايا تحول ضوء الشمس إلى كهرباء يمكن أن تشغل أجهزتنا. إنها طريقة رائعة لإنتاج الكهرباء دون استخدام الوقود الذي يلوث الهواء.",
            challengeUrl: "Challenges.html?challenge=solar-power-quiz"
        },
        5: {
            title: "كيف نصبح أصدقاء للحيوانات المهددة بالانقراض؟",
            image: "../img/blog-card-4.jpg",
            text: "العديد من الحيوانات اللطيفة تواجه خطر الاختفاء إلى الأبد. يمكنك المساعدة عن طريق: 1. عدم رمي القمامة أبداً في الطبيعة أو البحر. 2. دعم المزارع التي تزرع طعامها بشكل طبيعي. 3. تثقيف أصدقائك وعائلتك حول أهمية حماية موائل (منازل) الحيوانات، مثل الغابات والشعاب المرجانية.",
            challengeUrl: "Challenges.html?challenge=animal-hero-pledge"
        },
        6: {
            title: "سر الأشجار الخارق: كيف تصنع لنا الهواء النظيف؟",
            image: "../img/blog-card-5.jpg",
            text: "سر الأشجار يكمن في عملية البناء الضوئي (Photosynthesis). تستخدم الأشجار ضوء الشمس، والماء، وثاني أكسيد الكربون (الغاز الذي نتنفسه ويسبب الاحتباس الحراري) لإنتاج طعامها، وفي الوقت نفسه تطلق الأكسجين النقي الذي نحتاجه للتنفس. لذا، كلما زرعنا أشجاراً أكثر، كان هواءنا أنظف وأبرد!",
            challengeUrl: "Challenges.html?challenge=photosynthesis-fun"
        }
    };

    /**
     * تفتح النافذة المنبثقة وتملأها ببيانات المقال.
     * @param {number} articleId - رقم تعريف المقال.
     */
    function openModal(articleId) {
        const article = articlesData[articleId];

        if (article) {
            modalTitle.textContent = article.title;
            modalImg.src = article.image;
            modalFullText.textContent = article.text;
            modalActionButton.href = article.challengeUrl;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // منع تمرير الصفحة الرئيسية
        }
    }

    /**
     * تغلق النافذة المنبثقة.
     */
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // السماح بتمرير الصفحة مرة أخرى
    }

    // إضافة مستمعي الأحداث على أزرار 'اقرأ المزيد'
    document.querySelectorAll('.btn-read-more').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const articleId = e.currentTarget.dataset.articleId;
            openModal(articleId);
        });
    });

    // إغلاق النموذج عند الضغط على زر الإغلاق (X)
    closeBtn.addEventListener('click', closeModal);

    // إغلاق النموذج عند الضغط خارج منطقة النموذج
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // ==========================================================
    // 2. FILTER Functionality (منطق الفلاتر)
    // ==========================================================

    const filterItems = document.querySelectorAll('.filter-item');
    const blogCards = document.querySelectorAll('.blog-card');
    const featuredArticle = document.getElementById('featured');

    filterItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const selectedFilter = e.currentTarget.dataset.filterName;

            // تحديث زر التصفية النشط
            filterItems.forEach(i => i.classList.remove('active'));
            e.currentTarget.classList.add('active');

            // تصفية المقالات
            blogCards.forEach(card => {
                const cardCategory = card.dataset.category;

                if (selectedFilter === 'all' || cardCategory === selectedFilter) {
                    card.style.display = 'flex'; // إظهار المقال
                } else {
                    card.style.display = 'none'; // إخفاء المقال
                }
            });

            // التعامل مع المقال المميز (Featured Article)
            const featuredCategory = featuredArticle.dataset.category;
            if (selectedFilter === 'all' || featuredCategory === selectedFilter) {
                featuredArticle.style.display = 'block';
            } else {
                featuredArticle.style.display = 'none';
            }
        });
    });

});