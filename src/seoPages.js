import { CONTENT } from './content.js';

export const PAGE_DEFINITIONS = [
  {
    path: 'about',
    ar: { title: 'عن Nexora Tech Solutions', description: 'تعرّف على Nexora Tech Solutions، شركة البرمجيات في رام الله، فلسطين، ومؤسستها وخدماتها.', sections: [
      ['الشركة', 'تطوّر Nexora Tech Solutions مواقع وتطبيقات ويب مخصّصة وأنظمة رقمية للأعمال من رام الله، فلسطين. تشمل خدماتها تطوير الويب وأتمتة الأعمال واختبار جودة البرمجيات.'],
      ['المؤسسة', 'تأسست Nexora Tech Solutions على يد المهندسة إسراء مزارعة. تعمل إسراء في تطوير البرمجيات المتكامل واختبار الجودة.'],
      ['أعمالنا', 'تشمل أعمالنا موقع Sama Design للأثاث والديكورات الداخلية، وموقع Option for Duct لخدمات التكييف والدكت، وموقع نادي أوج للمبادرة المجتمعية للأطفال.'],
    ] },
    en: { title: 'About Nexora Tech Solutions', description: 'Meet Nexora Tech Solutions, a software company in Ramallah, Palestine, and learn about its founder and services.', sections: [
      ['The company', 'Nexora Tech Solutions builds custom websites, web applications and digital business systems from Ramallah, Palestine. Its services include web development, business automation and software quality testing.'],
      ['Founder', 'Nexora Tech Solutions was founded by engineer Israa Mazaraa. Israa works in full-stack software development and quality assurance.'],
      ['Our work', 'Our projects include Sama Design for furniture and interiors, Option for Duct for air conditioning and duct services, and Awj Kids Club for a community initiative.'],
    ] },
  },
  {
    path: 'services/web-development', service: 0,
    ar: { title: 'تطوير مواقع وتطبيقات الويب في فلسطين', description: 'تطوير مواقع وتطبيقات ويب ومتاجر إلكترونية مخصّصة للشركات في رام الله وفلسطين من Nexora Tech Solutions.', sections: [
      ['ما الذي نطوّره؟', 'نطوّر مواقع تعريفية وتطبيقات ويب ومتاجر إلكترونية حسب احتياجات المشروع، مع واجهات متجاوبة للهواتف والأجهزة المكتبية.'],
      ['من الواجهة إلى قاعدة البيانات', 'يشمل العمل تصميم تجربة الاستخدام، وتطوير الأنظمة الخلفية وقواعد البيانات، وربط واجهات الخدمات وبوابات الدفع عند الحاجة.'],
      ['كيف نبدأ؟', 'نراجع أهداف المشروع والمستخدمين والوظائف المطلوبة، ثم نحدّد نطاق التطوير ونختبر الوظائف قبل التسليم.'],
    ] },
    en: { title: 'Web development in Palestine', description: 'Custom websites, web applications and e-commerce development in Ramallah, Palestine, by Nexora Tech Solutions.', sections: [
      ['What we build', 'We develop business websites, web applications and online stores tailored to project needs, with responsive interfaces for mobile and desktop.'],
      ['From interface to database', 'Work can include user experience, backend systems, databases, external APIs and payment gateway integrations when needed.'],
      ['Getting started', 'We review goals, users and required features, define the development scope and test functionality before delivery.'],
    ] },
  },
  {
    path: 'services/business-automation', service: 1,
    ar: { title: 'أتمتة الأعمال وربط الأنظمة', description: 'خدمات أتمتة العمليات وربط الأنظمة البرمجية للشركات من Nexora Tech Solutions في رام الله، فلسطين.', sections: [
      ['ربط أدوات العمل', 'نربط الأنظمة عبر واجهات API وWebhooks لتبادل البيانات بين الأدوات التي تستخدمها المؤسسة.'],
      ['أتمتة المهام المتكررة', 'يمكن تنظيم استقبال الطلبات وإرسال الرسائل وتحديث البيانات ضمن سير عمل رقمي يناسب إجراءات فريقك.'],
      ['تحديد نطاق العمل', 'نبدأ بمراجعة خطوات العملية والأنظمة الحالية لتحديد المهام المناسبة للأتمتة ومتطلبات الربط.'],
    ] },
    en: { title: 'Business automation and system integrations', description: 'Workflow automation and software integrations for businesses from Nexora Tech Solutions in Ramallah, Palestine.', sections: [
      ['Connect business tools', 'We connect systems through APIs and webhooks to exchange data between the tools your business uses.'],
      ['Automate recurring work', 'Order intake, messages and data updates can be organized into digital workflows that fit your team’s processes.'],
      ['Define the scope', 'We review the current process and systems to identify suitable tasks and integration requirements.'],
    ] },
  },
  {
    path: 'services/software-testing', service: 2,
    ar: { title: 'اختبار جودة البرمجيات', description: 'اختبارات يدوية وآلية لواجهات وتطبيقات الويب من Nexora Tech Solutions في فلسطين.', sections: [
      ['اختبار الواجهات', 'نراجع تجربة المستخدم وعمل النماذج والتنقل وتجاوب الواجهات مع أحجام الشاشات المختلفة.'],
      ['الاختبار الآلي', 'نحدّد مسارات الاستخدام المتكررة التي يمكن اختبارها بسكريبتات آلية، إلى جانب الاختبارات اليدوية.'],
      ['تقارير واضحة', 'نوثّق الملاحظات وخطوات إعادة ظهور الأخطاء ونتائج الاختبارات لمساعدة فريق التطوير على ترتيب الإصلاحات.'],
    ] },
    en: { title: 'Software quality assurance and testing', description: 'Manual and automated web application testing from Nexora Tech Solutions in Palestine.', sections: [
      ['Interface testing', 'We review user experience, forms, navigation and responsive layouts across screen sizes.'],
      ['Automated testing', 'We identify repeatable user flows suitable for automated scripts alongside manual testing.'],
      ['Clear reports', 'We document findings, reproduction steps and test results to help the development team prioritize fixes.'],
    ] },
  },
];

// Project descriptions are based on the work shown in the portfolio.
export const PROJECT_PAGES = [
  {
    path: 'work/sama-design', project: 'sama', image: 'sama-desktop.webp',
    ar: { title: 'Sama Design | موقع الأثاث والديكورات', description: 'نموذج من أعمال Nexora Tech Solutions لتطوير موقع Sama Design للمطابخ والأثاث والديكورات الداخلية.', sections: [
      ['المشروع', 'موقع يعرض المطابخ والأثاث الخشبي المصمم حسب الطلب وخدمات الديكور الداخلي.'],
      ['تجربة التصفح', 'يركز الموقع على تقديم أعمال الأثاث والديكورات بصرياً لتسهيل استكشافها على مختلف الأجهزة.'],
    ] },
    en: { title: 'Sama Design | Furniture and interiors website', description: 'A Nexora Tech Solutions web project for Sama Design, featuring custom kitchens, furniture and interior design.', sections: [
      ['The project', 'A website showcasing custom wooden kitchens, furniture and interior design services.'],
      ['Browsing experience', 'The site presents furniture and interiors visually for easy exploration across devices.'],
    ] },
  },
  {
    path: 'work/option-for-duct', project: 'option', image: 'option-desktop.webp',
    ar: { title: 'Option for Duct | موقع خدمات التكييف والدكت', description: 'طوّرت Nexora Tech Solutions موقع Option for Duct لعرض خدمات تصميم وتركيب أنظمة التكييف المركزي ومجاري الهواء.', sections: [
      ['المشروع', 'موقع تعريفي بخدمات تصميم وتركيب أنظمة التكييف المركزي والدكت.'],
      ['تجربة التصفح', 'ينظم الموقع معلومات الخدمات والأعمال وطرق التواصل لتسهيل وصول العملاء إلى التفاصيل.'],
    ] },
    en: { title: 'Option for Duct | HVAC and duct services website', description: 'Nexora Tech Solutions developed the Option for Duct website to showcase central air conditioning and duct design and installation.', sections: [
      ['The project', 'A business website presenting central air conditioning and duct design and installation services.'],
      ['Browsing experience', 'The site organizes services, projects and contact options so visitors can find the information they need.'],
    ] },
  },
  {
    path: 'work/awj-kids-club', project: 'awj', image: 'awj-desktop.webp',
    ar: { title: 'نادي أوج | موقع مبادرة مجتمعية للأطفال', description: 'صممت وطورت Nexora Tech Solutions موقع نادي أوج دعماً لمبادرة مجتمعية للأطفال في بيت عور التحتا.', sections: [
      ['المشروع', 'موقع لمبادرة مجتمعية للأطفال من 6 إلى 12 سنة في بيت عور التحتا، صممناه وطورناه مجاناً دعماً للمبادرة.'],
      ['تجربة التصفح', 'واجهة مرئية ملونة تقدم معلومات المبادرة وأنشطتها للعائلات.'],
    ] },
    en: { title: 'Awj Kids Club | Community website', description: 'Nexora Tech Solutions designed and developed the Awj Kids Club website for a community initiative in Beit Ur al-Tahta.', sections: [
      ['The project', 'A website for a community initiative for children aged 6 to 12 in Beit Ur al-Tahta, built for free to support the initiative.'],
      ['Browsing experience', 'A colorful visual interface introduces the initiative and its activities to families.'],
    ] },
  },
];

export const pagePath = (page, language) => `/${language === 'en' ? 'en/' : ''}${page.path}/`;
export const HOME_CONTENT = CONTENT;
