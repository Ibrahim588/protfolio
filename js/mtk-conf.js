/**
 * MTK-CONF (MikroTik Auto Configurator — Hima Tech)
 * Interactive Controller: Bilingual AR/EN, Theme Sync, 16-Stage Filter,
 * Live Material 3 Screen Mockups, FAQ Accordion, and Scroll Animations.
 */

document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;

    // =========================================================================
    // 1. Bilingual Dictionary (AR / EN)
    // =========================================================================
    const i18n = {
        ar: {
            promo_bar: 'إصدار v2.3.3 — الآن مع المراجعة الذكية قبل التنفيذ (Smart Idempotent Engine)، مدير صفحات الهوتسبوت بـ SFTP/FTP، ودعم RouterOS 6 & 7 بدون إنترنت!',
            nav_home: 'الرئيسية',
            nav_features: 'المميزات',
            nav_engine: 'محرك التنفيذ',
            nav_wizard: 'المعالج (16 مرحلة)',
            nav_screens: 'شاشات النظام',
            nav_tech: 'التقنيات',
            nav_faq: 'الأسئلة الشائعة',
            nav_cta: 'طلب التطبيق',
            hero_badge: 'تطبيق Flutter أصيل (Android & Windows) • يعمل 100% بدون إنترنت',
            hero_title_1: 'إعداد وتجهيز راوترات المايكروتك تلقائياً مع',
            hero_subtitle: 'أداة Hima Tech الاحترافية لبرمجة وتأمين راوترات RouterOS في دقائق بضغطة زر',
            hero_desc: 'وداعاً للأخطاء اليدوية في WinBox وإعدادات السكربتات المعقدة! تطبيق MTK-CONF يتصل مباشرة بالراوتر عبر بروتوكول RouterOS Binary API المحلي (TCP 8728 / TLS 8729)، يكتشف المنافذ والعتاد ديناميكياً، يأخذ نسخة احتياطية موثّقة، وينفّذ 16 مرحلة إعداد وتأمين متكاملة تشمل الهوتسبوت وصفحة الدخول و WireGuard VPN عن بُعد.',
            btn_explore_wizard: 'استعرض مراحل الإعداد الـ 16',
            btn_request_app: 'اطلب نسختك عبر واتساب',
            btn_back_portfolio: 'العودة لمعرض الأعمال',
            stat_stages: 'مرحلة إعداد موثّقة',
            stat_phases: 'مراحل فحص لكل أمر',
            stat_offline: 'عمل محلي أوفلاين',
            stat_ros: 'دعم RouterOS 6 و 7',

            feat_kicker: 'القدرات الهندسية الأساسية',
            feat_title: 'لماذا يعتمد مهندسو الشبكات على MTK-CONF؟',
            feat_desc: 'صُمم التطبيق بهندسة نظيفة (Clean Architecture) ليعمل مباشرة على الشبكة المحلية (LAN) دون الحاجة لأي خادم خارجي أو اتصال بالإنترنت أثناء تهيئة الراوتر.',

            f1_title: 'بروتوكول RouterOS الثنائي الأصيل + MNDP',
            f1_desc: 'عميل ثنائي حقيقي (Binary API) مبني مباشرة بـ dart:io عبر منفذ 8728 و TLS 8729، يدعم تسجيل الدخول الحديث (post-6.43) والتقليدي (MD5 Challenge)، مع اكتشاف فوري للراوترات بالشبكة عبر MNDP.',
            f2_title: 'اكتشاف ديناميكي للعتاد والمنافذ',
            f2_desc: 'لا توجد افتراضات ثابتة لعدد المنافذ! يقرأ التطبيق الموديل، المعالج، الذاكرة، إصدار RouterOS، وضع الجهاز، وجميع منافذ Ethernet الفعلية، ويكيف الإعدادات تلقائياً بين RouterOS 6 و 7.',
            f3_title: 'التحقق الذكي والمقارنة قبل التنفيذ',
            f3_desc: 'محرك Smart Idempotent Engine يفحص الإعدادات الفعلية للراوتر ويقارنها بالمطلوب في جدول حي من 5 حالات، ثم ينفّذ فقط العناصر الناقصة أو المختلفة دون تكرار أو حذف إعدادات العميل.',
            f4_title: 'مدير صفحات الهوتسبوت المتكامل',
            f4_desc: 'خصّص اسم الشبكة، الشعار، الألوان، فئات الكروت، ونقاط البيع مع معاينة حية للهاتف والكمبيوتر، ورفع تلقائي للراوتر عبر SFTP/FTP مع اختبار 10 نقاط وميزة التراجع الآمن (Rollback).',
            f5_title: 'تراخيص أوفلاين مشفّرة بتوقيع Ed25519',
            f5_desc: 'نظام جلسات آمن (60 دقيقة افتراضياً) يتحقق محلياً من أكواد HIMA1 الموقّعة بالمفتاح العام فقط دون أي خادم، مع حماية ضد تلاعب الساعة وإعادة استخدام الكود، وأداة HTML مستقلة لتوليد الأكواد.',
            f6_title: 'وصول عن بُعد WireGuard VPN و IP Cloud',
            f6_desc: 'تفعيل تلقائي لخدمة MikroTik IP Cloud DDNS مع جدولة التحديث الدوري، وتهيئة Back To Home (WireGuard VPN) مع توليد رمز QR جاهز للمسح والاتصال بالراوتر من أي مكان في العالم.',

            engine_kicker: 'دقة هندسية بلا أخطاء',
            engine_title: 'محرك التنفيذ المركزي ذو الـ 6 مراحل',
            engine_desc: 'كل تعديل يُرسل إلى الراوتر يمر تلقائياً بدورة تحقق صارمة من 6 خطوات لضمان السلامة وعدم تلف الإعدادات أو تسريب كلمات المرور.',
            p1_title: '1. فحص الشروط المسبقة',
            p1_desc: 'التأكد من جاهزية الواجهات وإصدار RouterOS وصلاحيات التنفيذ قبل الإرسال.',
            p2_title: '2. منع التكرار',
            p2_desc: 'التحقق من وجود العنصر مسبقاً لتفادي تعارض القواعد أو تضاعف البروفايلات.',
            p3_title: '3. التنفيذ المباشر',
            p3_desc: 'إرسال أوامر Binary API المضبوطة مع مهلة زمنية وإعادة محاولة ذكية.',
            p4_title: '4. إعادة القراءة',
            p4_desc: 'قراءة الإعداد الفعلي مباشرة من ذاكرة الراوتر بعد التنفيذ للتحقق الميداني.',
            p5_title: '5. مطابقة الصحة',
            p5_desc: 'مقارنة القيمة المقروءة مع القيمة المطلوبة وتصنيف الحالة بدقة.',
            p6_title: '6. سجل SQLite مُعقَّم',
            p6_desc: 'توثيق كل عملية في قاعدة SQLite محلية مع إخفاء تام لكلمات المرور ومفاتيح VPN.',

            wiz_kicker: 'سير العمل الآلي الشامل',
            wiz_title: 'معالج الإعداد الموثّق من 16 مرحلة متكاملة',
            wiz_desc: 'تغطية شاملة تبدأ من اكتشاف الراوتر والنسخ الاحتياطي وتنتهي بالهوتسبوت والجدار الناري والوصول عن بُعد والتقرير النهائي.',
            wf_all: 'جميع المراحل (16)',
            wf_prep: 'الاتصال والتهيئة (1–4)',
            wf_net: 'الشبكة والهوتسبوت (5–11)',
            wf_sec: 'الحماية و WAN و VPN (12–16)',

            s1_t: 'الاتصال بالراوتر واكتشاف MNDP',
            s1_d: 'اتصال مباشر عبر TCP 8728 أو TLS 8729 مع اكتشاف تلقائي للراوترات على الشبكة المحلية.',
            s2_t: 'فحص مواصفات العتاد والمنافذ',
            s2_d: 'قراءة الموديل، الرقم التسلسلي، المعمارية، CPU/RAM، وقائمة منافذ Ethernet الفعلية.',
            s3_t: 'النسخ الاحتياطي وتهيئة الإعداد',
            s3_d: 'تصدير .backup و .rsc، كشف التعارضات، والاختيار بين التعديل الآمن أو التصفير النظيف.',
            s4_t: 'وضع الجهاز المتقدم (Device Mode)',
            s4_d: 'تفعيل وضع advanced مع إيقاف مؤقت للتأكيد الفيزيائي وإعادة الاتصال والتحقق تلقائياً.',
            s5_t: 'الساعة والمنطقة الزمنية و NTP',
            s5_d: 'ضبط المنطقة الزمنية (Africa/Khartoum) وتفعيل خوادم NTP المتوافقة مع RouterOS 7.',
            s6_t: 'إعداد DNS وحماية WAN DNS',
            s6_d: 'ضبط خوادم DNS (1.1.1.1 / 8.8.8.8) وحجم الكاش وحظر استعلامات DNS القادمة من WAN.',
            s7_t: 'الجسر الذكي bridge-local',
            s7_d: 'إنشاء الجسر وضم جميع منافذ الشبكة المحلية تلقائياً باستثناء منفذ الإنترنت WAN.',
            s8_t: 'بوابة الهوتسبوت ونطاق IP Pool',
            s8_d: 'تعيين بوابة الهوتسبوت (10.0.0.1/24) ونطاق توزيع العناوين hs-pool القابل للتخصيص.',
            s9_t: 'سيرفر وبروفايل الهوتسبوت',
            s9_d: 'تهيئة hotspot1 و hsprof1 بأعلى معايير الأمان مع تعطيل تسجيل الدخول بالماك و Trial.',
            s10_t: 'بروفايلات المستخدمين وحسابات النظام',
            s10_d: 'فصل حسابات الهوتسبوت عن حسابات النظام (user & Hima) بأقل صلاحيات مع اختبار الدخول.',
            s11_t: 'سكربتات انتهاء الصلاحية',
            s11_d: 'حقن سكربتات check-user-expiration و on-login المدققة لـ RouterOS 7 وجدولتها تلقائياً.',
            s12_t: 'الجدار الناري والـ NAT و TTL',
            s12_d: 'قواعد Masquerade وحماية الراوتر، مع معاينة اختيارية لقاعدة TTL Mangle وتنظيف المستضيفين.',
            s13_t: 'تهيئة منفذ الإنترنت (WAN)',
            s13_d: 'دعم مرن لربط الإنترنت عبر DHCP Client التلقائي أو عنوان Static IP وبوابة مخصصة.',
            s14_t: 'تفعيل MikroTik IP Cloud DDNS',
            s14_d: 'تفعيل النطاق السحابي للراوتر وجدولة سكربت cloud_force_update كل 15 دقيقة تلقائياً.',
            s15_t: 'الوصول عن بُعد Back To Home VPN',
            s15_d: 'تفعيل WireGuard Remote Access وتوليد رمز QR فوري للاتصال الآمن بالراوتر من هاتفك.',
            s16_t: 'التحقق النهائي وتقرير التنفيذ',
            s16_d: 'اختبار شامل للنتائج، حفظ نقطة استعادة SQLite، وعرض تقرير نهائي موثّق بكل مرحلة.',

            scr_kicker: 'جولة تفاعلية داخل التطبيق',
            scr_title: 'استكشف الشاشات الرئيسية في MTK-CONF',
            scr_desc: 'واجهات Material 3 عصرية بهوية Hima Tech الداكنة (Dark Navy & Cyan) متجاوبة بالكامل بين الهواتف وأجهزة Windows.',
            tab_smart: 'التحقق الذكي',
            tab_hotspot: 'صفحة الهوتسبوت',
            tab_wizard: 'مراقب التنفيذ',
            tab_vpn: 'WireGuard & DDNS',
            tab_license: 'الترخيص الأوفلاين',

            tech_kicker: 'البنية التقنية والأمان',
            tech_title: 'مبني بأحدث تقنيات Flutter و Clean Architecture',
            tech_desc: 'اختيار دقيق للحزم والبروتوكولات لضمان أعلى استقرار وأداء وأمان على أنظمة Android و Windows.',
            t1_t: 'Flutter & Material 3',
            t1_d: 'تطبيق واحد عالي الأداء لنظامي Android و Windows بواجهة Hima Tech ودعم كامل لـ AR RTL و EN LTR.',
            t2_t: 'Riverpod 3 & GoRouter',
            t2_d: 'إدارة حالة تفاعلية دقيقة وتنقل منظم عبر جميع شاشات المعالج والمراقبة والتقارير.',
            t3_t: 'RouterOS Binary API',
            t3_d: 'تطبيق أصيل لبروتوكول المايكروتك (Variable-Length Framing & Streaming Decoder) عبر TCP/TLS.',
            t4_t: 'SFTP / FTP عبر dartssh2',
            t4_d: 'نقل آمن وموثّق لملفات قوالب صفحات الدخول إلى الراوتر مع التحقق والمقارنة والتراجع.',
            t5_t: 'تشفير Ed25519 أوفلاين',
            t5_d: 'توقيع رقمي غير متماثل عبر حزمة cryptography مع إبقاء المفتاح الخاص خارج التطبيق تماماً.',
            t6_t: 'SQLite FFI & Secure Storage',
            t6_d: 'تخزين محلي لسجلات التدقيق ونقاط الاستعادة مع تشفير بيانات الاتصال الحساسة في الجهاز.',
            t7_t: 'Log Sanitizer لحماية الأسرار',
            t7_d: 'تنقية تلقائية تمنع كتابة كلمات مرور الراوتر أو مفاتيح WireGuard الخاصة في أي سجل.',
            t8_t: 'مولد QR & استعراض مباشر',
            t8_d: 'إنشاء رموز QR لملفات WireGuard VPN ومعاينة تفاعلية حية لصفحات الهوتسبوت قبل رفعها.',

            faq_kicker: 'إجابات سريعة',
            faq_title: 'الأسئلة الشائعة حول MTK-CONF',
            q1: '1. هل يحتاج التطبيق إلى اتصال بالإنترنت أثناء برمجة وإعداد راوتر المايكروتك؟',
            a1: 'لا، التطبيق مصمم بمعمارية Offline-First ويعمل بنسبة 100% محلياً عبر شبكة الـ LAN المباشرة مع الراوتر دون الحاجة لإنترنت أو Firebase أو أي خادم خارجي. كما أن تفعيل التراخيص يتم أوفلاين عبر التوقيع الرقمي Ed25519.',
            q2: '2. هل يدعم التطبيق كلاً من RouterOS 6 و RouterOS 7؟',
            a2: 'نعم، يكتشف التطبيق إصدار RouterOS تلقائياً فور الاتصال، ويدعم بروتوكول تسجيل الدخول الحديث (بعد 6.43) والتقليدي (MD5)، ويكيف السكربتات والأوامر حسب الإصدار، مع توضيح أي ميزة غير مدعومة (مثل Back To Home في الإصدارات القديمة) بحالة Not Supported بشكل واضح.',
            q3: '3. ماذا يحدث إذا كان الراوتر مُعدّاً مسبقاً؟ هل سيمسح إعدادات العميل؟',
            a3: 'الوضع الافتراضي في التطبيق هو «التعديل الآمن» (Safe Modification) المدعوم بمحرك التحقق الذكي (Smart Idempotent Engine)، حيث يأخذ نسخة احتياطية .backup و .rsc أولاً، ثم يقرأ الإعدادات الحالية ويطبّق فقط العناصر الناقصة أو غير المتطابقة دون حذف إعدادات العميل غير المرتبطة. كما يتوفر خيار «التصفير النظيف» (Clean Configuration) بعد تأكيد صريح من المهندس.',
            q4: '4. ما الفرق بين MTK-CONF وتطبيق MikroTik Manager Pro؟',
            a4: 'تطبيق MTK-CONF متخصص في التهيئة والإعداد الهندسي الكامل للراوتر من الصفر أو تدقيق إعداداته (16 مرحلة، جدار ناري، جسر، هوتسبوت، سكربتات، صفحة دخول، و WireGuard VPN)، بينما MikroTik Manager Pro متخصص في الإدارة اليومية بعد التجهيز (توليد وطباعة كروت PDF بالجملة، متابعة المبيعات والمستخدمين النشطين، وتحديد السرعات). التطبيقان يكملان بعضهما البعض.',
            q5: '5. كيف يعمل مدير صفحات الهوتسبوت داخل التطبيق؟',
            a5: 'يتيح لك اختيار قالب صفحة دخول كامل، وتخصيص اسم الشبكة، الشعار، الألوان، أرقام الدعم، باقات الكروت ونقاط البيع، ثم معاينتها حياً بمقاس الهاتف والكمبيوتر قبل رفعها آلياً للراوتر عبر SFTP/FTP مع اختبار 10 نقاط وميزة التراجع السريع للنسخة السابقة.',
            q6: '6. على أي أنظمة تشغيل يعمل تطبيق MTK-CONF؟',
            a6: 'يعمل التطبيق بنسخة أصلية (Native) على كل من هواتف وأجهزة Android (ملف APK) وأجهزة الحاسوب بنظام Windows، مع واجهة متجاوبة بالكامل تدعم اللغتين العربية والإنجليزية والوضعين الليلي والنهاري.',

            cta_title: 'هل تريد تجربة أو اقتناء تطبيق MTK-CONF لشبكتك أو فريقك الهندسي؟',
            cta_desc: 'تواصل معي مباشرة للحصول على نسخة Android أو Windows، أو لتخصيص إعدادات وسكربتات خاصة بشبكتك.',
            cta_wa: 'تواصل عبر واتساب',
            cta_mail: 'راسلني بريدياً',
            cta_other: 'استعرض MikroTik Manager Pro',

            footer_about: 'أداة Hima Tech الاحترافية للتهيئة والإعداد الآلي الموثّق لراوترات MikroTik RouterOS (6 & 7) عبر Binary API المحلي، مع التحقق الذكي ومدير صفحات الهوتسبوت و WireGuard VPN.',
            footer_sec_title: 'أقسام الصفحة',
            footer_links_title: 'مشاريع أخرى',
            footer_proj_mt: 'MikroTik Manager Pro',
            footer_proj_hs: 'قوالب صفحات الهوتسبوت',
            footer_proj_web: 'معرض مواقع الويب',
            footer_proj_home: 'الصفحة الرئيسية للمعرض',
            footer_copy: '© 2026 إبراهيم عبدالقادر (Hima Tech) — جميع الحقوق محفوظة.'
        },
        en: {
            promo_bar: 'v2.3.3 — Now featuring Smart Pre-Execution Verification (Idempotent Engine), SFTP/FTP Hotspot Page Manager, and 100% Offline RouterOS 6 & 7 Provisioning!',
            nav_home: 'Home',
            nav_features: 'Features',
            nav_engine: 'Engine',
            nav_wizard: '16-Stage Wizard',
            nav_screens: 'Screens',
            nav_tech: 'Tech Stack',
            nav_faq: 'FAQ',
            nav_cta: 'Request App',
            hero_badge: 'Native Flutter App (Android & Windows) • 100% Offline-First',
            hero_title_1: 'Automated & Verified MikroTik Provisioning with',
            hero_subtitle: 'Hima Tech’s Professional RouterOS Initial Configuration & Audit Suite',
            hero_desc: 'Eliminate error-prone manual WinBox setups and fragile scripts. MTK-CONF connects directly over LAN using a real Binary RouterOS API client (TCP 8728 / TLS 8729), dynamically discovers hardware & Ethernet ports, takes verified backups, and runs a 16-stage audited setup covering Hotspot, Login Pages, and WireGuard Remote Access.',
            btn_explore_wizard: 'Explore 16-Stage Wizard',
            btn_request_app: 'Request via WhatsApp',
            btn_back_portfolio: 'Back to Portfolio',
            stat_stages: 'Verified Setup Stages',
            stat_phases: 'Checks Per Command',
            stat_offline: 'Offline LAN Execution',
            stat_ros: 'RouterOS 6 & 7 Ready',

            feat_kicker: 'Core Engineering Capabilities',
            feat_title: 'Why Network Engineers Trust MTK-CONF',
            feat_desc: 'Engineered with Clean Architecture to run completely locally over LAN — zero cloud backend, zero Firebase, and zero internet required during router provisioning.',

            f1_title: 'Native RouterOS Binary API + MNDP',
            f1_desc: 'Real binary TCP (8728) & TLS (8729) protocol client built with dart:io, supporting post-6.43 modern login + legacy MD5 fallback, alongside instant MNDP LAN discovery.',
            f2_title: 'Dynamic Hardware & Port Discovery',
            f2_desc: 'No hardcoded 8-port assumptions! Dynamically inspects board model, CPU/RAM/Storage, RouterOS version, Device Mode, and actual Ethernet ports, adapting cleanly between ROS 6 & 7.',
            f3_title: 'Smart Pre-Execution Verification',
            f3_desc: 'Smart Idempotent Engine reads live router settings, compares Current vs Desired values in a 5-state audit matrix, and executes ONLY missing or differing items without duplicates.',
            f4_title: 'Complete Hotspot Page Manager',
            f4_desc: 'Customize network name, logo, colors, card packages, and POS points with interactive Phone & Desktop live preview, SFTP/FTP versioned upload, 10-point tests, and instant rollback.',
            f5_title: 'Offline Ed25519 Signed Licensing',
            f5_desc: 'Verifies HIMA1.<payload>.<signature> 60-minute sessions locally using ONLY the embedded Public Key, complete with clock-rollback detection, replay protection, and a standalone HTML generator.',
            f6_title: 'WireGuard Back To Home VPN & DDNS',
            f6_desc: 'Automates MikroTik IP Cloud DDNS with scheduled force-updates, configures Back To Home WireGuard VPN, and generates an instant scannable QR code for remote management.',

            engine_kicker: 'Zero-Guesswork Execution',
            engine_title: 'Central 6-Phase Execution Engine',
            engine_desc: 'Every single router mutation flows through a deterministic 6-phase pipeline to prevent misconfigurations, duplicates, or secret leaks.',
            p1_title: '1. Precondition Check',
            p1_desc: 'Verifies interface readiness, RouterOS capabilities, and execution prerequisites.',
            p2_title: '2. Duplicate Check',
            p2_desc: 'Detects existing objects beforehand to prevent conflicting rules or duplicate profiles.',
            p3_title: '3. Execute Command',
            p3_desc: 'Dispatches framed Binary API mutations with strict timeouts and recovery handling.',
            p4_title: '4. Read Back',
            p4_desc: 'Queries live router state immediately after execution to inspect actual persisted values.',
            p5_title: '5. Validate State',
            p5_desc: 'Compares read-back values against target state and marks status accurately.',
            p6_title: '6. Sanitized SQLite Log',
            p6_desc: 'Records every action locally in SQLite while automatically stripping passwords & VPN keys.',

            wiz_kicker: 'End-to-End Provisioning Pipeline',
            wiz_title: '16-Stage Verified Configuration Wizard',
            wiz_desc: 'Structured, dependency-aware provisioning from initial discovery and backup through Hotspot, Firewall, DDNS, VPN, and final audit reporting.',
            wf_all: 'All Stages (16)',
            wf_prep: 'Discovery & Prep (1–4)',
            wf_net: 'Network & Hotspot (5–11)',
            wf_sec: 'Firewall, WAN & VPN (12–16)',

            s1_t: 'Router Connection & MNDP',
            s1_d: 'Connect via Binary TCP 8728 or TLS 8729 with automatic LAN router discovery via MNDP.',
            s2_t: 'Dynamic Device & Port Inspection',
            s2_d: 'Reads model, serial, architecture, CPU/RAM/Storage, and actual physical Ethernet interfaces.',
            s3_t: 'Backup & Preparation',
            s3_d: 'Creates verified .backup + .rsc exports, detects conflicts, and selects Safe Modification or Clean Reset.',
            s4_t: 'Device Mode (Advanced)',
            s4_d: 'Handles RouterOS 7 advanced mode physical confirmation pause with auto-reconnect verification.',
            s5_t: 'System Clock & NTP',
            s5_d: 'Configures Africa/Khartoum timezone and RouterOS 7 NTP servers for accurate card expiration.',
            s6_t: 'DNS & WAN DNS Firewall',
            s6_d: 'Sets upstream DNS (1.1.1.1 / 8.8.8.8), cache sizing, and blocks open WAN DNS amplification.',
            s7_t: 'Dynamic bridge-local Setup',
            s7_d: 'Creates bridge-local and automatically bridges all discovered LAN ports excluding WAN.',
            s8_t: 'Hotspot Gateway & IP Pool',
            s8_d: 'Assigns configurable gateway (10.0.0.1/24) and DHCP/Hotspot hs-pool address range.',
            s9_t: 'Hotspot Server & Profile',
            s9_d: 'Configures hotspot1 & hsprof1 cleanly while excluding insecure MAC-auth and Trial bypasses.',
            s10_t: 'User Profiles & Least-Privilege Accounts',
            s10_d: 'Separates Hotspot profiles from least-privilege System Users (user & Hima) with live login test.',
            s11_t: 'Audited Expiration Scripts',
            s11_d: 'Installs verified RouterOS 7 check-user-expiration and on-login scripts with scheduled execution.',
            s12_t: 'Firewall, NAT & Optional TTL',
            s12_d: 'Applies NAT masquerade & protection, plus previewed opt-in TTL mangle and host cleanup.',
            s13_t: 'WAN Configuration (DHCP / Static)',
            s13_d: 'Flexible WAN provisioning supporting automatic DHCP Client or custom Static IP & Gateway.',
            s14_t: 'IP Cloud DDNS Automation',
            s14_d: 'Enables MikroTik IP Cloud and schedules cloud_force_update every 15 minutes from startup.',
            s15_t: 'Back To Home WireGuard VPN',
            s15_d: 'Enables BTH WireGuard remote access and displays a scannable QR code for instant mobile pairing.',
            s16_t: 'Final Verification & Audit Report',
            s16_d: 'Runs post-flight validation, saves SQLite recovery checkpoints, and outputs a full report.',

            scr_kicker: 'Interactive App Walkthrough',
            scr_title: 'Explore Key MTK-CONF Screens',
            scr_desc: 'Modern Material 3 interfaces crafted in Hima Tech’s Dark Navy & Cyan identity, fully responsive across Android phones and Windows desktops.',
            tab_smart: 'Smart Review',
            tab_hotspot: 'Hotspot Page',
            tab_wizard: 'Execution Monitor',
            tab_vpn: 'WireGuard & DDNS',
            tab_license: 'Offline License',

            tech_kicker: 'Architecture & Security Stack',
            tech_title: 'Built with Modern Flutter & Clean Architecture',
            tech_desc: 'Carefully chosen packages and native protocols engineered for rock-solid reliability and security on Android & Windows.',
            t1_t: 'Flutter & Material 3',
            t1_d: 'Single high-performance codebase for Android & Windows with Hima Tech theming and AR/EN localization.',
            t2_t: 'Riverpod 3 & GoRouter',
            t2_d: 'Predictable reactive state management and structured navigation across all 15+ screens.',
            t3_t: 'RouterOS Binary API',
            t3_d: 'Native variable-length word framing and streaming sentence decoder directly on dart:io sockets.',
            t4_t: 'SFTP / FTP via dartssh2',
            t4_d: 'Reliable versioned transfer of Hotspot login templates with live diffing and safe rollback.',
            t5_t: 'Ed25519 Offline Cryptography',
            t5_d: 'Asymmetric signature verification via cryptography package — private key never enters the app.',
            t6_t: 'SQLite FFI & Secure Storage',
            t6_d: 'Local SQLite audit logs and recovery checkpoints paired with OS-encrypted credential storage.',
            t7_t: 'Built-in Log Sanitizer',
            t7_d: 'Automatically redacts router passwords, admin credentials, and WireGuard keys before logging.',
            t8_t: 'QR Engine & Live Preview',
            t8_d: 'Generates WireGuard QR codes via qr_flutter and renders interactive Phone/Desktop Hotspot previews.',

            faq_kicker: 'Quick Answers',
            faq_title: 'Frequently Asked Questions',
            q1: '1. Does MTK-CONF require an internet connection to configure a MikroTik router?',
            a1: 'No. MTK-CONF is built Offline-First and works 100% locally over LAN with zero cloud backend or Firebase dependency. Even 60-minute license sessions are verified completely offline using Ed25519 public-key signatures.',
            q2: '2. Is it compatible with both RouterOS 6 and RouterOS 7?',
            a2: 'Yes. It dynamically detects the RouterOS version right after connecting, supports both modern (post-6.43) and legacy MD5 authentication, adapts scripts accordingly, and cleanly flags unsupported features (like BTH VPN on ROS 6) as Not Supported.',
            q3: '3. What if the router already has an existing configuration? Will it wipe it?',
            a3: 'No. The default mode is Safe Modification powered by the Smart Idempotent Engine: it first exports verified .backup and .rsc files, compares current vs desired settings, and applies ONLY missing or differing entries. Clean Reset (no-defaults=yes) is strictly opt-in with explicit confirmation.',
            q4: '4. How does MTK-CONF differ from MikroTik Manager Pro?',
            a4: 'MTK-CONF is a specialized router provisioning & configuration audit tool (16-stage setup, bridges, firewall, Hotspot server, scripts, login page deployment, and WireGuard VPN), whereas MikroTik Manager Pro focuses on daily operations (bulk PDF voucher generation, active users, sales, and rate limits). Together they form a complete ecosystem.',
            q5: '5. How does the built-in Hotspot Page Manager work?',
            a5: 'You can load a full Hotspot login template folder, customize network branding, logo, colors, card packages, and POS locations, preview live in Phone & Desktop modes, and upload via SFTP/FTP with a 10-point validation check and one-click rollback.',
            q6: '6. Which platforms are supported?',
            a6: 'MTK-CONF runs natively on both Android (APK) and Windows Desktop with responsive Material 3 layouts, Dark/Light themes, and full Arabic (RTL) + English (LTR) support.',

            cta_title: 'Want MTK-CONF for Your Network or Engineering Team?',
            cta_desc: 'Contact me directly to get the Android or Windows build, or to request custom RouterOS automation scripts for your network.',
            cta_wa: 'Contact via WhatsApp',
            cta_mail: 'Send Email',
            cta_other: 'View MikroTik Manager Pro',

            footer_about: 'Hima Tech’s professional offline-first RouterOS (6 & 7) initial configuration and audit tool over native Binary API, featuring Smart Idempotent Review, Hotspot Page Manager, and WireGuard VPN.',
            footer_sec_title: 'Page Sections',
            footer_links_title: 'More Projects',
            footer_proj_mt: 'MikroTik Manager Pro',
            footer_proj_hs: 'Hotspot Login Templates',
            footer_proj_web: 'Websites Showcase',
            footer_proj_home: 'Main Portfolio',
            footer_copy: '© 2026 Ibrahim Abdelgader (Hima Tech) — All rights reserved.'
        }
    };

    // =========================================================================
    // 2. Interactive Screen Mockups Data (AR & EN)
    // =========================================================================
    const screensData = {
        smart: {
            ar: {
                title: 'المراجعة والتحقق الذكي قبل التنفيذ (Smart Idempotent Engine)',
                desc: 'يقرأ التطبيق جميع الإعدادات الفعلية من الراوتر، ويقارن القيمة الحالية بالقيمة المطلوبة ضمن 5 حالات واضحة، ثم ينفّذ فقط العناصر الناقصة أو المختلفة بعد موافقة المهندس.',
                points: [
                    'مقارنة فورية شاملة بين القيمة الحالية (Current) والمطلوبة (Desired)',
                    'تصنيف ذكي من 5 حالات: مطابق، مختلف، ناقص، غير مدعوم، تحذير',
                    'تنفيذ انتقائي أدنى (Minimal Idempotent Execution) بدون تكرار أو حذف',
                    'بوابة موافقة صريحة قبل تطبيق أي تعديل على الراوتر'
                ],
                mockup: `
                    <div class="mc-mockup-bar">
                        <div class="mc-mockup-bar-title"><i class="fa-solid fa-radar"></i><span>Smart Configuration Review</span></div>
                        <span class="mc-mockup-status">hEX S • ROS 7.16</span>
                    </div>
                    <div class="mc-diff-table">
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">Bridge Interface (bridge-local)</div>
                                <div class="mc-diff-vals mc-mono">Current: bridge-local (ether2..5) → Desired: Match</div>
                            </div>
                            <span class="mc-status-pill ok">مطابق ✓</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">DNS Servers & WAN Protection</div>
                                <div class="mc-diff-vals mc-mono">Current: empty → Desired: 1.1.1.1,8.8.8.8 + Drop WAN</div>
                            </div>
                            <span class="mc-status-pill missing">ناقص +</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">Hotspot Profile (hsprof1)</div>
                                <div class="mc-diff-vals mc-mono">Current: login-by=cookie,trial → Desired: http-chap,cookie</div>
                            </div>
                            <span class="mc-status-pill diff">مختلف ↻</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">Expiration Script (check-user-expiration)</div>
                                <div class="mc-diff-vals mc-mono">Current: missing → Desired: Interval 00:05:00 (ROS 7)</div>
                            </div>
                            <span class="mc-status-pill missing">ناقص +</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">Back To Home WireGuard VPN</div>
                                <div class="mc-diff-vals mc-mono">Architecture: mmips (Checked Dynamically)</div>
                            </div>
                            <span class="mc-status-pill unsupported">غير مدعوم</span>
                        </div>
                    </div>
                `
            },
            en: {
                title: 'Smart Pre-Execution Verification (Idempotent Engine)',
                desc: 'Inspects live router settings, compares actual vs target values in a clear 5-state audit view, and executes ONLY missing or differing entries after explicit engineer approval.',
                points: [
                    'Live side-by-side comparison of Current vs Desired values across all modules',
                    '5-state classification: Matched, Differs, Missing, Not Supported, Warning',
                    'Minimal idempotent execution — never duplicates rules or deletes unrelated client config',
                    'Explicit review & approval gate before sending any mutation to the router'
                ],
                mockup: `
                    <div class="mc-mockup-bar">
                        <div class="mc-mockup-bar-title"><i class="fa-solid fa-radar"></i><span>Smart Configuration Review</span></div>
                        <span class="mc-mockup-status">hEX S • ROS 7.16</span>
                    </div>
                    <div class="mc-diff-table">
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">Bridge Interface (bridge-local)</div>
                                <div class="mc-diff-vals mc-mono">Current: bridge-local (ether2..5) → Desired: Match</div>
                            </div>
                            <span class="mc-status-pill ok">Matched ✓</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">DNS Servers & WAN Protection</div>
                                <div class="mc-diff-vals mc-mono">Current: empty → Desired: 1.1.1.1,8.8.8.8 + Drop WAN</div>
                            </div>
                            <span class="mc-status-pill missing">Missing +</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">Hotspot Profile (hsprof1)</div>
                                <div class="mc-diff-vals mc-mono">Current: login-by=cookie,trial → Desired: http-chap,cookie</div>
                            </div>
                            <span class="mc-status-pill diff">Differs ↻</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">Expiration Script (check-user-expiration)</div>
                                <div class="mc-diff-vals mc-mono">Current: missing → Desired: Interval 00:05:00 (ROS 7)</div>
                            </div>
                            <span class="mc-status-pill missing">Missing +</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">Back To Home WireGuard VPN</div>
                                <div class="mc-diff-vals mc-mono">Architecture: mmips (Checked Dynamically)</div>
                            </div>
                            <span class="mc-status-pill unsupported">Not Supported</span>
                        </div>
                    </div>
                `
            }
        },
        hotspot: {
            ar: {
                title: 'مدير صفحات الهوتسبوت والرفع الآمن (Hotspot Page Manager)',
                desc: 'استوديو متكامل داخل التطبيق لتخصيص قوالب صفحات الدخول، تعديل باقات الكروت ونقاط البيع، معاينة التصميم حياً، ورفعه للراوتر عبر SFTP/FTP مع تفعيل آمن وتراجع فوري.',
                points: [
                    'تعديل اسم الشبكة، الشعار، الألوان، وأرقام الدعم والواتساب دون لمس الكود',
                    'محرر ديناميكي لباقات الكروت وأسعارها ونقاط البيع المعتمدة (POS)',
                    'معاينة تفاعلية فورية بمقاسات الهاتف المحمول وسطح المكتب',
                    'رفع مؤرّخ (Versioned Upload) عبر SFTP/FTP مع فحص 10 نقاط وميزة Rollback'
                ],
                mockup: `
                    <div class="mc-mockup-bar">
                        <div class="mc-mockup-bar-title"><i class="fa-solid fa-palette"></i><span>Hotspot Page Manager (4 Tabs)</span></div>
                        <span class="mc-mockup-status">SFTP Ready</span>
                    </div>
                    <div class="mc-diff-table">
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">1. الهوية والشعار والألوان</div>
                                <div class="mc-diff-vals">شبكة هيما نت • #1D6FE8 / #06B6D4 • logo.png</div>
                            </div>
                            <span class="mc-status-pill ok">جاهز</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">2. فئات الكروت ونقاط البيع (POS)</div>
                                <div class="mc-diff-vals">5 باقات نشطة • 4 نقاط بيع محلية</div>
                            </div>
                            <span class="mc-status-pill ok">محدّث</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">3. المعاينة التفاعلية الحية</div>
                                <div class="mc-diff-vals">Phone (390px) & Desktop Preview • login.html / status.html</div>
                            </div>
                            <span class="mc-status-pill missing">Live</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">4. الرفع الآمن واختبار الـ 10 نقاط</div>
                                <div class="mc-diff-vals mc-mono">/hotspot_hima_v2026 → 10/10 Checks Passed • Rollback Saved</div>
                            </div>
                            <span class="mc-status-pill ok">10/10 ✓</span>
                        </div>
                    </div>
                `
            },
            en: {
                title: 'Complete Hotspot Page Manager & Safe Deployment',
                desc: 'Built-in 4-tab studio to brand Hotspot login templates, edit card packages and POS points, preview live across Phone & Desktop, and upload safely over SFTP/FTP with rollback.',
                points: [
                    'Edit network name, logo, brand colors, support phones, and WhatsApp without editing HTML',
                    'Dynamic Card Packages & Point-of-Sale (POS) editor persisted per router in SQLite',
                    'Interactive live preview switching seamlessly between Phone and Desktop viewports',
                    'Versioned SFTP/FTP upload, 10-point activation validation, and one-click Rollback'
                ],
                mockup: `
                    <div class="mc-mockup-bar">
                        <div class="mc-mockup-bar-title"><i class="fa-solid fa-palette"></i><span>Hotspot Page Manager (4 Tabs)</span></div>
                        <span class="mc-mockup-status">SFTP Ready</span>
                    </div>
                    <div class="mc-diff-table">
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">1. Brand, Logo, Colors & Contact</div>
                                <div class="mc-diff-vals">Hima Net • #1D6FE8 / #06B6D4 • logo.png</div>
                            </div>
                            <span class="mc-status-pill ok">Configured</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">2. Dynamic Card Packages & POS</div>
                                <div class="mc-diff-vals">5 Active Vouchers • 4 Local POS Shops</div>
                            </div>
                            <span class="mc-status-pill ok">Synced</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">3. Interactive Live Preview</div>
                                <div class="mc-diff-vals">Phone (390px) & Desktop Preview • login.html / status.html</div>
                            </div>
                            <span class="mc-status-pill missing">Live</span>
                        </div>
                        <div class="mc-diff-row">
                            <div>
                                <div class="mc-diff-name">4. Versioned Upload & 10-Point Test</div>
                                <div class="mc-diff-vals mc-mono">/hotspot_hima_v2026 → 10/10 Checks Passed • Rollback Saved</div>
                            </div>
                            <span class="mc-status-pill ok">10/10 ✓</span>
                        </div>
                    </div>
                `
            }
        },
        wizard: {
            ar: {
                title: 'مراقب التنفيذ الحي وسجل التدقيق (Execution Monitor)',
                desc: 'متابعة لحظية لكل مرحلة من المراحل الـ 16 أثناء التنفيذ، مع إيقاف ذكي للتأكيد الفيزيائي في وضع Device Mode وعرض فوري لنتيجة إعادة القراءة والتدقيق.',
                points: [
                    'شريط تقدم حي وحالة مفصلة لكل أمر تم إرساله وقراءته من الراوتر',
                    'توقف ذكي عند تفعيل Device Mode advanced مع إعادة اتصال تلقائي',
                    'حفظ نقاط استعادة (Recovery Checkpoints) تلقائياً في SQLite',
                    'تصدير تقرير نهائي شامل مع تعقيم كامل لكلمات المرور والأسرار'
                ],
                mockup: `
                    <div class="mc-mockup-bar">
                        <div class="mc-mockup-bar-title"><i class="fa-solid fa-terminal"></i><span>Central 6-Phase Execution Monitor</span></div>
                        <span class="mc-mockup-status">16/16 Succeeded</span>
                    </div>
                    <div class="mc-console-log mc-mono">
                        <div class="mc-log-line"><span class="mc-log-ok">[STAGE 03]</span><span>Backup verified: hima_pre_2026.backup + .rsc</span></div>
                        <div class="mc-log-line"><span class="mc-log-info">[STAGE 04]</span><span>Device Mode = advanced (Confirmed & Reconnected)</span></div>
                        <div class="mc-log-line"><span class="mc-log-ok">[STAGE 07]</span><span>bridge-local created → ether2,ether3,ether4,ether5</span></div>
                        <div class="mc-log-line"><span class="mc-log-ok">[STAGE 09]</span><span>hotspot1 & hsprof1 validated (no-mac, no-trial)</span></div>
                        <div class="mc-log-line"><span class="mc-log-ok">[STAGE 11]</span><span>check-user-expiration (00:05:00) & on-login active</span></div>
                        <div class="mc-log-line"><span class="mc-log-warn">[SANITIZE]</span><span>System passwords & VPN keys redacted from SQLite log</span></div>
                    </div>
                    <div class="mc-console-progress">
                        <div class="mc-progress-head"><span>Overall Provisioning Progress</span><span style="color:#34D399">100% Verified</span></div>
                        <div class="mc-progress-track"><div class="mc-progress-fill"></div></div>
                    </div>
                `
            },
            en: {
                title: 'Live Execution Monitor & Sanitized Audit Log',
                desc: 'Real-time visibility into all 16 stages as commands execute, read back, and validate, including automatic pause/reconnect handling for RouterOS 7 Device Mode.',
                points: [
                    'Live per-stage status badges, progress indicators, and command-level read-back proof',
                    'Smart pause & auto-reconnect when physical confirmation is needed for Device Mode',
                    'Automatic SQLite recovery checkpoints stored locally before critical mutations',
                    'Final report generator with Log Sanitizer redacting all sensitive credentials'
                ],
                mockup: `
                    <div class="mc-mockup-bar">
                        <div class="mc-mockup-bar-title"><i class="fa-solid fa-terminal"></i><span>Central 6-Phase Execution Monitor</span></div>
                        <span class="mc-mockup-status">16/16 Succeeded</span>
                    </div>
                    <div class="mc-console-log mc-mono">
                        <div class="mc-log-line"><span class="mc-log-ok">[STAGE 03]</span><span>Backup verified: hima_pre_2026.backup + .rsc</span></div>
                        <div class="mc-log-line"><span class="mc-log-info">[STAGE 04]</span><span>Device Mode = advanced (Confirmed & Reconnected)</span></div>
                        <div class="mc-log-line"><span class="mc-log-ok">[STAGE 07]</span><span>bridge-local created → ether2,ether3,ether4,ether5</span></div>
                        <div class="mc-log-line"><span class="mc-log-ok">[STAGE 09]</span><span>hotspot1 & hsprof1 validated (no-mac, no-trial)</span></div>
                        <div class="mc-log-line"><span class="mc-log-ok">[STAGE 11]</span><span>check-user-expiration (00:05:00) & on-login active</span></div>
                        <div class="mc-log-line"><span class="mc-log-warn">[SANITIZE]</span><span>System passwords & VPN keys redacted from SQLite log</span></div>
                    </div>
                    <div class="mc-console-progress">
                        <div class="mc-progress-head"><span>Overall Provisioning Progress</span><span style="color:#34D399">100% Verified</span></div>
                        <div class="mc-progress-track"><div class="mc-progress-fill"></div></div>
                    </div>
                `
            }
        },
        vpn: {
            ar: {
                title: 'الوصول عن بُعد (Back To Home WireGuard VPN & IP Cloud)',
                desc: 'إعداد فوري لخدمة IP Cloud DDNS مع جدولة التحديث الإجباري، وتفعيل نفق WireGuard المشفّر مع عرض رمز QR جاهز للمسح مباشرة عبر تطبيق Back To Home.',
                points: [
                    'تفعيل MikroTik IP Cloud وقراءة اسم النطاق الدائم (DNS Name) تلقائياً',
                    'إنشاء سكربت cloud_force_update وجدولته كل 15 دقيقة لضمان ثبات الاتصال',
                    'تفعيل Back To Home VPN على RouterOS 7 (ARM / ARM64) بضغطة زر',
                    'عارض QR مدمج (QR Viewer) لربط هاتفك بالراوتر عن بُعد في ثوانٍ'
                ],
                mockup: `
                    <div class="mc-mockup-bar">
                        <div class="mc-mockup-bar-title"><i class="fa-solid fa-shield-halved"></i><span>DDNS & Back To Home WireGuard</span></div>
                        <span class="mc-mockup-status">Tunnel Active</span>
                    </div>
                    <div class="mc-qr-preview">
                        <div class="mc-qr-box"><i class="fa-solid fa-qrcode"></i></div>
                        <div style="display:flex;flex-direction:column;gap:0.45rem;">
                            <div style="font-weight:800;font-size:0.95rem;color:#FFFFFF;">WireGuard Remote Access Ready</div>
                            <div class="mc-mono" style="font-size:0.75rem;color:#67E8F9;">DDNS: x84k29m1.sn.mynetname.net</div>
                            <div class="mc-mono" style="font-size:0.74rem;color:#94A3B8;">Scheduler: sched_cloud_force_update (15m)</div>
                            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.25rem;">
                                <span class="mc-status-pill ok">IP Cloud ON</span>
                                <span class="mc-status-pill ok">BTH WireGuard ON</span>
                            </div>
                        </div>
                    </div>
                `
            },
            en: {
                title: 'Remote Access (Back To Home WireGuard VPN & IP Cloud)',
                desc: 'Automates MikroTik IP Cloud DDNS with scheduled force-updates, enables encrypted Back To Home WireGuard VPN, and displays an instant scannable QR code.',
                points: [
                    'Enables MikroTik IP Cloud and reads the live sn.mynetname.net hostname',
                    'Installs cloud_force_update script and 15-minute startup scheduler automatically',
                    'Provisions Back To Home WireGuard VPN on supported RouterOS 7 architectures',
                    'Built-in QR Viewer for instant smartphone pairing without manual key exchange'
                ],
                mockup: `
                    <div class="mc-mockup-bar">
                        <div class="mc-mockup-bar-title"><i class="fa-solid fa-shield-halved"></i><span>DDNS & Back To Home WireGuard</span></div>
                        <span class="mc-mockup-status">Tunnel Active</span>
                    </div>
                    <div class="mc-qr-preview">
                        <div class="mc-qr-box"><i class="fa-solid fa-qrcode"></i></div>
                        <div style="display:flex;flex-direction:column;gap:0.45rem;">
                            <div style="font-weight:800;font-size:0.95rem;color:#FFFFFF;">WireGuard Remote Access Ready</div>
                            <div class="mc-mono" style="font-size:0.75rem;color:#67E8F9;">DDNS: x84k29m1.sn.mynetname.net</div>
                            <div class="mc-mono" style="font-size:0.74rem;color:#94A3B8;">Scheduler: sched_cloud_force_update (15m)</div>
                            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.25rem;">
                                <span class="mc-status-pill ok">IP Cloud ON</span>
                                <span class="mc-status-pill ok">BTH WireGuard ON</span>
                            </div>
                        </div>
                    </div>
                `
            }
        },
        license: {
            ar: {
                title: 'نظام التراخيص الموقّع أوفلاين (Ed25519 Offline Licensing)',
                desc: 'حماية برمجية متقدمة تعمل 100% بدون إنترنت: يتحقق التطبيق محلياً من أكواد الدخول الموقعة رقمياً (HIMA1) مع أداة HTML مستقلة لتوليد الأكواد بضغطة زر.',
                points: [
                    'توقيع غير متماثل Ed25519 — المفتاح الخاص لا يدخل التطبيق إطلاقاً',
                    'جلسات عمل مرنة (60 دقيقة افتراضياً) مستمرة حتى بعد إعادة تشغيل التطبيق',
                    'كشف التلاعب بساعة الجهاز (Clock Rollback) ومنع إعادة استخدام الكود نفسه',
                    'صفحة HTML إدارية مستقلة (license_generator.html) تعمل بدون خادم لتوليد الأكواد'
                ],
                mockup: `
                    <div class="mc-mockup-bar">
                        <div class="mc-mockup-bar-title"><i class="fa-solid fa-key"></i><span>Offline Ed25519 Session Guard</span></div>
                        <span class="mc-mockup-status">Verified • 59:42 left</span>
                    </div>
                    <div class="mc-token-box mc-mono">
                        HIMA1.eyJ2IjoxLCJkdXIiOjM2MDAsImlhdCI6MTc5Njg0MTAwMCwiZXhwIjoxNzk2ODQ0NjAwfQ.9a93huVc7_Ed25519_Verified_Signature
                    </div>
                    <div class="mc-diff-table">
                        <div class="mc-diff-row">
                            <div class="mc-diff-name">Ed25519 Public Key Verification</div>
                            <span class="mc-status-pill ok">Valid ✓</span>
                        </div>
                        <div class="mc-diff-row">
                            <div class="mc-diff-name">Clock Rollback & Replay Protection</div>
                            <span class="mc-status-pill ok">Protected ✓</span>
                        </div>
                        <div class="mc-diff-row">
                            <div class="mc-diff-name">Offline HTML Admin Keygen Tool</div>
                            <span class="mc-status-pill missing">Zero-Server</span>
                        </div>
                    </div>
                `
            },
            en: {
                title: 'Offline Ed25519 Signed License System',
                desc: 'Zero-server cryptographic session licensing: verifies signed HIMA1 tokens locally using only the embedded Public Key, paired with a standalone offline HTML generator.',
                points: [
                    'Asymmetric Ed25519 cryptography — Private Key is never embedded in the app',
                    'Persistent 60-minute sessions surviving app restarts with monotonic timers',
                    'Device clock rollback detection (high-water-mark timestamps) & token replay tracking',
                    'Includes standalone offline HTML admin tool (license_generator.html) for 1-click code issuing'
                ],
                mockup: `
                    <div class="mc-mockup-bar">
                        <div class="mc-mockup-bar-title"><i class="fa-solid fa-key"></i><span>Offline Ed25519 Session Guard</span></div>
                        <span class="mc-mockup-status">Verified • 59:42 left</span>
                    </div>
                    <div class="mc-token-box mc-mono">
                        HIMA1.eyJ2IjoxLCJkdXIiOjM2MDAsImlhdCI6MTc5Njg0MTAwMCwiZXhwIjoxNzk2ODQ0NjAwfQ.9a93huVc7_Ed25519_Verified_Signature
                    </div>
                    <div class="mc-diff-table">
                        <div class="mc-diff-row">
                            <div class="mc-diff-name">Ed25519 Public Key Verification</div>
                            <span class="mc-status-pill ok">Valid ✓</span>
                        </div>
                        <div class="mc-diff-row">
                            <div class="mc-diff-name">Clock Rollback & Replay Protection</div>
                            <span class="mc-status-pill ok">Protected ✓</span>
                        </div>
                        <div class="mc-diff-row">
                            <div class="mc-diff-name">Offline HTML Admin Keygen Tool</div>
                            <span class="mc-status-pill missing">Zero-Server</span>
                        </div>
                    </div>
                `
            }
        }
    };

    // =========================================================================
    // 3. Theme Synchronization (Dark / Light)
    // =========================================================================
    const themeBtn = document.getElementById('mc-theme-toggle');
    const themeIcon = themeBtn ? themeBtn.querySelector('i') : null;

    function applyTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        if (themeIcon) {
            themeIcon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }
    }

    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const next = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            applyTheme(next);
            localStorage.setItem('theme', next);
        });
    }

    // =========================================================================
    // 4. Language Synchronization (AR RTL / EN LTR)
    // =========================================================================
    const langBtn = document.getElementById('mc-lang-toggle');
    let activeTabKey = 'smart';
    const initialLang = htmlEl.getAttribute('lang') === 'en' ? 'en' : 'ar';
    let currentLang = localStorage.getItem('lang') || initialLang;

    function renderShowcaseTab(tabKey) {
        activeTabKey = tabKey;
        const entry = screensData[tabKey] ? screensData[tabKey][currentLang] : null;
        if (!entry) return;

        const titleEl = document.getElementById('mc-screen-title');
        const descEl = document.getElementById('mc-screen-desc');
        const pointsEl = document.getElementById('mc-screen-points');
        const stageEl = document.getElementById('mc-mockup-stage');

        if (titleEl) titleEl.textContent = entry.title;
        if (descEl) descEl.textContent = entry.desc;
        if (pointsEl) {
            pointsEl.innerHTML = entry.points
                .map(p => `<li><i class="fa-solid fa-circle-check"></i><span>${p}</span></li>`)
                .join('');
        }
        if (stageEl) {
            stageEl.innerHTML = entry.mockup;
        }
    }

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('lang', lang);

        htmlEl.setAttribute('lang', lang);
        htmlEl.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'AR';

        const dict = i18n[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        renderShowcaseTab(activeTabKey);
    }

    applyLanguage(currentLang);

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
        });
    }

    // =========================================================================
    // 5. Interactive Showcase Tabs
    // =========================================================================
    const tabBtns = document.querySelectorAll('.mc-tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderShowcaseTab(btn.getAttribute('data-tab') || 'smart');
        });
    });

    // =========================================================================
    // 6. 16-Stage Wizard Category Filter
    // =========================================================================
    const filterBtns = document.querySelectorAll('.mc-filter-pill');
    const stageCards = document.querySelectorAll('.mc-stage-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-stage-filter') || 'all';

            stageCards.forEach(card => {
                const group = card.getAttribute('data-stage-group');
                if (filter === 'all' || group === filter) {
                    card.classList.remove('is-hidden');
                } else {
                    card.classList.add('is-hidden');
                }
            });
        });
    });

    // =========================================================================
    // 7. Mobile Navigation Drawer
    // =========================================================================
    const mobileBtn = document.getElementById('mc-mobile-toggle');
    const navMenu = document.getElementById('mc-nav-links');

    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            const open = navMenu.classList.toggle('active');
            mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
            const icon = mobileBtn.querySelector('i');
            if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileBtn.setAttribute('aria-expanded', 'false');
                const icon = mobileBtn.querySelector('i');
                if (icon) icon.className = 'fa-solid fa-bars';
            });
        });
    }

    // =========================================================================
    // 8. FAQ Accordion
    // =========================================================================
    const faqItems = document.querySelectorAll('.mc-faq-item');
    faqItems.forEach(item => {
        const trigger = item.querySelector('.mc-faq-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            faqItems.forEach(other => {
                other.classList.remove('active');
                const btn = other.querySelector('.mc-faq-trigger');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('active');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // =========================================================================
    // 9. Scroll Reveal Observer
    // =========================================================================
    const revealEls = document.querySelectorAll('.mc-reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('visible'));
    }
});
