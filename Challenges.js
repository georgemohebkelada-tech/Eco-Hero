document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================
    // 1. قاعدة بيانات التحديات (متفصلة بالمصري)
    // ==========================================================

    const allChallenges = [
        {
            id: "water-save",
            title: "تحدي توفير المية 💧",
            icon: "ri-drop-fill",
            image: "../img/save.jpg",
            // تفاصيل مقسمة
            instructions: [
                {
                    subtitle: "💪 مهمتك: تبقى بطل المية!",
                    text: "التحدي بتاعنا لمدة **أسبوع كامل**. لازم تاخد دش سريع، ميزيدش عن 5 دقايق بالكتير، ومتنساش تقفل الحنفية خالص وأنت بتغسل سنانك أو بتدعك المواعين. يالا ورينا شطارتك!"
                },
                {
                    subtitle: "🧠 إيه اللي هتطلعه مستفيد؟",
                    text: "هتعرف بالظبط إحنا بنضيع كام لتر مية في اليوم. وهتبقى خبير في الحفاظ على المورد ده، عشان المية سر الحياة. "
                },
                {
                    subtitle: "📸 وثّق إنجازك:",
                    text: "صوّر عداد المية في بيتك (قبل ما تبدأ التحدي وبعد ما تخلصه)، أو خد سيلفي وأنت بتغسل سنانك بكوباية مية صغيرة بس."
                }
            ],
        },
        {
            id: "zero-plastic",
            title: "تحدي مفيش بلاستيك خالص 🗑️",
            icon: "ri-delete-bin-5-fill",
            image: "../img/no plast.webp",
            instructions: [
                {
                    subtitle: "💪 مهمتك: نقول للبلاستيك لأ!",
                    text: "التحدي ده **يوم واحد بس**! لازم متستعملش ولا كيس بلاستيك، ولا إزازة مية بلاستيك، ولا شاليموه بلاستيك. استخدم الشنط القماش بتاعتك وإزازة المية اللي بتتغسل على طول."
                },
                {
                    subtitle: "🧠 إيه اللي هتطلعه مستفيد؟",
                    text: "هتفهم قد إيه البلاستيك ده بيضرّ البحر والسمك والسلاحف. " +
                        " وهتتعلم تلاقي بدائل حلوة وصديقة للبيئة في كل مكان."
                },
                {
                    subtitle: "📸 وثّق إنجازك:",
                    text: "صوّر يومك وهو نضيف خالص ومفيهوش أي حاجة بلاستيك! ممكن تصور الأدوات اللي استخدمتها كبديل."
                }
            ],
        },
        {
            id: "creative-recycle",
            title: "تحدي إعادة التدوير الجامدة 🎨",
            icon: "ri-recycle-fill",
            image: "../img/rere.jpg",
            instructions: [
                {
                    subtitle: "💪 مهمتك: حوّل الزبالة لكنز!",
                    text: "قدامك **إجازة نهاية الأسبوع** كلها! اختار 3 حاجات قديمة مش محتاجها (زي علبة كرتون، إزازة فاضية، ورق جرايد) واعمل بيها حاجة مفيدة أو لعبة جديدة. أهم حاجة متشتريش أي خامات جديدة خالص."
                },
                {
                    subtitle: "🧠 إيه اللي هتطلعه مستفيد؟",
                    text: "هتطلع كل إبداعك ومهاراتك اليدوية. وهتكتشف إزاي ممكن نقلل الزبالة اللي بتروح المقالب ونخلي كوكبنا أحسن. " + ""
                },
                {
                    subtitle: "📸 وثّق إنجازك:",
                    text: "ابعتلنا صورة للحاجة الجديدة اللي عملتها، واكتبلنا إيه هما الـ 3 حاجات اللي استخدمتهم في الأول."
                }
            ],
        }
    ];

    // ==========================================================
    // 2. عناصر الـ DOM
    // ==========================================================
    const startChallengeButtons = document.querySelectorAll('.start-challenge');
    const ecoBubble = document.getElementById('eco-bubble');

    // عناصر النافذة المنبثقة
    const modal = document.getElementById('challenge-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const acceptChallengeBtn = document.getElementById('accept-challenge-btn');
    const modalBody = modal.querySelector('.modal-body');
    const imagePlaceholder = document.getElementById('modal-image-placeholder');


    // ==========================================================
    // 3. وظيفة عرض التفاصيل في النافذة المنبثقة
    // ==========================================================
    function showChallengeDetails(challengeId) {
        const challenge = allChallenges.find(c => c.id === challengeId);
        if (!challenge) return;

        // حفظ عنصر الصورة لإعادة تعبئته
        const imagePlaceholderHTML = imagePlaceholder.outerHTML;

        // إفراغ الجسم وإعادة إضافة الصورة أولاً
        modalBody.innerHTML = imagePlaceholderHTML;

        // إعادة تحديد عنصر الصورة بعد إعادة بناء الـ innerHTML
        const currentImagePlaceholder = document.getElementById('modal-image-placeholder');

        // تعبئة العنوان والصورة
        document.getElementById('modal-title').textContent = challenge.title.split(' ')[0] + ' ' + challenge.title.split(' ')[1];
        currentImagePlaceholder.style.backgroundImage = `url('${challenge.image || '../img/modal-challenge-placeholder.jpg'}')`;

        // إضافة الأقسام المُقسَّمة ديناميكياً
        challenge.instructions.forEach(instruction => {
            const subtitleElement = document.createElement('h3');
            subtitleElement.className = 'modal-subtitle';
            subtitleElement.innerHTML = instruction.subtitle;

            const textElement = document.createElement('p');
            textElement.innerHTML = instruction.text;

            modalBody.appendChild(subtitleElement);
            modalBody.appendChild(textElement);
        });

        // إظهار النافذة
        modal.style.display = 'block';
        acceptChallengeBtn.setAttribute('data-current-challenge-id', challenge.id);

        // رسالة الفقاعة (بالمصري)
        ecoBubble.innerHTML = `<i class="ri-search-line"></i> بتستكشف تحدي ${challenge.title.split(' ')[0]}؟ يالا اختار!`;
    }

    // ==========================================================
    // 4. معالجة الأحداث
    // ==========================================================

    // عند الضغط على زر "انضم الآن" -> عرض النافذة
    startChallengeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const challengeId = e.target.closest('.challenge-item').getAttribute('data-challenge-id');
            showChallengeDetails(challengeId);
        });
    });

    // عند الضغط على زر الإغلاق (X) أو خارج النافذة
    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        ecoBubble.innerHTML = `<i class="ri-lightbulb-fill"></i> يالا نخلي الكوكب بتاعنا أحسن!`;
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
            ecoBubble.innerHTML = `<i class="ri-lightbulb-fill"></i> يالا نخلي الكوكب بتاعنا أحسن!`;
        }
    });

    // عند الضغط على زر "جاهز!" -> إغلاق وتأكيد بسيط
    acceptChallengeBtn.addEventListener('click', () => {
        const currentChallengeId = acceptChallengeBtn.getAttribute('data-current-challenge-id');
        const acceptedChallenge = allChallenges.find(c => c.id === currentChallengeId);

        // رسالة تأكيد بسيطة (بالمصري)
        alert(`برافو عليك! كده أنت قبلت تحدي "${acceptedChallenge.title.split(' ')[0]}". ابدأ دلوقتي ووريهم إنجازك!`);

        // تحديث الفقاعة والإغلاق
        ecoBubble.innerHTML = `<i class="ri-check-line"></i> تحدي ${acceptedChallenge.title.split(' ')[0]} بدأ! شدّ حيلك يا بطل!`;
        modal.style.display = 'none';
    });

    // إضافة تفاعل لبطاقات الخطوات (Instructions)
    const stepCards = document.querySelectorAll('.step-card');
    stepCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'scale(1.03)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'scale(1.0)';
        });
    });

    // تعيين رسالة عشوائية أولية للفقاعة عند تحميل الصفحة (بالمصري)
    const initialMessages = [
        "جاهز لتحدي بيئي جامد؟ يالا ننقذ الكوكب!",
        "اختار التحدي بتاعك، وابدأ مغامرة البطل الأخضر!",
    ];
    ecoBubble.innerHTML = `<i class="ri-fire-fill"></i> ${initialMessages[Math.floor(Math.random() * initialMessages.length)]}`;

});