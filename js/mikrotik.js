/**
 * MikroTik Manager Pro - Interactivity Script
 * Handles theme synchronization, tabs showcase, FAQ accordion, modals, and animations.
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. Theme Synchronization (Dark/Light mode)
    // -------------------------------------------------------------
    const htmlElement = document.documentElement;
    const themeToggleBtn = document.getElementById('mt-theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            applyTheme(newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    function applyTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        if (themeIcon) {
            if (theme === 'light') {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        }
    }

    // -------------------------------------------------------------
    // 2. Mobile Menu Navigation
    // -------------------------------------------------------------
    const mobileToggle = document.getElementById('mt-mobile-toggle');
    const navMenu = document.getElementById('mt-nav-menu');
    const navLinks = document.querySelectorAll('.mt-nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpened = navMenu.classList.toggle('active');
            mobileToggle.setAttribute('aria-expanded', isOpened ? 'true' : 'false');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.className = isOpened ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
                const icon = mobileToggle.querySelector('i');
                if (icon) icon.className = 'fa-solid fa-bars';
            });
        });
    }

    // -------------------------------------------------------------
    // 3. Interactive Showcase Tabs
    // -------------------------------------------------------------
    const tabButtons = document.querySelectorAll('.mt-tab-btn');
    const expTitle = document.getElementById('mt-exp-title');
    const expDesc = document.getElementById('mt-exp-desc');
    const expPoints = document.getElementById('mt-exp-points');
    const expImage = document.getElementById('mt-exp-image');

    const screenData = {
        main: {
            title: "لوحة التحكم ومراقبة الراوتر اللحظية",
            desc: "واجهة عصرية موحّدة تعرض موديل الراوتر وإصدار RouterOS ومؤشرات LED للمعالج والذاكرة والتخزين وقائمة المتصلين الآن في شاشة واحدة.",
            image: "img/mt-v37/01_dashboard.png",
            points: [
                "عرض موديل الراوتر ونسخة RouterOS ومدة التشغيل لحظياً",
                "مؤشرات LED واضحة لاستهلاك المعالج والذاكرة والتخزين",
                "قائمة المتصلين الآن مع اسم الجهاز ومدة الاتصال",
                "شريط علوي يعرض حالة الاتصال ورصيد الكروت المتبقي"
            ]
        },
        users: {
            title: "مستخدمو الهوت سبوت والبيانات المتبقية",
            desc: "اعرف من استخدم كرته وكم تبقّى له من البيانات مع شريط استهلاك واضح، اسم الجهاز المتصل، وتصفية سريعة حسب البروفايل أو البحث.",
            image: "img/mt-v37/02_users.png",
            points: [
                "عرض البيانات المتبقية والكلية لكل كرت بشريط نسبة فوري",
                "تمييز الكروت المتصلة والجديدة والمعطّلة بشارات ملونة واضحة",
                "إظهار اسم الجهاز المتصل بكل كرت ومدة الاتصال الحية",
                "بحث فوري وتصفية سلسة حسب البروفايل والحالة"
            ]
        },
        active: {
            title: "المتصلون الآن ومراقبة الجلسات",
            desc: "تابع جميع الأجهزة المتصلة حالياً بالشبكة مع عنوان IP وMAC، مدة الجلسة، استهلاك البيانات، وزر فصل فوري بنقرة واحدة.",
            image: "img/mt-v37/06_active_now.png",
            points: [
                "عرض اسم الجهاز وعنوان IP وMAC لكل مستخدم متصل",
                "متابعة مدة الجلسة (Uptime) وحجم الاستهلاك لحظياً",
                "فصل أي جلسة نشطة فوراً بضغطة زر واحدة",
                "بحث سريع داخل قائمة المستخدمين النشطين"
            ]
        },
        safety: {
            title: "فحص موارد الراوتر والتوليد الجماعي الآمن",
            desc: "حماية استباقية تفحص عدد الكروت الحالية وسقف الأمان قبل إنشاء حتى 1,000 كرت دفعة واحدة، مع اختيار النوع والطول وحد البيانات.",
            image: "img/mt-v37/03_bulk_generate.png",
            points: [
                "فحص فوري لعدد الكروت بالراوتر والحد الآمن والمتبقي للتوليد",
                "توليد حتى 1,000 كرت في المرة الواحدة بأرقام أو حروف أو مزيج",
                "تحديد عدد الخانات وحد البيانات الكلي والملف الشخصي بدقة",
                "خيار التوليد والطباعة المباشرة في خطوة واحدة"
            ]
        },
        cards: {
            title: "تجهيز وطباعة الكروت على ورق A4",
            desc: "أضف الكروت إلى قائمة الجاهزة للطباعة، اختر القالب المناسب، وحدد عدد الكروت في الصفحة من 10 إلى 65 كرتاً مع معاينة شبكة الصفحة.",
            image: "img/mt-v37/04_print.png",
            points: [
                "قائمة مخصصة للكروت الجاهزة للطباعة مع عدّاد مباشر",
                "اختيار عدد الكروت في الصفحة من 10 إلى 65 أو تخطيط مخصّص",
                "معاينة فورية لشبكة ورقة A4 قبل الطباعة أو التصدير PDF",
                "انتقال سريع لتعديل القالب أو فتح المصمم الحر"
            ]
        },
        designer: {
            title: "المصمم الحر للكروت",
            desc: "صمّم شكل الكرت كما تريد بتحريك العناصر وتغيير الألوان والأحجام والخطوط، مع عرض أبعاد الكرت الفعلية بالمليمتر وشبكة محاذاة دقيقة.",
            image: "img/mt-v37/05_card_designer.png",
            points: [
                "تحريك وإظهار أو إخفاء عناصر الكرت (الكود، المرور، QR، السعر)",
                "إضافة نصوص حرة مخصصة وتغيير الألوان والأحجام بدقة",
                "حساب تلقائي لحجم الكرت بالمليمتر حسب عدد الكروت في الصفحة",
                "شبكة محاذاة مرئية وحفظ القالب للاستخدام المتكرر"
            ]
        },
        reports: {
            title: "التقارير وأرشيف PDF والحذف التلقائي",
            desc: "تقرير شامل لتوزيع المستخدمين حسب البروفايل، أرشيف لكل دفعة PDF تم توليدها، ومفتاح للحذف التلقائي للكروت المعطّلة كل 12 ساعة.",
            image: "img/mt-v37/07_reports.png",
            points: [
                "إحصاءات فورية لإجمالي المستخدمين والنشطين والمعطّلين",
                "توزيع مرئي لعدد الكروت حسب كل ملف شخصي",
                "تشغيل الحذف التلقائي كل 12 ساعة أو الحذف اليدوي الفوري",
                "أرشيف منظم لجميع دفعات PDF مع المعاينة والمشاركة والحذف"
            ]
        },
        theme: {
            title: "دعم كامل للوضع الفاتح والداكن",
            desc: "تصميم موحّد مريح للعين في الوضعين الفاتح والداكن وباللغتين العربية والإنجليزية بنفس الوضوح والتباين عبر جميع الشاشات.",
            image: "img/mt-v37/08_light_dark.png",
            points: [
                "تباين لوني مدروس ومريح في الوضع الفاتح والداكن",
                "دعم أصلي كامل للغتين العربية (RTL) والإنجليزية (LTR)",
                "خطوط IBM Plex Sans Arabic و IBM Plex Mono المدمجة",
                "توحيد الأيقونات والبطاقات والأزرار في جميع شاشات التطبيق"
            ]
        }
    };

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const tabKey = btn.getAttribute('data-tab');
            const data = screenData[tabKey];

            if (data && expTitle && expDesc && expPoints && expImage) {
                expImage.style.opacity = '0';
                setTimeout(() => {
                    expTitle.textContent = data.title;
                    expDesc.textContent = data.desc;
                    expImage.src = data.image;
                    expImage.alt = data.title;

                    expPoints.innerHTML = '';
                    data.points.forEach(pt => {
                        const div = document.createElement('div');
                        div.className = 'mt-exp-check-item';
                        div.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${pt}</span>`;
                        expPoints.appendChild(div);
                    });

                    expImage.style.opacity = '1';
                }, 180);
            }
        });
    });

    // -------------------------------------------------------------
    // 4. Accessible FAQ Accordion
    // -------------------------------------------------------------
    const faqItems = document.querySelectorAll('.mt-faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.mt-faq-trigger');
        const content = item.querySelector('.mt-faq-content');

        if (trigger && content) {
            trigger.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                faqItems.forEach(other => {
                    if (other !== item && other.classList.contains('active')) {
                        other.classList.remove('active');
                        const otherContent = other.querySelector('.mt-faq-content');
                        const otherTrigger = other.querySelector('.mt-faq-trigger');
                        if (otherContent) otherContent.style.maxHeight = null;
                        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                    }
                });

                if (isActive) {
                    item.classList.remove('active');
                    content.style.maxHeight = null;
                    trigger.setAttribute('aria-expanded', 'false');
                } else {
                    item.classList.add('active');
                    content.style.maxHeight = content.scrollHeight + 'px';
                    trigger.setAttribute('aria-expanded', 'true');
                }
            });

            trigger.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    trigger.click();
                }
            });
        }
    });

    // -------------------------------------------------------------
    // 5. Scroll Animations (IntersectionObserver)
    // -------------------------------------------------------------
    if ('IntersectionObserver' in window) {
        const fadeElements = document.querySelectorAll('.mt-fade-in');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        fadeElements.forEach(el => observer.observe(el));

        // Active nav link highlight on scroll
        const sections = document.querySelectorAll('section[id]');
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        }, {
            threshold: 0.3
        });

        sections.forEach(s => navObserver.observe(s));
    }
});
