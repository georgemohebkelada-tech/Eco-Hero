// ===========================
// Mini Quiz JS for EcoHero
// ===========================

// أولاً، ناخد كل خيارات الاختبار
const options = document.querySelectorAll('.option');
const checkBtn = document.getElementById('check-answers');

// كل خيار لما يتضغط، نخلي اختيار واحد لكل سؤال
options.forEach(option => {
    option.addEventListener('click', function () {
        const parent = this.parentElement; // الـ <li> الذي يحتوي على السؤال
        const siblings = parent.querySelectorAll('.option');
        siblings.forEach(sib => sib.classList.remove('selected'));
        this.classList.add('selected');
    });
});

// عند الضغط على زر "تصحيح الاختبار"
checkBtn.addEventListener('click', function () {
    const questions = document.querySelectorAll('.learn-quiz li');

    questions.forEach(li => {
        const options = li.querySelectorAll('.option');
        options.forEach(opt => {
            opt.classList.remove('correct', 'wrong'); // إزالة أي تصنيفات سابقة

            // إذا هذا الخيار هو الصحيح
            if (opt.dataset.correct === 'true') {
                opt.classList.add('correct');
            }

            // إذا تم اختياره وكان خاطئ
            if (opt.classList.contains('selected') && opt.dataset.correct !== 'true') {
                opt.classList.add('wrong');
            }
        });
    });
});
