//
// ==========================================================
// == Tips-Habits.js: التحديث النهائي ليتضمن وظيفة مهام البطل اليومية ==
// ==========================================================
//

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================
    // 1. وظيفة النصيحة اليومية (Daily Tip)
    // ==========================================================

    const dailyTips = [
        { icon: 'ri-lightbulb-fill', text: 'أطفئ الأنوار عند خروجك من الغرفة، حتى لو لفترة قصيرة لتوفير الطاقة.' },
        { icon: 'ri-shopping-bag-fill', text: 'استخدم حقيبة تسوق قماشية قابلة لإعادة الاستخدام بدلاً من الأكياس البلاستيكية.' },
        { icon: 'ri-plant-fill', text: 'ازرع شتلة أو نباتاً في المنزل أو المدرسة لتنقية الهواء والمساهمة في بيئة أفضل.' },
        { icon: 'ri-water-flash-fill', text: 'أغلق الصنبور أثناء تنظيف الأسنان أو غسل الأطباق لتقليل هدر المياه.' },
        { icon: 'ri-bike-fill', text: 'استخدم وسائل النقل الصديقة للبيئة مثل المشي أو الدراجة للأماكن القريبة.' },
        { icon: 'ri-recycle-fill', text: 'افصل المهملات حسب نوعها (ورق، بلاستيك، زجاج) لتسهيل إعادة التدوير.' },
        { icon: 'ri-cup-fill', text: 'اطلب مشروبك في كوبك القابل لإعادة الاستخدام لتقليل نفايات الأكواب.' },
        { icon: 'ri-temperature-line', text: 'حافظ على درجة حرارة معتدلة في منزلك لتجنب الإفراط في استخدام التكييف أو التدفئة.' },
    ];

    let currentTipIndex = -1;
    const tipContainer = document.getElementById('daily-tip-container');
    const nextTipBtn = document.getElementById('next-tip-btn');

    function displayRandomTip() {
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * dailyTips.length);
        } while (newIndex === currentTipIndex);

        currentTipIndex = newIndex;
        const tip = dailyTips[currentTipIndex];

        tipContainer.innerHTML = `
            <p class="tip-text">
                <i class="${tip.icon} icon" style="margin-left: 10px; color: #FFD700;"></i> 
                ${tip.text}
            </p>
        `;
    }

    displayRandomTip();
    nextTipBtn.addEventListener('click', displayRandomTip);

    // ==========================================================
    // 2. وظيفة مهام البطل اليومية (Daily Tasks) - التحديث الجديد
    // ==========================================================

    const taskCards = document.querySelectorAll('.task-card');
    const DAILY_STORAGE_KEY = 'ecoHeroDailyTasks_';
    const TODAY_KEY = new Date().toDateString(); // يحفظ المهام لهذا اليوم فقط

    // تحميل حالة المهام لهذا اليوم
    function loadDailyTaskState() {
        const storedData = localStorage.getItem(DAILY_STORAGE_KEY + TODAY_KEY);
        // التحقق من صلاحية البيانات والحفاظ على المهام لليوم الحالي فقط
        return storedData ? JSON.parse(storedData) : {};
    }

    // حفظ حالة المهام لهذا اليوم
    function saveDailyTaskState(state) {
        localStorage.setItem(DAILY_STORAGE_KEY + TODAY_KEY, JSON.stringify(state));
    }

    // تهيئة المهام لليوم الحالي وتفعيل الأزرار
    function initializeDailyTasks() {
        let taskState = loadDailyTaskState();

        taskCards.forEach(card => {
            const taskId = card.getAttribute('data-task-id');
            const completeBtn = card.querySelector('.btn-task-complete');

            // 1. تحميل الحالة البصرية لليوم الحالي
            if (taskState[taskId]) {
                card.classList.add('completed');
                completeBtn.textContent = '✅ أنجزت اليوم!';
                completeBtn.style.pointerEvents = 'none'; // تعطيل الزر
            }

            // 2. مستمع الحدث للنقر على زر الإنجاز
            completeBtn.addEventListener('click', () => {

                // تسجيل المهمة كمنجزة
                card.classList.add('completed');
                completeBtn.textContent = '✅ أنجزت اليوم!';

                // تعطيل الزر بعد الضغط
                completeBtn.style.pointerEvents = 'none';

                // حفظ الحالة في الذاكرة المحلية لهذا اليوم
                taskState[taskId] = true;
                saveDailyTaskState(taskState);

                // يمكنك إضافة نافذة منبثقة بسيطة للتهنئة
                // alert(`تهانينا! لقد أنجزت مهمة "${card.querySelector('.task-title').textContent}" اليوم.`);
            });
        });
    }

    // تشغيل المهام اليومية
    initializeDailyTasks();

    // ==========================================================
    // 3. اختبار العادات التفاعلي (Habit Quiz) - (بقي كما هو)
    // ==========================================================

    const quizQuestions = document.querySelectorAll('.quiz-question');

    quizQuestions.forEach(question => {
        const options = question.querySelectorAll('.option');
        const feedbackBubble = question.querySelector('.quiz-feedback-bubble');

        options.forEach(option => {
            option.addEventListener('click', function () {
                if (question.classList.contains('answered')) return;

                question.classList.add('answered');
                const feedbackType = this.getAttribute('data-feedback');
                let feedbackText;

                feedbackBubble.style.display = 'block';

                if (feedbackType === 'good') {
                    this.classList.add('correct');
                    feedbackText = '🎉 إجابة صحيحة! أنت بطل بيئي حقيقي.';
                    feedbackBubble.style.backgroundColor = '#2ECC71';
                } else {
                    this.classList.add('incorrect');
                    feedbackText = '💡 حاول مرة أخرى. تذكر أن الهدف هو تقليل النفايات.';
                    feedbackBubble.style.backgroundColor = '#E74C3C';
                }

                feedbackBubble.textContent = feedbackText;

                if (feedbackType === 'bad') {
                    const correctOption = question.querySelector('.option[data-feedback="good"]');
                    if (correctOption) {
                        correctOption.classList.add('correct');
                    }
                }

                options.forEach(opt => opt.style.pointerEvents = 'none');
            });
        });
    });

});