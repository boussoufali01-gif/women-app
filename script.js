// ===================================
// Translations Object - النصوص متعددة اللغات
// ===================================
const translations = {
    ar: {
        selectLanguage: "اختر اللغة",
        heroTitle: "تتبع دورتك الشهرية وحملك",
        heroSubtitle: "تطبيق طبي احترافي لمتابعة صحتك",
        periodTitle: "تتبع الدورة الشهرية",
        lastPeriodLabel: "تاريخ آخر دورة شهرية:",
        cycleLengthLabel: "طول الدورة (أيام):",
        calculateBtn: "احسب",
        nextPeriodTitle: "الدورة القادمة:",
        ovulationTitle: "فترة الإباضة:",
        pregnancyTitle: "العد التنازلي للولادة",
        lmpLabel: "تاريخ أول يوم من آخر دورة (LMP):",
        dueDateTitle: "تاريخ الولادة المتوقع:",
        daysLabel: "أيام",
        weeksLabel: "أسابيع",
        progressLabel: "مرحلة الحمل",
        currentWeekLabel: "الأسبوع الحالي:",
        of40Weeks: "من 40",
        trimesterTitle: "مرحلة الحمل الحالية:",
        firstTrimester: "الثلث الأول (الأسابيع 1-12)",
        secondTrimester: "الثلث الثاني (الأسابيع 13-26)",
        thirdTrimester: "الثلث الثالث (الأسابيع 27-40)",
        aboutTitle: "حول التطبيق",
        aboutText: "تطبيق طبي احترافي لمتابعة الدورة الشهرية والحمل",
        contactTitle: "تواصل معنا",
        followUs: "تابعنا",
        rightsReserved: "جميع الحقوق محفوظة"
    },
    en: {
        selectLanguage: "Select Language",
        heroTitle: "Track Your Period & Pregnancy",
        heroSubtitle: "Professional Medical App for Your Health",
        periodTitle: "Period Tracker",
        lastPeriodLabel: "Last Period Date:",
        cycleLengthLabel: "Cycle Length (days):",
        calculateBtn: "Calculate",
        nextPeriodTitle: "Next Period:",
        ovulationTitle: "Ovulation Period:",
        pregnancyTitle: "Pregnancy Countdown",
        lmpLabel: "First Day of Last Period (LMP):",
        dueDateTitle: "Expected Due Date:",
        daysLabel: "Days",
        weeksLabel: "Weeks",
        progressLabel: "Pregnancy Progress",
        currentWeekLabel: "Current Week:",
        of40Weeks: "of 40",
        trimesterTitle: "Current Trimester:",
        firstTrimester: "First Trimester (Weeks 1-12)",
        secondTrimester: "Second Trimester (Weeks 13-26)",
        thirdTrimester: "Third Trimester (Weeks 27-40)",
        aboutTitle: "About",
        aboutText: "Professional medical app for period and pregnancy tracking",
        contactTitle: "Contact Us",
        followUs: "Follow Us",
        rightsReserved: "All Rights Reserved"
    },
    fr: {
        selectLanguage: "Choisir la langue",
        heroTitle: "Suivez vos Règles et Grossesse",
        heroSubtitle: "Application Médicale Professionnelle pour Votre Santé",
        periodTitle: "Suivi des Règles",
        lastPeriodLabel: "Date des dernières règles:",
        cycleLengthLabel: "Durée du cycle (jours):",
        calculateBtn: "Calculer",
        nextPeriodTitle: "Prochaines règles:",
        ovulationTitle: "Période d'ovulation:",
        pregnancyTitle: "Compte à Rebours de Grossesse",
        lmpLabel: "Premier jour des dernières règles (LMP):",
        dueDateTitle: "Date prévue d'accouchement:",
        daysLabel: "Jours",
        weeksLabel: "Semaines",
        progressLabel: "Progression de la grossesse",
        currentWeekLabel: "Semaine actuelle:",
        of40Weeks: "sur 40",
        trimesterTitle: "Trimestre actuel:",
        firstTrimester: "Premier trimestre (Semaines 1-12)",
        secondTrimester: "Deuxième trimestre (Semaines 13-26)",
        thirdTrimester: "Troisième trimestre (Semaines 27-40)",
        aboutTitle: "À propos",
        aboutText: "Application médicale professionnelle pour suivre les règles et la grossesse",
        contactTitle: "Contactez-nous",
        followUs: "Suivez-nous",
        rightsReserved: "Tous droits réservés"
    }
};

// ===================================
// Language Management - إدارة اللغات
// ===================================

// التحقق من وجود لغة محفوظة عند تحميل الصفحة
window.addEventListener('DOMContentLoaded', function() {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    
    if (savedLanguage) {
        // إذا كان هناك لغة محفوظة، استخدمها مباشرة
        applyLanguage(savedLanguage);
        document.getElementById('languageModal').style.display = 'none';
        document.getElementById('mainContent').style.display = 'block';
    } else {
        // إظهار نافذة اختيار اللغة
        document.getElementById('languageModal').style.display = 'flex';
    }
});

// دالة اختيار اللغة
function selectLanguage(lang) {
    localStorage.setItem('selectedLanguage', lang);
    applyLanguage(lang);
    
    // إخفاء نافذة اللغة وإظهار المحتوى الرئيسي
    document.getElementById('languageModal').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
}

// دالة تطبيق اللغة المختارة
function applyLanguage(lang) {
    const html = document.documentElement;
    
    // تعيين اتجاه النص (RTL للعربية، LTR للبقية)
    if (lang === 'ar') {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
    } else {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', lang);
    }
    
    // تحديث جميع النصوص في الصفحة
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // تحديث عرض اللغة الحالية في الزر
    const langDisplay = {
        ar: 'AR',
        en: 'EN',
        fr: 'FR'
    };
    document.getElementById('currentLang').textContent = langDisplay[lang];
}

// إظهار نافذة اختيار اللغة
function showLanguageModal() {
    document.getElementById('languageModal').style.display = 'flex';
}

// ===================================
// Period Calculator - حاسبة الدورة الشهرية
// ===================================

function calculatePeriod() {
    const lastPeriodDate = document.getElementById('lastPeriodDate').value;
    const cycleLength = parseInt(document.getElementById('cycleLength').value);
    
    // التحقق من إدخال التاريخ
    if (!lastPeriodDate) {
        alert(getCurrentTranslation('pleaseEnterDate') || 'Please enter the date');
        return;
    }
    
    // حساب التاريخ القادم للدورة
    const lastDate = new Date(lastPeriodDate);
    const nextPeriodDate = new Date(lastDate);
    nextPeriodDate.setDate(lastDate.getDate() + cycleLength);
    
    // حساب فترة الإباضة (عادة قبل 14 يوم من الدورة القادمة)
    const ovulationDate = new Date(nextPeriodDate);
    ovulationDate.setDate(nextPeriodDate.getDate() - 14);
    
    // عرض النتائج
    document.getElementById('nextPeriodDate').textContent = formatDate(nextPeriodDate);
    document.getElementById('ovulationDate').textContent = formatDate(ovulationDate);
    document.getElementById('periodResults').style.display = 'block';
    
    // تأثير الظهور
    document.getElementById('periodResults').style.animation = 'fadeIn 0.5s ease';
}

// ===================================
// Pregnancy Calculator - حاسبة الحمل والعد التنازلي
// ===================================

// متغير لتحديث العد التنازلي تلقائياً
let countdownInterval;

function calculatePregnancy() {
    const lmpDate = document.getElementById('lmpDate').value;
    
    // التحقق من إدخال التاريخ
    if (!lmpDate) {
        alert(getCurrentTranslation('pleaseEnterDate') || 'Please enter the date');
        return;
    }
    
    const lmp = new Date(lmpDate);
    const today = new Date();
    
    // حساب تاريخ الولادة المتوقع (280 يوم من تاريخ آخر دورة)
    const dueDate = new Date(lmp);
    dueDate.setDate(lmp.getDate() + 280);
    
    // حساب الأيام المتبقية
    const timeDiff = dueDate - today;
    const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    
    // حساب الأسابيع والأيام
    const weeksLeft = Math.floor(daysLeft / 7);
    const remainingDays = daysLeft % 7;
    
    // حساب الأسبوع الحالي من الحمل
    const totalDays = 280;
    const elapsedDays = totalDays - daysLeft;
    const currentWeek = Math.floor(elapsedDays / 7);
    
    // حساب نسبة التقدم
    const progressPercent = Math.min(100, Math.max(0, (elapsedDays / totalDays) * 100));
    
    // تحديد مرحلة الحمل (Trimester)
    let trimesterText;
    const lang = localStorage.getItem('selectedLanguage') || 'ar';
    
    if (currentWeek <= 12) {
        trimesterText = translations[lang].firstTrimester;
    } else if (currentWeek <= 26) {
        trimesterText = translations[lang].secondTrimester;
    } else {
        trimesterText = translations[lang].thirdTrimester;
    }
    
    // عرض النتائج
    document.getElementById('dueDate').textContent = formatDate(dueDate);
    document.getElementById('daysLeft').textContent = daysLeft > 0 ? daysLeft : 0;
    document.getElementById('weeksLeft').textContent = weeksLeft > 0 ? weeksLeft : 0;
    document.getElementById('currentWeek').textContent = currentWeek;
    document.getElementById('progressPercent').textContent = progressPercent.toFixed(1) + '%';
    document.getElementById('progressFill').style.width = progressPercent + '%';
    document.getElementById('trimesterName').textContent = trimesterText;
    
    // إظهار النتائج
    document.getElementById('pregnancyResults').style.display = 'block';
    document.getElementById('pregnancyResults').style.animation = 'fadeIn 0.5s ease';
    
    // تحديث العد التنازلي كل دقيقة
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }
    
    countdownInterval = setInterval(() => {
        updateCountdown(dueDate);
    }, 60000); // تحديث كل دقيقة
}

// دالة تحديث العد التنازلي
function updateCountdown(dueDate) {
    const today = new Date();
    const timeDiff = dueDate - today;
    const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    const weeksLeft = Math.floor(daysLeft / 7);
    
    if (daysLeft > 0) {
        document.getElementById('daysLeft').textContent = daysLeft;
        document.getElementById('weeksLeft').textContent = weeksLeft;
    } else {
        // إذا انتهى الوقت
        clearInterval(countdownInterval);
        document.getElementById('daysLeft').textContent = '0';
        document.getElementById('weeksLeft').textContent = '0';
    }
}

// ===================================
// Helper Functions - دوال مساعدة
// ===================================

// دالة تنسيق التاريخ
function formatDate(date) {
    const lang = localStorage.getItem('selectedLanguage') || 'ar';
    
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    
    // تحديد اللغة المناسبة للتنسيق
    const locale = {
        ar: 'ar-DZ',
        en: 'en-US',
        fr: 'fr-FR'
    };
    
    return date.toLocaleDateString(locale[lang], options);
}

// دالة الحصول على الترجمة الحالية
function getCurrentTranslation(key) {
    const lang = localStorage.getItem('selectedLanguage') || 'ar';
    return translations[lang][key];
}

// ===================================
// Additional Features - مميزات إضافية
// ===================================

// تأثير سلس عند التمرير
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// إضافة تأثير عند إدخال التاريخ
document.querySelectorAll('.input-field').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
});

// تحديث السنة في الفوتر تلقائياً
document.addEventListener('DOMContentLoaded', function() {
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace('2024', currentYear);
    }
});

// Console message للمطورين
console.log('%c👨‍⚕️ Dr. Mg - Period & Pregnancy Tracker', 'color: #ff6b35; font-size: 20px; font-weight: bold;');
console.log('%cDeveloped with ❤️ for women\'s health', 'color: #4ecdc4; font-size: 14px;');
console.log('%cVisit us: https://www.facebook.com/profile.php?id=61575354886681', 'color: #ff6b35; font-size: 12px;');