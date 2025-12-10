// ====== تهيئة التطبيق عند تحميل الصفحة ======
document.addEventListener('DOMContentLoaded', function() {
    console.log('موقع وصول جاهز للعمل!');
    
    // تشغيل جميع الوظائف
    initLoading();
    initMobileMenu();
    initScrollTop();
    initThemeToggle();
    initContactForm();
    initScrollEffects();
    updateFooterYear();
    addHoverEffects();
    initFloatingElements();
    addDynamicStyles();
    
    // تشغيل العدادات بعد تأخير بسيط لضمان تحميل الصفحة
    setTimeout(initCounters, 500);
});

// ====== 1. شريط التحميل ======
function initLoading() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    if (!loadingScreen) return;
    
    // إخفاء شريط التحميل بعد 2 ثانية
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        
        // إزالة شريط التحميل من الصفحة
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
    }, 2000);
}

// ====== 2. القائمة الجانبية للجوال ======
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenu = document.getElementById('closeMenu');
    
    if (!hamburger || !mobileMenu || !closeMenu) return;
    
    // فتح القائمة
    hamburger.addEventListener('click', function() {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.classList.add('active');
    });
    
    // إغلاق القائمة
    closeMenu.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
        hamburger.classList.remove('active');
    });
    
    // إغلاق القائمة عند النقر على رابط
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
            hamburger.classList.remove('active');
        });
    });
    
    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', function(event) {
        if (mobileMenu.classList.contains('active') && 
            !mobileMenu.contains(event.target) && 
            !hamburger.contains(event.target)) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
            hamburger.classList.remove('active');
        }
    });
}

// ====== 3. زر العودة للأعلى ======
function initScrollTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (!scrollTopBtn) return;
    
    // إظهار/إخفاء الزر عند التمرير
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    // التمرير للأعلى عند النقر
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ====== 4. تبديل السمة (النهاري/الليلي) ======
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    
    if (!themeToggle) return;
    
    // التحقق من السمة المحفوظة
    const savedTheme = localStorage.getItem('wosool-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    // تبديل السمة
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        
        // حفظ التفضيل
        if (document.body.classList.contains('dark-theme')) {
            localStorage.setItem('wosool-theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            localStorage.setItem('wosool-theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
}

// ====== 5. العدادات المتحركة ======
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    if (counters.length === 0) return;
    
    console.log('بدء العدادات المتحركة...');
    
    // إنشاء مراقب لعناصر الصفحة
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                console.log('بدأ عداد:', entry.target);
                startCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // مراقبة جميع العدادات
    counters.forEach(counter => {
        // تعيين القيمة الأولية كصفر
        counter.textContent = '0';
        observer.observe(counter);
    });
}

function startCounter(counter) {
    const target = parseInt(counter.getAttribute('data-count'));
    const duration = 2000; // 2 ثانية
    const increment = target / (duration / 16); // 60 إطار في الثانية
    
    let current = 0;
    const startTime = Date.now();
    
    const timer = setInterval(function() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // استخدام دالة توقيعية (ease-out) لتأثير أكثر سلاسة
        current = Math.floor(target * progress);
        
        counter.textContent = current;
        
        if (progress >= 1) {
            clearInterval(timer);
            counter.textContent = target; // التأكد من الوصول للقيمة النهائية
        }
    }, 16);
}

// ====== 6. نموذج الاتصال ======
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // منع إرسال النموذج الحقيقي
        
        // التحقق من صحة جميع الحقول
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            showNotification('يرجى ملء جميع الحقول المطلوبة بشكل صحيح', 'error');
            return;
        }
        
        // جمع بيانات النموذج
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // محاكاة إرسال النموذج
        simulateFormSubmission(contactForm, data);
    });
    
    // تحسين تجربة المستخدم
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        // التحقق أثناء الكتابة
        input.addEventListener('input', function() {
            validateField(this);
        });
        
        // التحقق عند الخروج من الحقل
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

function validateField(field) {
    // إزالة رسائل الخطأ السابقة
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
    
    field.classList.remove('error');
    
    let isValid = true;
    let errorMessage = '';
    
    // التحقق من الحقول المطلوبة
    if (field.hasAttribute('required') && !field.value.trim()) {
        isValid = false;
        errorMessage = 'هذا الحقل مطلوب';
    }
    
    // التحقق من البريد الإلكتروني
    if (field.type === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'يرجى إدخال بريد إلكتروني صحيح';
        }
    }
    
    // التحقق من رقم الهاتف
    if (field.type === 'tel' && field.value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]+$/;
        if (!phoneRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'يرجى إدخال رقم هاتف صحيح';
        }
    }
    
    // عرض رسالة الخطأ
    if (!isValid) {
        field.classList.add('error');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = errorMessage;
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '5px';
        
        field.parentNode.appendChild(errorDiv);
    }
    
    return isValid;
}

function simulateFormSubmission(form, data) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // عرض حالة التحميل
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
    submitBtn.disabled = true;
    
    // محاكاة تأخير الشبكة
    setTimeout(function() {
        // إظهار رسالة النجاح
        showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
        
        // إعادة تعيين النموذج
        form.reset();
        
        // استعادة الزر
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // تحويل المستخدم إلى أعلى الصفحة
        setTimeout(() => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }, 500);
    }, 1500);
}

function showNotification(message, type) {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: ${type === 'success' ? '#d4edda' : '#f8d7da'};
        color: ${type === 'success' ? '#155724' : '#721c24'};
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideDown 0.3s ease;
    `;
    
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="close-notification" style="margin-right: auto; background: none; border: none; cursor: pointer;">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // إضافة الإشعار للصفحة
    document.body.appendChild(notification);
    
    // إغلاق الإشعار
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.addEventListener('click', function() {
        notification.style.animation = 'slideUp 0.3s ease';
        setTimeout(function() {
            notification.remove();
        }, 300);
    });
    
    // إزالة الإشعار تلقائياً بعد 5 ثوان
    setTimeout(function() {
        if (document.body.contains(notification)) {
            notification.style.animation = 'slideUp 0.3s ease';
            setTimeout(function() {
                notification.remove();
            }, 300);
        }
    }, 5000);
    
    // إضافة أنماط الحركة إذا لم تكن موجودة
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideDown {
                from {
                    transform: translateX(-50%) translateY(-100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(-50%) translateY(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideUp {
                from {
                    transform: translateX(-50%) translateY(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(-50%) translateY(-100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ====== 7. تأثيرات التمرير ======
function initScrollEffects() {
    // تأثير الهيدر عند التمرير
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // تأثير الروابط النشطة
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    function updateActiveLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    
    // تأثير التمرير السلس للروابط
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // تأثير الظهور عند التمرير
    const revealElements = document.querySelectorAll('.service-card, .portfolio-item, .team-member');
    
    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        element.classList.add('hidden');
        revealObserver.observe(element);
    });
}

// ====== 8. تحديث السنة في الفوتر ======
function updateFooterYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = currentYear;
    }
}

// ====== 9. تأثيرات Hover للبطاقات ======
function addHoverEffects() {
    const cards = document.querySelectorAll('.service-card, .portfolio-item, .team-member');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });
}

// ====== 10. تهيئة العناصر العائمة ======
function initFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach((element, index) => {
        // إضافة تأخير لكل عنصر
        element.style.animationDelay = `${index * 0.2}s`;
        
        // تأثير عند التمرير فوق العنصر
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });
}

// ====== 11. إضافة أنماط CSS ديناميكية ======
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .hidden {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .reveal {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .notification {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 9999;
            animation: slideDown 0.3s ease;
        }
        
        @keyframes slideDown {
            from {
                transform: translateX(-50%) translateY(-100%);
                opacity: 0;
            }
            to {
                transform: translateX(-50%) translateY(0);
                opacity: 1;
            }
        }
        
        @keyframes slideUp {
            from {
                transform: translateX(-50%) translateY(0);
                opacity: 1;
            }
            to {
                transform: translateX(-50%) translateY(-100%);
                opacity: 0;
            }
        }
        
        .error {
            border-color: #e74c3c !important;
        }
        
        .error-message {
            color: #e74c3c !important;
            font-size: 0.875rem !important;
            margin-top: 5px !important;
        }
        
        .dark-theme {
            --primary-color: #4A6FA5;
            --secondary-color: #FF9E5E;
            --light-color: #2D3748;
            --dark-color: #1A202C;
            --white: #1A202C;
            --gray: #A0AEC0;
            --light-gray: #2D3748;
            --border-color: #4A5568;
        }
        
        .dark-theme body {
            background-color: #1A202C;
            color: #E2E8F0;
        }
        
        .dark-theme .header {
            background-color: rgba(45, 55, 72, 0.95);
        }
        
        .dark-theme .nav-link {
            color: #E2E8F0;
        }
        
        .dark-theme .hamburger span {
            background-color: #E2E8F0;
        }
        
        .dark-theme .service-card,
        .dark-theme .portfolio-item,
        .dark-theme .team-member,
        .dark-theme .contact-form {
            background-color: #2D3748;
            border-color: #4A5568;
            color: #E2E8F0;
        }
        
        .dark-theme .service-title,
        .dark-theme .portfolio-title,
        .dark-theme .member-name {
            color: #E2E8F0;
        }
        
        .dark-theme .service-description,
        .dark-theme .member-bio {
            color: #A0AEC0;
        }
        
        .dark-theme input,
        .dark-theme select,
        .dark-theme textarea {
            background-color: #2D3748;
            border-color: #4A5568;
            color: #E2E8F0;
        }
        
        .dark-theme .footer {
            background-color: #1A202C;
        }
        
        .dark-theme .footer-social-icons a {
            background-color: rgba(255, 255, 255, 0.2);
        }
        
        .dark-theme img {
            opacity: 0.9;
            transition: opacity 0.3s ease;
        }
        
        .dark-theme img:hover {
            opacity: 1;
        }
    `;
    
    document.head.appendChild(style);
}

// ====== 12. وظيفة إضافية: نسخ معلومات الاتصال ======
function initCopyToClipboard() {
    const contactItems = document.querySelectorAll('.detail-content p');
    
    contactItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.title = 'انقر للنسخ';
        
        item.addEventListener('click', function() {
            const textToCopy = this.textContent;
            
            navigator.clipboard.writeText(textToCopy).then(function() {
                showNotification('تم نسخ النص: ' + textToCopy, 'success');
            }).catch(function() {
                showNotification('حدث خطأ أثناء النسخ', 'error');
            });
        });
    });
}

// ====== اختبار العدادات يدوياً ======
// يمكنك تفعيل هذا الكود لاختبار العدادات دون الحاجة للتمرير
function testCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        counter.textContent = '0';
        setTimeout(() => {
            startCounter(counter);
        }, 100);
    });
}

// تفعيل اختبار العدادات (إزالة التعليق لتفعيله)
// setTimeout(testCounters, 1000);

// ====== رسالة ترحيبية في الكونسول ======
console.log(`
    🎉 موقع "وصول" جاهز للعمل!
    👨‍💻 المطور: وصول
    📅 التاريخ: ${new Date().toLocaleDateString('ar-SA')}
    🕒 الوقت: ${new Date().toLocaleTimeString('ar-SA')}
    
    🚀 مميزات الموقع:
    ✓ تصميم متجاوب مع جميع الأجهزة
    ✓ نظام ألوان (نهاري/ليلي)
    ✓ نماذج اتصال ذكية
    ✓ حركات وتأثيرات جذابة
    ✓ عدادات متحركة ✓ (معدل)
    ✓ قائمة جوال متحركة
    ✓ أيقونات تواصل اجتماعي متكاملة
    
    📱 منصات التواصل:
    ✓ Facebook بدلاً من Twitter
    ✓ أيقونات التواصل في الفوتر
    ✓ روابط مباشرة للتواصل
    
    🔢 العدادات المتحركة:
    ✓ مشروع ناجح: 0 → 150
    ✓ رضا عملاء: 0 → 98
    ✓ سنوات خبرة: 0 → 3
    
    💡 نصائح:
    - يمكنك تعديل الألوان في ملف style.css
    - يمكنك تغيير النصوص في ملف index.html
    - يمكنك إضافة صورك الخاصة
    
    📞 للدعم: +201126302493
    📧 البريد: hello@wosool.com
`);