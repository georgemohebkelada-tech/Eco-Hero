document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================
    // 1. قاعدة بيانات الأسئلة والألقاب
    // ==========================================================

    const quizData = [
        {
            question: "1. أي من المواد التالية يستغرق أطول وقت ليتحلل طبيعياً؟",
            options: ["قشر الموز", "الزجاج", "الورق المقوى"],
            correctAnswerIndex: 1, // الزجاج هو الجواب الصحيح
        },
        {
            question: "2. ما هي القاعدة الذهبية الثلاثية التي تساعد في حماية البيئة؟",
            options: ["اجمع، ارم، انس", "قلل، أعد الاستخدام، أعد التدوير", "اشتر، استهلك، تخلص"],
            correctAnswerIndex: 1, // قلل، أعد الاستخدام، أعد التدوير
        },
        {
            question: "3. عند إطفاء مصباح غرفة لا تحتاجها، فأنت توفر:",
            options: ["الماء", "الوقود الأحفوري", "الطاقة الكهربائية"],
            correctAnswerIndex: 2, // الطاقة الكهربائية
        },
        {
            question: "4. ما هو اللون المتعارف عليه لحاويات إعادة تدوير الورق والمقوى في معظم الدول؟",
            options: ["الأخضر", "الأزرق", "الأصفر"],
            correctAnswerIndex: 1, // الأزرق
        },
        {
            question: "5. ما هو أفضل بديل للأكياس البلاستيكية عند التسوق؟",
            options: ["أكياس ورقية للاستخدام مرة واحدة", "أكياس من القماش قابلة لإعادة الاستخدام", "علب كرتونية كبيرة"],
            correctAnswerIndex: 1, // أكياس القماش
        }
    ];

    const badges = [
        { score: 0, title: "المتعلم الجديد", message: "تحتاج إلى المزيد من التعلم! ابدأ بصفحة 'التعلم' قبل المحاولة مرة أخرى." },
        { score: 1, title: "المستكشف الواعد", message: "بداية جيدة! لديك بعض الأساسيات، استمر في الاستكشاف والتعمق في المعرفة البيئية." },
        { score: 2, title: "حارس البيئة", message: "أداء ممتاز! أنت تعرف كيفية حماية كوكبنا. ابدأ بتطبيق ما تعلمته في 'مختبر العمل'." },
        { score: 3, title: "البطل الأخضر", message: "مذهل! معرفتك البيئية قوية جداً. أنت بطل حقيقي، شارك علمك مع الآخرين!" },
        { score: 4, title: "المحافظ على الطبيعة", message: "قوة بيئية! أنت تعرف كيف تدير الموارد بشكل فعال. استمر في العمل الرائع!" },
        { score: 5, title: "قائد الكوكب", message: "لا يُصدق! أنت خبير بيئي بدرجة امتياز، لا تتردد في خوض 'التحديات البيئية' ومشاركة إنجازاتك." }
    ];

    // ==========================================================
    // 2. العناصر الأساسية في الصفحة
    // ==========================================================

    const quizQuestionsContainer = document.querySelector('.quiz-questions');
    const submitButton = document.querySelector('.submit-quiz');
    const feedbackTitle = document.querySelector('.feedback-title');
    const feedbackText = document.querySelector('.feedback-text');
    const feedbackSection = document.querySelector('.quiz-feedback');
    const ecoBubble = document.getElementById('eco-bubble');
    const ctaSection = document.querySelector('.cta-quiz');

    let userAnswers = {}; // لتخزين إجابات المستخدم (المفتاح هو رقم السؤال)
    let quizSubmitted = false;

    // إخفاء أقسام النتيجة والـ CTA في البداية
    feedbackSection.style.display = 'none';
    ctaSection.style.display = 'none';

    // ==========================================================
    // 3. وظيفة عرض الأسئلة ديناميكياً
    // ==========================================================

    function renderQuiz() {
        quizQuestionsContainer.innerHTML = ''; // تفريغ الحاوية

        quizData.forEach((q, qIndex) => {
            const li = document.createElement('li');
            li.className = 'quiz-question';
            li.setAttribute('data-question-id', qIndex);

            const questionText = document.createElement('p');
            questionText.className = 'question-text';
            questionText.textContent = q.question;
            li.appendChild(questionText);

            const optionsDiv = document.createElement('div');
            optionsDiv.className = 'options';

            q.options.forEach((optionText, optIndex) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                optionDiv.textContent = optionText;
                optionDiv.setAttribute('data-option-index', optIndex);

                // إضافة مستمع الحدث لاختيار الإجابة
                optionDiv.addEventListener('click', () => {
                    if (!quizSubmitted) {
                        handleOptionClick(qIndex, optionsDiv, optionDiv, optIndex);
                    }
                });
                optionsDiv.appendChild(optionDiv);
            });

            li.appendChild(optionsDiv);
            quizQuestionsContainer.appendChild(li);
        });
    }

    // ==========================================================
    // 4. وظيفة معالجة اختيار الإجابة
    // ==========================================================

    function handleOptionClick(qIndex, optionsContainer, selectedOption, selectedIndex) {
        // 1. إزالة كلاس 'selected' من جميع الخيارات في هذا السؤال
        optionsContainer.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
        });

        // 2. إضافة كلاس 'selected' للخانة التي تم الضغط عليها
        selectedOption.classList.add('selected');

        // 3. تخزين الإجابة
        userAnswers[qIndex] = selectedIndex;

        // تحديث رسالة فقاعة البطل (اختياري)
        ecoBubble.innerHTML = `<i class="ri-check-line"></i> تم اختيار الإجابة للسؤال رقم ${qIndex + 1}!`;
    }

    // ==========================================================
    // 5. وظيفة إرسال الاختبار وحساب النتيجة
    // ==========================================================

    submitButton.addEventListener('click', () => {
        if (quizSubmitted) return;

        if (Object.keys(userAnswers).length !== quizData.length) {
            alert("الرجاء الإجابة على جميع الأسئلة أولاً!");
            return;
        }

        let score = 0;
        quizSubmitted = true;

        // حساب النتيجة وتطبيق التنسيق
        quizData.forEach((q, qIndex) => {
            const questionElement = document.querySelector(`[data-question-id="${qIndex}"]`);
            const optionsElements = questionElement.querySelectorAll('.option');
            const userChoiceIndex = userAnswers[qIndex];

            // 1. إظهار الإجابة الصحيحة والخاطئة
            optionsElements.forEach((option, optIndex) => {
                option.classList.remove('selected');

                if (optIndex === q.correctAnswerIndex) {
                    option.style.backgroundColor = '#4CAF50'; // أخضر - صحيح
                    option.style.color = '#fff';
                    option.style.fontWeight = '900';
                    option.innerHTML += ' <i class="ri-check-circle-fill"></i>';
                } else if (optIndex === userChoiceIndex) {
                    option.style.backgroundColor = '#F44336'; // أحمر - خاطئ
                    option.style.color = '#fff';
                    option.innerHTML += ' <i class="ri-close-circle-fill"></i>';
                }

                // إلغاء وظيفة النقر على الخيارات بعد الإرسال
                option.style.pointerEvents = 'none';
            });

            // 2. احتساب النتيجة
            if (userChoiceIndex === q.correctAnswerIndex) {
                score++;
            }
        });

        // 3. عرض النتيجة واللقب
        displayResult(score);

        // إخفاء زر الإرسال
        submitButton.style.display = 'none';
    });

    // ==========================================================
    // 6. وظيفة عرض النتيجة واللقب
    // ==========================================================

    function displayResult(score) {
        // إيجاد اللقب المناسب بناءً على النتيجة
        const badge = badges.find(b => score === b.score);

        // تحديث قسم النتيجة والملاحظات
        feedbackTitle.textContent = `${badge.title} (${score} من ${quizData.length})`;
        feedbackText.textContent = `${badge.message}`;

        // عرض الأقسام المخفية
        feedbackSection.style.display = 'block';
        ctaSection.style.display = 'block';

        // الانتقال السلس إلى قسم النتيجة
        setTimeout(() => {
            feedbackSection.scrollIntoView({ behavior: 'smooth' });
        }, 500);

        // تحديث الفقاعة
        ecoBubble.innerHTML = `<i class="ri-trophy-fill"></i> تهانينا! أنت الآن ${badge.title}!`;
    }


    // ==========================================================
    // 7. تشغيل الاختبار عند تحميل الصفحة
    // ==========================================================
    renderQuiz();
});