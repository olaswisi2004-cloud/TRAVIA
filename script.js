
/* =========================
   تشغيل قائمة الموبايل في TRAVIA
========================= */

// الوصول إلى زر القائمة
const menuToggle = document.getElementById("menu-toggle");

// الوصول إلى قائمة الروابط
const mainNav = document.getElementById("main-nav");

// تنفيذ وظيفة عند الضغط على زر القائمة
menuToggle.addEventListener("click", function () {

    // فتح القائمة أو إغلاقها
    mainNav.classList.toggle("open");

});

/* =========================
   البحث الفوري عن الوجهات السياحية
========================= */

// الوصول إلى حقل البحث
const searchInput = document.getElementById("destination-search");

// الوصول إلى بطاقات الوجهات
const destinationItems = document.querySelectorAll(".destination-item");

// الوصول إلى رسالة عدم وجود نتائج
const noResults = document.getElementById("no-results");

// الوصول إلى زر عرض الكل
const showAllButton = document.getElementById("show-all");

// التأكد من وجود عناصر البحث في الصفحة
if (searchInput && destinationItems.length > 0) {

    // تنفيذ البحث عند الكتابة
    searchInput.addEventListener("input", function () {

        // الحصول على النص وتحويله إلى أحرف صغيرة
        const searchText = searchInput.value.trim().toLowerCase();

        // عدّاد البطاقات المطابقة
        let visibleCount = 0;

        // المرور على جميع بطاقات الوجهات
        destinationItems.forEach(function (item) {

            // قراءة أسماء الدول من البطاقة
            const countryName = item.dataset.country.toLowerCase();

            // فحص هل اسم الدولة يحتوي على النص المكتوب
            if (countryName.includes(searchText)) {

                // إظهار البطاقة المطابقة
                item.classList.remove("hidden");
                visibleCount++;

            } else {

                // إخفاء البطاقة غير المطابقة
                item.classList.add("hidden");
            }
        });

        // إظهار رسالة عند عدم وجود نتائج
        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }
    });
}


/* إعادة عرض جميع الوجهات عند الضغط على الزر */
if (showAllButton) {
    showAllButton.addEventListener("click", function () {

        // مسح نص البحث
        if (searchInput) {
            searchInput.value = "";
        }

        // إظهار جميع البطاقات
        destinationItems.forEach(function (item) {
            item.classList.remove("hidden");
        });

        // إخفاء رسالة عدم وجود نتائج
        if (noResults) {
            noResults.hidden = true;
        }

        // إخفاء علامة المسح
        if (clearSearchButton) {
            clearSearchButton.style.display = "none";
        }
    });
}

/* الوصول إلى زر مسح البحث */
const clearSearchButton = document.getElementById("clear-search");

/* إظهار علامة × عند كتابة نص */
if (searchInput && clearSearchButton) {

    searchInput.addEventListener("input", function () {
        clearSearchButton.style.display =
            searchInput.value.trim() ? "block" : "none";
    });

    // مسح النص عند الضغط على ×
    clearSearchButton.addEventListener("click", function () {
        searchInput.value = "";

        // تشغيل البحث من جديد لإظهار كل الوجهات
        searchInput.dispatchEvent(new Event("input"));

        searchInput.focus();
    });
}

/* =========================
   اختيار العرض تلقائيًا في صفحة الحجز
========================= */

// الوصول إلى قائمة اختيار العرض
const tripOffer = document.getElementById("trip-offer");

// قراءة رابط الصفحة الحالي
const bookingParams = new URLSearchParams(window.location.search);

// استخراج اسم العرض من الرابط
const selectedOffer = bookingParams.get("offer");

// التأكد من وجود قائمة العرض وقيمة صحيحة
if (tripOffer && selectedOffer) {

    // تحديد العرض الذي اختاره الزائر
    tripOffer.value = selectedOffer;
}

/* =========================
   التعامل مع نموذج الحجز
========================= */

// الوصول إلى نموذج الحجز
const bookingForm = document.getElementById("travel-booking-form");

// التأكد من وجود النموذج في الصفحة
if (bookingForm) {

    // تنفيذ الوظيفة عند إرسال النموذج
    bookingForm.addEventListener("submit", function (event) {

        // منع إعادة تحميل الصفحة
        event.preventDefault();

        // عرض رسالة نجاح تجريبية
        alert("تم استلام طلب الحجز بنجاح! شكراً لاختياركم TRAVIA ❤️");

        // إعادة ضبط حقول النموذج
        bookingForm.reset();

    });
}
/* =========================
   حركة العد التصاعدي لإحصائيات TRAVIA
========================= */

// الوصول إلى قسم الإحصائيات
const statsSection = document.getElementById("travia-stats");

// الوصول إلى جميع الأرقام
const counters = document.querySelectorAll(".counter");

// التأكد من وجود قسم الإحصائيات
if (statsSection && counters.length > 0) {

    // إنشاء مراقب لمعرفة متى يظهر القسم على الشاشة
    const statsObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            // تشغيل العد عندما يظهر القسم
            if (entry.isIntersecting) {

                counters.forEach(function (counter) {

                    // قراءة الرقم النهائي
                    const target = Number(counter.dataset.target);

                    // بداية العد من الصفر
                    let current = 0;

                    // سرعة زيادة الرقم
                    const increment = Math.ceil(target / 100);

                    // تنفيذ العد تدريجيًا
                    const timer = setInterval(function () {

                        current += increment;

                        // إيقاف العد عند الوصول للرقم المطلوب
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }

                        // عرض الرقم على الصفحة
                        counter.textContent = current.toLocaleString("en-US");

                    }, 20);

                });

                // إيقاف المراقبة بعد تشغيل الحركة مرة واحدة
                statsObserver.unobserve(statsSection);
            }

        });

    }, {
        threshold: 0.4
    });

    // بدء مراقبة قسم الإحصائيات
    statsObserver.observe(statsSection);
}
/* =========================
   التعامل مع نموذج التواصل
========================= */

// الوصول إلى نموذج التواصل
const contactForm = document.getElementById("contact-form");

// التأكد من وجود النموذج
if (contactForm) {

    // تنفيذ الكود عند إرسال الرسالة
    contactForm.addEventListener("submit", function (event) {

        // منع تحديث الصفحة
        event.preventDefault();

        // إظهار رسالة النجاح
        alert("تم إرسال رسالتك بنجاح! شكراً لتواصلك مع TRAVIA ❤️");

        // تفريغ حقول النموذج
        contactForm.reset();

    });
}