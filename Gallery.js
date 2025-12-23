document.addEventListener('DOMContentLoaded', () => {

    const uploadForm = document.querySelector('.upload-form');
    const nameInput = document.getElementById('child-name');
    const descriptionInput = document.getElementById('child-description');
    const imageInput = document.getElementById('child-image');
    const feedbackMessage = document.getElementById('upload-feedback');
    const galleryGrid = document.getElementById('gallery-grid');
    const ecoBubble = document.getElementById('eco-bubble');


    // ==========================================================
    // 1. قاعدة بيانات وهمية للأعمال (Mock Data)
    // ==========================================================
    // ممكن تستخدم الـ LocalStorage هنا عشان تحفظ الأعمال اللي اترفعت لحد ما تعمل سيرفر

    const initialGalleryItems = [
        { name: "علي", description: "صنع لعبة من علب الكرتون القديمة.", imageSrc: "../img/old game.jpg" },
        { name: "مريم", description: "صورة رسمتها عن أهمية المية النظيفة.", imageSrc: "../img/drwing.webp" },
        { name: "فارس", description: "إعادة تدوير زجاجة بلاستيك لصنع مزهرية", imageSrc: "../img/floweeer.jpg" },
        { name: "نور", description: "زرعت بذرة في الحديقة وتابعتها أسبوعين.", imageSrc: "../img/nour.webp" },
    ];

    // ==========================================================
    // 2. وظيفة عرض الأعمال
    // ==========================================================

    function displayGalleryItem(item) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'gallery-item';

        // الـ Placeholder هيكون هو أيقونة لو مكانش فيه صورة حقيقية مرفوعة
        const imgSrc = item.imageSrc || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="gray" d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9.5 16.5v-7l5 3-5 4z"/></svg>';

        itemDiv.innerHTML = `
            <img class="gallery-img" src="${imgSrc}" alt="عمل البطل ${item.name}">
            <p class="child-name-display">البطل/ <strong>${item.name}</strong></p>
            <p class="child-description">${item.description}</p>
        `;
        // عشان يظهر الأحدث أولاً:
        galleryGrid.prepend(itemDiv);
    }

    // عرض الأعمال الأولية عند تحميل الصفحة
    initialGalleryItems.forEach(displayGalleryItem);

    // ==========================================================
    // 3. معالجة إرسال العمل
    // ==========================================================

    uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // **ملاحظة:** عملية رفع الملفات الحقيقية تتطلب سيرفر (Server-side code). 
        // هنا هنعمل محاكاة (Simulation) للعملية فقط.

        const childName = nameInput.value;
        const description = descriptionInput.value;
        const file = imageInput.files[0];

        if (!childName || !description || !file) {
            feedbackMessage.textContent = 'يا بطل، لازم تملأ كل الخانات وتختار صورة!';
            feedbackMessage.style.color = 'red';
            return;
        }

        // قراءة الملف كـ URL مؤقت لعرضه مباشرة
        const reader = new FileReader();
        reader.onload = (event) => {
            const newItem = {
                name: childName,
                description: description,
                // استخدام الـ URL المؤقت للصورة المعروضة
                imageSrc: event.target.result
            };

            // عرض العمل الجديد في المعرض
            displayGalleryItem(newItem);

            // تحديث الفقاعة ورسالة التأكيد
            ecoBubble.innerHTML = `<i class="ri-check-line"></i> برافو يا بطل! عمل ${childName} اتعرض خلاص!`;
            feedbackMessage.textContent = '✅ برافو! تم إرسال عملك بنجاح وعرضه في المعرض!';
            feedbackMessage.style.color = (--color - primary); // باللون الأخضر

            // مسح الحقول بعد الإرسال
            uploadForm.reset();
        };

        // قراءة الملف (سواء كان صورة أو فيديو)
        reader.readAsDataURL(file);
    });

    // ==========================================================
    // 4. رسائل الفقاعة الأولية
    // ==========================================================

    const initialMessages = [
        "يالا نشوف إبداعات الأبطال الجامدة!",
        "كل عمل بيئي هو قطعة فنية هنا!",
        "مين البطل اللي هينور المعرض بعمله الجاي؟"
    ];
    ecoBubble.innerHTML = `<i class="ri-heart-fill"></i> ${initialMessages[Math.floor(Math.random() * initialMessages.length)]}`;

});