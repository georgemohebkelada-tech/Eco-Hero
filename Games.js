//
// ==========================================================
// == Games.js: لعبة "فرز البطل" الموحدة والمكتملة (بمنطق لعب بسيط) ==
// ==========================================================
//

document.addEventListener('DOMContentLoaded', () => {

    // عناصر DOM الأساسية للصفحة واللعبة
    const startButtons = document.querySelectorAll('.btn-start-game');
    const stopButtons = document.querySelectorAll('.btn-stop-game');
    const gameContainers = document.querySelectorAll('.active-game-container');
    const ecoBubble = document.getElementById('eco-bubble');

    // متغيرات حالة اللعبة
    let activeGameId = null;
    let activeTimer = null; // مؤقت تحديث العنصر
    let score = 0;
    let misses = 0;
    let currentItemType = null; // نوع العنصر الحالي الذي يجب فرزه

    // بيانات العناصر الممكنة (Type, Name, Color)
    const items = [
        { type: 'plastic', name: 'زجاجة بلاستيك 🥤', color: '#1565C0' },
        { type: 'plastic', name: 'كيس تسوق 🛍️', color: '#1565C0' },
        { type: 'paper', name: 'صحيفة ورقية 📰', color: '#FF6F00' },
        { type: 'paper', name: 'صندوق كرتون 📦', color: '#FF6F00' },
        { type: 'glass', name: 'زجاجة عصير 🧴', color: '#388E3C' },
        { type: 'glass', name: 'مرطبان زجاجي 🏺', color: '#388E3C' },
    ];

    // عناصر DOM الخاصة بواجهة اللعبة
    const scoreDisplay = document.getElementById('recycle-score');
    const missesDisplay = document.getElementById('recycle-misses');
    const itemDisplay = document.getElementById('current-item-display');
    const recyclingBoxes = document.querySelectorAll('#game-recycle .box');


    // ==========================================================
    // A. وظيفة تبديل واجهات الألعاب (المنطق الأساسي)
    // ==========================================================

    function switchGame(targetGameId) {
        // 1. إيقاف أي لعبة أو مؤقت سابق
        if (activeTimer) {
            endGame(false); // إيقاف اللعبة دون عرض تنبيه نهائي
        }

        // 2. إخفاء جميع الحاويات
        gameContainers.forEach(container => {
            container.style.display = 'none';
        });

        // 3. عرض حاوية اللعبة الهدف والبدء
        const targetContainer = document.getElementById(`game-${targetGameId}`);
        if (targetContainer) {
            targetContainer.style.display = 'block';
            activeGameId = targetGameId;
            initializeGame(targetGameId);
        }
    }

    // ==========================================================
    // B. معالجة نقرات "ابدأ اللعب" (btn-start-game)
    // ==========================================================

    startButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            const gameCard = button.closest('.game-card');
            if (gameCard) {
                const targetGameId = gameCard.getAttribute('data-game-id');
                switchGame(targetGameId);
                // التمرير لمشاهدة منطقة اللعب
                document.querySelector('.game-play-area').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ==========================================================
    // C. معالجة نقرات "إنهاء اللعب"
    // ==========================================================

    stopButtons.forEach(button => {
        button.addEventListener('click', () => {
            // إيقاف اللعبة وعرض النتيجة
            endGame(true);
            document.getElementById('game-recycle').style.display = 'none';
        });
    });

    // ==========================================================
    // D. منطق لعبة "فرز البطل" الفعلي
    // ==========================================================

    // وظيفة بدء اللعبة وتهيئة المتغيرات
    function initializeGame(gameId) {
        if (gameId === 'recycle') {
            score = 0;
            misses = 0;
            updateScoreDisplay();

            // إضافة مستمعات الحدث (لصناديق الفرز)
            recyclingBoxes.forEach(box => box.addEventListener('click', handleBoxClick));

            // بدء مؤقت ظهور العناصر
            generateNewItem(false); // أول عنصر لا يحتسب كنقطة مفقودة
            activeTimer = setInterval(generateNewItem, 2000); // عنصر جديد يظهر كل ثانيتين
        }
    }

    // تحديث شاشة النقاط والأخطاء
    function updateScoreDisplay() {
        scoreDisplay.textContent = score;
        missesDisplay.textContent = misses;
    }

    // توليد عنصر جديد
    function generateNewItem(checkMiss = true) {
        // 1. إذا كان هناك عنصر سابق ولم يتم فرزه، تعتبر نقطة مفقودة
        if (checkMiss && currentItemType !== null) {
            misses++;
            itemDisplay.textContent = '❌ فاتك عنصر! (نقطة مفقودة)';
            itemDisplay.style.backgroundColor = '#E53935';
            itemDisplay.style.color = 'white';

            // 2. إنهاء اللعبة إذا تجاوزت الأخطاء حداً معيناً
            if (misses >= 5) {
                endGame(true);
                document.getElementById('game-recycle').style.display = 'none';
                return;
            }
        }

        // 3. اختيار عنصر جديد عشوائياً
        const randomIndex = Math.floor(Math.random() * items.length);
        const newItem = items[randomIndex];

        currentItemType = newItem.type;
        itemDisplay.textContent = newItem.name;
        itemDisplay.style.backgroundColor = newItem.color;
        itemDisplay.style.color = 'white';

        updateScoreDisplay();
    }

    // وظيفة معالجة النقر على الصناديق
    function handleBoxClick(event) {
        if (currentItemType === null) return; // لا يوجد عنصر لفرزه حالياً (تم الفرز أو اللعبة متوقفة)

        const selectedType = event.currentTarget.getAttribute('data-type');

        if (selectedType === currentItemType) {
            // فرز صحيح (Success)
            score += 100;

            // وميض على الصندوق الصحيح
            event.currentTarget.classList.add('correct-click');
            setTimeout(() => {
                event.currentTarget.classList.remove('correct-click');
            }, 150);

            // رسالة نجاح لحظية
            itemDisplay.textContent = `✅ فرز صحيح! +100 نقطة`;
            itemDisplay.style.backgroundColor = '#4CAF50';

            // إعادة ضبط المؤقت لبدء عنصر جديد فوراً
            clearInterval(activeTimer);
            activeTimer = setInterval(generateNewItem, 2000);

            // لضمان عدم احتسابه كمفقود في الدورة التالية
            currentItemType = null;

        } else {
            // فرز خاطئ (Mistake)
            misses += 1;
            itemDisplay.textContent = `❌ خطأ! هذا ليس ${selectedType} (نقطة مفقودة)`;
            itemDisplay.style.backgroundColor = '#E53935';
        }

        updateScoreDisplay();
    }

    // وظيفة إنهاء اللعبة
    function endGame(showAlert = true) {
        if (activeTimer) {
            clearInterval(activeTimer);
            activeTimer = null;
        }
        currentItemType = null;

        // إزالة مستمعات الحدث
        recyclingBoxes.forEach(box => box.removeEventListener('click', handleBoxClick));

        itemDisplay.textContent = 'انتهت اللعبة! اضغط "ابدأ اللعب" من جديد.';
        itemDisplay.style.backgroundColor = '#FFD700';

        if (showAlert) {
            alert(`تحدي فرز البطل انتهى! سكورك النهائي: ${score}، الأخطاء: ${misses}.`);
        }
    }


    // ==========================================================
    // E. تفاعل شخصية EcoHero (تغيير النص عشوائياً)
    // ==========================================================

    const heroMessages = [
        'هل أنت مستعد لإنقاذ الكوكب بأعلى سكور؟ 💪',
        'تذكر: كل لعبة تعلمك شيئًا جديدًا عن البيئة! 🌱',
        'لنحقق نتائج رائعة اليوم! 🥇',
        'ماهي لعبتك البيئية المفضلة؟ 🤔',
        'ابدأ اللعب، وكن البطل البيئي! ✨'
    ];

    function displayRandomHeroMessage() {
        if (ecoBubble) {
            const randomIndex = Math.floor(Math.random() * heroMessages.length);
            ecoBubble.textContent = heroMessages[randomIndex];
        }
    }

    displayRandomHeroMessage();
});