/* =====================================================================
   Fleetroot Knowledge Base: guide content (English + Arabic)
   Edit text here. Screen labels stay in English (as they appear in
   Fleetroot) inside the Arabic sentences, wrapped in **…** for bold.
   A guide's "demo" plays on real screenshots in public/img/kb/.
   Targets are the centre and size of the control, in % of the screen.
   ===================================================================== */
window.KB = {
  modules: [
    { id: 'fleet', name: { en: 'Fleet Management', ar: 'إدارة الأسطول' },
      blurb: { en: 'Live GPS tracking, trip history, reports, alerts, service and maintenance.', ar: 'تتبع مباشر بنظام GPS، وسجل الرحلات، والتقارير، والتنبيهات، والصيانة.' } },
    { id: 'lastmile', name: { en: 'Last Mile Delivery', ar: 'توصيل الميل الأخير' },
      blurb: { en: 'Plan routes, dispatch orders to drivers and collect proof of delivery.', ar: 'تخطيط المسارات، وإسناد الطلبات للسائقين، وإثبات التسليم.' } },
    { id: 'school', name: { en: 'School Commute', ar: 'النقل المدرسي' },
      blurb: { en: 'Student transport: routes, trips, attendance and parent updates.', ar: 'نقل الطلاب: المسارات والرحلات والحضور وإشعارات أولياء الأمور.' } },
    { id: 'orders', name: { en: 'Order Management', ar: 'إدارة الطلبات' },
      blurb: { en: 'Import, pool and schedule orders from your store or ERP.', ar: 'استيراد الطلبات وتجميعها وجدولتها من متجرك أو نظام ERP.' } },
    { id: 'addons', name: { en: 'Add-Ons', ar: 'الإضافات' },
      blurb: { en: 'Extra features for every Fleetroot product: SMS and email senders, delivery features, online stores and more.', ar: 'ميزات إضافية لكل منتجات Fleetroot: مزودو SMS والبريد، وميزات التوصيل، والمتاجر الإلكترونية وغيرها.' } },
  ],

  groups: {
    start: { en: 'Getting started', ar: 'البداية' },
    track: { en: 'Tracking your fleet', ar: 'تتبع أسطولك' },
    reports: { en: 'Reports and alerts', ar: 'التقارير والتنبيهات' },
    service: { en: 'Service and maintenance', ar: 'الخدمة والصيانة' },
    insight: { en: 'Insights', ar: 'التحليلات' },
    settings: { en: 'Settings', ar: 'الإعدادات' },
    help: { en: 'Help', ar: 'المساعدة' },
  },

  topics: [
    /* ---------------- Getting started ---------------- */
    { id: 'sign-in', module: 'fleet', group: 'start',
      t: { en: 'Sign in to Fleetroot', ar: 'تسجيل الدخول إلى Fleetroot' },
      sum: { en: 'Open the tracking portal and sign in with your username and password.', ar: 'افتح بوابة التتبع وسجّل الدخول باسم المستخدم وكلمة المرور.' },
      steps: [
        { en: 'Open **track.fleetroot.com** in your browser.', ar: 'افتح **track.fleetroot.com** في المتصفح.' },
        { en: 'Enter your **Username / Email** and **Password**.', ar: 'أدخل **Username / Email** و**Password**.' },
        { en: 'Tick **Remember Me** only on a computer that you alone use.', ar: 'فعّل **Remember Me** فقط على جهاز تستخدمه وحدك.' },
        { en: 'Click **Login**. Your home page opens, which is the Overview dashboard unless your administrator changed it.', ar: 'انقر **Login**. تفتح صفحتك الرئيسية، وهي لوحة Overview ما لم يغيّرها المسؤول.' },
        { en: 'Forgot your password? Click **Forgot?** on the login page and follow the steps.', ar: 'نسيت كلمة المرور؟ انقر **Forgot?** في صفحة الدخول واتبع الخطوات.' },
      ] },
    { id: 'kb-chatbot', module: 'fleet', group: 'start', kw: 'chatbot chat bot assistant ai ask question report excel api key claude المساعد',
      t: { en: 'Use the Fleetroot ChatBot', ar: 'استخدام Fleetroot ChatBot' },
      sum: { en: 'Get reports and answers from your own Fleetroot account. Fleetroot support connects it for you.', ar: 'احصل على التقارير والإجابات من حساب Fleetroot الخاص بك. يقوم دعم Fleetroot بربطه لك.' },
      steps: [
        { en: 'Fleetroot support connects the ChatBot to your Fleetroot account. If it says it is not connected yet, contact **support@fleetroot.com**.', ar: 'يقوم دعم Fleetroot بربط ChatBot بحساب Fleetroot الخاص بك. إذا ظهر أنه غير مربوط بعد، تواصل مع **support@fleetroot.com**.' },
        { en: 'In this Knowledge Base, click **ChatBot** at the bottom right.', ar: 'في قاعدة المعرفة هذه، انقر **ChatBot** أسفل اليمين.' },
        { en: 'Pick a product, then a report and a period. The answer shows a summary and a table, with **Download Excel** for every row.', ar: 'اختر منتجًا ثم تقريرًا وفترة. تظهر الإجابة كملخص وجدول، مع **Download Excel** لكل الصفوف.' },
        { en: '**How do I…? (guides)** finds the right step-by-step guide. It is free.', ar: '**How do I…? (guides)** يجد الدليل المناسب خطوة بخطوة. وهو مجاني.' },
        { en: '**Ask AI a question** lets you type anything else, for example "Which vehicles overspeeded yesterday?". Each typed question uses one of your daily AI questions.', ar: '**Ask AI a question** يتيح لك كتابة أي سؤال آخر، مثل "أي المركبات تجاوزت السرعة أمس؟". كل سؤال مكتوب يستخدم أحد أسئلة AI اليومية.' },
        { en: 'If your account lets you set it up yourself, the ChatBot shows a gear icon (**ChatBot settings**). There you paste your Fleetroot API key (Fleetroot: gear icon → **Setting** → **Integrations** → **API Key** → **Copy**), or add your own Claude API key.', ar: 'إذا كان حسابك يسمح لك بإعداده بنفسك، يظهر في ChatBot رمز الترس (**ChatBot settings**). هناك تلصق مفتاح Fleetroot API (في Fleetroot: أيقونة الترس ← **Setting** ← **Integrations** ← **API Key** ← **Copy**)، أو تضيف مفتاح Claude API الخاص بك.' },
      ],
      faq: [
        { q: { en: 'Can the ChatBot change my data?', ar: 'هل يمكن لـ ChatBot تغيير بياناتي؟' }, a: { en: 'No. It only reads. It cannot create, edit or delete anything in Fleetroot.', ar: 'لا. إنه يقرأ فقط ولا يمكنه إنشاء أو تعديل أو حذف أي شيء في Fleetroot.' } },
        { q: { en: 'Is my API key safe?', ar: 'هل مفتاح API آمن؟' }, a: { en: 'It is stored encrypted and is never shown again; you only see its last 4 characters. Contact Fleetroot support to remove it.', ar: 'يُحفظ مشفّرًا ولا يُعرض مرة أخرى؛ ترى آخر 4 أحرف فقط. تواصل مع دعم Fleetroot لحذفه.' } },
      ] },
    { id: 'navigation', module: 'fleet', group: 'start',
      t: { en: 'Find your way around', ar: 'التنقل في النظام' },
      sum: { en: 'Everything is reached from the dark bar at the top of the screen.', ar: 'يمكنك الوصول إلى كل شيء من الشريط الداكن أعلى الشاشة.' },
      steps: [
        { en: '**Fleet** opens the three fleet views: **Overview**, **Workspace** and **Birds Eye View**.', ar: '**Fleet** يفتح طرق العرض الثلاث: **Overview** و**Workspace** و**Birds Eye View**.' },
        { en: '**Reports** opens the full list of reports.', ar: '**Reports** يفتح قائمة التقارير كاملة.' },
        { en: '**MORE** holds **Service** (all maintenance screens), **Add-On**, **Driver Scorecards** and **Analytics**.', ar: '**MORE** يضم **Service** (شاشات الصيانة كلها) و**Add-On** و**Driver Scorecards** و**Analytics**.' },
        { en: 'On the right: the bell shows alerts, the gear opens **Setting**, the question mark opens **Help and Support**, and the person icon opens your profile.', ar: 'على اليمين: الجرس للتنبيهات، والترس لفتح **Setting**، وعلامة الاستفهام لـ **Help and Support**، وأيقونة الشخص لملفك الشخصي.' },
      ] },
    { id: 'right-click', module: 'fleet', group: 'start',
      t: { en: 'Edit or delete any record (right-click)', ar: 'تعديل أي سجل أو حذفه (النقر بزر الفأرة الأيمن)' },
      sum: { en: 'In Fleetroot, the actions for a record are on its right-click menu, not on buttons.', ar: 'في Fleetroot، توجد إجراءات أي سجل في قائمة النقر بالزر الأيمن، وليست على أزرار.' },
      steps: [
        { en: 'Open the list, for example vehicles, drivers, users or reminders.', ar: 'افتح القائمة، مثل المركبات أو السائقين أو المستخدمين أو التذكيرات.' },
        { en: 'Right-click anywhere on the record\'s row.', ar: 'انقر بزر الفأرة الأيمن في أي مكان على صف السجل.' },
        { en: 'Choose an action such as **Edit** or **Delete**. The options depend on the list.', ar: 'اختر إجراءً مثل **Edit** أو **Delete**. تختلف الخيارات حسب القائمة.' },
        { en: 'A delete asks you to confirm with **YES** or **NO**. Deleted records cannot be recovered.', ar: 'يطلب الحذف التأكيد بـ **YES** أو **NO**. لا يمكن استعادة السجلات المحذوفة.' },
        { en: 'To add a record, click the blue **New** button at the top right of the list.', ar: 'لإضافة سجل، انقر الزر الأزرق **New** أعلى يمين القائمة.' },
      ] },

    /* ---------------- Tracking ---------------- */
    { id: 'overview', module: 'fleet', group: 'track',
      t: { en: 'Overview dashboard', ar: 'لوحة Overview' },
      sum: { en: 'Your at-a-glance view: vehicle list, live map and today\'s performance.', ar: 'نظرة سريعة: قائمة المركبات، والخريطة المباشرة، وأداء اليوم.' },
      steps: [
        { en: 'Open **Fleet → Overview**.', ar: 'افتح **Fleet ← Overview**.' },
        { en: 'Click a status tile to filter the list: **All**, **Running** (moving), **Idle** (engine on, not moving), **Stopped** (engine off) or **Delayed data** (tracker has not reported recently).', ar: 'انقر مربع حالة لتصفية القائمة: **All** و**Running** (تتحرك) و**Idle** (المحرك يعمل دون حركة) و**Stopped** (المحرك متوقف) و**Delayed data** (لم يُرسل الجهاز بيانات مؤخرًا).' },
        { en: 'Use **Select Group** and **Search** to narrow the list. Scroll it sideways to see speed, driver, odometer and more.', ar: 'استخدم **Select Group** و**Search** لتضييق القائمة. مرّر أفقيًا لرؤية السرعة والسائق وعدّاد المسافة وغيرها.' },
        { en: 'Click the three dots at the start of a row for quick actions: **Workspace**, **Location History**, **Share Location**, **Update Odometer**, **Edit Asset** and **Note**.', ar: 'انقر النقاط الثلاث في بداية الصف لإجراءات سريعة: **Workspace** و**Location History** و**Share Location** و**Update Odometer** و**Edit Asset** و**Note**.' },
        { en: 'The right panel shows **Today\'s Performance** and **Last 5 Days Performance**. Its icons switch between fleet, territory and group views.', ar: 'تعرض اللوحة اليمنى **Today\'s Performance** و**Last 5 Days Performance**، وتبدّل أيقوناتها بين عرض الأسطول والمناطق والمجموعات.' },
      ],
      note: { en: '**Engine Cut Off** in the same menu stops the engine remotely where the tracker supports it. Use it only when the vehicle is safely stopped and your company allows it.', ar: 'خيار **Engine Cut Off** في القائمة نفسها يوقف المحرك عن بُعد إذا كان الجهاز يدعمه. استخدمه فقط عندما تكون المركبة متوقفة بأمان وتسمح به شركتك.' } },
    { id: 'live-tracking', module: 'fleet', group: 'track',
      t: { en: 'Live tracking in Workspace', ar: 'التتبع المباشر في Workspace' },
      sum: { en: 'Follow vehicles on a full-screen live map and open any vehicle\'s details.', ar: 'تابع المركبات على خريطة مباشرة بملء الشاشة وافتح تفاصيل أي مركبة.' },
      steps: [
        { en: 'Open **Fleet → Workspace**.', ar: 'افتح **Fleet ← Workspace**.' },
        { en: 'Use the status buttons above the map to show all, running, idle, stopped or delayed vehicles.', ar: 'استخدم أزرار الحالة أعلى الخريطة لعرض كل المركبات أو المتحركة أو المتوقفة أو المتأخرة.' },
        { en: 'Click a vehicle on the map. Its card shows the address, driver, speed, status, odometer and sensor readings.', ar: 'انقر مركبة على الخريطة. تعرض بطاقتها العنوان والسائق والسرعة والحالة وعدّاد المسافة وقراءات الحساسات.' },
        { en: 'From the card, **History** replays the route, **Share** sends the live location and **Navigate** gives directions to the vehicle.', ar: 'من البطاقة: **History** لإعادة تشغيل المسار، و**Share** لمشاركة الموقع المباشر، و**Navigate** للاتجاهات إلى المركبة.' },
        { en: 'Keep **Auto Refresh** ticked in the right panel so positions update by themselves.', ar: 'أبقِ **Auto Refresh** مفعّلًا في اللوحة اليمنى ليتحدّث الموقع تلقائيًا.' },
      ] },
    { id: 'route-history', module: 'fleet', group: 'track',
      t: { en: 'Replay a vehicle\'s route', ar: 'إعادة تشغيل مسار مركبة' },
      sum: { en: 'See where a vehicle went and play the trip back on the map.', ar: 'اعرف أين ذهبت المركبة وشغّل الرحلة على الخريطة.' },
      steps: [
        { en: 'Open **Fleet → Workspace** and click the **History** tab in the right panel.', ar: 'افتح **Fleet ← Workspace** وانقر تبويب **History** في اللوحة اليمنى.' },
        { en: 'Select the vehicle.', ar: 'اختر المركبة.' },
        { en: 'Choose a period: **1 H**, **1D**, **2D**, **4D**, **1W**, or the calendar for your own dates.', ar: 'اختر فترة: **1 H** أو **1D** أو **2D** أو **4D** أو **1W**، أو التقويم لتواريخ محددة.' },
        { en: 'Tick **Animate** and pick a speed from **1x** to **4x**. Keep **Auto Correct** ticked to snap the route to the roads.', ar: 'فعّل **Animate** واختر السرعة من **1x** إلى **4x**. أبقِ **Auto Correct** مفعّلًا لمطابقة المسار مع الطرق.' },
        { en: 'The route is drawn on the map. If nothing appears, the vehicle did not move in that period.', ar: 'يُرسم المسار على الخريطة. إن لم يظهر شيء، فالمركبة لم تتحرك خلال تلك الفترة.' },
      ] },
    { id: 'birds-eye', module: 'fleet', group: 'track',
      t: { en: 'Birds Eye View', ar: 'عرض Birds Eye View' },
      sum: { en: 'A small live map for every vehicle side by side, ideal for a control-room screen.', ar: 'خريطة مباشرة صغيرة لكل مركبة جنبًا إلى جنب، مناسبة لشاشة غرفة التحكم.' },
      steps: [
        { en: 'Open **Fleet → Birds Eye View**.', ar: 'افتح **Fleet ← Birds Eye View**.' },
        { en: 'Each tile shows the vehicle, its speed, alert count and time since the last update.', ar: 'يعرض كل مربع المركبة وسرعتها وعدد تنبيهاتها والوقت منذ آخر تحديث.' },
        { en: 'Use **Map** or **Satellite** on any tile to change its map style.', ar: 'استخدم **Map** أو **Satellite** في أي مربع لتغيير نمط الخريطة.' },
      ] },

    /* ---------------- Reports & alerts ---------------- */
    { id: 'run-report', module: 'fleet', group: 'reports',
      t: { en: 'Run a report', ar: 'تشغيل تقرير' },
      sum: { en: 'Pick a report, choose dates and vehicles, then export the result.', ar: 'اختر تقريرًا، وحدد التواريخ والمركبات، ثم صدّر النتيجة.' },
      steps: [
        { en: 'Click **Reports** in the top bar.', ar: 'انقر **Reports** في الشريط العلوي.' },
        { en: 'Click a report name, for example **Trip/Route Report**. Use **Search here** to find one quickly.', ar: 'انقر اسم تقرير، مثل **Trip/Route Report**. استخدم **Search here** للبحث بسرعة.' },
        { en: 'Click the date box and choose a period, such as **Last 7 Days**, or **Custom Range**.', ar: 'انقر مربع التاريخ واختر فترة مثل **Last 7 Days** أو **Custom Range**.' },
        { en: 'Choose a vehicle, or **All**.', ar: 'اختر مركبة أو **All**.' },
        { en: 'Click **Search**. Totals appear above the table.', ar: 'انقر **Search**. تظهر الإجماليات أعلى الجدول.' },
        { en: 'Use **Export to: Excel**, **Print** or **Mail** to share the result.', ar: 'استخدم **Export to: Excel** أو **Print** أو **Mail** لمشاركة النتيجة.' },
      ],
      note: { en: 'Reports are grouped as Trip, Incident, Summary, Driving Violations, Driver Usage, Visual Charts, Advanced, Raw Data and Maintenance. Click the star next to a report to keep it as a favourite.', ar: 'التقارير مقسمة إلى: الرحلات، والحوادث، والملخصات، ومخالفات القيادة، واستخدام السائقين، والرسوم البيانية، والمتقدمة، والبيانات الخام، والصيانة. انقر النجمة بجانب التقرير لحفظه في المفضلة.' },
      demo: [
        { img: 'r1-dashboard', at: [21.23, 2.85, 2.56, 1.81], en: 'Click **Reports** in the top bar.', ar: 'انقر **Reports** في الشريط العلوي.' },
        { img: 'r2-reports', at: [7.03, 34.2, 5.89, 2.16], en: 'Pick a report, here **Trip/Route Report**.', ar: 'اختر تقريرًا، هنا **Trip/Route Report**.' },
        { img: 'r3-report', at: [13.45, 14.91, 15.14, 3.53], en: 'Click the date box.', ar: 'انقر مربع التاريخ.' },
        { img: 'r4-date-open', at: [17.34, 25.29, 7.29, 3.13], en: 'Choose a period, for example **Last 7 Days**.', ar: 'اختر فترة، مثل **Last 7 Days**.' },
        { img: 'r5-date-set', at: [25.24, 14.91, 8.14, 3.53], en: 'Open the vehicle list.', ar: 'افتح قائمة المركبات.' },
        { img: 'r6-vehicle-open', at: [25.23, 22.23, 8.13, 3.37], en: 'Choose **All**, or a single vehicle.', ar: 'اختر **All** أو مركبة واحدة.' },
        { img: 'r7-all-results', at: [29.8, 14.91, 3.72, 3.53], en: 'Click **Search**. Totals and the trip table appear.', ar: 'انقر **Search**. تظهر الإجماليات وجدول الرحلات.' },
        { img: 'r7-all-results', at: [87.91, 14.91, 15.84, 3.57], act: 'look', en: 'Export to **Excel**, **Print** or **Mail** the result.', ar: 'صدّر النتيجة إلى **Excel** أو **Print** أو **Mail**.' },
      ] },
    { id: 'alerts', module: 'fleet', group: 'reports',
      t: { en: 'View alerts', ar: 'عرض التنبيهات' },
      sum: { en: 'See overspeeding, geofence and other alerts for any vehicle and date.', ar: 'اطّلع على تنبيهات السرعة الزائدة والسياج الجغرافي وغيرها لأي مركبة وتاريخ.' },
      steps: [
        { en: 'Click the bell in the top bar to see the latest alerts.', ar: 'انقر الجرس في الشريط العلوي لرؤية أحدث التنبيهات.' },
        { en: 'Click **SHOW ALL** to open the **Alert** page.', ar: 'انقر **SHOW ALL** لفتح صفحة **Alert**.' },
        { en: 'Pick dates at the top, and **ALL VEHICLES** or one vehicle on the left.', ar: 'اختر التواريخ في الأعلى، ثم **ALL VEHICLES** أو مركبة واحدة على اليسار.' },
        { en: 'The chart shows the mix of alerts. The tiles count each type, such as Over Speed, Idling, Geo/Territory Fence and Rash Driving.', ar: 'يعرض الرسم توزيع التنبيهات، وتحسب المربعات كل نوع مثل Over Speed وIdling وGeo/Territory Fence وRash Driving.' },
      ],
      note: { en: 'Which alerts each vehicle raises is set in **Setting → Alert Settings**.', ar: 'تُحدَّد التنبيهات لكل مركبة من **Setting ← Alert Settings**.' } },

    /* ---------------- Service ---------------- */
    { id: 'service-overview', module: 'fleet', group: 'service',
      t: { en: 'Service and maintenance overview', ar: 'نظرة عامة على الخدمة والصيانة' },
      sum: { en: 'See what is due, open work orders and what you spent.', ar: 'اعرف ما هو مستحق، وأوامر العمل المفتوحة، وما أنفقته.' },
      steps: [
        { en: 'Open **MORE → Service → Overview**.', ar: 'افتح **MORE ← Service ← Overview**.' },
        { en: 'Check **Service Reminders** and **Renewal Reminders**: counts for **All**, **Over Due** and **Due Soon**.', ar: 'راجع **Service Reminders** و**Renewal Reminders**: أعداد **All** و**Over Due** و**Due Soon**.' },
        { en: '**Expenditure** shows spending this month and over the last 6 months, split into services, renewals, fuel, misc. expenses and work orders.', ar: 'يعرض **Expenditure** الإنفاق هذا الشهر وخلال 6 أشهر، مقسمًا إلى الخدمات والتجديدات والوقود والمصاريف الأخرى وأوامر العمل.' },
      ] },
    { id: 'service-reminder', module: 'fleet', group: 'service',
      t: { en: 'Add a service reminder', ar: 'إضافة تذكير صيانة' },
      sum: { en: 'Get reminded when a service is due by distance or date.', ar: 'احصل على تذكير عند استحقاق الصيانة حسب المسافة أو التاريخ.' },
      steps: [
        { en: 'Open **MORE → Service → Service Reminders** and click **New**.', ar: 'افتح **MORE ← Service ← Service Reminders** وانقر **New**.' },
        { en: 'Choose **Asset Wise** (chosen vehicles) or **Group Wise** (a whole group), then the vehicles.', ar: 'اختر **Asset Wise** (مركبات محددة) أو **Group Wise** (مجموعة كاملة)، ثم المركبات.' },
        { en: 'Pick the **Service Type**, such as Oil change. Fleetroot fills in **Next Odometer Due**; change it if needed.', ar: 'اختر **Service Type** مثل Oil change. يملأ Fleetroot حقل **Next Odometer Due**، ويمكنك تعديله.' },
        { en: 'Choose who is notified (driver, **Users**) and how (**SMS**, **Email**, **Mobile App**).', ar: 'حدد من يتلقى التنبيه (السائق و**Users**) وكيف (**SMS** أو **Email** أو **Mobile App**).' },
        { en: 'Click **SUBMIT**. Right-click a reminder later to **Edit**, **Create Service Entry** or **Delete** it.', ar: 'انقر **SUBMIT**. لاحقًا انقر بالزر الأيمن على التذكير لـ **Edit** أو **Create Service Entry** أو **Delete**.' },
      ] },
    { id: 'renewal-reminder', module: 'fleet', group: 'service',
      t: { en: 'Add an insurance or registration reminder', ar: 'إضافة تذكير بتجديد التأمين أو التسجيل' },
      sum: { en: 'Never miss an insurance or registration expiry.', ar: 'لا تفوّت موعد انتهاء التأمين أو التسجيل.' },
      steps: [
        { en: 'Open **MORE → Service → Renewal Reminders** and click **New**.', ar: 'افتح **MORE ← Service ← Renewal Reminders** وانقر **New**.' },
        { en: 'Pick the **Vehicle** and the **Renewal Type**: **Insurance** or **Registration**.', ar: 'اختر **Vehicle** و**Renewal Type**: **Insurance** أو **Registration**.' },
        { en: 'Set **Valid From**, **Valid Upto** and **Remind me before** a number of days.', ar: 'حدد **Valid From** و**Valid Upto** و**Remind me before** بعدد الأيام.' },
        { en: 'Choose notifications and click **SUBMIT**.', ar: 'اختر طريقة التنبيه وانقر **SUBMIT**.' },
      ] },
    { id: 'fuel-log', module: 'fleet', group: 'service',
      t: { en: 'Record a refuel', ar: 'تسجيل تعبئة وقود' },
      sum: { en: 'Log fuel fills with litres, amount and a receipt photo.', ar: 'سجّل تعبئات الوقود باللترات والمبلغ وصورة الإيصال.' },
      steps: [
        { en: 'Open **MORE → Service → Refuel Logs** and click **New**.', ar: 'افتح **MORE ← Service ← Refuel Logs** وانقر **New**.' },
        { en: 'Pick the **Vehicle** and, if you like, the **Driver**.', ar: 'اختر **Vehicle** و**Driver** إن رغبت.' },
        { en: 'Enter **Actual Refill** (litres) and **Amount**. The odometer fills in from the tracker.', ar: 'أدخل **Actual Refill** (باللتر) و**Amount**. يُملأ عدّاد المسافة تلقائيًا من الجهاز.' },
        { en: 'Add a location, receipt and note if needed, then click **SUBMIT**. The list **Total** updates.', ar: 'أضف الموقع والإيصال والملاحظة عند الحاجة، ثم انقر **SUBMIT**. يتحدّث **Total** في القائمة.' },
      ] },
    { id: 'misc-expense', module: 'fleet', group: 'service',
      t: { en: 'Add an expense (parking, Salik)', ar: 'إضافة مصروف (مواقف، سالك)' },
      sum: { en: 'Record other vehicle costs such as parking fares and Salik tolls.', ar: 'سجّل تكاليف المركبة الأخرى مثل رسوم المواقف ورسوم سالك.' },
      steps: [
        { en: 'Open **MORE → Service → Misc. Expense** and click **New**.', ar: 'افتح **MORE ← Service ← Misc. Expense** وانقر **New**.' },
        { en: 'Pick the **Vehicle** and **Misc Type**, for example **Parking fare** or **Salik**.', ar: 'اختر **Vehicle** و**Misc Type** مثل **Parking fare** أو **Salik**.' },
        { en: 'Enter the **Date** and **Amount**, attach the receipt and click **SUBMIT**.', ar: 'أدخل **Date** و**Amount**، وأرفق الإيصال، ثم انقر **SUBMIT**.' },
      ] },
    { id: 'work-order', module: 'fleet', group: 'service',
      t: { en: 'Create a work order', ar: 'إنشاء أمر عمل' },
      sum: { en: 'Send a repair job to a vendor and mark damage on the car diagram.', ar: 'أرسل مهمة إصلاح إلى مورّد وحدّد الأضرار على مخطط السيارة.' },
      steps: [
        { en: 'Open **MORE → Service → Work Order** and click **New**.', ar: 'افتح **MORE ← Service ← Work Order** وانقر **New**.' },
        { en: 'Pick the **Vehicle**. Model, type, group and odometer fill in by themselves.', ar: 'اختر **Vehicle**. تُملأ الطراز والنوع والمجموعة وعدّاد المسافة تلقائيًا.' },
        { en: 'Set **Start Date**, **Exp. End Date**, **Vendor** and **PO No**.', ar: 'حدد **Start Date** و**Exp. End Date** و**Vendor** و**PO No**.' },
        { en: 'Under **Issue Details**, add each issue. Use **+ Create new** if it is not listed.', ar: 'في **Issue Details** أضف كل مشكلة. استخدم **+ Create new** إن لم تكن موجودة.' },
        { en: 'To mark damage, pick a marker above the diagram, click the spot, type a comment and click **Save**.', ar: 'لتحديد الضرر، اختر علامة أعلى المخطط، وانقر الموضع، واكتب تعليقًا، ثم انقر **Save**.' },
        { en: 'Click **SUBMIT**.', ar: 'انقر **SUBMIT**.' },
      ] },

    /* ---------------- Insights ---------------- */
    { id: 'driver-scorecards', module: 'fleet', group: 'insight',
      t: { en: 'Driver Scorecards', ar: 'بطاقات أداء السائقين' },
      sum: { en: 'Rate how safely each driver drives and set how scores are counted.', ar: 'قيّم أمان قيادة كل سائق وحدّد طريقة احتساب النقاط.' },
      steps: [
        { en: 'Open **MORE → Driver Scorecards**, choose dates, vehicles and drivers, and click **Search**.', ar: 'افتح **MORE ← Driver Scorecards**، واختر التواريخ والمركبات والسائقين، ثم انقر **Search**.' },
        { en: '**Dashboard** counts harsh braking, harsh cornering, sudden acceleration and over speed.', ar: 'يحسب **Dashboard** الكبح المفاجئ والانعطاف الحاد والتسارع المفاجئ وتجاوز السرعة.' },
        { en: '**Driver Score Board** gives each driver a rating and stars.', ar: 'يمنح **Driver Score Board** كل سائق تقييمًا ونجومًا.' },
        { en: 'Click **Configuration** to set the speed limit, durations and penalty points, and the points for each score.', ar: 'انقر **Configuration** لتحديد حد السرعة والمدد ونقاط الجزاء، والنقاط لكل درجة.' },
      ] },
    { id: 'analytics', module: 'fleet', group: 'insight',
      t: { en: 'Analytics dashboard', ar: 'لوحة التحليلات' },
      sum: { en: 'Fleet-wide averages, trends, offline trackers and violations.', ar: 'متوسطات الأسطول والاتجاهات والأجهزة غير المتصلة والمخالفات.' },
      steps: [
        { en: 'Open **MORE → Analytics**.', ar: 'افتح **MORE ← Analytics**.' },
        { en: 'The top cards give last month\'s daily averages: mileage, driving time, idle time, trips and refuels.', ar: 'تعرض البطاقات العلوية متوسطات الشهر الماضي اليومية: المسافة ووقت القيادة ووقت التوقف والرحلات والتعبئة.' },
        { en: '**Watch Log Report** shows trackers offline for 2–3, 4–21 or more than 21 days.', ar: 'يعرض **Watch Log Report** الأجهزة غير المتصلة لمدة 2–3 أيام أو 4–21 يومًا أو أكثر من 21 يومًا.' },
        { en: 'Change the dates, group or vehicles at the top and click **Search** to refresh.', ar: 'غيّر التواريخ أو المجموعة أو المركبات في الأعلى وانقر **Search** للتحديث.' },
      ] },
    /* ---------------- Settings ---------------- */
    { id: 'vehicles', module: 'fleet', group: 'settings',
      t: { en: 'Update vehicle details', ar: 'تحديث بيانات المركبة' },
      sum: { en: 'Keep each vehicle\'s driver, group, documents and expiry dates up to date.', ar: 'حافظ على تحديث سائق كل مركبة ومجموعتها ووثائقها وتواريخ انتهائها.' },
      steps: [
        { en: 'Click the gear icon, then **Vehicle**.', ar: 'انقر أيقونة الترس ثم **Vehicle**.' },
        { en: 'Right-click a vehicle and choose **Edit**. Other options are **Asset Setting**, **Note** and **Update Status**.', ar: 'انقر بالزر الأيمن على مركبة واختر **Edit**. الخيارات الأخرى: **Asset Setting** و**Note** و**Update Status**.' },
        { en: 'Update the driver, group, fuel type, tank capacity and photo.', ar: 'حدّث السائق والمجموعة ونوع الوقود وسعة الخزان والصورة.' },
        { en: 'Under **Document Details**, enter registration, insurance and fuel card dates and tick **Remind Expiry**.', ar: 'في **Document Details** أدخل تواريخ التسجيل والتأمين وبطاقة الوقود وفعّل **Remind Expiry**.' },
        { en: 'Click **SUBMIT**.', ar: 'انقر **SUBMIT**.' },
      ],
      note: { en: 'Vehicles are added by your GPS provider when a tracker is installed, so there is no Delete option.', ar: 'يضيف مزوّد GPS المركبات عند تركيب الجهاز، لذلك لا يوجد خيار حذف.' } },
    { id: 'alert-settings', module: 'fleet', group: 'settings',
      t: { en: 'Set up an alert', ar: 'إعداد تنبيه' },
      sum: { en: 'Choose which alerts each vehicle raises and who is told.', ar: 'اختر التنبيهات لكل مركبة ومن يتم إبلاغه.' },
      steps: [
        { en: 'Click the gear icon, then **Alert Settings**. A green tick means that alert is on.', ar: 'انقر أيقونة الترس ثم **Alert Settings**. العلامة الخضراء تعني أن التنبيه مفعّل.' },
        { en: 'Click the cell where a vehicle meets an alert, for example **Over Speed**.', ar: 'انقر الخانة التي تلتقي فيها المركبة بالتنبيه، مثل **Over Speed**.' },
        { en: 'Enter the rule, for example **Speed** 120 km/h for 1 minute. The grey sentence confirms it.', ar: 'أدخل القاعدة، مثل **Speed** 120 كم/س لمدة دقيقة. تؤكد الجملة الرمادية ذلك.' },
        { en: 'Choose who is notified and how, then click **SUBMIT**.', ar: 'حدد من يتلقى التنبيه وكيف، ثم انقر **SUBMIT**.' },
      ] },
    { id: 'drivers', module: 'fleet', group: 'settings',
      t: { en: 'Add and manage drivers', ar: 'إضافة السائقين وإدارتهم' },
      sum: { en: 'Add drivers, invite them to the app and manage them with right-click.', ar: 'أضف السائقين وادعُهم إلى التطبيق وأدرهم بالنقر الأيمن.' },
      steps: [
        { en: 'Click the gear icon, then **Driver**, then **New**.', ar: 'انقر أيقونة الترس ثم **Driver** ثم **New**.' },
        { en: 'Enter **Name** and **Mobile**, and if you like **Code**, **Team** and **Geo Fence**.', ar: 'أدخل **Name** و**Mobile**، وإن رغبت **Code** و**Team** و**Geo Fence**.' },
        { en: 'Switch on **Send Invitation SMS** to text the driver a link to the driver app, then click **SUBMIT**.', ar: 'فعّل **Send Invitation SMS** لإرسال رابط تطبيق السائق، ثم انقر **SUBMIT**.' },
        { en: 'Right-click a driver to **Edit**, **Deactivate**, **Delete** or **Release Rfid**.', ar: 'انقر بالزر الأيمن على سائق لـ **Edit** أو **Deactivate** أو **Delete** أو **Release Rfid**.' },
      ] },
    { id: 'groups', module: 'fleet', group: 'settings',
      t: { en: 'Create groups and teams', ar: 'إنشاء المجموعات والفرق' },
      sum: { en: 'Group vehicles to filter maps, lists and reports.', ar: 'جمّع المركبات لتصفية الخرائط والقوائم والتقارير.' },
      steps: [
        { en: 'Click the gear icon, then **Group/Team**, then **New**.', ar: 'انقر أيقونة الترس ثم **Group/Team** ثم **New**.' },
        { en: 'Enter a **Name** and pick a colour.', ar: 'أدخل **Name** واختر لونًا.' },
        { en: 'Tick the vehicles in the group and click **SUBMIT**.', ar: 'حدد مركبات المجموعة وانقر **SUBMIT**.' },
      ] },
    { id: 'users', module: 'fleet', group: 'settings',
      t: { en: 'Manage users', ar: 'إدارة المستخدمين' },
      sum: { en: 'Give colleagues their own Fleetroot login with the right access.', ar: 'امنح زملاءك حسابات Fleetroot خاصة بصلاحيات مناسبة.' },
      steps: [
        { en: 'Click the gear icon, then **Users**, then **New**.', ar: 'انقر أيقونة الترس ثم **Users** ثم **New**.' },
        { en: 'Enter name, **Email / Username**, password, phone and **Role**, and choose which **Groups** they can see.', ar: 'أدخل الاسم و**Email / Username** وكلمة المرور والهاتف و**Role**، واختر **Groups** التي يمكنه رؤيتها.' },
        { en: 'Click **SUBMIT**. Right-click a user to **Change Password**, **Deactivate**, **Edit** or **Delete**.', ar: 'انقر **SUBMIT**. انقر بالزر الأيمن على مستخدم لـ **Change Password** أو **Deactivate** أو **Edit** أو **Delete**.' },
      ] },
    { id: 'poi', module: 'fleet', group: 'settings',
      t: { en: 'Save places (POI and zones)', ar: 'حفظ الأماكن (POI والمناطق)' },
      sum: { en: 'Save depots and customer sites for POI reports and fence alerts.', ar: 'احفظ المستودعات ومواقع العملاء لتقارير POI وتنبيهات السياج.' },
      steps: [
        { en: 'Click the gear icon, then **POI/Zone**, then **New**.', ar: 'انقر أيقونة الترس ثم **POI/Zone** ثم **New**.' },
        { en: 'Enter the **Name** and **Description**, then search the address or move the marker.', ar: 'أدخل **Name** و**Description**، ثم ابحث عن العنوان أو حرّك العلامة.' },
        { en: 'Drag **Radius** to size the circle, or draw a shape with the tools above the map.', ar: 'اسحب **Radius** لتحديد حجم الدائرة، أو ارسم شكلًا بالأدوات أعلى الخريطة.' },
        { en: 'Choose the **POI Type** and click **SUBMIT**. Use the three dots in the list to edit or delete.', ar: 'اختر **POI Type** وانقر **SUBMIT**. استخدم النقاط الثلاث في القائمة للتعديل أو الحذف.' },
      ] },
    { id: 'company-settings', module: 'fleet', group: 'settings',
      t: { en: 'Company settings', ar: 'إعدادات الشركة' },
      sum: { en: 'Logo, home page, time zone, units and daily summary email.', ar: 'الشعار والصفحة الرئيسية والمنطقة الزمنية والوحدات وبريد الملخص اليومي.' },
      steps: [
        { en: 'Click the gear icon, then **Company Settings**.', ar: 'انقر أيقونة الترس ثم **Company Settings**.' },
        { en: 'Set your logo, **Landing Page**, **Time Zone**, date and time formats, currency, distance and fuel units.', ar: 'حدد الشعار و**Landing Page** و**Time Zone** وتنسيق التاريخ والوقت والعملة ووحدات المسافة والوقود.' },
        { en: 'Add addresses under **Daily Summary Email Setup** to get a daily email.', ar: 'أضف العناوين في **Daily Summary Email Setup** لتلقي بريد يومي.' },
        { en: 'Click **SUBMIT**, then sign out and in again for the changes to apply.', ar: 'انقر **SUBMIT** ثم سجّل الخروج والدخول مجددًا لتطبيق التغييرات.' },
      ] },

    /* ---------------- Help ---------------- */
    { id: 'support', module: 'fleet', group: 'help',
      t: { en: 'Get help and manage your profile', ar: 'الحصول على المساعدة وإدارة ملفك' },
      sum: { en: 'Raise a support ticket, change your password, language or theme.', ar: 'افتح تذكرة دعم، وغيّر كلمة المرور أو اللغة أو المظهر.' },
      steps: [
        { en: 'Click the question mark in the top bar and choose **Support Ticket** to raise or track a ticket.', ar: 'انقر علامة الاستفهام في الشريط العلوي واختر **Support Ticket** لفتح تذكرة أو متابعتها.' },
        { en: 'Click the person icon to **Change Password**, choose your **Language** and **Theme**, or **Log Out**.', ar: 'انقر أيقونة الشخص لـ **Change Password** أو اختيار **Language** و**Theme** أو **Log Out**.' },
        { en: 'Switch on **Web Notifications** to get pop-up alerts in your browser.', ar: 'فعّل **Web Notifications** لتلقي التنبيهات في المتصفح.' },
      ] },
    { id: 'faq', module: 'fleet', group: 'help',
      t: { en: 'Common questions', ar: 'أسئلة شائعة' },
      sum: { en: 'Quick answers to the questions customers ask most.', ar: 'إجابات سريعة لأكثر الأسئلة شيوعًا.' },
      faq: [
        { q: { en: 'A vehicle shows "Delayed data". What does it mean?', ar: 'تظهر مركبة بحالة "Delayed data". ماذا يعني ذلك؟' },
          a: { en: 'The tracker has not reported recently: no signal, an underground car park, a disconnected battery or a faulty device. If it lasts more than a day, contact support.', ar: 'لم يُرسل الجهاز بيانات مؤخرًا بسبب ضعف الإشارة أو موقف تحت الأرض أو فصل البطارية أو عطل في الجهاز. إذا استمر أكثر من يوم، تواصل مع الدعم.' } },
        { q: { en: 'History shows nothing for my vehicle.', ar: 'لا يظهر أي سجل لمركبتي.' },
          a: { en: 'The vehicle did not move in that period or the tracker was offline. Try a longer period such as 1W.', ar: 'لم تتحرك المركبة خلال تلك الفترة أو كان الجهاز غير متصل. جرّب فترة أطول مثل 1W.' } },
        { q: { en: 'How do I edit or delete something?', ar: 'كيف أعدّل أو أحذف سجلًا؟' },
          a: { en: 'Right-click its row in the list and choose Edit or Delete.', ar: 'انقر بالزر الأيمن على صفه في القائمة واختر Edit أو Delete.' } },
        { q: { en: 'I am not getting alert notifications.', ar: 'لا تصلني إشعارات التنبيهات.' },
          a: { en: 'Check the alert is on for that vehicle in Alert Settings, that you are listed under Users, and that SMS, Email or Mobile App is ticked. SMS and email also need an Add-On channel.', ar: 'تأكد من تفعيل التنبيه للمركبة في Alert Settings، وأنك ضمن Users، وأن SMS أو Email أو Mobile App مفعّل. يحتاج SMS والبريد أيضًا إلى قناة من Add-On.' } },
        { q: { en: 'My company settings did not change.', ar: 'لم تتغير إعدادات الشركة.' },
          a: { en: 'Sign out and sign in again after saving.', ar: 'سجّل الخروج ثم الدخول مجددًا بعد الحفظ.' } },
      ] },
  ],
};

/* =====================================================================
   Animated "Watch how" demos (real screenshots in public/img/kb/).
   Each step: img, at: [centre X %, centre Y %, width %, height %],
   act: 'look' to highlight without a click, en / ar caption.
   ===================================================================== */
(function () {
  const D = (img, at, en, ar, act) => (act ? { img, at, act, en, ar } : { img, at, en, ar });
  const L = 'look';
  const demos = {
    navigation: [
      D('o1-dashboard', [16.76, 2.92, 3.4, 3.4], 'Click **Fleet** in the dark top bar.', 'انقر **Fleet** في الشريط العلوي الداكن.'),
      D('nav-fleet-menu', [21.6, 11.5, 11.4, 11.5], 'It holds **Overview**, **Workspace** and **Birds Eye View**.', 'يضم **Overview** و**Workspace** و**Birds Eye View**.', L),
      D('o1-dashboard', [21.23, 2.85, 3.6, 3.4], '**Reports** opens the full list of reports.', '**Reports** يفتح قائمة التقارير كاملة.', L),
      D('o1-dashboard', [26.3, 2.9, 4.6, 3.2], 'Click **MORE** for the other screens.', 'انقر **MORE** لبقية الشاشات.'),
      D('nav-more-service', [30.6, 17.7, 13, 24], '**Service**, **Add-On**, **Driver Scorecards** and **Analytics** live here.', 'هنا **Service** و**Add-On** و**Driver Scorecards** و**Analytics**.', L),
      D('o1-dashboard', [93.6, 2.4, 10, 4.5], 'On the right: alerts, **Setting**, **Help and Support** and your profile.', 'على اليمين: التنبيهات و**Setting** و**Help and Support** وملفك الشخصي.', L),
    ],
    'right-click': [
      D('vh1-list', [50, 25.2, 96, 4.4], 'Open a list, here **Vehicle**, and right-click a row.', 'افتح قائمة، هنا **Vehicle**، وانقر بالزر الأيمن على صف.'),
      D('vh2-menu', [28.1, 33.2, 7.2, 14.4], 'The record\'s actions appear: **Edit**, **Asset Setting**, **Note**, **Update Status**.', 'تظهر إجراءات السجل: **Edit** و**Asset Setting** و**Note** و**Update Status**.', L),
      D('dr2-menu', [36.1, 36.9, 6.8, 15.6], 'For a driver: **Edit**, **Deactivate**, **Delete**, **Release Rfid**.', 'للسائق: **Edit** و**Deactivate** و**Delete** و**Release Rfid**.', L),
      D('us2-menu', [40.9, 32.4, 8.4, 15.2], 'For a user: **Change Password**, **Deactivate**, **Edit**, **Delete**.', 'للمستخدم: **Change Password** و**Deactivate** و**Edit** و**Delete**.', L),
      D('dr1-list', [94.3, 11.5, 4, 3.2], 'To add a record, click the blue **New** button.', 'لإضافة سجل، انقر الزر الأزرق **New**.'),
    ],
    overview: [
      D('o1-dashboard', [16.4, 15.2, 32, 9], 'The tiles count vehicles by status.', 'تحسب المربعات المركبات حسب الحالة.', L),
      D('o1-dashboard', [10, 15.2, 7, 9], 'Click a tile, for example **Running**, to filter the list.', 'انقر مربعًا، مثل **Running**، لتصفية القائمة.'),
      D('o1-dashboard', [16.5, 30, 32, 10], 'The list shows each vehicle. Scroll sideways for more columns.', 'تعرض القائمة كل مركبة. مرّر أفقيًا لمزيد من الأعمدة.', L),
      D('o1-dashboard', [1.2, 30.1, 1.4, 3], 'Click the three dots at the start of a row.', 'انقر النقاط الثلاث في بداية الصف.'),
      D('o2-row-menu', [5.8, 43.4, 9.7, 23.5], 'Quick actions: **Workspace**, **Location History**, **Share Location** and more.', 'إجراءات سريعة: **Workspace** و**Location History** و**Share Location** وغيرها.', L),
      D('o1-dashboard', [87.1, 49.4, 24, 12], 'The right panel shows today\'s and the last 5 days\' performance.', 'تعرض اللوحة اليمنى أداء اليوم وآخر 5 أيام.', L),
    ],
    'live-tracking': [
      D('nav-fleet-menu', [18.3, 11.5, 11.4, 3.5], 'Open **Fleet → Workspace**.', 'افتح **Fleet ← Workspace**.'),
      D('lt1-workspace', [49.9, 8.9, 12.8, 3.2], 'Status buttons filter the map: all, running, idle, stopped, delayed.', 'أزرار الحالة تصفّي الخريطة: الكل، متحركة، متوقفة مؤقتًا، متوقفة، متأخرة.', L),
      D('lt1-workspace', [33.5, 88.7, 1.6, 2.5], 'Click a vehicle on the map.', 'انقر مركبة على الخريطة.'),
      D('lt2-marker', [34.1, 74.3, 16.2, 24], 'Its card shows address, driver, speed, status and odometer.', 'تعرض بطاقتها العنوان والسائق والسرعة والحالة وعدّاد المسافة.', L),
      D('lt2-marker', [34.1, 84.5, 16, 3.5], '**History**, **Share** and **Navigate** are on the card.', '**History** و**Share** و**Navigate** موجودة في البطاقة.', L),
      D('lt1-workspace', [88.3, 95.9, 12, 3], 'Keep **Auto Refresh** ticked for live positions.', 'أبقِ **Auto Refresh** مفعّلًا للمواقع المباشرة.', L),
    ],
    'route-history': [
      D('lt1-workspace', [96, 15.8, 7.7, 3.4], 'In **Workspace**, click the **History** tab.', 'في **Workspace**، انقر تبويب **History**.'),
      D('rh1-history', [92.1, 19.5, 15, 4], 'Select the vehicle.', 'اختر المركبة.'),
      D('rh1-history', [92.3, 87.1, 2.4, 3], 'Choose a period, here **2D**.', 'اختر فترة، هنا **2D**.'),
      D('rh1-history', [87.8, 93.9, 7, 3], 'Tick **Animate**.', 'فعّل **Animate**.'),
      D('rh1-history', [95.5, 94.1, 2.4, 3], 'Pick a playback speed, such as **2x**.', 'اختر سرعة التشغيل، مثل **2x**.'),
      D('rh1-history', [88.5, 97.1, 7.4, 2.8], 'Click **Run History**. The route plays on the map.', 'انقر **Run History**. يُعرض المسار على الخريطة.'),
    ],
    'birds-eye': [
      D('nav-fleet-menu', [18.9, 15.3, 11.4, 3.5], 'Open **Fleet → Birds Eye View**.', 'افتح **Fleet ← Birds Eye View**.'),
      D('bev1-tiles', [25, 55, 47.6, 75], 'Each vehicle gets its own live map tile.', 'لكل مركبة مربع خريطة مباشرة خاص بها.', L),
      D('bev1-tiles', [42.7, 15.2, 11, 3], 'The header shows speed, alerts and time since the last update.', 'يعرض الرأس السرعة والتنبيهات والوقت منذ آخر تحديث.', L),
      D('bev1-tiles', [6.6, 20.7, 8.8, 4], 'Switch a tile between **Map** and **Satellite**.', 'بدّل المربع بين **Map** و**Satellite**.'),
    ],
    alerts: [
      D('al1-bell', [90, 2.4, 2.2, 3.6], 'Click the bell for the latest alerts.', 'انقر الجرس لأحدث التنبيهات.'),
      D('al1-bell', [82.5, 11.3, 19.5, 4.6], 'Click **SHOW ALL**.', 'انقر **SHOW ALL**.'),
      D('al2-alerts', [12.8, 9.1, 10, 3.2], 'Set the dates.', 'حدد التواريخ.', L),
      D('al2-alerts', [12.9, 24, 24, 12], 'Pick **ALL VEHICLES** or one vehicle.', 'اختر **ALL VEHICLES** أو مركبة واحدة.', L),
      D('al2-alerts', [61, 38.3, 70, 50], 'The chart shows the mix of alerts.', 'يعرض الرسم توزيع التنبيهات.', L),
      D('al2-alerts', [61, 83, 70, 30], 'Tiles count each alert type.', 'تحسب المربعات كل نوع تنبيه.', L),
    ],
    'service-overview': [
      D('nav-more-service', [43.1, 7.3, 11.4, 3.6], 'Open **MORE → Service → Overview**.', 'افتح **MORE ← Service ← Overview**.'),
      D('so1-overview', [17.1, 31.9, 30.8, 38], '**Service Reminders**: all, overdue and due soon.', '**Service Reminders**: الكل والمتأخر والمستحق قريبًا.', L),
      D('so1-overview', [49.6, 31.9, 30.8, 38], '**Renewal Reminders** for insurance and registration.', '**Renewal Reminders** للتأمين والتسجيل.', L),
      D('so1-overview', [82.1, 20.7, 31, 15], 'Open work orders.', 'أوامر العمل المفتوحة.', L),
      D('so1-overview', [33.4, 76.6, 63.6, 45], '**Expenditure** over the last 6 months.', '**Expenditure** خلال آخر 6 أشهر.', L),
    ],
    'service-reminder': [
      D('nav-more-service', [43.1, 11.3, 11.4, 3.6], 'Open **MORE → Service → Service Reminders**.', 'افتح **MORE ← Service ← Service Reminders**.'),
      D('sr1-list', [94.24, 8.97, 3.71, 3.23], 'Click **New**.', 'انقر **New**.'),
      D('sr2-form', [74.3, 10.4, 9, 3], 'Choose **Asset Wise** or **Group Wise**.', 'اختر **Asset Wise** أو **Group Wise**.', L),
      D('sr2-form', [57.4, 16.1, 42.7, 5], 'Pick the vehicles.', 'اختر المركبات.'),
      D('sr3-type', [48.8, 36.2, 25.6, 3.3], 'Choose the **Service Type**, here **Oil change**.', 'اختر **Service Type**، هنا **Oil change**.'),
      D('sr4-filled', [40.1, 29.5, 8.4, 4], '**Next Odometer Due** fills in. Change it if needed.', 'يُملأ **Next Odometer Due** تلقائيًا، ويمكنك تعديله.', L),
      D('sr4-filled', [41.2, 39.1, 11, 3], 'Choose how the driver is notified.', 'اختر طريقة تنبيه السائق.', L),
      D('sr4-filled', [76.6, 70.5, 5.2, 3.8], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'renewal-reminder': [
      D('nav-more-service', [43.1, 19.1, 11.4, 3.6], 'Open **MORE → Service → Renewal Reminders**.', 'افتح **MORE ← Service ← Renewal Reminders**.'),
      D('rn1-list', [94.24, 8.97, 3.71, 3.23], 'Click **New**.', 'انقر **New**.'),
      D('rn2-type', [40.1, 13.1, 18.2, 4.2], 'Pick the **Vehicle**.', 'اختر **Vehicle**.', L),
      D('rn2-type', [58.6, 20.9, 15.6, 3.2], 'Choose the **Renewal Type**, here **Insurance**.', 'اختر **Renewal Type**، هنا **Insurance**.'),
      D('rn3-filled', [50, 21.1, 38.5, 4.3], 'Set **Valid From** and **Valid Upto**.', 'حدد **Valid From** و**Valid Upto**.', L),
      D('rn3-filled', [39.9, 27, 6, 4.3], 'Set **Remind me before** in days.', 'حدد **Remind me before** بالأيام.', L),
      D('rn3-filled', [66.6, 66.7, 5.1, 4], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'fuel-log': [
      D('nav-more-service', [43.1, 34.8, 11.4, 3.6], 'Open **MORE → Service → Refuel Logs**.', 'افتح **MORE ← Service ← Refuel Logs**.'),
      D('fl1-list', [94.24, 8.97, 3.71, 3.23], 'Click **New**.', 'انقر **New**.'),
      D('fl2-vehicle', [58.2, 18.7, 31.4, 3.3], 'Pick the **Vehicle**.', 'اختر **Vehicle**.'),
      D('fl3-filled', [58.2, 37.6, 31.4, 4.3], 'Enter **Actual Refill** in litres.', 'أدخل **Actual Refill** باللتر.', L),
      D('fl3-filled', [58.2, 42.9, 31.4, 4.3], 'The odometer fills in from the tracker.', 'يُملأ عدّاد المسافة من الجهاز.', L),
      D('fl3-filled', [58.2, 53.6, 31.4, 4.3], 'Enter the **Amount**.', 'أدخل **Amount**.', L),
      D('fl3-filled', [58.2, 60.3, 31.4, 3.3], 'Attach the receipt if you have it.', 'أرفق الإيصال إن وُجد.', L),
      D('fl3-filled', [71.6, 74.3, 5.2, 4], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'misc-expense': [
      D('nav-more-service', [43.1, 27.0, 11.4, 3.6], 'Open **MORE → Service → Misc. Expense**.', 'افتح **MORE ← Service ← Misc. Expense**.'),
      D('mx1-list', [94.24, 8.97, 3.71, 3.23], 'Click **New**.', 'انقر **New**.'),
      D('mx2-type', [53.7, 11, 20, 4.3], 'Pick the **Vehicle**.', 'اختر **Vehicle**.', L),
      D('mx2-type', [52.1, 21.5, 18.1, 3.3], 'Choose the **Misc Type**, for example **Parking fare** or **Salik**.', 'اختر **Misc Type** مثل **Parking fare** أو **Salik**.'),
      D('mx2-type', [61.6, 54.5, 5.1, 4], 'Enter the date and amount, then click **SUBMIT**.', 'أدخل التاريخ والمبلغ، ثم انقر **SUBMIT**.', L),
    ],
    'work-order': [
      D('nav-more-service', [43.1, 30.9, 11.4, 3.6], 'Open **MORE → Service → Work Order**.', 'افتح **MORE ← Service ← Work Order**.'),
      D('wo1-list', [94.24, 8.97, 3.71, 3.23], 'Click **New**.', 'انقر **New**.'),
      D('wo2-form', [13.3, 17.2, 23, 3.6], 'Pick the **Vehicle**.', 'اختر **Vehicle**.'),
      D('wo3-damage', [49, 17.4, 73, 3.6], 'Model, type and group fill in by themselves.', 'يُملأ الطراز والنوع والمجموعة تلقائيًا.', L),
      D('wo3-damage', [22.2, 43.1, 38.6, 3.6], 'Under **Issue Details**, choose an issue and click **Add**.', 'في **Issue Details** اختر مشكلة وانقر **Add**.', L),
      D('wo3-damage', [74.1, 40, 30.6, 5], 'Pick a damage marker above the diagram.', 'اختر علامة ضرر أعلى المخطط.', L),
      D('wo3-damage', [62.2, 64.6, 10.4, 10.5], 'Click the spot, type a comment and click **Save**.', 'انقر الموضع، واكتب تعليقًا، ثم انقر **Save**.', L),
      D('wo3-damage', [96.8, 96.3, 4.3, 2.8], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'driver-scorecards': [
      D('nav-more-service', [30.6, 20.7, 13, 5], 'Open **MORE → Driver Scorecards**.', 'افتح **MORE ← Driver Scorecards**.'),
      D('ds1-page', [15.5, 15.4, 29, 3.6], 'Choose dates, vehicles and drivers, then **Search**.', 'اختر التواريخ والمركبات والسائقين، ثم **Search**.', L),
      D('ds1-page', [16.5, 22.2, 29, 3.4], 'Switch between **Dashboard**, **Eco-driving** and **Driver Score Board**.', 'بدّل بين **Dashboard** و**Eco-driving** و**Driver Score Board**.', L),
      D('ds1-page', [86.6, 46.5, 24, 43], 'Harsh braking, cornering, acceleration and over speed counts.', 'أعداد الكبح والانعطاف والتسارع المفاجئ وتجاوز السرعة.', L),
      D('ds1-page', [33.4, 15.4, 6, 3.4], 'Click **Configuration**.', 'انقر **Configuration**.'),
      D('ds2-config', [50, 15.2, 82, 11], 'Set speed limit, durations and penalty points.', 'حدد حد السرعة والمدد ونقاط الجزاء.', L),
      D('ds2-config', [50, 40, 83, 7], 'Set which penalty points give which score.', 'حدد الدرجة لكل نطاق من نقاط الجزاء.', L),
      D('ds2-config', [89.1, 56.8, 5.1, 4], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    analytics: [
      D('nav-more-service', [30.6, 27, 13, 5], 'Open **MORE → Analytics**.', 'افتح **MORE ← Analytics**.'),
      D('an1-analytics', [37.8, 30.3, 73, 25], 'Daily averages: mileage, driving, idle, trips and refuels.', 'المتوسطات اليومية: المسافة والقيادة والتوقف والرحلات والتعبئة.', L),
      D('an1-analytics', [86.2, 35, 23, 34], '**Watch Log Report**: trackers that are offline.', '**Watch Log Report**: الأجهزة غير المتصلة.', L),
      D('an1-analytics', [86.2, 67, 23, 28], '**Violation Summary** of driving violations.', '**Violation Summary** لمخالفات القيادة.', L),
      D('an1-analytics', [10.1, 14.7, 16.6, 3.6], 'Change the dates.', 'غيّر التواريخ.', L),
      D('an1-analytics', [41.05, 14.71, 3.72, 3.53], 'Click **Search** to refresh.', 'انقر **Search** للتحديث.'),
    ],
    vehicles: [
      D('o1-dashboard', [92.4, 2.4, 2.2, 4], 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D('st1-settings', [42.9, 14.3, 5, 3], 'Click **Vehicle**.', 'انقر **Vehicle**.'),
      D('vh1-list', [50, 25.2, 96, 4.4], 'Right-click the vehicle\'s row.', 'انقر بالزر الأيمن على صف المركبة.'),
      D('vh2-menu', [27.5, 27, 6.5, 3.4], 'Choose **Edit**.', 'اختر **Edit**.'),
      D('vh3-edit', [60.4, 30.5, 23, 3.6], 'Update the **Driver**.', 'حدّث **Driver**.', L),
      D('vh3-edit', [60.4, 58.9, 23, 3.6], 'Set the **Group**, fuel type and photo.', 'حدد **Group** ونوع الوقود والصورة.', L),
      D('vh3-edit', [70.6, 78.3, 5, 2.5], 'Enter document dates and tick **Remind Expiry**.', 'أدخل تواريخ الوثائق وفعّل **Remind Expiry**.', L),
      D('vh3-edit', [96, 96.3, 4.3, 2.8], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'alert-settings': [
      D('o1-dashboard', [92.4, 2.4, 2.2, 4], 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D('st1-settings', [76.7, 18.3, 7, 3], 'Click **Alert Settings**.', 'انقر **Alert Settings**.'),
      D('as1-grid', [50, 26, 98, 12], 'A green tick means that alert is on.', 'العلامة الخضراء تعني أن التنبيه مفعّل.', L),
      D('as1-grid', [49.1, 30, 4.4, 3.4], 'Click where the vehicle meets **Over Speed**.', 'انقر حيث تلتقي المركبة بـ **Over Speed**.'),
      D('as2-overspeed', [50.2, 30, 43.4, 4.6], 'Enter the **Speed** and the threshold time.', 'أدخل **Speed** ومدة الحد.', L),
      D('as2-overspeed', [50, 40.4, 43, 4.5], 'The grey sentence confirms the rule.', 'تؤكد الجملة الرمادية القاعدة.', L),
      D('as2-overspeed', [55.4, 64, 31, 18], 'Choose who is notified and how.', 'حدد من يتلقى التنبيه وكيف.', L),
      D('as2-overspeed', [69.1, 80.2, 5.1, 4], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    drivers: [
      D('st1-settings', [42.7, 26.1, 4.5, 3], 'From the gear menu, click **Driver**.', 'من قائمة الترس، انقر **Driver**.'),
      D('dr1-list', [94.3, 11.5, 4, 3.2], 'Click **New**.', 'انقر **New**.'),
      D('dr3-new', [50, 13.1, 48, 4.3], 'Enter the **Name**.', 'أدخل **Name**.', L),
      D('dr3-new', [62.3, 21.1, 23, 4.3], 'Enter the **Mobile** number.', 'أدخل رقم **Mobile**.', L),
      D('dr3-new', [51.4, 44.5, 9, 3], 'Switch on **Send Invitation SMS** to send the app link.', 'فعّل **Send Invitation SMS** لإرسال رابط التطبيق.', L),
      D('dr3-new', [71.6, 44.5, 5.1, 3.8], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
      D('dr2-menu', [36.1, 36.9, 6.8, 15.6], 'Later, right-click a driver to **Edit**, **Deactivate** or **Delete**.', 'لاحقًا، انقر بالزر الأيمن على سائق لـ **Edit** أو **Deactivate** أو **Delete**.', L),
    ],
    groups: [
      D('st1-settings', [43.9, 22.2, 6, 3], 'From the gear menu, click **Group/Team**.', 'من قائمة الترس، انقر **Group/Team**.'),
      D('gr1-list', [94.3, 11.5, 4, 3.2], 'Click **New**.', 'انقر **New**.'),
      D('gr2-new', [46.3, 13.1, 40, 4.3], 'Enter a **Name**.', 'أدخل **Name**.', L),
      D('gr2-new', [70.1, 13.1, 7.5, 4.3], 'Pick a colour.', 'اختر لونًا.', L),
      D('gr2-new', [26.9, 31.6, 2, 3], 'Tick the vehicles for the group.', 'حدد مركبات المجموعة.'),
      D('gr2-new', [71.6, 46.6, 5.1, 3.8], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    users: [
      D('st1-settings', [42.6, 30, 4.5, 3], 'From the gear menu, click **Users**.', 'من قائمة الترس، انقر **Users**.'),
      D('us1-list', [94.3, 11.5, 4, 3.2], '**New** adds a user with name, email, password and role.', '**New** يضيف مستخدمًا بالاسم والبريد وكلمة المرور والدور.', L),
      D('us1-list', [50, 25.2, 96, 4.4], 'Right-click a user to manage them.', 'انقر بالزر الأيمن على مستخدم لإدارته.'),
      D('us2-menu', [40.9, 32.4, 8.4, 15.2], '**Change Password**, **Deactivate**, **Edit** or **Delete**.', '**Change Password** أو **Deactivate** أو **Edit** أو **Delete**.', L),
    ],
    poi: [
      D('st1-settings', [76.1, 22.2, 5.5, 3], 'From the gear menu, click **POI/Zone**.', 'من قائمة الترس، انقر **POI/Zone**.'),
      D('poi1-map', [94.3, 11.5, 4, 3.2], 'Click **New**.', 'انقر **New**.'),
      D('poi2-new', [88.6, 30.2, 17.4, 11.4], 'Enter the **Name** and **Description**.', 'أدخل **Name** و**Description**.', L),
      D('poi2-new', [40.3, 54.3, 3, 6], 'Search the address or move the marker.', 'ابحث عن العنوان أو حرّك العلامة.', L),
      D('poi2-new', [88.6, 56.6, 17.4, 3], 'Drag **Radius** to size the circle.', 'اسحب **Radius** لتحديد حجم الدائرة.', L),
      D('poi2-new', [39.7, 18.3, 7, 3.2], 'Or draw a shape with these tools.', 'أو ارسم شكلًا بهذه الأدوات.', L),
      D('poi2-new', [88.6, 63.2, 17.4, 3.8], 'Choose the **POI Type**.', 'اختر **POI Type**.', L),
      D('poi2-new', [95.3, 75.3, 4.3, 2.6], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'company-settings': [
      D('st1-settings', [77.6, 14.3, 7.5, 3], 'From the gear menu, click **Company Settings**.', 'من قائمة الترس، انقر **Company Settings**.'),
      D('cs1-company', [85.9, 20, 22.6, 3.6], 'Open **Landing Page**.', 'افتح **Landing Page**.'),
      D('cs2-landing', [85.9, 30.4, 22.6, 3.3], 'Choose the screen you see after sign-in.', 'اختر الشاشة التي تظهر بعد الدخول.', L),
      D('cs1-company', [13.2, 27.8, 22.6, 3.6], 'Set the **Time Zone**, formats, currency and units.', 'حدد **Time Zone** والتنسيقات والعملة والوحدات.', L),
      D('cs1-company', [49.5, 46.4, 95.6, 3.4], 'Add addresses for the daily summary email.', 'أضف العناوين لبريد الملخص اليومي.', L),
      D('cs1-company', [96, 96.3, 4.3, 2.8], 'Click **SUBMIT**, then sign out and in again.', 'انقر **SUBMIT** ثم سجّل الخروج والدخول مجددًا.'),
    ],
    support: [
      D('o1-dashboard', [94.8, 2.4, 2.2, 4], 'Click the question mark.', 'انقر علامة الاستفهام.'),
      D('hp1-help', [92.5, 20.6, 11.4, 9], 'Choose **Support Ticket** to raise or track a ticket.', 'اختر **Support Ticket** لفتح تذكرة أو متابعتها.', L),
      D('hp1-help', [97.2, 2.6, 2.2, 4], 'Click the person icon.', 'انقر أيقونة الشخص.'),
      D('hp2-profile', [92, 18.5, 11, 3], '**Change Password** or **Log Out**.', '**Change Password** أو **Log Out**.', L),
      D('hp2-profile', [93.6, 31.5, 10.8, 11], 'Choose your **Language** and **Theme**.', 'اختر **Language** و**Theme**.', L),
      D('hp2-profile', [93.6, 42, 10.8, 3.6], 'Switch on **Web Notifications** for browser pop-ups.', 'فعّل **Web Notifications** للتنبيهات في المتصفح.', L),
    ],
  };
  for (const t of window.KB.topics) if (demos[t.id] && !t.demo) t.demo = demos[t.id];
})();

/* =====================================================================
   MODULE 2: Last Mile Delivery (LMD)
   Real screenshots: public/img/kb/lmd-*.jpg, captured at 1309 x 687.
   B(x1, y1, x2, y2) turns a pixel box on those screenshots into the
   player's [centre X %, centre Y %, width %, height %].
   ===================================================================== */
(function () {
  const KB = window.KB;
  Object.assign(KB.groups, {
    lstart: { en: 'Getting started', ar: 'البداية' },
    lorders: { en: 'Orders', ar: 'الطلبات' },
    ldispatch: { en: 'Dispatch', ar: 'الإسناد والتوزيع' },
    lriders: { en: 'Riders and wallet', ar: 'السائقون والمحفظة' },
    lcust: { en: 'Customers and merchants', ar: 'العملاء والتجار' },
    lreports: { en: 'Reports and feedback', ar: 'التقارير والتقييمات' },
    lsetup: { en: 'Dispatch setup', ar: 'إعدادات الإسناد' },
    lhelp: { en: 'Help', ar: 'المساعدة' },
  });
  const T = (id, group, t, sum, steps, extra = {}) => ({ id, module: 'lastmile', group, t, sum, steps, ...extra });
  const S = (en, ar) => ({ en, ar });

  KB.topics.push(
    /* ---------------- Getting started ---------------- */
    T('lmd-sign-in', 'lstart', S('Sign in to Last Mile Delivery', 'تسجيل الدخول إلى نظام التوصيل'),
      S('Last Mile Delivery opens in the same Fleetroot portal, with your delivery account.', 'يعمل نظام التوصيل في بوابة Fleetroot نفسها، بحساب التوصيل الخاص بك.'), [
      S('Open **track.fleetroot.com** in your browser.', 'افتح **track.fleetroot.com** في المتصفح.'),
      S('Enter the **Username / Email** and **Password** of your delivery account, then click **Login**.', 'أدخل **Username / Email** و**Password** لحساب التوصيل، ثم انقر **Login**.'),
      S('The top bar turns red and shows **Orders**, **Dispatch** and **Reports**. That tells you that you are in Last Mile Delivery.', 'يصبح الشريط العلوي أحمر ويظهر فيه **Orders** و**Dispatch** و**Reports**، وهذا يعني أنك في نظام التوصيل.'),
      S('Forgot your password? Click **Forgot?** on the login page, or ask your administrator.', 'نسيت كلمة المرور؟ انقر **Forgot?** في صفحة الدخول أو اطلب ذلك من المسؤول.'),
    ]),
    T('lmd-overview', 'lstart', S("Today's Overview", 'نظرة اليوم'),
      S('The home page: today’s orders, dispatches, riders and merchants at a glance.', 'الصفحة الرئيسية: طلبات اليوم والإسنادات والسائقون والتجار في لمحة.'), [
      S('Click the house icon in the red bar to open **Todays Overview**.', 'انقر أيقونة المنزل في الشريط الأحمر لفتح **Todays Overview**.'),
      S('**Orders** counts new, in-progress and completed orders, with the change against yesterday. Click **CREATE** to add an order.', 'يعرض **Orders** الطلبات الجديدة والجارية والمكتملة مع نسبة التغير عن الأمس. انقر **CREATE** لإضافة طلب.'),
      S('**Riders** shows who is **On Duty**, **Off Duty** and **Free** right now.', 'يعرض **Riders** السائقين **On Duty** و**Off Duty** و**Free** الآن.'),
      S('**Dispatches** counts delivery tasks. **Merchants** shows which merchants placed orders today.', 'يحسب **Dispatches** مهام التوصيل، ويعرض **Merchants** التجار الذين أرسلوا طلبات اليوم.'),
      S('Scroll down for **Dispatch Overview**, **Top 5 Driver**, **Top 5 Merchants** and the heat map.', 'مرّر للأسفل لعرض **Dispatch Overview** و**Top 5 Driver** و**Top 5 Merchants** والخريطة الحرارية.'),
    ]),
    T('lmd-navigation', 'lstart', S('Find your way around', 'التنقل في النظام'),
      S('Everything is reached from the red bar at the top.', 'كل شيء متاح من الشريط الأحمر في الأعلى.'), [
      S('**Orders**: every order and its status.', '**Orders**: جميع الطلبات وحالاتها.'),
      S('**Dispatch**: assign and follow deliveries, as a **Map**, a **Kanban** board or a **Grid** list.', '**Dispatch**: إسناد التوصيلات ومتابعتها على **Map** أو لوحة **Kanban** أو قائمة **Grid**.'),
      S('**Reports**: delivery, rider and order reports.', '**Reports**: تقارير التوصيل والسائقين والطلبات.'),
      S('**MORE**: **Customer Feedback**, **Rider Wallet** and **Add-On**.', '**MORE**: **Customer Feedback** و**Rider Wallet** و**Add-On**.'),
      S('On the right: the bell (notifications), the gear (**Setting**), the question mark (**Help and Support**) and your profile.', 'على اليمين: الجرس للإشعارات، والترس لـ **Setting**، وعلامة الاستفهام لـ **Help and Support**، وملفك الشخصي.'),
    ]),
    T('lmd-right-click', 'lstart', S('Edit a record (right-click or ⋮)', 'تعديل سجل (النقر الأيمن أو ⋮)'),
      S('Actions for a record are on its menu, not on buttons.', 'إجراءات السجل موجودة في قائمته، وليست على أزرار.'), [
      S('In lists such as **Orders** and **Driver**, right-click the row to see **Edit**, **Print** and more.', 'في القوائم مثل **Orders** و**Driver**، انقر بالزر الأيمن على الصف لعرض **Edit** و**Print** وغيرها.'),
      S('On the dispatch map, each task card has a **⋮** button with **Edit**, **Assign**, **Auto Assign**, **Delete**, **Mark As Cancel** and more.', 'في خريطة الإسناد، لكل بطاقة مهمة زر **⋮** فيه **Edit** و**Assign** و**Auto Assign** و**Delete** و**Mark As Cancel** وغيرها.'),
      S('For a rider, right-click to **Edit**, **Deactivate**, **Change Password** or **Delete**.', 'للسائق، انقر بالزر الأيمن لـ **Edit** أو **Deactivate** أو **Change Password** أو **Delete**.'),
    ], { note: S('**Delete** cannot be undone. To stop using a rider but keep the history, choose **Deactivate**.', 'لا يمكن التراجع عن **Delete**. لإيقاف سائق مع الاحتفاظ بسجله، اختر **Deactivate**.') }),

    /* ---------------- Orders ---------------- */
    T('lmd-orders', 'lorders', S('View and filter orders', 'عرض الطلبات وتصفيتها'),
      S('See every order by status and find one fast.', 'اعرض الطلبات حسب الحالة وابحث عن أي طلب بسرعة.'), [
      S('Click **Orders** in the red bar.', 'انقر **Orders** في الشريط الأحمر.'),
      S('Set the date range, and filter by city, area or merchant if you need to.', 'حدد الفترة الزمنية، وصفِّ حسب المدينة أو المنطقة أو التاجر إذا احتجت.'),
      S('The tabs split orders by status: **New**, **Un assigned**, **Assigned**, **In Progress**, **Failed** and **Completed**.', 'تقسم التبويبات الطلبات حسب الحالة: **New** و**Un assigned** و**Assigned** و**In Progress** و**Failed** و**Completed**.'),
      S('Type in **Search** to find an order by number, contact or task name.', 'اكتب في **Search** للبحث عن طلب برقمه أو جهة الاتصال أو اسم المهمة.'),
      S('Click an order number to open it, or right-click the row to **Edit**, **Print QR** or **Print**.', 'انقر رقم الطلب لفتحه، أو انقر بالزر الأيمن على الصف لـ **Edit** أو **Print QR** أو **Print**.'),
    ]),
    T('lmd-new-order', 'lorders', S('Create an order', 'إنشاء طلب'),
      S('Add a pickup and delivery order by hand.', 'أضف طلب استلام وتوصيل يدويًا.'), [
      S('Go to **Orders** and click **New**.', 'انتقل إلى **Orders** وانقر **New**.'),
      S('Under **Order Details**, keep the order number or click **GENERATE**, and pick the **Merchant**.', 'في **Order Details** احتفظ برقم الطلب أو انقر **GENERATE**، واختر **Merchant**.'),
      S('Under **Pickup**, enter the contact, the location (or **View on map**) and **Pickup On**.', 'في **Pickup** أدخل جهة الاتصال والموقع (أو **View on map**) ووقت **Pickup On**.'),
      S('Under **Delivery**, choose the **Customer**, check the location and set **Delivery On**. Set **Priority** if it is urgent.', 'في **Delivery** اختر **Customer**، وتحقق من الموقع، وحدد **Delivery On**. اضبط **Priority** إذا كان عاجلًا.'),
      S('Add items with quantity and price, then set **Payment Mode**, for example **Cash On Delivery**.', 'أضف الأصناف بالكمية والسعر، ثم حدد **Payment Mode** مثل **Cash On Delivery**.'),
      S('Switch on **Repeat Order** for a regular delivery, choose an **Asset Type** if a special vehicle is needed, then click **SUBMIT**.', 'فعّل **Repeat Order** للتوصيل المتكرر، واختر **Asset Type** إذا احتجت مركبة خاصة، ثم انقر **SUBMIT**.'),
    ], { note: S('**Shipping Charges** shown on the form are a base figure. The final charge is worked out after the order is placed.', 'رسوم **Shipping Charges** في النموذج مبدئية، وتُحسب الرسوم النهائية بعد إنشاء الطلب.') }),
    T('lmd-import-orders', 'lorders', S('Import or export orders', 'استيراد الطلبات أو تصديرها'),
      S('Bring many orders in from Excel, or download the list.', 'أدخل طلبات كثيرة من Excel أو نزّل القائمة.'), [
      S('On **Orders**, click the **⋮** button next to **New**.', 'في **Orders** انقر زر **⋮** بجانب **New**.'),
      S('Choose **Import** and upload your Excel file in the template’s format.', 'اختر **Import** وارفع ملف Excel بتنسيق القالب.'),
      S('Choose **Export to xls** to download the orders you are viewing.', 'اختر **Export to xls** لتنزيل الطلبات المعروضة.'),
      S('**Print QR** and **Print** print labels for the selected orders.', '**Print QR** و**Print** لطباعة ملصقات الطلبات المحددة.'),
    ]),

    /* ---------------- Dispatch ---------------- */
    T('lmd-dispatch-map', 'ldispatch', S('The dispatch map', 'خريطة الإسناد'),
      S('All of today’s tasks, riders and routes on one screen.', 'كل مهام اليوم والسائقين والمسارات في شاشة واحدة.'), [
      S('Open **Dispatch → Map**.', 'افتح **Dispatch ← Map**.'),
      S('The left column filters by status: **All Task**, **Unassigned**, **Assigned**, **In Progress**, **On Hold**, **Failed** and **Completed**.', 'العمود الأيسر يصفّي حسب الحالة: **All Task** و**Unassigned** و**Assigned** و**In Progress** و**On Hold** و**Failed** و**Completed**.'),
      S('The task list shows each task with its pickup (**P**) and delivery (**D**) stops and times. Switch between **P&D**, **Pickup** and **Delivery**.', 'تعرض قائمة المهام كل مهمة بنقطة الاستلام (**P**) والتسليم (**D**) والأوقات. بدّل بين **P&D** و**Pickup** و**Delivery**.'),
      S('Click the blue arrow on the right to open **Drivers**: **All**, **On Duty** and **Off Duty**, by **Individual** or **Team**.', 'انقر السهم الأزرق على اليمين لفتح **Drivers**: **All** و**On Duty** و**Off Duty**، حسب **Individual** أو **Team**.'),
      S('Use the filters at the top for time window and region.', 'استخدم المرشحات في الأعلى لنافذة الوقت والمنطقة.'),
    ]),
    T('lmd-assign', 'ldispatch', S('Assign a task to a rider', 'إسناد مهمة إلى سائق'),
      S('Pick the rider for a delivery, or let the system choose.', 'اختر السائق لعملية التوصيل، أو دع النظام يختار.'), [
      S('On **Dispatch → Map**, click **⋮** on the task card.', 'في **Dispatch ← Map** انقر **⋮** على بطاقة المهمة.'),
      S('Choose **Assign** to pick a rider yourself, or **Auto Assign** to let Fleetroot choose by its allocation rules.', 'اختر **Assign** لاختيار السائق بنفسك، أو **Auto Assign** ليختار Fleetroot حسب قواعد الإسناد.'),
      S('Check the pickup and delivery addresses at the top. Filter by **Team** or **Asset Type** if needed.', 'تحقق من عنواني الاستلام والتسليم في الأعلى، وصفِّ حسب **Team** أو **Asset Type** إذا لزم.'),
      S('Select a rider. **TASK IN HAND** shows how busy each one is, and **Calculate** shows who is nearest.', 'اختر سائقًا. يبيّن **TASK IN HAND** مدى انشغال كل سائق، و**Calculate** يبيّن الأقرب.'),
      S('Click **SUBMIT**. The rider gets the task in the driver app.', 'انقر **SUBMIT**. تصل المهمة إلى السائق في تطبيق السائق.'),
    ]),
    T('lmd-task-details', 'ldispatch', S('Follow a task', 'متابعة مهمة'),
      S('See a task’s route, stops and full history.', 'اعرض مسار المهمة ومحطاتها وسجلها الكامل.'), [
      S('On **Dispatch → Map**, click a task card.', 'في **Dispatch ← Map** انقر بطاقة مهمة.'),
      S('**Details** shows the planned and actual distance and each stop: **Pickup** and **Delivery**, with contact and time.', 'يعرض **Details** المسافة المخططة والفعلية وكل محطة: **Pickup** و**Delivery** مع جهة الاتصال والوقت.'),
      S('Click **View Details** on a stop for its proof of delivery: signature, photos and notes.', 'انقر **View Details** على المحطة لعرض إثبات التسليم: التوقيع والصور والملاحظات.'),
      S('The map draws the route between the stops.', 'ترسم الخريطة المسار بين المحطات.'),
      S('Open **Activity** for the timeline of everything that happened to the task.', 'افتح **Activity** لعرض التسلسل الزمني لكل ما حدث للمهمة.'),
    ]),
    T('lmd-kanban', 'ldispatch', S('Kanban board', 'لوحة Kanban'),
      S('Tasks as cards in columns by status, with riders across the top.', 'المهام كبطاقات في أعمدة حسب الحالة، والسائقون في الأعلى.'), [
      S('Open **Dispatch → Kanban**.', 'افتح **Dispatch ← Kanban**.'),
      S('The top row shows riders. Filter by **On Duty**, **Off Duty** or **All**, or switch to **Team**.', 'يعرض الصف العلوي السائقين. صفِّ حسب **On Duty** أو **Off Duty** أو **All**، أو بدّل إلى **Team**.'),
      S('Columns run from **Unassigned** to **Assigned**, **In Progress**, **Completed**, **On Hold** and **Failed**.', 'تمتد الأعمدة من **Unassigned** إلى **Assigned** و**In Progress** و**Completed** و**On Hold** و**Failed**.'),
      S('Set the date and time range, driver or geofence at the top. Click **New** to add a task.', 'حدد التاريخ والوقت والسائق أو السياج الجغرافي في الأعلى، وانقر **New** لإضافة مهمة.'),
    ]),
    T('lmd-grid', 'ldispatch', S('Task grid', 'قائمة المهام'),
      S('All tasks as a sortable table.', 'جميع المهام في جدول قابل للفرز.'), [
      S('Open **Dispatch → Grid**.', 'افتح **Dispatch ← Grid**.'),
      S('Choose the date, then click a status: **All**, **Unassigned**, **Assigned**, **In Progress**, **On Hold**, **Failed** or **Completed**.', 'اختر التاريخ ثم انقر حالة: **All** أو **Unassigned** أو **Assigned** أو **In Progress** أو **On Hold** أو **Failed** أو **Completed**.'),
      S('Each row shows the task, pickup and delivery locations, contacts and times.', 'يعرض كل صف المهمة ومواقع الاستلام والتسليم وجهات الاتصال والأوقات.'),
      S('The yellow button opens **Pending Tasks** left from earlier days.', 'يفتح الزر الأصفر **Pending Tasks** المتبقية من أيام سابقة.'),
    ]),

    /* ---------------- Riders and wallet ---------------- */
    T('lmd-riders', 'lriders', S('Add and manage riders', 'إضافة السائقين وإدارتهم'),
      S('Add a rider, give them an app login and manage them later.', 'أضف سائقًا وامنحه دخولًا للتطبيق وأدِره لاحقًا.'), [
      S('Click the gear icon, then **Driver**.', 'انقر أيقونة الترس ثم **Driver**.'),
      S('Click **New**.', 'انقر **New**.'),
      S('Enter the **Name** and **Mobile**, and if you like a **Code**, **Team** and **Geo Fence**.', 'أدخل **Name** و**Mobile**، وإن رغبت **Code** و**Team** و**Geo Fence**.'),
      S('Enter a **User name** and password for the driver app.', 'أدخل **User name** وكلمة مرور لتطبيق السائق.'),
      S('Switch on **Send Invitation SMS** to text the rider the app link, then click **SUBMIT**.', 'فعّل **Send Invitation SMS** لإرسال رابط التطبيق للسائق، ثم انقر **SUBMIT**.'),
      S('Later, right-click a rider to **Edit**, **Deactivate**, **Change Password** or **Delete**.', 'لاحقًا، انقر بالزر الأيمن على السائق لـ **Edit** أو **Deactivate** أو **Change Password** أو **Delete**.'),
    ]),
    T('lmd-wallet', 'lriders', S('Rider wallet and cash', 'محفظة السائق والنقد'),
      S('Track cash on delivery and rider earnings.', 'تابع الدفع عند الاستلام وأرباح السائقين.'), [
      S('Open **MORE → Rider Wallet**.', 'افتح **MORE ← Rider Wallet**.'),
      S('The totals show **COD Collected**, **Cash Received**, **Rider Earnings** and **Earnings Payable** for the dates and drivers you choose.', 'تعرض الإجماليات **COD Collected** و**Cash Received** و**Rider Earnings** و**Earnings Payable** للفترة والسائقين المختارين.'),
      S('To record cash, click **New Transcation**.', 'لتسجيل نقد، انقر **New Transcation**.'),
      S('Choose the **Driver** and **Transaction Type**, enter the **Order No** and **Amount**, then click **SAVE TRANSCATION**.', 'اختر **Driver** و**Transaction Type**، وأدخل **Order No** و**Amount**، ثم انقر **SAVE TRANSCATION**.'),
    ]),

    /* ---------------- Customers and merchants ---------------- */
    T('lmd-customers', 'lcust', S('Add a customer', 'إضافة عميل'),
      S('Save a delivery customer so new orders fill in by themselves.', 'احفظ العميل ليُملأ عنوانه تلقائيًا في الطلبات الجديدة.'), [
      S('Click the gear icon and scroll to **Order Setup**, then click **Customers**.', 'انقر أيقونة الترس ومرّر إلى **Order Setup** ثم انقر **Customers**.'),
      S('Click **New**.', 'انقر **New**.'),
      S('Enter the **Contact** name and **Contact No**.', 'أدخل اسم **Contact** و**Contact No**.'),
      S('Enter the **Address**, or set the pin on the map so **Latitude** and **Longitude** fill in.', 'أدخل **Address** أو ضع الدبوس على الخريطة ليُملأ **Latitude** و**Longitude**.'),
      S('Choose the **City**, then click **SUBMIT**.', 'اختر **City** ثم انقر **SUBMIT**.'),
    ]),
    T('lmd-merchants', 'lcust', S('Add a merchant', 'إضافة تاجر'),
      S('Merchants are the businesses you deliver for. They can also get their own login.', 'التجار هم الجهات التي توصّل لها، ويمكن منحهم دخولًا خاصًا.'), [
      S('From the gear menu, under **Order Setup**, click **Merchant**.', 'من قائمة الترس، ضمن **Order Setup**، انقر **Merchant**.'),
      S('Click **New**.', 'انقر **New**.'),
      S('Enter the **Merchant Name**, **Code** and **Phone Number**.', 'أدخل **Merchant Name** و**Code** و**Phone Number**.'),
      S('Under **Configuration**, switch on **Dispatch Panel Access**, **Default Mark Orders Ready For Delivery** or **Quick Order Create** as needed.', 'في **Configuration** فعّل **Dispatch Panel Access** أو **Default Mark Orders Ready For Delivery** أو **Quick Order Create** حسب الحاجة.'),
      S('Under **User Informations**, add a login for the merchant, then click **SUBMIT**.', 'في **User Informations** أضف دخولًا للتاجر، ثم انقر **SUBMIT**.'),
    ]),

    /* ---------------- Reports and feedback ---------------- */
    T('lmd-reports', 'lreports', S('Run a delivery report', 'تشغيل تقرير توصيل'),
      S('Delivery, rider and order reports, ready to export.', 'تقارير التوصيل والسائقين والطلبات، جاهزة للتصدير.'), [
      S('Click **Reports** in the red bar.', 'انقر **Reports** في الشريط الأحمر.'),
      S('Reports are grouped: **Driver Duty Report**, **Raw Data Reports** and **Logistics Insights**. **ADD** builds a custom report.', 'التقارير مجمّعة: **Driver Duty Report** و**Raw Data Reports** و**Logistics Insights**. ويُنشئ **ADD** تقريرًا مخصصًا.'),
      S('Click a report, for example **Delivery Report**.', 'انقر تقريرًا، مثل **Delivery Report**.'),
      S('Set the date range and task type, then click **Search**.', 'حدد الفترة ونوع المهمة ثم انقر **Search**.'),
      S('Export with **Excel**, **Print** or **Mail**.', 'صدّر عبر **Excel** أو **Print** أو **Mail**.'),
    ]),
    T('lmd-feedback', 'lreports', S('Customer feedback', 'تقييمات العملاء'),
      S('See how customers rated their deliveries.', 'اعرض تقييم العملاء لعمليات التوصيل.'), [
      S('Open **MORE → Customer Feedback**.', 'افتح **MORE ← Customer Feedback**.'),
      S('Choose the dates and click **Search**.', 'اختر الفترة وانقر **Search**.'),
      S('**Total Reviews** and **Average Rating** sum up the period.', 'يلخّص **Total Reviews** و**Average Rating** الفترة.'),
      S('Click a star row to see only those reviews.', 'انقر صف النجوم لعرض تلك التقييمات فقط.'),
    ]),

    /* ---------------- Dispatch setup ---------------- */
    T('lmd-autoalloc', 'lsetup', S('Automatic allocation', 'الإسناد التلقائي'),
      S('Let Fleetroot assign tasks to riders by your rules.', 'دع Fleetroot يُسند المهام للسائقين حسب قواعدك.'), [
      S('Click the gear icon, then **Auto Allocation** under **Dispatch Setup**.', 'انقر أيقونة الترس ثم **Auto Allocation** ضمن **Dispatch Setup**.'),
      S('Choose the method: **Manual**, **Nearest Available** or **One By One** (offers the task to the nearest riders in turn until one accepts).', 'اختر الطريقة: **Manual** أو **Nearest Available** أو **One By One** (تُعرض المهمة على الأقرب بالتتابع حتى يقبلها أحدهم).'),
      S('Set the **Location Preference** and **Geofence Preference**.', 'حدد **Location Preference** و**Geofence Preference**.'),
      S('Set **Max Active Tasks Per Driver**, **SLA In Minutes** and **Driver Response TimeOut**.', 'حدد **Max Active Tasks Per Driver** و**SLA In Minutes** و**Driver Response TimeOut**.'),
      S('Choose when unassigned and scheduled tasks are allocated, then click **SUBMIT**.', 'اختر متى تُسند المهام غير المسندة والمجدولة، ثم انقر **SUBMIT**.'),
    ]),
    T('lmd-timewindow', 'lsetup', S('Delivery time windows', 'نوافذ وقت التوصيل'),
      S('Named time slots that customers and orders can use.', 'فترات زمنية مسمّاة تُستخدم في الطلبات.'), [
      S('Click the gear icon, then **Time Window**.', 'انقر أيقونة الترس ثم **Time Window**.'),
      S('The list shows each slot with its **FROM TIME** and **TO TIME**.', 'تعرض القائمة كل فترة مع **FROM TIME** و**TO TIME**.'),
      S('Click **New**, enter a **Name**, and set **From Time** and **To Time**.', 'انقر **New** وأدخل **Name** وحدد **From Time** و**To Time**.'),
      S('Click **SUBMIT**. Right-click a slot later to edit it.', 'انقر **SUBMIT**. وانقر بالزر الأيمن على الفترة لاحقًا لتعديلها.'),
    ]),
    T('lmd-pod', 'lsetup', S('Proof of delivery', 'إثبات التسليم'),
      S('Choose what riders must capture at pickup and delivery.', 'اختر ما يجب على السائق توثيقه عند الاستلام والتسليم.'), [
      S('Click the gear icon, then **POD Configuration**.', 'انقر أيقونة الترس ثم **POD Configuration**.'),
      S('On the **Pickup** tab, tick what the rider records: **Signature**, **Note**, **Attachment**, **OTP**, **QR Code Number** and more.', 'في تبويب **Pickup** حدد ما يوثّقه السائق: **Signature** و**Note** و**Attachment** و**OTP** و**QR Code Number** وغيرها.'),
      S('Tick **REQUIRED** for anything the rider cannot skip.', 'حدد **REQUIRED** لما لا يمكن للسائق تجاوزه.'),
      S('On the **Delivery** tab, also choose what is **VISIBLE TO CUSTOMER** and **VISIBLE TO MERCHANT**.', 'في تبويب **Delivery** اختر أيضًا ما يكون **VISIBLE TO CUSTOMER** و**VISIBLE TO MERCHANT**.'),
      S('Save your changes.', 'احفظ التغييرات.'),
    ]),
    T('lmd-notify', 'lsetup', S('Customer notifications', 'إشعارات العملاء'),
      S('Email or SMS customers automatically at each stage.', 'راسل العملاء تلقائيًا بالبريد أو SMS في كل مرحلة.'), [
      S('Click the gear icon, then **Customer Notification** under **Customer Delivery Setup**.', 'انقر أيقونة الترس ثم **Customer Notification** ضمن **Customer Delivery Setup**.'),
      S('Each stage has its own box: **Order/Task Created**, **Order/Task Assigned**, **Order/Started Task**, **Delivery Started** and more.', 'لكل مرحلة مربع خاص: **Order/Task Created** و**Order/Task Assigned** و**Order/Started Task** و**Delivery Started** وغيرها.'),
      S('Tick **Email**, **SMS** or both under **Notify By**.', 'حدد **Email** أو **SMS** أو كليهما في **Notify By**.'),
      S('Write the **Message**. Click a tag such as **{Order ID}** or **{Tracking Link}** to insert live details.', 'اكتب **Message**، وانقر وسمًا مثل **{Order ID}** أو **{Tracking Link}** لإدراج تفاصيل الطلب.'),
      S('Save your changes.', 'احفظ التغييرات.'),
    ], { note: S('SMS needs an SMS channel set up under **MORE → Add-On**.', 'تحتاج رسائل SMS إلى قناة SMS مفعّلة من **MORE ← Add-On**.') }),

    /* ---------------- Help ---------------- */
    T('lmd-support', 'lhelp', S('Get help and manage your profile', 'الحصول على المساعدة وإدارة ملفك'),
      S('Raise a support ticket, change your password, language or theme.', 'افتح تذكرة دعم، وغيّر كلمة المرور أو اللغة أو المظهر.'), [
      S('Click the question mark and choose **Support Ticket** to raise or track a ticket.', 'انقر علامة الاستفهام واختر **Support Ticket** لفتح تذكرة أو متابعتها.'),
      S('Click the person icon for **Change Password** and **Log Out**.', 'انقر أيقونة الشخص لـ **Change Password** و**Log Out**.'),
      S('Choose your **Language** and **Theme**, and switch on **Web Notifications** for browser pop-ups.', 'اختر **Language** و**Theme**، وفعّل **Web Notifications** للتنبيهات في المتصفح.'),
    ]),
    T('lmd-faq', 'lhelp', S('Common questions', 'أسئلة شائعة'),
      S('Quick answers to the questions delivery teams ask most.', 'إجابات سريعة لأكثر أسئلة فرق التوصيل.'), null, { faq: [
      { q: S('A task stays in Unassigned.', 'تبقى المهمة في Unassigned.'),
        a: S('No rider accepted it or none matched the rules. Assign it by hand with ⋮ → Assign, or check Auto Allocation and that riders are On Duty.', 'لم يقبلها أي سائق أو لم يطابق أحد القواعد. أسندها يدويًا عبر ⋮ ← Assign، أو راجع Auto Allocation وأن السائقين On Duty.') },
      { q: S('A rider does not see the task in the app.', 'لا يرى السائق المهمة في التطبيق.'),
        a: S('Check the rider is On Duty and signed in to the driver app, then pull down to refresh in the app.', 'تأكد أن السائق On Duty ومسجّل الدخول في تطبيق السائق، ثم اسحب للأسفل لتحديث التطبيق.') },
      { q: S('How do I cancel an order?', 'كيف ألغي طلبًا؟'),
        a: S('On the dispatch map, click ⋮ on the task and choose Mark As Cancel. The reason list comes from Cancellation Reasons in Setting.', 'في خريطة الإسناد انقر ⋮ على المهمة واختر Mark As Cancel. تأتي أسباب الإلغاء من Cancellation Reasons في الإعدادات.') },
      { q: S('Where do I see the signature and photos?', 'أين أرى التوقيع والصور؟'),
        a: S('Click the task on the dispatch map, then View Details on the delivery stop.', 'انقر المهمة في خريطة الإسناد ثم View Details على محطة التسليم.') },
      { q: S('Customers are not getting messages.', 'لا تصل الرسائل إلى العملاء.'),
        a: S('Check Customer Notification has Email or SMS ticked for that stage, that the customer has an email or mobile, and that an SMS Add-On is active.', 'تأكد أن Email أو SMS محدد للمرحلة في Customer Notification، وأن للعميل بريدًا أو رقمًا، وأن إضافة SMS مفعّلة.') },
    ] }),
  );

  /* ---------- animated demos ---------- */
  const B = (x1, y1, x2, y2) => [+((x1 + x2) / 2 / 13.09).toFixed(1), +((y1 + y2) / 2 / 6.87).toFixed(1), +((x2 - x1) / 13.09).toFixed(1), +((y2 - y1) / 6.87).toFixed(1)];
  const D = (img, box, en, ar, act) => (act ? { img, at: B(...box), act, en, ar } : { img, at: B(...box), en, ar });
  const L = 'look';
  const GEAR = [1164, 10, 1194, 40], HELP = [1210, 10, 1240, 40], ME = [1256, 10, 1286, 40];
  const demos = {
    'lmd-overview': [
      D('lmd-overview', [248, 14, 280, 44], 'Click the house icon for **Todays Overview**.', 'انقر أيقونة المنزل لعرض **Todays Overview**.'),
      D('lmd-overview', [15, 125, 645, 245], '**Orders**: new, in progress and completed today.', '**Orders**: الجديدة والجارية والمكتملة اليوم.', L),
      D('lmd-overview', [568, 124, 646, 146], '**CREATE** adds an order.', '**CREATE** لإضافة طلب.', L),
      D('lmd-overview', [665, 160, 1293, 245], '**Riders** on duty, off duty and free.', 'السائقون **On Duty** و**Off Duty** و**Free**.', L),
      D('lmd-overview', [15, 323, 1293, 408], '**Dispatches** and **Merchants** for today.', '**Dispatches** و**Merchants** لهذا اليوم.', L),
      D('lmd-overview', [15, 450, 1293, 687], 'Dispatch overview and your top drivers and merchants.', 'نظرة على الإسناد وأفضل السائقين والتجار.', L),
    ],
    'lmd-navigation': [
      D('lmd-overview', [303, 16, 352, 42], '**Orders**: every order and its status.', '**Orders**: جميع الطلبات وحالاتها.', L),
      D('lmd-overview', [377, 16, 438, 42], 'Click **Dispatch**.', 'انقر **Dispatch**.'),
      D('lmd-nav-dispatch', [378, 57, 598, 170], 'Follow deliveries as a **Map**, **Kanban** or **Grid**.', 'تابع التوصيلات على **Map** أو **Kanban** أو **Grid**.', L),
      D('lmd-overview', [462, 16, 517, 42], '**Reports** opens the report list.', '**Reports** يفتح قائمة التقارير.', L),
      D('lmd-nav-more', [544, 13, 632, 45], 'Click **MORE**.', 'انقر **MORE**.'),
      D('lmd-nav-more', [545, 55, 763, 187], '**Customer Feedback**, **Rider Wallet** and **Add-On**.', '**Customer Feedback** و**Rider Wallet** و**Add-On**.', L),
      D('lmd-overview', [1112, 6, 1292, 44], 'Notifications, **Setting**, **Help and Support** and your profile.', 'الإشعارات و**Setting** و**Help and Support** وملفك الشخصي.', L),
    ],
    'lmd-right-click': [
      D('lmd-orders', [25, 288, 1290, 326], 'In a list such as **Orders**, right-click the row.', 'في قائمة مثل **Orders**، انقر بالزر الأيمن على الصف.'),
      D('lmd-orders-rclick', [560, 307, 661, 418], 'Its actions appear: **Edit**, **Print QR**, **Print**.', 'تظهر الإجراءات: **Edit** و**Print QR** و**Print**.', L),
      D('lmd-map', [310, 281, 340, 309], 'On the dispatch map, click **⋮** on a task card.', 'في خريطة الإسناد، انقر **⋮** على بطاقة المهمة.'),
      D('lmd-task-menu', [180, 312, 341, 687], '**Edit**, **Assign**, **Delete**, **Mark As Cancel** and more.', '**Edit** و**Assign** و**Delete** و**Mark As Cancel** وغيرها.', L),
      D('lmd-drivers-rclick', [660, 410, 885, 642], 'For a rider: **Edit**, **Deactivate**, **Change Password**, **Delete**.', 'للسائق: **Edit** و**Deactivate** و**Change Password** و**Delete**.', L),
    ],
    'lmd-orders': [
      D('lmd-overview', [303, 16, 352, 42], 'Click **Orders**.', 'انقر **Orders**.'),
      D('lmd-orders', [188, 73, 1164, 110], 'Set the dates, city, area or merchant.', 'حدد التواريخ والمدينة والمنطقة أو التاجر.', L),
      D('lmd-orders', [20, 155, 1290, 198], 'Tabs split orders by status.', 'تقسم التبويبات الطلبات حسب الحالة.', L),
      D('lmd-orders', [383, 156, 564, 198], 'For example **Un assigned**: orders waiting for a rider.', 'مثل **Un assigned**: طلبات تنتظر سائقًا.'),
      D('lmd-orders', [117, 206, 378, 239], 'Search by number, contact or task.', 'ابحث بالرقم أو جهة الاتصال أو المهمة.', L),
      D('lmd-orders-rclick', [560, 307, 661, 418], 'Right-click an order to **Edit** or **Print**.', 'انقر بالزر الأيمن على الطلب لـ **Edit** أو **Print**.', L),
    ],
    'lmd-new-order': [
      D('lmd-orders', [1162, 111, 1236, 143], 'On **Orders**, click **New**.', 'في **Orders** انقر **New**.'),
      D('lmd-order-new1', [47, 207, 329, 246], 'Keep the **Order No** or click **GENERATE**.', 'احتفظ بـ **Order No** أو انقر **GENERATE**.', L),
      D('lmd-order-new1', [979, 207, 1262, 244], 'Pick the **Merchant**.', 'اختر **Merchant**.', L),
      D('lmd-order-new1', [35, 280, 1274, 471], 'Fill in **Pickup**: contact, location and time.', 'املأ **Pickup**: جهة الاتصال والموقع والوقت.', L),
      D('lmd-order-new2', [35, 110, 1274, 232], 'Fill in **Delivery**: customer, location, **Delivery On** and **Priority**.', 'املأ **Delivery**: العميل والموقع و**Delivery On** و**Priority**.', L),
      D('lmd-order-new2', [47, 340, 748, 384], 'Add items with quantity and price, then **ADD**.', 'أضف الأصناف بالكمية والسعر ثم **ADD**.', L),
      D('lmd-order-new2', [496, 539, 686, 575], 'Choose the **Payment Mode**.', 'اختر **Payment Mode**.', L),
      D('lmd-order-new3', [35, 306, 1274, 349], '**Repeat Order** for regular deliveries.', '**Repeat Order** للتوصيل المتكرر.', L),
      D('lmd-order-new3', [1183, 635, 1284, 676], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'lmd-import-orders': [
      D('lmd-orders', [1244, 111, 1274, 141], 'On **Orders**, click **⋮**.', 'في **Orders** انقر **⋮**.'),
      D('lmd-orders-more', [1084, 147, 1270, 175], '**Import** orders from an Excel file.', '**Import** لاستيراد الطلبات من ملف Excel.', L),
      D('lmd-orders-more', [1084, 186, 1270, 214], '**Export to xls** downloads the list.', '**Export to xls** لتنزيل القائمة.', L),
      D('lmd-orders-more', [1084, 225, 1270, 292], '**Print QR** and **Print** for labels.', '**Print QR** و**Print** للملصقات.', L),
    ],
    'lmd-dispatch-map': [
      D('lmd-nav-dispatch', [380, 62, 598, 90], 'Open **Dispatch → Map**.', 'افتح **Dispatch ← Map**.'),
      D('lmd-map', [0, 60, 70, 687], 'The left column filters tasks by status.', 'العمود الأيسر يصفّي المهام حسب الحالة.', L),
      D('lmd-map', [70, 60, 350, 687], 'The task list, with pickup (**P**) and delivery (**D**) stops.', 'قائمة المهام مع نقاط الاستلام (**P**) والتسليم (**D**).', L),
      D('lmd-map', [70, 232, 350, 270], 'Switch between **P&D**, **Pickup** and **Delivery**.', 'بدّل بين **P&D** و**Pickup** و**Delivery**.', L),
      D('lmd-map', [1228, 70, 1263, 100], 'Click the blue arrow to open **Drivers**.', 'انقر السهم الأزرق لفتح **Drivers**.'),
      D('lmd-map-riders', [1029, 60, 1309, 500], 'Riders **On Duty**, **Off Duty** or **All**, by **Individual** or **Team**.', 'السائقون **On Duty** أو **Off Duty** أو **All**، حسب **Individual** أو **Team**.', L),
    ],
    'lmd-assign': [
      D('lmd-map', [310, 281, 340, 309], 'Click **⋮** on the task card.', 'انقر **⋮** على بطاقة المهمة.'),
      D('lmd-task-menu', [190, 391, 335, 420], 'Choose **Assign**.', 'اختر **Assign**.'),
      D('lmd-assign', [280, 78, 1032, 122], 'Check the pickup and delivery addresses.', 'تحقق من عنواني الاستلام والتسليم.', L),
      D('lmd-assign', [296, 128, 1013, 188], 'Filter by **Team** or **Asset Type** if needed.', 'صفِّ حسب **Team** أو **Asset Type** إذا لزم.', L),
      D('lmd-assign', [920, 280, 998, 309], '**Calculate** shows who is nearest.', '**Calculate** يبيّن الأقرب.', L),
      D('lmd-assign', [284, 320, 1026, 379], 'Select the rider.', 'اختر السائق.'),
      D('lmd-assign-submit', [932, 611, 1033, 653], 'Click **SUBMIT**. The rider gets the task in the app.', 'انقر **SUBMIT**. تصل المهمة إلى السائق في التطبيق.'),
    ],
    'lmd-task-details': [
      D('lmd-map', [84, 280, 340, 410], 'Click a task card.', 'انقر بطاقة مهمة.'),
      D('lmd-task-details', [358, 150, 630, 216], 'Planned and actual distance.', 'المسافة المخططة والفعلية.', L),
      D('lmd-task-details', [358, 293, 630, 492], 'The **Pickup** stop with contact and time.', 'محطة **Pickup** مع جهة الاتصال والوقت.', L),
      D('lmd-task-details', [380, 453, 517, 482], '**View Details** shows the proof of delivery.', '**View Details** يعرض إثبات التسليم.', L),
      D('lmd-task-details', [630, 60, 1029, 687], 'The map draws the route.', 'ترسم الخريطة المسار.', L),
      D('lmd-task-details', [490, 104, 630, 143], 'Click **Activity**.', 'انقر **Activity**.'),
      D('lmd-task-activity', [350, 150, 630, 620], 'The full timeline of the task.', 'التسلسل الزمني الكامل للمهمة.', L),
    ],
    'lmd-kanban': [
      D('lmd-nav-dispatch', [380, 100, 598, 128], 'Open **Dispatch → Kanban**.', 'افتح **Dispatch ← Kanban**.'),
      D('lmd-kanban', [15, 160, 1290, 241], 'Riders across the top.', 'السائقون في الأعلى.', L),
      D('lmd-kanban', [200, 119, 512, 152], 'Filter by **On Duty**, **Off Duty** or **All**.', 'صفِّ حسب **On Duty** أو **Off Duty** أو **All**.', L),
      D('lmd-kanban', [15, 295, 1295, 687], 'Tasks move from **Unassigned** through to **Completed**.', 'تنتقل المهام من **Unassigned** حتى **Completed**.', L),
      D('lmd-kanban', [1174, 119, 1244, 152], '**New** adds a task.', '**New** لإضافة مهمة.', L),
    ],
    'lmd-grid': [
      D('lmd-nav-dispatch', [380, 138, 598, 166], 'Open **Dispatch → Grid**.', 'افتح **Dispatch ← Grid**.'),
      D('lmd-grid', [45, 151, 225, 188], 'Choose the date.', 'اختر التاريخ.', L),
      D('lmd-grid', [255, 155, 998, 190], 'Click a status to filter.', 'انقر حالة للتصفية.', L),
      D('lmd-grid', [25, 255, 1285, 660], 'Every task with its locations, contacts and times.', 'كل مهمة بمواقعها وجهات الاتصال والأوقات.', L),
      D('lmd-grid', [1097, 75, 1134, 109], 'The yellow button opens **Pending Tasks**.', 'الزر الأصفر يفتح **Pending Tasks**.', L),
    ],
    'lmd-riders': [
      D('lmd-overview', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D('lmd-settings', [498, 170, 548, 193], 'Click **Driver**.', 'انقر **Driver**.'),
      D('lmd-drivers', [1162, 99, 1236, 131], 'Click **New**.', 'انقر **New**.'),
      D('lmd-driver-new', [347, 110, 962, 152], 'Enter the **Name**.', 'أدخل **Name**.', L),
      D('lmd-driver-new', [669, 188, 962, 231], 'Enter the **Mobile**.', 'أدخل **Mobile**.', L),
      D('lmd-driver-new', [347, 409, 965, 470], 'Set the app **User name** and password.', 'حدد **User name** وكلمة المرور للتطبيق.', L),
      D('lmd-driver-new', [602, 506, 764, 532], '**Send Invitation SMS** texts the app link.', '**Send Invitation SMS** يرسل رابط التطبيق.', L),
      D('lmd-driver-new', [866, 499, 967, 540], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
      D('lmd-drivers-rclick', [660, 410, 885, 642], 'Later, right-click a rider to manage them.', 'لاحقًا، انقر بالزر الأيمن على السائق لإدارته.', L),
    ],
    'lmd-wallet': [
      D('lmd-nav-more', [546, 100, 762, 142], 'Open **MORE → Rider Wallet**.', 'افتح **MORE ← Rider Wallet**.'),
      D('lmd-wallet', [34, 147, 457, 183], 'Choose the dates and drivers.', 'اختر الفترة والسائقين.', L),
      D('lmd-wallet', [579, 129, 1256, 201], 'Cash collected, received and rider earnings.', 'النقد المحصّل والمستلم وأرباح السائقين.', L),
      D('lmd-wallet', [1086, 73, 1234, 105], 'Click **New Transcation**.', 'انقر **New Transcation**.'),
      D('lmd-wallet-new', [347, 110, 962, 152], 'Choose the **Driver** and **Transaction Type**.', 'اختر **Driver** و**Transaction Type**.', L),
      D('lmd-wallet-new', [347, 188, 962, 231], 'Enter the **Order No** and **Amount**.', 'أدخل **Order No** و**Amount**.', L),
      D('lmd-wallet-new', [781, 357, 967, 399], 'Click **SAVE TRANSCATION**.', 'انقر **SAVE TRANSCATION**.'),
    ],
    'lmd-customers': [
      D('lmd-overview', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D('lmd-settings-orders', [928, 396, 1010, 419], 'Under **Order Setup**, click **Customers**.', 'ضمن **Order Setup** انقر **Customers**.'),
      D('lmd-customers', [1162, 99, 1236, 131], 'Click **New**.', 'انقر **New**.'),
      D('lmd-customer-new', [35, 160, 330, 292], 'Enter the **Contact** and **Contact No**.', 'أدخل **Contact** و**Contact No**.', L),
      D('lmd-customer-new', [35, 310, 655, 368], 'Enter the **Address** or the coordinates.', 'أدخل **Address** أو الإحداثيات.', L),
      D('lmd-customer-new', [669, 155, 1274, 586], 'Or set the pin on the map.', 'أو ضع الدبوس على الخريطة.', L),
      D('lmd-customer-new', [360, 479, 655, 514], 'Choose the **City**.', 'اختر **City**.', L),
      D('lmd-customer-new', [1208, 637, 1290, 665], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'lmd-merchants': [
      D('lmd-overview', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D('lmd-settings-orders', [928, 435, 1003, 458], 'Under **Order Setup**, click **Merchant**.', 'ضمن **Order Setup** انقر **Merchant**.'),
      D('lmd-merchants', [1162, 99, 1236, 131], 'Click **New**.', 'انقر **New**.'),
      D('lmd-merchant-new', [35, 185, 1274, 248], 'Enter the name, **Code** and **Phone Number**.', 'أدخل الاسم و**Code** و**Phone Number**.', L),
      D('lmd-merchant-new', [35, 408, 1274, 511], 'Choose what the merchant can do.', 'اختر صلاحيات التاجر.', L),
      D('lmd-merchant-new', [35, 565, 1274, 616], 'Add a login under **User Informations**.', 'أضف دخولًا في **User Informations**.', L),
      D('lmd-merchant-new', [1208, 637, 1290, 665], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'lmd-reports': [
      D('lmd-overview', [462, 16, 517, 42], 'Click **Reports**.', 'انقر **Reports**.'),
      D('lmd-reports', [1183, 126, 1271, 168], '**ADD** builds a custom report.', '**ADD** لإنشاء تقرير مخصص.', L),
      D('lmd-reports', [15, 558, 1295, 687], '**Logistics Insights** holds the delivery reports.', '**Logistics Insights** يضم تقارير التوصيل.', L),
      D('lmd-reports', [48, 654, 182, 678], 'Click **Delivery Report**.', 'انقر **Delivery Report**.'),
      D('lmd-report-delivery', [34, 129, 329, 166], 'Set the date range.', 'حدد الفترة.', L),
      D('lmd-report-delivery', [726, 129, 800, 166], 'Click **Search**.', 'انقر **Search**.'),
      D('lmd-report-delivery', [25, 226, 1285, 458], 'Every task in the period.', 'كل المهام في الفترة.', L),
      D('lmd-report-delivery', [968, 129, 1275, 166], 'Export with **Excel**, **Print** or **Mail**.', 'صدّر عبر **Excel** أو **Print** أو **Mail**.', L),
    ],
    'lmd-feedback': [
      D('lmd-nav-more', [546, 56, 762, 97], 'Open **MORE → Customer Feedback**.', 'افتح **MORE ← Customer Feedback**.'),
      D('lmd-feedback', [34, 129, 402, 166], 'Choose the dates and click **Search**.', 'اختر الفترة وانقر **Search**.', L),
      D('lmd-feedback', [25, 180, 860, 446], '**Total Reviews** and **Average Rating**.', '**Total Reviews** و**Average Rating**.', L),
      D('lmd-feedback', [893, 183, 1162, 442], 'Click a star row to filter reviews.', 'انقر صف النجوم لتصفية التقييمات.', L),
    ],
    'lmd-autoalloc': [
      D('lmd-overview', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D('lmd-settings', [498, 438, 610, 461], 'Click **Auto Allocation**.', 'انقر **Auto Allocation**.'),
      D('lmd-autoalloc', [166, 130, 567, 169], 'Choose **Manual**, **Nearest Available** or **One By One**.', 'اختر **Manual** أو **Nearest Available** أو **One By One**.', L),
      D('lmd-autoalloc', [166, 210, 1128, 310], 'Set the location and geofence preferences.', 'حدد تفضيلات الموقع والسياج الجغرافي.', L),
      D('lmd-autoalloc', [166, 360, 1128, 434], 'Max tasks per driver, SLA and response timeout.', 'أقصى مهام للسائق ومدة SLA ومهلة الرد.', L),
      D('lmd-autoalloc', [160, 440, 1135, 556], 'When unassigned and scheduled tasks are allocated.', 'متى تُسند المهام غير المسندة والمجدولة.', L),
      D('lmd-autoalloc', [1062, 598, 1164, 640], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'lmd-timewindow': [
      D('lmd-overview', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D('lmd-settings', [928, 360, 1029, 382], 'Click **Time Window**.', 'انقر **Time Window**.'),
      D('lmd-timewindow', [25, 192, 1284, 310], 'Each slot with its from and to time.', 'كل فترة بوقت البداية والنهاية.', L),
      D('lmd-timewindow', [1202, 99, 1274, 131], 'Click **New**.', 'انقر **New**.'),
      D('lmd-timewindow-new', [34, 180, 323, 218], 'Enter a **Name**.', 'أدخل **Name**.', L),
      D('lmd-timewindow-new', [351, 180, 1169, 218], 'Set **From Time** and **To Time**.', 'حدد **From Time** و**To Time**.', L),
      D('lmd-timewindow-new', [1208, 637, 1290, 665], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'lmd-pod': [
      D('lmd-overview', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D('lmd-settings', [498, 399, 634, 422], 'Click **POD Configuration**.', 'انقر **POD Configuration**.'),
      D('lmd-pod-pickup', [171, 200, 1137, 670], 'Tick what the rider records at pickup.', 'حدد ما يوثّقه السائق عند الاستلام.', L),
      D('lmd-pod-pickup', [425, 204, 486, 670], '**REQUIRED** makes it compulsory.', '**REQUIRED** يجعله إلزاميًا.', L),
      D('lmd-pod-delivery', [259, 92, 351, 128], 'Open the **Delivery** tab.', 'افتح تبويب **Delivery**.'),
      D('lmd-pod-delivery', [495, 204, 572, 680], 'Choose what is **VISIBLE TO CUSTOMER**.', 'اختر ما يكون **VISIBLE TO CUSTOMER**.', L),
      D('lmd-pod-delivery', [171, 540, 1137, 581], '**OTP**: the customer gives a code to receive the order.', '**OTP**: يعطي العميل رمزًا لاستلام الطلب.', L),
    ],
    'lmd-notify': [
      D('lmd-overview', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D('lmd-settings', [498, 589, 657, 611], 'Click **Customer Notification**.', 'انقر **Customer Notification**.'),
      D('lmd-notify', [86, 125, 640, 426], 'Each stage has its own message, here **Order/Task Created**.', 'لكل مرحلة رسالتها، هنا **Order/Task Created**.', L),
      D('lmd-notify', [238, 189, 488, 230], 'Tick **Email**, **SMS** or both.', 'حدد **Email** أو **SMS** أو كليهما.', L),
      D('lmd-notify', [238, 244, 626, 303], 'Write the **Message**.', 'اكتب **Message**.', L),
      D('lmd-notify', [238, 323, 626, 409], 'Click a tag to insert live details.', 'انقر وسمًا لإدراج تفاصيل الطلب.', L),
    ],
    'lmd-support': [
      D('lmd-overview', HELP, 'Click the question mark.', 'انقر علامة الاستفهام.'),
      D('lmd-help', [1075, 145, 1309, 262], '**Support Ticket**: raise or track a ticket.', '**Support Ticket**: افتح تذكرة أو تابعها.', L),
      D('lmd-overview', ME, 'Click the person icon.', 'انقر أيقونة الشخص.'),
      D('lmd-profile', [1094, 164, 1291, 201], '**Change Password** or **Log Out**.', '**Change Password** أو **Log Out**.', L),
      D('lmd-profile', [1087, 243, 1295, 366], 'Choose your **Language** and **Theme**.', 'اختر **Language** و**Theme**.', L),
      D('lmd-profile', [1087, 395, 1295, 433], 'Switch on **Web Notifications**.', 'فعّل **Web Notifications**.', L),
    ],
  };
  for (const t of KB.topics) if (demos[t.id] && !t.demo) t.demo = demos[t.id];
})();

/* =====================================================================
   LMD part 2: dispatch map walkthrough, task menu, create/import tasks,
   every Setting link and every report.
   Screenshots: public/img/kb/lmd2-*.jpg, captured at 1568 x 764.
   ===================================================================== */
(function () {
  const KB = window.KB;
  const T = (id, group, t, sum, steps, extra = {}) => ({ id, module: 'lastmile', group, t, sum, steps, ...extra });
  const S = (en, ar) => ({ en, ar });
  const B = (x1, y1, x2, y2) => [+((x1 + x2) / 2 / 15.68).toFixed(1), +((y1 + y2) / 2 / 7.64).toFixed(1), +((x2 - x1) / 15.68).toFixed(1), +((y2 - y1) / 7.64).toFixed(1)];
  const D = (img, box, en, ar, act) => (act ? { img: 'lmd2-' + img, at: B(...box), act, en, ar } : { img: 'lmd2-' + img, at: B(...box), en, ar });
  const L = 'look';
  const GEAR = [1448, 6, 1476, 34];
  // A Setting link: one step on the Setting page, one on the screen it opens.
  const LINK = (page, linkBox, name, ar, screen, screenBox, en2, ar2) => [
    D(page, linkBox, `Click **${name}**.`, `انقر **${name}**.`),
    D(screen, screenBox, en2, ar2, L),
  ];
  const helpGrp = KB.groups.lhelp; delete KB.groups.lhelp;
  KB.groups.lsettings = { en: 'Setting, page by page', ar: 'الإعدادات صفحةً صفحة' };
  KB.groups.lhelp = helpGrp;

  KB.topics.push(
    /* ---------------- Dispatch map: every part ---------------- */
    T('lmd-dispatch-tour', 'ldispatch', S('Dispatch map: every button explained', 'خريطة الإسناد: شرح كل زر'),
      S('A full walk through the dispatch map: status column, task list, filters, map tools and the Drivers panel.', 'جولة كاملة في خريطة الإسناد: عمود الحالات وقائمة المهام والمرشحات وأدوات الخريطة ولوحة السائقين.'), [
      S('Open **Dispatch → Map**. The screen has four parts: the status column on the far left, the task list, the map, and the **Drivers** panel on the right.', 'افتح **Dispatch ← Map**. تتكون الشاشة من أربعة أجزاء: عمود الحالات في أقصى اليسار، وقائمة المهام، والخريطة، ولوحة **Drivers** على اليمين.'),
      S('Status column: **All Task** shows everything. **Unassigned** = no rider yet. **Assigned** = a rider has it but has not started. **In Progress** = the rider is on the way. **On Hold** = paused. **Failed** = could not be delivered. **Completed** = delivered. The number on each shows how many tasks are in it.', 'عمود الحالات: **All Task** يعرض كل المهام. **Unassigned** بلا سائق بعد. **Assigned** لها سائق لم يبدأ. **In Progress** السائق في الطريق. **On Hold** متوقفة مؤقتًا. **Failed** تعذّر تسليمها. **Completed** تم تسليمها. الرقم على كل حالة هو عدد مهامها.'),
      S('The **⋮** next to the list title (for example **Unassigned 8**) has **Export All** (download the list to Excel), **Print QR** (print QR labels for the tasks) and **Bulk Assign** (give many tasks to riders in one go).', 'زر **⋮** بجانب عنوان القائمة (مثل **Unassigned 8**) فيه **Export All** (تنزيل القائمة إلى Excel) و**Print QR** (طباعة ملصقات QR للمهام) و**Bulk Assign** (إسناد مهام كثيرة للسائقين دفعة واحدة).'),
      S('Below it: the date, the yellow button for **Pending tasks (Before today)**, **Quick search** (type and press Enter), **Ascending** to change the sort order and the blue filter button. **P&D**, **Pickup** and **Delivery** split the list by task type.', 'تحته: التاريخ، والزر الأصفر للمهام المعلّقة من أيام سابقة، و**Quick search** (اكتب ثم اضغط Enter)، و**Ascending** لتغيير الترتيب، وزر التصفية الأزرق. وتقسم **P&D** و**Pickup** و**Delivery** القائمة حسب نوع المهمة.'),
      S('At the top of the map: **Time Window** (show only one delivery slot), **Region - All** and **Sub Region** (show only one area), and the sliders button.', 'أعلى الخريطة: **Time Window** (عرض فترة توصيل واحدة)، و**Region - All** و**Sub Region** (عرض منطقة واحدة فقط)، وزر المنزلقات.'),
      S('The sliders button chooses what the map shows: **Task On Map**, **Riders On Map**, **Heat Map**, **Task Distribution**, **Show Infobox**, **Enable Cluster**, **Show Geofence** and **Enable Traffic Layer**.', 'يختار زر المنزلقات ما تعرضه الخريطة: **Task On Map** و**Riders On Map** و**Heat Map** و**Task Distribution** و**Show Infobox** و**Enable Cluster** و**Show Geofence** و**Enable Traffic Layer**.'),
      S('Map tools at the bottom right: **Select Tasks on Map** (draw a shape to pick tasks), cluster on/off, traffic on/off, map theme, print, zoom in and zoom out. **Map** / **Satellite** switch the map style, and the address box finds a place within the **Radius** you set.', 'أدوات الخريطة أسفل اليمين: **Select Tasks on Map** (ارسم شكلًا لاختيار المهام)، وتشغيل التجميع أو إيقافه، وطبقة المرور، ونمط الخريطة، والطباعة، والتكبير والتصغير. ويبدّل **Map** / **Satellite** نمط الخريطة، ويجد مربع العنوان مكانًا ضمن **Radius** الذي تحدده.'),
      S('Click the blue arrow on the right for **Drivers**. Choose **Individual** or **Team**, then **All**, **On Duty** or **Off Duty**. Each rider shows two counters: blue = assigned tasks, green = completed tasks. Use the magnifier to search a rider and the red **+** to add one.', 'انقر السهم الأزرق على اليمين لفتح **Drivers**. اختر **Individual** أو **Team**، ثم **All** أو **On Duty** أو **Off Duty**. لكل سائق عدادان: الأزرق للمهام المسندة والأخضر للمهام المكتملة. استخدم العدسة للبحث عن سائق، و**+** الأحمر لإضافة سائق.'),
      S('The red **+** at the bottom of the task list adds work: **Create Task** or **Bulk Import**.', 'يضيف **+** الأحمر أسفل قائمة المهام عملًا جديدًا: **Create Task** أو **Bulk Import**.'),
    ], { note: S('**Bulk Assign** and **Auto Assign** send tasks to riders’ phones straight away. Check the list before you confirm.', 'يرسل **Bulk Assign** و**Auto Assign** المهام إلى هواتف السائقين فورًا، فراجع القائمة قبل التأكيد.') }),

    T('lmd-task-menu', 'ldispatch', S('Task card menu (⋮) explained', 'شرح قائمة بطاقة المهمة (⋮)'),
      S('What each item on a task’s ⋮ menu does: Edit, Auto Assign, Assign, Delete, Mark As Cancel, Sync, Print, Detect Territory, Print QR Code, Re Create Task, Export to xls.', 'وظيفة كل بند في قائمة ⋮ للمهمة.'), [
      S('On **Dispatch → Map**, click **⋮** on a task card. (In lists, record actions are on the right-click menu; on task cards they are on **⋮**.)', 'في **Dispatch ← Map** انقر **⋮** على بطاقة المهمة. (في القوائم تكون الإجراءات في قائمة النقر بالزر الأيمن، وفي بطاقات المهام في **⋮**.)'),
      S('**Edit**: change the task: contact, address, time, notes.', '**Edit**: تعديل المهمة: جهة الاتصال والعنوان والوقت والملاحظات.'),
      S('**Auto Assign**: let Fleetroot choose the rider using your **Auto Allocation** rules.', '**Auto Assign**: يختار Fleetroot السائق حسب قواعد **Auto Allocation**.'),
      S('**Assign**: pick the rider yourself.', '**Assign**: اختر السائق بنفسك.'),
      S('**Delete**: remove the task completely. This cannot be undone.', '**Delete**: حذف المهمة نهائيًا، ولا يمكن التراجع.'),
      S('**Mark As Cancel**: cancel the task but keep its record. You choose a reason from **Cancellation Reasons**.', '**Mark As Cancel**: إلغاء المهمة مع الاحتفاظ بسجلها، وتختار سببًا من **Cancellation Reasons**.'),
      S('**Sync**: send the latest task details to the rider app and connected systems again.', '**Sync**: إعادة إرسال آخر تفاصيل المهمة إلى تطبيق السائق والأنظمة المرتبطة.'),
      S('**Print**: print the task sheet. **Print QR Code**: print the task’s QR label for the parcel.', '**Print**: طباعة ورقة المهمة. **Print QR Code**: طباعة ملصق QR للطرد.'),
      S('**Detect Territory**: find which territory and geofence the task’s address falls in.', '**Detect Territory**: معرفة المنطقة والسياج الجغرافي الذي يقع فيه عنوان المهمة.'),
      S('**Re Create Task**: make a new copy of this task, for example to send a failed delivery again.', '**Re Create Task**: إنشاء نسخة جديدة من المهمة، مثلًا لإعادة توصيل فاشل.'),
      S('**Export to xls**: download this task’s details to Excel.', '**Export to xls**: تنزيل تفاصيل المهمة إلى Excel.'),
    ], { note: S('**Assign**, **Auto Assign**, **Mark As Cancel**, **Sync** and **Re Create Task** notify the rider. Use **Mark As Cancel** rather than **Delete** when you need the history.', 'تُرسل **Assign** و**Auto Assign** و**Mark As Cancel** و**Sync** و**Re Create Task** إشعارًا للسائق. استخدم **Mark As Cancel** بدل **Delete** إذا احتجت السجل.') }),

    T('lmd-create-task', 'ldispatch', S('Create a task', 'إنشاء مهمة'),
      S('Add a pickup and delivery task straight from the dispatch map.', 'أضف مهمة استلام وتسليم مباشرة من خريطة الإسناد.'), [
      S('On **Dispatch → Map**, click the red **+** at the bottom of the task list and choose **Create Task**. The **Add Quick Task** window opens.', 'في **Dispatch ← Map** انقر **+** الأحمر أسفل قائمة المهام واختر **Create Task**. تفتح نافذة **Add Quick Task**.'),
      S('Choose the type: **Pickup & Delivery**, **Delivery** or **Pickup**, and type a task name.', 'اختر النوع: **Pickup & Delivery** أو **Delivery** أو **Pickup**، واكتب اسم المهمة.'),
      S('Under **Pickup**: enter the contact name and phone, the order ID and a description. Type the address in **Create New POI** or click **Use existing** to pick a saved place, then set the date and time.', 'في **Pickup**: أدخل اسم جهة الاتصال والهاتف ورقم الطلب ووصفًا. اكتب العنوان في **Create New POI** أو انقر **Use existing** لاختيار مكان محفوظ، ثم حدد التاريخ والوقت.'),
      S('Open **Delivery** and fill it the same way. Here you can also choose the delivery option and the payment method.', 'افتح **Delivery** واملأه بالطريقة نفسها، ويمكنك هنا أيضًا اختيار خيار التوصيل وطريقة الدفع.'),
      S('Add a note if needed. Switch on **Repeat the Task** for a regular task, and open **Vehicle Type** if a special vehicle is needed. The map shows the route, distance and duration.', 'أضف ملاحظة إن لزم. فعّل **Repeat the Task** للمهمة المتكررة، وافتح **Vehicle Type** إذا احتجت مركبة خاصة. تعرض الخريطة المسار والمسافة والمدة.'),
      S('At the bottom, leave **Auto Assign** on to let Fleetroot pick the rider, or switch it off and choose the team and driver yourself. Click **SUBMIT**.', 'في الأسفل، اترك **Auto Assign** مفعّلًا ليختار Fleetroot السائق، أو أوقفه واختر الفريق والسائق بنفسك. انقر **SUBMIT**.'),
    ]),

    T('lmd-bulk-import', 'ldispatch', S('Bulk import tasks from Excel', 'استيراد المهام دفعة واحدة من Excel'),
      S('Upload many tasks at once with the sample Excel file.', 'ارفع مهام كثيرة دفعة واحدة باستخدام ملف Excel النموذجي.'), [
      S('On **Dispatch → Map**, click the red **+** and choose **Bulk Import**. The **Task Import** window opens.', 'في **Dispatch ← Map** انقر **+** الأحمر واختر **Bulk Import**. تفتح نافذة **Task Import**.'),
      S('Click **Sample File** to download the template.', 'انقر **Sample File** لتنزيل القالب.'),
      S('Fill one row per task in Excel. Keep the column names as they are.', 'املأ صفًا لكل مهمة في Excel، واترك أسماء الأعمدة كما هي.'),
      S('Click **Browse…**, choose your file, then click **UPLOAD**.', 'انقر **Browse…** واختر الملف، ثم انقر **UPLOAD**.'),
      S('The tasks appear in **Unassigned** (or are assigned automatically if auto allocation is on).', 'تظهر المهام في **Unassigned** (أو تُسند تلقائيًا إذا كان الإسناد التلقائي مفعّلًا).'),
    ], { note: S('If a row is rejected, check the date format and that every address has a location.', 'إذا رُفض صف، تحقق من تنسيق التاريخ ومن أن لكل عنوان موقعًا.') }),

    /* ---------------- Setting, section by section ---------------- */
    T('lmd-set-overview', 'lsettings', S('The Setting page', 'صفحة الإعدادات'),
      S('Where every setting lives: six sections, each with its own links.', 'أين توجد كل الإعدادات: ستة أقسام لكل منها روابطه.'), [
      S('Click the gear icon in the red bar to open **Setting**.', 'انقر أيقونة الترس في الشريط الأحمر لفتح **Setting**.'),
      S('**Admin Setup**: teams, drivers, users, roles, company settings, places, geofences, business hours and sub accounts.', '**Admin Setup**: الفرق والسائقون والمستخدمون والأدوار وإعدادات الشركة والأماكن والأسيجة الجغرافية وساعات العمل والحسابات الفرعية.'),
      S('**Dispatch Setup**: how tasks are created, assigned, proved, notified, cancelled and timed.', '**Dispatch Setup**: كيفية إنشاء المهام وإسنادها وإثباتها والإشعار بها وإلغائها وتوقيتها.'),
      S('**Customer Delivery Setup**: what customers receive: messages, banner, support numbers and feedback.', '**Customer Delivery Setup**: ما يصل إلى العملاء: الرسائل واللافتة وأرقام الدعم والتقييمات.'),
      S('**Rider App**: what riders can do in the driver app.', '**Rider App**: ما يستطيع السائق فعله في تطبيق السائق.'),
      S('**Order Setup**: order form options, items, cities, charges, pickup hubs, customers and merchants. **Integrations**: **API Key**, **API Documentation** and **Web Hook**.', '**Order Setup**: خيارات نموذج الطلب والأصناف والمدن والرسوم ومراكز الاستلام والعملاء والتجار. **Integrations**: **API Key** و**API Documentation** و**Web Hook**.'),
      S('Can’t find a setting? Type its name in **Search here** at the top right.', 'لم تجد إعدادًا؟ اكتب اسمه في **Search here** أعلى اليمين.'),
    ]),

    T('lmd-set-admin', 'lsettings', S('Admin Setup explained', 'شرح Admin Setup'),
      S('Group/Team, Driver, Users, User Role, Company Settings, POI/Zone, Geo Fence, Business Hours and Sub Accounts.', 'Group/Team وDriver وUsers وUser Role وCompany Settings وPOI/Zone وGeo Fence وBusiness Hours وSub Accounts.'), [
      S('Click the gear icon. The links are in the **Admin Setup** box.', 'انقر أيقونة الترس. الروابط في مربع **Admin Setup**.'),
      S('**Group/Team**: teams of riders, each with a colour. Use them to filter the map and to assign by team.', '**Group/Team**: فرق السائقين ولكل فريق لون، وتُستخدم لتصفية الخريطة والإسناد حسب الفريق.'),
      S('**Driver**: your riders, with code, mobile, app user name, team, vehicle and business hours. **Active** and **Inactive** tabs. Right-click a rider to edit or deactivate.', '**Driver**: السائقون مع الرمز والجوال واسم مستخدم التطبيق والفريق والمركبة وساعات العمل. تبويبا **Active** و**Inactive**. انقر بالزر الأيمن على السائق لتعديله أو إيقافه.'),
      S('**Users**: people who sign in to the portal, with their email, contact, role and sub account.', '**Users**: من يسجّلون الدخول إلى البوابة، مع البريد والهاتف والدور والحساب الفرعي.'),
      S('**User Role**: what each kind of user may see and do. Give a user a role to limit their access.', '**User Role**: ما يراه كل نوع من المستخدمين وما يفعله. امنح المستخدم دورًا لتقييد صلاحياته.'),
      S('**Company Settings**: company name, logo, favicon, landing page, time zone, date and time format, country, currency, kms or miles, and the default map centre. Sign out and in again after saving.', '**Company Settings**: اسم الشركة والشعار والأيقونة وصفحة البداية والمنطقة الزمنية وتنسيق التاريخ والوقت والدولة والعملة والكيلومتر أو الميل ومركز الخريطة الافتراضي. سجّل الخروج ثم الدخول بعد الحفظ.'),
      S('**POI/Zone**: saved places such as hubs and customer buildings. Draw them on the map with the circle, square or line tools.', '**POI/Zone**: أماكن محفوظة مثل المراكز ومباني العملاء، ترسمها على الخريطة بأدوات الدائرة أو المربع أو الخط.'),
      S('**Geo Fence**: delivery territories (for example Dubai, Sharjah). Used for regions on the dispatch map, **Detect Territory** and auto allocation.', '**Geo Fence**: مناطق التوصيل (مثل دبي والشارقة)، وتُستخدم للمناطق في خريطة الإسناد و**Detect Territory** والإسناد التلقائي.'),
      S('**Business Hours**: working shifts. Link them to riders, notifications and sub accounts.', '**Business Hours**: ورديات العمل، وتربطها بالسائقين والإشعارات والحسابات الفرعية.'),
      S('**Sub Accounts**: separate branches or regions inside your account, each with its own time zone, currency and business hours.', '**Sub Accounts**: فروع أو مناطق منفصلة داخل حسابك، لكل منها منطقة زمنية وعملة وساعات عمل.'),
    ]),

    T('lmd-set-dispatch', 'lsettings', S('Dispatch Setup explained', 'شرح Dispatch Setup'),
      S('Task Configuration, POD Configuration, Auto Allocation, Task Notifications, Cancellation Reasons, Time Window, SLA Management, Task Schedule and Address Verification.', 'Task Configuration وPOD Configuration وAuto Allocation وTask Notifications وCancellation Reasons وTime Window وSLA Management وTask Schedule وAddress Verification.'), [
      S('Click the gear icon. The links are in the **Dispatch Setup** box.', 'انقر أيقونة الترس. الروابط في مربع **Dispatch Setup**.'),
      S('**Task Configuration**: the default **Task Type**, the **Driver Duty Mode** (for example **On Duty Through App**), which route points to ignore when optimising, the **Map View Type** the dispatch page opens with, and whether orders from other systems land in **Dispatch** or **Order**.', '**Task Configuration**: نوع المهمة الافتراضي **Task Type**، و**Driver Duty Mode** (مثل **On Duty Through App**)، ونقاط المسار التي تُتجاهل عند التحسين، و**Map View Type** الذي تفتح به صفحة الإسناد، وهل تصل طلبات الأنظمة الأخرى إلى **Dispatch** أم **Order**.'),
      S('**POD Configuration**: what the rider must capture at pickup and delivery (signature, note, photo, OTP, QR code…), what is **REQUIRED** and what the merchant or customer can see.', '**POD Configuration**: ما يجب أن يوثّقه السائق عند الاستلام والتسليم (التوقيع والملاحظة والصورة وOTP ورمز QR…)، وما هو **REQUIRED**، وما يراه التاجر أو العميل.'),
      S('**Auto Allocation**: how tasks reach riders automatically: **Manual**, **Nearest Available** or **One By One**, with location and geofence preferences, tasks per driver, SLA and response timeout.', '**Auto Allocation**: كيف تصل المهام إلى السائقين تلقائيًا: **Manual** أو **Nearest Available** أو **One By One**، مع تفضيلات الموقع والسياج وعدد المهام لكل سائق ومدة SLA ومهلة الرد.'),
      S('**Task Notifications**: alerts for your own team when a task is delayed, on hold, assigned, re-assigned, cancelled, deleted, completed or failed. Choose the users, the business hours and **Email**, **SMS** or **Mobile App**.', '**Task Notifications**: تنبيهات لفريقك عند تأخر المهمة أو توقفها أو إسنادها أو إعادة إسنادها أو إلغائها أو حذفها أو اكتمالها أو فشلها. اختر المستخدمين وساعات العمل و**Email** أو **SMS** أو **Mobile App**.'),
      S('**Cancellation Reasons**: the list shown when someone uses **Mark As Cancel**. Enter a **Reason** and **Code**, click **ADD**, then **SUBMIT**.', '**Cancellation Reasons**: القائمة التي تظهر عند استخدام **Mark As Cancel**. أدخل **Reason** و**Code** وانقر **ADD** ثم **SUBMIT**.'),
      S('**Time Window**: named delivery slots, such as **Slot 1** 09:00–14:00. They appear as the **Time Window** filter on the dispatch map.', '**Time Window**: فترات توصيل مسمّاة، مثل **Slot 1** من 09:00 إلى 14:00، وتظهر كمرشح **Time Window** في خريطة الإسناد.'),
      S('**SLA Management**: how many minutes a delivery may take, by **Priority**, **Source** and distance (**From Km** – **To Km**). Click **ADD** for each band.', '**SLA Management**: عدد الدقائق المسموح بها للتوصيل حسب **Priority** و**Source** والمسافة (**From Km** – **To Km**). انقر **ADD** لكل شريحة.'),
      S('**Task Schedule**: repeating tasks with start and end dates and the days they repeat. **Create Task** or **New** adds one.', '**Task Schedule**: المهام المتكررة مع تاريخي البداية والنهاية وأيام التكرار، و**Create Task** أو **New** لإضافة واحدة.'),
      S('**Address Verification**: tick **Allow Customers to Pin the location** so customers can drop a pin when the address is wrong or missing, and write the message they receive.', '**Address Verification**: فعّل **Allow Customers to Pin the location** ليضع العميل دبوسًا على الخريطة إذا كان العنوان خاطئًا أو ناقصًا، واكتب الرسالة التي تصله.'),
    ], { note: S('Each window has **CANCEL** and **SUBMIT**. Nothing changes until you click **SUBMIT**.', 'في كل نافذة **CANCEL** و**SUBMIT**، ولا يتغير شيء حتى تنقر **SUBMIT**.') }),

    T('lmd-set-customer', 'lsettings', S('Customer Delivery Setup explained', 'شرح Customer Delivery Setup'),
      S('Customer Notification, Banner, Customer Support and Feedback Setup / Escalation.', 'Customer Notification وBanner وCustomer Support وFeedback Setup / Escalation.'), [
      S('Click the gear icon. The links are in the **Customer Delivery Setup** box.', 'انقر أيقونة الترس. الروابط في مربع **Customer Delivery Setup**.'),
      S('**Customer Notification**: the email or SMS the customer gets at each stage: created, assigned, started, delivery started, arrived at doorstep, delivered. Use tags such as **{Order ID}** or **{Tracking Link}**.', '**Customer Notification**: البريد أو الرسالة التي تصل العميل في كل مرحلة: الإنشاء والإسناد والبدء وبدء التوصيل والوصول إلى الباب والتسليم. استخدم وسومًا مثل **{Order ID}** أو **{Tracking Link}**.'),
      S('**Banner**: a promotion shown on the customer tracking page, with a name and a link (**REDIRECT URL**). Tick **ACTIVE** to show it.', '**Banner**: إعلان يظهر في صفحة تتبع العميل، مع اسم ورابط (**REDIRECT URL**). فعّل **ACTIVE** لإظهاره.'),
      S('**Customer Support**: the call-centre and WhatsApp numbers customers see, and the **Area of Improvement** choices they can pick when rating a delivery.', '**Customer Support**: رقما مركز الاتصال وواتساب اللذان يراهما العميل، وخيارات **Area of Improvement** التي يختارها عند تقييم التوصيل.'),
      S('**Feedback Setup / Escalation**: for each star rating, the improvement areas to offer and the emails to alert, so low ratings reach a manager.', '**Feedback Setup / Escalation**: لكل تقييم بالنجوم، مجالات التحسين المعروضة والبريد الذي يُنبَّه، لتصل التقييمات المنخفضة إلى المدير.'),
    ]),

    T('lmd-set-riderapp', 'lsettings', S('Rider App settings explained', 'شرح إعدادات Rider App'),
      S('Configuration, Communication and Delivery Instruction for the driver app.', 'Configuration وCommunication وDelivery Instruction لتطبيق السائق.'), [
      S('Click the gear icon. The links are in the **Rider App** box.', 'انقر أيقونة الترس. الروابط في مربع **Rider App**.'),
      S('**Configuration** (Rider Configuration): switches for the app, such as distance limits for marking pickup or delivery done, showing failed or cancelled tasks, early on-duty, marking tasks failed, profile photo, rider–customer chat, on-duty only inside a geofence, payment mode, load vehicle and shipping charges.', '**Configuration** (Rider Configuration): مفاتيح التطبيق، مثل حدود المسافة لتأكيد الاستلام أو التسليم، وإظهار المهام الفاشلة أو الملغاة، وبدء الدوام مبكرًا، وتعليم المهمة فاشلة، وصورة الملف، والمحادثة مع العميل، وبدء الدوام داخل السياج فقط، وطريقة الدفع، وتحميل المركبة، ورسوم الشحن.'),
      S('**Communication**: the WhatsApp message the rider sends the customer from the app, with tags such as **{Driver Name}**.', '**Communication**: رسالة واتساب التي يرسلها السائق للعميل من التطبيق، مع وسوم مثل **{Driver Name}**.'),
      S('**Delivery Instruction**: ready-made instructions (title, description, icon) for internal use or for customers, such as “Leave at the door”.', '**Delivery Instruction**: تعليمات جاهزة (عنوان ووصف وأيقونة) للاستخدام الداخلي أو للعملاء، مثل «اتركه عند الباب».'),
    ]),

    T('lmd-set-order', 'lsettings', S('Order Setup explained', 'شرح Order Setup'),
      S('Order Configuration, Item Configuration, Item Classification, Item Category, Item Master, City and Area, Booking Type, Shipment Type, Charge Rule, Hub Pickup, Customers and Merchant.', 'إعدادات الطلبات والأصناف والمدن والرسوم ومراكز الاستلام والعملاء والتجار.'), [
      S('Click the gear icon and scroll down to **Order Setup**.', 'انقر أيقونة الترس ومرّر للأسفل إلى **Order Setup**.'),
      S('**Order Configuration**: what the order form asks for: send orders to dispatch as soon as created, pickup location, package qty, weight, order number editing, shipment type, booking type, city filter, editing after dispatch, and how pickup and customer are chosen.', '**Order Configuration**: ما يطلبه نموذج الطلب: إرسال الطلب إلى الإسناد فور إنشائه، وموقع الاستلام، وعدد الطرود، والوزن، وتعديل رقم الطلب، ونوع الشحنة، ونوع الحجز، ومرشح المدينة، والتعديل بعد الإسناد، وطريقة اختيار نقطة الاستلام والعميل.'),
      S('**Item Configuration**: switch items on and choose which item fields appear (item, category, classification, price, VAT, total, qty) and which are required.', '**Item Configuration**: تفعيل الأصناف واختيار الحقول الظاهرة (الصنف والفئة والتصنيف والسعر والضريبة والإجمالي والكمية) والحقول الإلزامية.'),
      S('**Item Classification** and **Item Category**: short lists used to group items. Type a name and click **ADD**.', '**Item Classification** و**Item Category**: قوائم قصيرة لتجميع الأصناف. اكتب الاسم وانقر **ADD**.'),
      S('**Item Master**: your item list with category, classification and price, ready to pick in orders.', '**Item Master**: قائمة أصنافك مع الفئة والتصنيف والسعر، جاهزة للاختيار في الطلبات.'),
      S('**City and Area**: the cities and areas used in addresses and filters.', '**City and Area**: المدن والمناطق المستخدمة في العناوين والمرشحات.'),
      S('**Booking Type** and **Shipment Type**: your own lists of booking and shipment types for orders.', '**Booking Type** و**Shipment Type**: قوائمك الخاصة بأنواع الحجز والشحن للطلبات.'),
      S('**Charge Rule**: **Shipping Charges** (base charge, base distance, extra per km, base weight, extra per kg) and **Driver Earnings**.', '**Charge Rule**: **Shipping Charges** (الرسوم الأساسية والمسافة الأساسية والإضافي لكل كم والوزن الأساسي والإضافي لكل كغ) و**Driver Earnings**.'),
      S('**Hub Pickup**: your pickup points (warehouses, stores) with contact and address.', '**Hub Pickup**: نقاط الاستلام (المستودعات والمتاجر) مع جهة الاتصال والعنوان.'),
      S('**Customers** and **Merchant**: your customer list and the merchants who send you orders.', '**Customers** و**Merchant**: قائمة العملاء والتجار الذين يرسلون الطلبات.'),
    ]),

    T('lmd-set-integrations', 'lsettings', S('Integrations: API Key, API Documentation, Web Hook', 'التكامل: API Key وAPI Documentation وWeb Hook'),
      S('Connect your online store or other systems to Fleetroot.', 'اربط متجرك الإلكتروني أو أنظمتك الأخرى بـ Fleetroot.'), [
      S('Click the gear icon and scroll to **Integrations**.', 'انقر أيقونة الترس ومرّر إلى **Integrations**.'),
      S('**API Key**: your account’s key for the Fleetroot API. Click **Copy** and give it only to your developer. Keep it secret.', '**API Key**: مفتاح حسابك لواجهة Fleetroot البرمجية. انقر **Copy** وأعطه لمطوّرك فقط، وحافظ على سريته.'),
      S('**API Documentation**: opens the developer guide for creating and tracking orders by API.', '**API Documentation**: يفتح دليل المطوّر لإنشاء الطلبات وتتبعها عبر الواجهة البرمجية.'),
      S('**Web Hook**: Fleetroot calls your system’s URL when something happens, for example **Delivery Completed** or **Task Updates**. Click **New** to add one, and **Token** to set the security token.', '**Web Hook**: يتصل Fleetroot برابط نظامك عند حدوث شيء، مثل **Delivery Completed** أو **Task Updates**. انقر **New** للإضافة و**Token** لتعيين رمز الأمان.'),
    ]),

    /* ---------------- Reports, every one ---------------- */
    T('lmd-reports-tour', 'lreports', S('The Reports page explained', 'شرح صفحة التقارير'),
      S('Sections, favourites (star), search and the collapse arrows.', 'الأقسام والمفضلة (النجمة) والبحث وأسهم الطي.'), [
      S('Click **Reports** in the red bar.', 'انقر **Reports** في الشريط الأحمر.'),
      S('**Custom Reports**: reports you build yourself. Click **ADD** to make one.', '**Custom Reports**: تقارير تبنيها بنفسك. انقر **ADD** لإنشاء واحد.'),
      S('Reports are grouped into **Driver Duty Report**, **Raw Data Reports** and **Logistics Insights**.', 'التقارير مجمّعة في **Driver Duty Report** و**Raw Data Reports** و**Logistics Insights**.'),
      S('Click the star next to a report to mark it as a favourite, so you find it faster.', 'انقر النجمة بجانب التقرير لتمييزه كمفضل والوصول إليه أسرع.'),
      S('Type in **Search here** to find a report by name.', 'اكتب في **Search here** للبحث عن تقرير باسمه.'),
      S('The arrow on the right of each section folds it closed or opens it again.', 'يطوي السهم على يمين كل قسم القسم أو يفتحه مجددًا.'),
      S('Every report works the same way: set the dates (and driver or type), click **Search**, then export with **Excel**, **Print** or **Mail**. The filter icon on the right chooses the columns.', 'كل التقارير تعمل بالطريقة نفسها: حدد الفترة (والسائق أو النوع)، وانقر **Search**، ثم صدّر عبر **Excel** أو **Print** أو **Mail**. وتختار أيقونة التصفية على اليمين الأعمدة.'),
    ]),

    T('lmd-report-custom', 'lreports', S('Build a custom report', 'إنشاء تقرير مخصص'),
      S('Pick exactly the fields you want in your own report.', 'اختر الحقول التي تريدها بالضبط في تقريرك.'), [
      S('On **Reports**, click **ADD** next to **Custom Reports**. **New Report Builder** opens.', 'في **Reports** انقر **ADD** بجانب **Custom Reports**. يفتح **New Report Builder**.'),
      S('Enter a **Report Name**.', 'أدخل **Report Name**.'),
      S('Choose the **Object** (for example **Task**) and a **Field** (for example **Order ID**). Change **Field Name** if you want a different column title.', 'اختر **Object** (مثل **Task**) و**Field** (مثل **Order ID**). غيّر **Field Name** إذا أردت عنوان عمود مختلفًا.'),
      S('Click **ADD**. Repeat for each column; the table below lists them.', 'انقر **ADD**، وكرّر لكل عمود؛ يعرضها الجدول أدناه.'),
      S('Click **SUBMIT**. Your report appears under **Custom Reports**.', 'انقر **SUBMIT**. يظهر تقريرك تحت **Custom Reports**.'),
    ]),

    T('lmd-reports-duty', 'lreports', S('Driver duty reports', 'تقارير دوام السائقين'),
      S('Driver Duty Report and Driver Duty Summary: when riders were on duty and for how long.', 'Driver Duty Report وDriver Duty Summary: متى كان السائقون في الدوام وكم استمر.'), [
      S('On **Reports**, under **Driver Duty Report**, choose a report.', 'في **Reports**، تحت **Driver Duty Report**، اختر تقريرًا.'),
      S('**Driver Duty Report**: every on-duty session: driver, start and end time, start and end location.', '**Driver Duty Report**: كل فترة دوام: السائق ووقت البداية والنهاية وموقعهما.'),
      S('**Driver Duty Summary**: one line per driver with the total duration and number of days.', '**Driver Duty Summary**: سطر لكل سائق مع إجمالي المدة وعدد الأيام.'),
      S('Set the dates, choose a driver or **All**, click **Search**, then export with **Excel**, **Print** or **Mail**.', 'حدد الفترة، واختر سائقًا أو **All**، وانقر **Search**، ثم صدّر عبر **Excel** أو **Print** أو **Mail**.'),
    ]),

    T('lmd-reports-raw', 'lreports', S('Raw data reports', 'تقارير البيانات الخام'),
      S('Raw Data, Download Daily Delivery Summary Report and Audit Trail Report.', 'Raw Data وDownload Daily Delivery Summary Report وAudit Trail Report.'), [
      S('On **Reports**, look under **Raw Data Reports**.', 'في **Reports**، انظر تحت **Raw Data Reports**.'),
      S('**Raw Data**: every location point a rider’s phone sent: time, location, latitude, longitude and speed. Choose the rider and dates.', '**Raw Data**: كل نقطة موقع أرسلها هاتف السائق: الوقت والموقع وخط العرض وخط الطول والسرعة. اختر السائق والفترة.'),
      S('**Download Daily Delivery Summary Report**: the daily task summary the system emails at midnight. Pick a date and download with **Excel** or send with **Mail**.', '**Download Daily Delivery Summary Report**: ملخص المهام اليومي الذي يرسله النظام عند منتصف الليل. اختر التاريخ ونزّله عبر **Excel** أو أرسله عبر **Mail**.'),
      S('**Audit Trail Report**: who did what and when: screen, action, user, transaction number and details. Use **Copy Text** to copy a line.', '**Audit Trail Report**: من فعل ماذا ومتى: الشاشة والإجراء والمستخدم ورقم العملية والتفاصيل. استخدم **Copy Text** لنسخ سطر.'),
    ]),

    T('lmd-reports-logistics', 'lreports', S('Logistics Insights reports', 'تقارير Logistics Insights'),
      S('All ten delivery reports: Delivery, Broadcast, Delivery Summary, Heat Map, Customer Feedback, Visit Point, Daily Driver Performance, Driver Performance Summary, Distribution Map and Order Report.', 'تقارير التوصيل العشرة كلها.'), [
      S('On **Reports**, look under **Logistics Insights**.', 'في **Reports**، انظر تحت **Logistics Insights**.'),
      S('**Delivery Report**: every task with pickup and drop-off address, contacts, times and status. Filter by driver and task type.', '**Delivery Report**: كل مهمة مع عنواني الاستلام والتسليم وجهات الاتصال والأوقات والحالة. صفِّ حسب السائق ونوع المهمة.'),
      S('**Broadcast Report**: messages broadcast to riders: when, message, sent to, by whom and how.', '**Broadcast Report**: الرسائل المرسلة إلى السائقين: متى وما الرسالة ولمن ومن أرسلها وكيف.'),
      S('**Delivery Summary Report**: one line per day with total, completed, failed, in progress, unassigned, assigned, on hold, deleted and cancelled.', '**Delivery Summary Report**: سطر لكل يوم مع الإجمالي والمكتمل والفاشل والجاري وغير المسند والمسند والمتوقف والمحذوف والملغى.'),
      S('**Delivery Heat Map Report**: where deliveries cluster on the map.', '**Delivery Heat Map Report**: أماكن تركز التوصيلات على الخريطة.'),
      S('**Customer Feedback**: total reviews, average rating and the count per star. Click a star row to filter.', '**Customer Feedback**: عدد التقييمات ومتوسطها والعدد لكل نجمة. انقر صف النجوم للتصفية.'),
      S('**Delivery Visit Point Report**: each pickup and delivery stop with rider, address, status, time window, arrival time and time spent.', '**Delivery Visit Point Report**: كل محطة استلام وتسليم مع السائق والعنوان والحالة ونافذة الوقت ووقت الوصول والمدة.'),
      S('**Daily Driver Performance Report**: per driver per day: assigned, completed, cancelled, on-time and delayed tasks and distance.', '**Daily Driver Performance Report**: لكل سائق يوميًا: المهام المسندة والمكتملة والملغاة وفي الوقت والمتأخرة والمسافة.'),
      S('**Driver Performance Summary Report**: the same totals for the whole period, plus not attempted, in progress, on hold and total time taken.', '**Driver Performance Summary Report**: الإجماليات نفسها للفترة كاملة، مع غير المحاولة والجارية والمتوقفة وإجمالي الوقت.'),
      S('**Delivery Distribution Map Report**: tasks on the map for a period, grouped by area.', '**Delivery Distribution Map Report**: المهام على الخريطة لفترة محددة، مجمّعة حسب المنطقة.'),
      S('**Order Report**: every order with pickup and delivery details, status, payment mode, amount, shipping charges, km driven, driver and merchant. Filter by merchant.', '**Order Report**: كل طلب مع تفاصيل الاستلام والتسليم والحالة وطريقة الدفع والمبلغ ورسوم الشحن والمسافة والسائق والتاجر. صفِّ حسب التاجر.'),
    ]),
  );

  /* ---------- animated demos ---------- */
  const SET_TOP = 'set-top', SET_BOT = 'set-bot';
  const demos = {
    'lmd-dispatch-tour': [
      D('base', [306, 10, 358, 36], 'Open **Dispatch → Map**.', 'افتح **Dispatch ← Map**.'),
      D('base', [0, 48, 57, 575], 'The status column filters tasks by status.', 'عمود الحالات يصفّي المهام حسب الحالة.', L),
      D('base', [0, 50, 57, 115], '**All Task**: every task for the day.', '**All Task**: كل مهام اليوم.', L),
      D('base', [0, 122, 57, 192], '**Unassigned**: waiting for a rider.', '**Unassigned**: تنتظر سائقًا.', L),
      D('base', [0, 205, 57, 268], '**Assigned**: a rider has it.', '**Assigned**: أُسندت إلى سائق.', L),
      D('base', [0, 280, 57, 345], '**In Progress**: the rider is on the way.', '**In Progress**: السائق في الطريق.', L),
      D('base', [0, 356, 57, 420], '**On Hold**: paused for now.', '**On Hold**: متوقفة مؤقتًا.', L),
      D('base', [0, 433, 57, 497], '**Failed**: could not be delivered.', '**Failed**: تعذّر التسليم.', L),
      D('base', [0, 508, 57, 572], '**Completed**: delivered.', '**Completed**: تم التسليم.', L),
      D('base', [255, 52, 279, 77], 'Click **⋮** next to the list title.', 'انقر **⋮** بجانب عنوان القائمة.'),
      D('listmenu', [150, 82, 278, 106], '**Export All**: download the list to Excel.', '**Export All**: تنزيل القائمة إلى Excel.', L),
      D('listmenu', [150, 116, 278, 140], '**Print QR**: QR labels for the tasks.', '**Print QR**: ملصقات QR للمهام.', L),
      D('listmenu', [150, 150, 278, 175], '**Bulk Assign**: many tasks to riders at once.', '**Bulk Assign**: مهام كثيرة للسائقين دفعة واحدة.', L),
      D('base', [62, 84, 280, 114], 'The date, and the yellow button for pending tasks from earlier days.', 'التاريخ، والزر الأصفر للمهام المعلّقة من أيام سابقة.', L),
      D('base', [62, 118, 280, 184], '**Quick search**, sort order and filter.', '**Quick search** والترتيب والتصفية.', L),
      D('base', [60, 188, 284, 222], '**P&D**, **Pickup** or **Delivery** tasks.', 'مهام **P&D** أو **Pickup** أو **Delivery**.', L),
      D('timewin', [684, 54, 782, 195], '**Time Window**: show one delivery slot.', '**Time Window**: عرض فترة توصيل واحدة.', L),
      D('base', [795, 54, 1004, 80], '**Region - All** and **Sub Region**: show one area.', '**Region - All** و**Sub Region**: عرض منطقة واحدة.', L),
      D('base', [1016, 54, 1066, 80], 'Click the sliders button.', 'انقر زر المنزلقات.'),
      D('sliders', [668, 100, 1060, 170], 'Show tasks or riders, as pins, a **Heat Map** or **Task Distribution**.', 'اعرض المهام أو السائقين كدبابيس أو **Heat Map** أو **Task Distribution**.', L),
      D('sliders', [668, 190, 1060, 262], '**Show Infobox**, **Enable Cluster**, **Show Geofence**, **Enable Traffic Layer**.', '**Show Infobox** و**Enable Cluster** و**Show Geofence** و**Enable Traffic Layer**.', L),
      D('base', [1286, 704, 1314, 734], '**Select Tasks on Map**: draw a shape to pick tasks.', '**Select Tasks on Map**: ارسم شكلًا لاختيار المهام.', L),
      D('base', [1318, 704, 1520, 734], 'Cluster, traffic, map theme, print and zoom.', 'التجميع والمرور ونمط الخريطة والطباعة والتكبير.', L),
      D('base', [294, 702, 432, 734], '**Map** or **Satellite**.', '**Map** أو **Satellite**.', L),
      D('base', [706, 682, 1016, 734], 'Find an address within a **Radius**.', 'ابحث عن عنوان ضمن **Radius**.', L),
      D('base', [1502, 56, 1530, 82], 'Click the blue arrow for **Drivers**.', 'انقر السهم الأزرق لفتح **Drivers**.'),
      D('drivers', [1340, 86, 1568, 112], '**Individual** riders or **Team**s.', '**Individual** أو **Team**.', L),
      D('drivers', [1340, 118, 1568, 154], '**All**, **On Duty** or **Off Duty**.', '**All** أو **On Duty** أو **Off Duty**.', L),
      D('drivers', [1518, 168, 1568, 200], 'Blue: assigned tasks. Green: completed.', 'الأزرق: المهام المسندة. الأخضر: المكتملة.', L),
      D('drivers', [1502, 50, 1566, 80], 'Search a rider, or **+** to add one.', 'ابحث عن سائق، أو **+** لإضافة سائق.', L),
      D('plus', [164, 646, 282, 706], 'The red **+**: **Create Task** or **Bulk Import**.', '**+** الأحمر: **Create Task** أو **Bulk Import**.', L),
    ],
    'lmd-task-menu': [
      D('base', [252, 229, 278, 253], 'Click **⋮** on a task card.', 'انقر **⋮** على بطاقة المهمة.'),
      D('taskmenu', [150, 258, 276, 282], '**Edit** the task.', '**Edit** لتعديل المهمة.', L),
      D('taskmenu', [150, 288, 276, 312], '**Auto Assign**: Fleetroot picks the rider.', '**Auto Assign**: يختار Fleetroot السائق.', L),
      D('taskmenu', [150, 318, 276, 342], '**Assign**: you pick the rider.', '**Assign**: تختار السائق بنفسك.', L),
      D('taskmenu', [150, 355, 276, 379], '**Delete**: gone for good.', '**Delete**: حذف نهائي.', L),
      D('taskmenu', [150, 385, 276, 409], '**Mark As Cancel**: cancel, keep the record.', '**Mark As Cancel**: إلغاء مع الاحتفاظ بالسجل.', L),
      D('taskmenu', [150, 415, 276, 439], '**Sync**: resend to the rider app.', '**Sync**: إعادة الإرسال لتطبيق السائق.', L),
      D('taskmenu', [150, 445, 276, 469], '**Print** the task sheet.', '**Print** لطباعة ورقة المهمة.', L),
      D('taskmenu', [150, 476, 276, 500], '**Detect Territory**: which zone it is in.', '**Detect Territory**: المنطقة التي تقع فيها.', L),
      D('taskmenu', [150, 506, 276, 530], '**Print QR Code** for the parcel.', '**Print QR Code** للطرد.', L),
      D('taskmenu', [150, 536, 276, 560], '**Re Create Task**: a fresh copy.', '**Re Create Task**: نسخة جديدة.', L),
      D('taskmenu', [150, 567, 276, 592], '**Export to xls**: download to Excel.', '**Export to xls**: تنزيل إلى Excel.', L),
    ],
    'lmd-create-task': [
      D('base', [250, 706, 278, 734], 'Click the red **+**.', 'انقر **+** الأحمر.'),
      D('plus', [168, 650, 280, 674], 'Choose **Create Task**.', 'اختر **Create Task**.'),
      D('tasktype', [212, 72, 486, 222], 'Choose **Pickup & Delivery**, **Delivery** or **Pickup**.', 'اختر **Pickup & Delivery** أو **Delivery** أو **Pickup**.', L),
      D('create', [510, 72, 784, 106], 'Type a task name.', 'اكتب اسم المهمة.', L),
      D('create', [212, 160, 784, 210], 'Pickup contact name and phone.', 'اسم جهة الاستلام والهاتف.', L),
      D('create', [212, 214, 784, 252], 'Order ID and description.', 'رقم الطلب والوصف.', L),
      D('create', [212, 258, 784, 300], 'Address (or **Use existing**) and time.', 'العنوان (أو **Use existing**) والوقت.', L),
      D('create2', [212, 210, 784, 410], 'Fill in **Delivery** the same way.', 'املأ **Delivery** بالطريقة نفسها.', L),
      D('create', [212, 378, 784, 518], 'Note, **Repeat the Task** and **Vehicle Type**.', 'الملاحظة و**Repeat the Task** و**Vehicle Type**.', L),
      D('create', [796, 72, 1356, 656], 'The map shows the route, distance and time.', 'تعرض الخريطة المسار والمسافة والوقت.', L),
      D('create', [226, 680, 762, 718], '**Auto Assign**, or pick the team and driver.', '**Auto Assign** أو اختر الفريق والسائق.', L),
      D('create', [1266, 680, 1348, 712], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'lmd-bulk-import': [
      D('base', [250, 706, 278, 734], 'Click the red **+**.', 'انقر **+** الأحمر.'),
      D('plus', [168, 680, 280, 704], 'Choose **Bulk Import**.', 'اختر **Bulk Import**.'),
      D('import', [346, 98, 424, 124], 'Download the **Sample File**.', 'نزّل **Sample File**.'),
      D('import', [650, 94, 960, 128], 'Fill it in, then **Browse…** for it.', 'املأه ثم اختره عبر **Browse…**.', L),
      D('import', [964, 98, 1018, 124], 'Click **UPLOAD**.', 'انقر **UPLOAD**.'),
      D('base', [0, 122, 284, 222], 'The tasks appear in **Unassigned**.', 'تظهر المهام في **Unassigned**.', L),
    ],
    'lmd-set-overview': [
      D('base', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D(SET_TOP, [12, 92, 1543, 268], '**Admin Setup**', '**Admin Setup**', L),
      D(SET_TOP, [12, 279, 1543, 455], '**Dispatch Setup**', '**Dispatch Setup**', L),
      D(SET_TOP, [12, 466, 1543, 610], '**Customer Delivery Setup**', '**Customer Delivery Setup**', L),
      D(SET_BOT, [12, 205, 1543, 342], '**Rider App**', '**Rider App**', L),
      D(SET_BOT, [12, 352, 1543, 592], '**Order Setup**', '**Order Setup**', L),
      D(SET_BOT, [12, 602, 1543, 755], '**Integrations**', '**Integrations**', L),
      D(SET_TOP, [1250, 58, 1543, 86], '**Search here** finds any setting.', '**Search here** يجد أي إعداد.', L),
    ],
    'lmd-set-admin': [
      D('base', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D(SET_TOP, [12, 92, 1543, 268], '**Admin Setup**', '**Admin Setup**', L),
      ...LINK(SET_TOP, [649, 106, 729, 128], 'Group/Team', '', 'set-group', [20, 156, 1548, 288], 'Teams of riders, each with a colour.', 'فرق السائقين ولكل فريق لون.'),
      ...LINK(SET_TOP, [649, 138, 694, 160], 'Driver', '', 'set-drivers', [20, 80, 1548, 522], 'Your riders: **Active** and **Inactive**.', 'السائقون: **Active** و**Inactive**.'),
      ...LINK(SET_TOP, [649, 170, 690, 192], 'Users', '', 'set-users', [20, 156, 1548, 562], 'People who sign in to the portal.', 'من يسجّلون الدخول إلى البوابة.'),
      ...LINK(SET_TOP, [649, 202, 711, 224], 'User Role', '', 'set-role', [20, 156, 1548, 254], 'What each kind of user may do.', 'ما يفعله كل نوع من المستخدمين.'),
      ...LINK(SET_TOP, [1163, 106, 1274, 128], 'Company Settings', '', 'set-company', [20, 126, 1548, 305], 'Name, logo, time zone, formats, currency, units.', 'الاسم والشعار والمنطقة الزمنية والتنسيقات والعملة والوحدات.'),
      ...LINK(SET_TOP, [1163, 138, 1227, 160], 'POI/Zone', '', 'set-poi', [1250, 176, 1535, 392], 'Saved places, drawn on the map.', 'أماكن محفوظة مرسومة على الخريطة.'),
      ...LINK(SET_TOP, [1163, 170, 1232, 192], 'Geo Fence', '', 'set-geofence', [20, 122, 1548, 738], 'Delivery territories.', 'مناطق التوصيل.'),
      ...LINK(SET_TOP, [1163, 202, 1256, 224], 'Business Hours', '', 'set-hours', [20, 156, 1548, 288], 'Working shifts.', 'ورديات العمل.'),
      ...LINK(SET_TOP, [1163, 234, 1249, 256], 'Sub Accounts', '', 'set-subacc', [20, 156, 1548, 288], 'Branches with their own time zone and currency.', 'فروع لكل منها منطقة زمنية وعملة.'),
    ],
    'lmd-set-dispatch': [
      D('base', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D(SET_TOP, [12, 279, 1543, 455], '**Dispatch Setup**', '**Dispatch Setup**', L),
      D(SET_TOP, [649, 293, 763, 315], 'Click **Task Configuration**.', 'انقر **Task Configuration**.'),
      D('set-taskconfig', [172, 72, 1384, 170], 'Default **Task Type** and **Driver Duty Mode**.', '**Task Type** الافتراضي و**Driver Duty Mode**.', L),
      D('set-taskconfig', [172, 282, 1384, 388], '**Map View Type**, and where outside orders land.', '**Map View Type** ومكان وصول الطلبات الخارجية.', L),
      ...LINK(SET_TOP, [649, 325, 764, 347], 'POD Configuration', '', 'set-pod', [188, 164, 1368, 556], 'What the rider captures as proof.', 'ما يوثّقه السائق كإثبات.'),
      ...LINK(SET_TOP, [649, 357, 744, 379], 'Auto Allocation', '', 'set-autoalloc', [186, 80, 1364, 448], 'How tasks reach riders automatically.', 'كيف تصل المهام للسائقين تلقائيًا.'),
      ...LINK(SET_TOP, [649, 389, 757, 411], 'Task Notifications', '', 'set-tasknotify', [94, 105, 1462, 760], 'Alerts for your team, stage by stage.', 'تنبيهات لفريقك في كل مرحلة.'),
      ...LINK(SET_TOP, [649, 421, 776, 443], 'Cancellation Reasons', '', 'set-cancel', [94, 72, 1462, 204], 'Reasons offered when cancelling.', 'الأسباب المعروضة عند الإلغاء.'),
      ...LINK(SET_TOP, [1163, 293, 1249, 315], 'Time Window', '', 'set-timewindow', [20, 156, 1548, 254], 'Named delivery slots.', 'فترات توصيل مسمّاة.'),
      ...LINK(SET_TOP, [1163, 325, 1272, 347], 'SLA Management', '', 'set-sla', [28, 130, 1372, 182], 'Minutes allowed, by priority and distance.', 'الدقائق المسموحة حسب الأولوية والمسافة.'),
      ...LINK(SET_TOP, [1163, 357, 1251, 379], 'Task Schedule', '', 'set-schedule', [20, 156, 1548, 562], 'Repeating tasks and their days.', 'المهام المتكررة وأيامها.'),
      ...LINK(SET_TOP, [1163, 389, 1284, 411], 'Address Verification', '', 'set-address', [56, 72, 1500, 172], 'Let customers pin their location.', 'دع العميل يحدد موقعه بدبوس.'),
    ],
    'lmd-set-customer': [
      D('base', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D(SET_TOP, [12, 466, 1543, 610], '**Customer Delivery Setup**', '**Customer Delivery Setup**', L),
      ...LINK(SET_TOP, [649, 480, 781, 502], 'Customer Notification', '', 'set-custnotify', [94, 102, 766, 324], 'A message for each delivery stage.', 'رسالة لكل مرحلة توصيل.'),
      ...LINK(SET_TOP, [649, 512, 698, 534], 'Banner', '', 'set-banner', [20, 156, 1548, 234], 'A promotion on the tracking page.', 'إعلان في صفحة التتبع.'),
      ...LINK(SET_TOP, [649, 544, 761, 566], 'Customer Support', '', 'set-support', [328, 72, 1228, 350], 'Support numbers and improvement areas.', 'أرقام الدعم ومجالات التحسين.'),
      ...LINK(SET_TOP, [649, 576, 815, 598], 'Feedback Setup / Escalation', '', 'set-feedback', [166, 72, 1390, 424], 'Who is alerted for each star rating.', 'من يُنبَّه لكل تقييم.'),
    ],
    'lmd-set-riderapp': [
      D('base', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D(SET_BOT, [12, 205, 1543, 342], '**Rider App**', '**Rider App**', L),
      ...LINK(SET_BOT, [649, 219, 735, 241], 'Configuration', '', 'set-riderconfig', [94, 72, 1462, 608], 'Switches for the driver app.', 'مفاتيح تطبيق السائق.'),
      ...LINK(SET_BOT, [649, 251, 747, 273], 'Communication', '', 'set-comm', [328, 82, 1228, 162], 'The rider’s WhatsApp message to customers.', 'رسالة واتساب من السائق للعميل.'),
      ...LINK(SET_BOT, [649, 283, 766, 305], 'Delivery Instruction', '', 'set-instruction', [20, 156, 1548, 214], 'Ready-made delivery instructions.', 'تعليمات توصيل جاهزة.'),
    ],
    'lmd-set-order': [
      D('base', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D(SET_BOT, [12, 352, 1543, 592], '**Order Setup**', '**Order Setup**', L),
      ...LINK(SET_BOT, [649, 366, 771, 388], 'Order Configuration', '', 'set-orderconfig', [94, 72, 1462, 500], 'What the order form asks for.', 'ما يطلبه نموذج الطلب.'),
      ...LINK(SET_BOT, [649, 398, 763, 420], 'Item Configuration', '', 'set-itemconfig', [288, 72, 1268, 470], 'Which item fields show and are required.', 'حقول الأصناف الظاهرة والإلزامية.'),
      ...LINK(SET_BOT, [649, 430, 761, 452], 'Item Classification', '', 'set-itemclass', [328, 72, 1228, 290], 'Item classes: type a name, **ADD**.', 'تصنيفات الأصناف: اكتب الاسم ثم **ADD**.'),
      ...LINK(SET_BOT, [649, 462, 738, 484], 'Item Category', '', 'set-itemcat', [94, 72, 1462, 226], 'Item categories.', 'فئات الأصناف.'),
      ...LINK(SET_BOT, [649, 494, 726, 516], 'Item Master', '', 'set-items', [20, 156, 1548, 388], 'Your items with category and price.', 'الأصناف مع الفئة والسعر.'),
      ...LINK(SET_BOT, [1163, 366, 1248, 388], 'City and Area', '', 'set-city', [20, 162, 1548, 528], 'Cities and areas.', 'المدن والمناطق.'),
      ...LINK(SET_BOT, [1163, 398, 1247, 420], 'Booking Type', '', 'set-booking', [20, 156, 1548, 214], 'Your booking types.', 'أنواع الحجز.'),
      ...LINK(SET_BOT, [1163, 430, 1255, 452], 'Shipment Type', '', 'set-shipment', [20, 156, 1548, 214], 'Your shipment types.', 'أنواع الشحن.'),
      ...LINK(SET_BOT, [1163, 462, 1240, 484], 'Charge Rule', '', 'set-charge', [36, 114, 1530, 244], '**Shipping Charges** and **Driver Earnings**.', '**Shipping Charges** و**Driver Earnings**.'),
      ...LINK(SET_BOT, [1163, 494, 1236, 516], 'Hub Pickup', '', 'set-hub', [20, 156, 1548, 338], 'Your pickup points.', 'نقاط الاستلام.'),
      ...LINK(SET_BOT, [1163, 526, 1232, 548], 'Customers', '', 'set-customers', [20, 156, 1548, 562], 'Your customers.', 'العملاء.'),
      ...LINK(SET_BOT, [1163, 558, 1226, 580], 'Merchant', '', 'set-merchants', [20, 156, 1548, 562], 'Merchants who send orders.', 'التجار الذين يرسلون الطلبات.'),
    ],
    'lmd-set-integrations': [
      D('base', GEAR, 'Click the gear icon.', 'انقر أيقونة الترس.'),
      D(SET_BOT, [12, 602, 1543, 755], '**Integrations**', '**Integrations**', L),
      D(SET_BOT, [649, 617, 702, 639], '**API Key**: copy it for your developer.', '**API Key**: انسخه لمطوّرك.', L),
      D(SET_BOT, [649, 649, 766, 671], '**API Documentation**: the developer guide.', '**API Documentation**: دليل المطوّر.', L),
      ...LINK(SET_BOT, [1163, 617, 1231, 639], 'Web Hook', '', 'set-webhook', [20, 156, 1548, 254], 'Calls your system when tasks change.', 'يتصل بنظامك عند تغير المهام.'),
      D('set-webhook', [1412, 80, 1540, 108], '**Token** and **New**.', '**Token** و**New**.', L),
    ],
    'lmd-reports-tour': [
      D('base', [376, 10, 424, 36], 'Click **Reports**.', 'انقر **Reports**.'),
      D('rep-home', [12, 90, 1556, 150], '**Custom Reports**: your own reports.', '**Custom Reports**: تقاريرك الخاصة.', L),
      D('rep-home', [1466, 104, 1536, 136], '**ADD** builds one.', '**ADD** لإنشاء واحد.', L),
      D('rep-home', [12, 190, 1556, 710], 'Three groups of ready reports.', 'ثلاث مجموعات من التقارير الجاهزة.', L),
      D('rep-home', [36, 266, 60, 288], 'The star marks a favourite.', 'النجمة لتمييز المفضل.', L),
      D('rep-home', [1262, 58, 1556, 86], '**Search here** by name.', '**Search here** بالاسم.', L),
      D('rep-home', [1508, 204, 1538, 234], 'The arrow folds a section.', 'السهم يطوي القسم.', L),
      D('rep-delivery', [20, 100, 1548, 142], 'Dates, **Search**, then **Excel**, **Print** or **Mail**.', 'الفترة ثم **Search** ثم **Excel** أو **Print** أو **Mail**.', L),
    ],
    'lmd-report-custom': [
      D('rep-home', [1466, 104, 1536, 136], 'Click **ADD**.', 'انقر **ADD**.'),
      D('rep-add', [28, 108, 1540, 156], 'Enter a **Report Name**.', 'أدخل **Report Name**.', L),
      D('rep-add', [28, 170, 1156, 216], 'Choose the **Object**, **Field** and **Field Name**.', 'اختر **Object** و**Field** و**Field Name**.', L),
      D('rep-add', [1180, 182, 1244, 218], 'Click **ADD** for each column.', 'انقر **ADD** لكل عمود.'),
      D('rep-add', [36, 240, 1530, 300], 'Your columns are listed here.', 'تظهر الأعمدة هنا.', L),
      D('rep-add', [1484, 722, 1552, 748], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
    ],
    'lmd-reports-duty': [
      D('rep-home', [12, 190, 1556, 305], '**Driver Duty Report** section.', 'قسم **Driver Duty Report**.', L),
      D('rep-home', [58, 266, 167, 288], 'Click **Driver Duty Report**.', 'انقر **Driver Duty Report**.'),
      D('rep-duty', [20, 185, 1548, 272], 'Each on-duty session with times and places.', 'كل فترة دوام مع الأوقات والأماكن.', L),
      D('rep-home', [558, 266, 680, 288], 'Click **Driver Duty Summary**.', 'انقر **Driver Duty Summary**.'),
      D('rep-dutysum', [20, 185, 1548, 215], 'Total duration and days per driver.', 'إجمالي المدة والأيام لكل سائق.', L),
      D('rep-duty', [28, 106, 440, 134], 'Dates, driver, **Search**.', 'الفترة والسائق و**Search**.', L),
      D('rep-dutysum', [1250, 106, 1502, 136], 'Export with **Excel**, **Print** or **Mail**.', 'صدّر عبر **Excel** أو **Print** أو **Mail**.', L),
    ],
    'lmd-reports-raw': [
      D('rep-home', [12, 323, 1556, 438], '**Raw Data Reports** section.', 'قسم **Raw Data Reports**.', L),
      D('rep-home', [58, 399, 120, 421], 'Click **Raw Data**.', 'انقر **Raw Data**.'),
      D('rep-raw', [20, 185, 1548, 590], 'Every location point: time, place, speed.', 'كل نقطة موقع: الوقت والمكان والسرعة.', L),
      D('rep-home', [558, 399, 784, 421], 'Click **Download Daily Delivery Summary Report**.', 'انقر **Download Daily Delivery Summary Report**.'),
      D('rep-daily', [490, 106, 1540, 295], 'Pick a date; download or mail the daily summary.', 'اختر التاريخ ونزّل الملخص اليومي أو أرسله.', L),
      D('rep-home', [1057, 399, 1158, 421], 'Click **Audit Trail Report**.', 'انقر **Audit Trail Report**.'),
      D('rep-audit', [20, 185, 1548, 504], 'Who did what, and when.', 'من فعل ماذا ومتى.', L),
    ],
    'lmd-reports-logistics': [
      D('rep-home', [12, 456, 1556, 710], '**Logistics Insights** section.', 'قسم **Logistics Insights**.', L),
      D('rep-home', [58, 532, 150, 554], 'Click **Delivery Report**.', 'انقر **Delivery Report**.'),
      D('rep-delivery', [20, 185, 1548, 375], 'Every task with addresses, contacts and times.', 'كل مهمة بالعناوين وجهات الاتصال والأوقات.', L),
      D('rep-home', [58, 566, 158, 588], 'Click **Broadcast Report**.', 'انقر **Broadcast Report**.'),
      D('rep-broadcast', [20, 185, 1548, 242], 'Messages broadcast to riders.', 'الرسائل المرسلة للسائقين.', L),
      D('rep-home', [58, 600, 200, 622], 'Click **Delivery Summary Report**.', 'انقر **Delivery Summary Report**.'),
      D('rep-delsum', [20, 185, 1548, 503], 'Tasks per day, by status.', 'المهام يوميًا حسب الحالة.', L),
      D('rep-home', [58, 635, 203, 657], 'Click **Delivery Heat Map Report**.', 'انقر **Delivery Heat Map Report**.'),
      D('rep-heat', [20, 150, 1535, 764], 'Where deliveries cluster.', 'أماكن تركز التوصيلات.', L),
      D('rep-home', [58, 669, 172, 691], 'Click **Customer Feedback**.', 'انقر **Customer Feedback**.'),
      D('rep-feedback', [20, 145, 1548, 362], 'Reviews, average rating, count per star.', 'التقييمات والمتوسط والعدد لكل نجمة.', L),
      D('rep-home', [558, 532, 703, 554], 'Click **Delivery Visit Point Report**.', 'انقر **Delivery Visit Point Report**.'),
      D('rep-visit', [20, 206, 1548, 308], 'Each stop with arrival and time spent.', 'كل محطة مع وقت الوصول والمدة.', L),
      D('rep-home', [558, 566, 735, 588], 'Click **Daily Driver Performance Report**.', 'انقر **Daily Driver Performance Report**.'),
      D('rep-dailyperf', [20, 185, 1548, 503], 'Per driver, per day.', 'لكل سائق يوميًا.', L),
      D('rep-home', [558, 600, 758, 622], 'Click **Driver Performance Summary Report**.', 'انقر **Driver Performance Summary Report**.'),
      D('rep-perfsum', [20, 185, 1548, 330], 'Totals per driver for the period.', 'الإجماليات لكل سائق للفترة.', L),
      D('rep-home', [558, 635, 738, 657], 'Click **Delivery Distribution Map Report**.', 'انقر **Delivery Distribution Map Report**.'),
      D('rep-distmap', [20, 100, 1535, 712], 'Tasks on the map, grouped by area.', 'المهام على الخريطة مجمّعة حسب المنطقة.', L),
      D('rep-home', [558, 669, 637, 691], 'Click **Order Report**.', 'انقر **Order Report**.'),
      D('rep-order', [20, 100, 1548, 244], 'Every order; filter by merchant.', 'كل طلب؛ صفِّ حسب التاجر.', L),
    ],
  };
  for (const t of KB.topics) if (demos[t.id] && !t.demo) t.demo = demos[t.id];
})();

/* =====================================================================
   Search keywords: screen names, menu items, buttons, common words and
   Arabic terms for every guide. help.js matches these like titles.
   ===================================================================== */
(function () {
  const KW = {
    // ---------- Fleet ----------
    'sign-in': 'login log in sign in password username email forgot password track.fleetroot.com تسجيل الدخول كلمة المرور',
    'navigation': 'menu sidebar navigation workspace dashboard top bar left menu القائمة التنقل',
    'right-click': 'right click edit delete deactivate actions context menu record master تعديل حذف النقر الأيمن',
    'overview': 'overview dashboard home summary moving idle stopped offline لوحة المعلومات نظرة عامة',
    'live-tracking': 'live tracking workspace map where is my vehicle location gps real time تتبع مباشر موقع المركبة',
    'route-history': 'route history replay playback trip history where was path سجل المسار إعادة التشغيل',
    'birds-eye': 'birds eye view all vehicles map overview عرض شامل',
    'run-report': 'report reports trip report export excel pdf schedule تقرير تقارير',
    'alerts': 'alerts alarms notifications events over speed geofence alert تنبيهات',
    'service-overview': 'service maintenance overview due overdue صيانة خدمة',
    'service-reminder': 'service reminder oil change maintenance schedule odometer تذكير صيانة',
    'renewal-reminder': 'renewal reminder insurance registration mulkiya expiry تجديد تأمين تسجيل',
    'fuel-log': 'fuel refuel petrol diesel fuel log fill up وقود تعبئة',
    'misc-expense': 'expense parking salik toll fine misc cost مصروف مواقف سالك',
    'work-order': 'work order repair garage job card أمر عمل إصلاح',
    'driver-scorecards': 'driver scorecard score behaviour harsh braking speeding تقييم السائق',
    'analytics': 'analytics charts dashboard utilization تحليلات',
    'vehicles': 'vehicle vehicles asset car truck plate details edit vehicle مركبة مركبات',
    'alert-settings': 'alert settings create alert over speed geofence ignition إعداد تنبيه',
    'drivers': 'driver drivers add driver new driver employee سائق سائقين',
    'groups': 'group groups team teams vehicle group مجموعة فريق',
    'users': 'user users add user login access role مستخدم مستخدمين',
    'poi': 'poi zone place geofence location landmark مكان منطقة سياج',
    'company-settings': 'company settings time zone logo units currency إعدادات الشركة',
    'support': 'support help ticket profile change password language logout دعم مساعدة',
    'faq': 'faq questions problems not working troubleshooting أسئلة شائعة',
    // ---------- Last Mile Delivery ----------
    'lmd-sign-in': 'login sign in last mile delivery password تسجيل الدخول',
    'lmd-overview': 'todays overview home dashboard orders riders dispatches merchants top 5 driver نظرة اليوم',
    'lmd-navigation': 'menu orders dispatch reports more customer feedback rider wallet add-on setting help التنقل',
    'lmd-right-click': 'right click edit menu actions ⋮ three dots تعديل النقر الأيمن',
    'lmd-orders': 'orders order list filter search new unassigned assigned in progress failed completed الطلبات',
    'lmd-new-order': 'create order new order add order merchant pickup delivery payment mode cash on delivery repeat order إنشاء طلب',
    'lmd-import-orders': 'import orders export orders excel xls upload print qr استيراد تصدير الطلبات',
    'lmd-dispatch-map': 'dispatch map tasks riders drivers خريطة الإسناد',
    'lmd-assign': 'assign task assign rider assign driver manual assignment إسناد مهمة',
    'lmd-task-details': 'task details activity timeline proof of delivery signature photo view details route تفاصيل المهمة',
    'lmd-kanban': 'kanban board columns لوحة كانبان',
    'lmd-grid': 'grid table list pending tasks جدول المهام',
    'lmd-riders': 'rider riders driver drivers add rider new driver invitation sms change password deactivate سائق',
    'lmd-wallet': 'rider wallet cash collected cod transaction earnings محفظة السائق',
    'lmd-customers': 'customer customers add customer new customer address عميل عملاء',
    'lmd-merchants': 'merchant merchants add merchant new merchant تاجر تجار',
    'lmd-reports': 'reports delivery report run report export تقرير التوصيل',
    'lmd-feedback': 'customer feedback rating reviews stars تقييمات العملاء',
    'lmd-autoalloc': 'auto allocation automatic assignment nearest available one by one sla max active tasks إسناد تلقائي',
    'lmd-timewindow': 'time window slot delivery slot from time to time نافذة الوقت',
    'lmd-pod': 'pod proof of delivery signature photo otp qr code pod configuration إثبات التسليم',
    'lmd-notify': 'customer notification sms email message tracking link إشعارات العملاء',
    'lmd-support': 'support ticket help change password language theme web notifications دعم',
    'lmd-faq': 'faq questions problems unassigned not receiving messages أسئلة شائعة',
    'lmd-dispatch-tour': 'dispatch map walkthrough status column all task unassigned assigned in progress on hold failed completed export all print qr bulk assign pending tasks before today quick search ascending p&d pickup delivery time window region sub region sliders task on map riders on map heat map task distribution show infobox enable cluster show geofence enable traffic layer select tasks on map map tools zoom satellite radius drivers panel individual team on duty off duty counters blue green خريطة الإسناد حالات المهام',
    'lmd-task-menu': 'task menu ⋮ three dots edit auto assign assign delete mark as cancel cancel task sync print detect territory print qr code re create task recreate export to xls قائمة المهمة إلغاء مهمة حذف مهمة',
    'lmd-create-task': 'create task new task add task add quick task quick task pickup & delivery use existing create new poi repeat the task vehicle type auto assign إنشاء مهمة مهمة جديدة',
    'lmd-bulk-import': 'bulk import import tasks upload tasks excel sample file task import browse upload استيراد المهام',
    'lmd-set-overview': 'setting settings gear setup page admin setup dispatch setup customer delivery setup rider app order setup integrations الإعدادات',
    'lmd-set-admin': 'admin setup group/team group team driver users user role company settings poi/zone poi zone geo fence geofence business hours shift sub accounts sub account branch إعدادات الإدارة',
    'lmd-set-dispatch': 'dispatch setup task configuration task type driver duty mode map view type pod configuration auto allocation task notifications cancellation reasons cancel reason time window sla management task schedule recurring repeat address verification pin location إعدادات الإسناد',
    'lmd-set-customer': 'customer delivery setup customer notification banner promotion customer support whatsapp call center feedback setup escalation area of improvement إعدادات توصيل العملاء',
    'lmd-set-riderapp': 'rider app configuration rider configuration driver app communication whatsapp message delivery instruction distance restriction geo-fence on duty تطبيق السائق',
    'lmd-set-order': 'order setup order configuration item configuration item classification item category item master items city and area city area booking type shipment type charge rule shipping charges driver earnings hub pickup pickup location warehouse customers merchant إعدادات الطلبات',
    'lmd-set-integrations': 'integrations api key api documentation web hook webhook token developer connect store الربط',
    'lmd-reports-tour': 'reports page favourite favorite star search report collapse arrow custom reports export excel print mail صفحة التقارير',
    'lmd-report-custom': 'custom report add report builder new report builder report name object field تقرير مخصص',
    'lmd-reports-duty': 'driver duty report driver duty summary on duty off duty attendance شفت دوام السائق',
    'lmd-reports-raw': 'raw data reports raw data download daily delivery summary report daily task summary audit trail report audit log history البيانات الخام سجل التدقيق',
    'lmd-reports-logistics': 'logistics insights delivery report broadcast report delivery summary report delivery heat map report heat map customer feedback delivery visit point report visit point daily driver performance report driver performance summary report performance delivery distribution map report distribution map order report تقارير التوصيل أداء السائق',
  };
  for (const t of window.KB.topics) if (KW[t.id]) t.kw = KW[t.id];
})();

/* Exact screen / menu names: typing one of these finds its guide first. */
(function () {
  const MENU = {
    'lmd-dispatch-tour': ['all task', 'on hold', 'export all', 'print qr', 'bulk assign', 'region', 'region - all', 'sub region', 'task on map', 'riders on map', 'heat map', 'task distribution', 'show infobox', 'enable cluster', 'show geofence', 'enable traffic layer', 'select tasks on map', 'map tools', 'drivers panel', 'individual', 'on duty', 'off duty', 'pending tasks', 'quick search'],
    'lmd-task-menu': ['auto assign', 'delete task', 'mark as cancel', 'sync', 'detect territory', 'print qr code', 're create task', 'export to xls', 'task menu'],
    'lmd-create-task': ['create task', 'add quick task', 'new task', 'create a task'],
    'lmd-bulk-import': ['bulk import', 'task import', 'import tasks', 'sample file'],
    'lmd-set-overview': ['setting', 'settings', 'setup'],
    'lmd-set-admin': ['admin setup', 'group/team', 'group', 'team', 'users', 'user role', 'company settings', 'poi/zone', 'poi', 'geo fence', 'geofence', 'business hours', 'sub accounts', 'sub account'],
    'lmd-set-dispatch': ['dispatch setup', 'task configuration', 'task notifications', 'cancellation reasons', 'sla management', 'sla', 'task schedule', 'address verification'],
    'lmd-set-customer': ['customer delivery setup', 'banner', 'customer support', 'feedback setup / escalation', 'feedback setup', 'escalation'],
    'lmd-set-riderapp': ['rider app', 'configuration', 'rider configuration', 'communication', 'delivery instruction'],
    'lmd-set-order': ['order setup', 'order configuration', 'item configuration', 'item classification', 'item category', 'item master', 'city and area', 'booking type', 'shipment type', 'charge rule', 'hub pickup'],
    'lmd-set-integrations': ['integrations', 'api key', 'api documentation', 'web hook', 'webhook', 'token'],
    'lmd-reports-tour': ['reports', 'report', 'favourite', 'favorite'],
    'lmd-report-custom': ['custom reports', 'custom report', 'report builder', 'new report builder'],
    'lmd-reports-duty': ['driver duty report', 'driver duty summary'],
    'lmd-reports-raw': ['raw data', 'raw data reports', 'download daily delivery summary report', 'audit trail report', 'audit trail'],
    'lmd-reports-logistics': ['logistics insights', 'delivery report', 'broadcast report', 'delivery summary report', 'delivery heat map report', 'delivery visit point report', 'daily driver performance report', 'driver performance summary report', 'delivery distribution map report', 'order report'],
    'lmd-wallet': ['rider wallet'], 'lmd-feedback': ['customer feedback'], 'lmd-timewindow': ['time window'], 'lmd-pod': ['pod configuration', 'pod'],
    'lmd-autoalloc': ['auto allocation'], 'lmd-notify': ['customer notification'], 'lmd-kanban': ['kanban'], 'lmd-grid': ['grid'],
    'lmd-assign': ['assign'], 'lmd-riders': ['driver', 'drivers', 'rider', 'riders'], 'lmd-customers': ['customers', 'customer'], 'lmd-merchants': ['merchant', 'merchants'],
    'lmd-orders': ['orders'], 'lmd-new-order': ['new order', 'create order'], 'lmd-overview': ['todays overview', "today's overview"],
    'drivers': ['driver', 'drivers'], 'vehicles': ['vehicle', 'vehicles'], 'users': ['users'], 'groups': ['group', 'groups'], 'poi': ['poi', 'zone'],
    'company-settings': ['company settings'], 'alerts': ['alerts'], 'fuel-log': ['fuel'], 'work-order': ['work order'], 'analytics': ['analytics'],
  };
  for (const t of window.KB.topics) if (MENU[t.id]) t.menu = MENU[t.id];
})();

/* =====================================================================
   MODULE 2b: Last Mile Delivery, Scheduled (route-based trips)
   Real screenshots: public/img/kb/lsc-*.jpg, captured at 1568 x 764 on a
   Scheduled account. A trip = start point + waypoints (pickups or
   deliveries) + end point. Test records were made for the captures and
   removed afterwards.
   ===================================================================== */
(function () {
  const KB = window.KB;
  KB.subs = KB.subs || {};
  KB.subs.lastmile = [
    { id: 'ondemand', en: 'On-demand', ar: 'عند الطلب',
      desc: { en: '**On-demand**: every task is one **pickup and delivery**, made from an on-demand order.', ar: '**عند الطلب**: كل مهمة هي **استلام وتسليم** واحد، تُنشأ من طلب فوري.' } },
    { id: 'scheduled', en: 'Scheduled', ar: 'المجدول',
      desc: { en: '**Scheduled**: every task is a **trip** on a route: a **start point**, many **waypoints** (each a pickup or a delivery) and an **end point**. Plan it with the route planner, or create the trip straight away.', ar: '**المجدول**: كل مهمة هي **رحلة** على مسار: **نقطة بداية** و**نقاط توقف** كثيرة (كل منها استلام أو تسليم) و**نقطة نهاية**. خطّطها بمخطط المسارات أو أنشئ الرحلة مباشرة.' } },
  ];
  Object.assign(KB.groups, {
    sstart: { en: 'Scheduled: start here', ar: 'المجدول: ابدأ هنا' },
    sorders: { en: 'Orders', ar: 'الطلبات' },
    sroute: { en: 'Route planning and trips', ar: 'تخطيط المسارات والرحلات' },
    sdispatch: { en: 'Dispatch and route monitoring', ar: 'الإسناد ومراقبة المسارات' },
  });
  const T = (id, group, t, sum, steps, extra = {}) => ({ id, module: 'lastmile', sub: 'scheduled', group, t, sum, steps, ...extra });
  const S = (en, ar) => ({ en, ar });
  const B = (x1, y1, x2, y2) => [+((x1 + x2) / 2 / 15.68).toFixed(1), +((y1 + y2) / 2 / 7.64).toFixed(1), +((x2 - x1) / 15.68).toFixed(1), +((y2 - y1) / 7.64).toFixed(1)];
  const D = (img, box, en, ar, act) => (act ? { img: 'lsc-' + img, at: B(...box), act, en, ar } : { img: 'lsc-' + img, at: B(...box), en, ar });
  const L = 'look';

  KB.topics.push(
    /* ---------------- Start here ---------------- */
    T('lsc-how', 'sstart', S('How Scheduled delivery works', 'كيف يعمل التوصيل المجدول'),
      S('The difference from On-demand, and the three ways to create a trip.', 'الفرق عن التوصيل عند الطلب، والطرق الثلاث لإنشاء رحلة.'), [
      S('**On-demand**: each order becomes one task with one pickup and one delivery.', '**عند الطلب**: يصبح كل طلب مهمة واحدة فيها استلام واحد وتسليم واحد.'),
      S('**Scheduled**: one task is a **trip**. It starts at a **Start Point** (for example your warehouse), visits many **waypoints** (each one a **Pickup** or a **Delivery**) and ends at an **End Point**.', '**المجدول**: المهمة الواحدة **رحلة** تبدأ من **Start Point** (مثل المستودع)، وتمر بنقاط توقف كثيرة (كل منها **Pickup** أو **Delivery**)، وتنتهي عند **End Point**.'),
      S('Way 1, with route optimisation: in **Orders**, tick the orders and click **PLAN ROUTE**. The route planner finds the best order of stops, then you dispatch the trip.', 'الطريقة 1، مع تحسين المسار: في **Orders** حدد الطلبات وانقر **PLAN ROUTE**. يجد مخطط المسارات أفضل ترتيب للتوقفات، ثم ترسل الرحلة.'),
      S('Way 2, without optimisation: tick the orders and click **CREATE TRIP**. The trip is created in the order you chose.', 'الطريقة 2، بدون تحسين: حدد الطلبات وانقر **CREATE TRIP**. تُنشأ الرحلة بالترتيب الذي اخترته.'),
      S('Way 3, by hand: in **Dispatch**, click the red **+** and choose **Create Task** to add the start point, waypoints and end point yourself, or **Bulk Import** many trips from Excel.', 'الطريقة 3، يدويًا: في **Dispatch** انقر **+** الأحمر واختر **Create Task** لإضافة نقطة البداية ونقاط التوقف ونقطة النهاية بنفسك، أو **Bulk Import** لاستيراد رحلات كثيرة من Excel.'),
      S('Then follow each trip on **Dispatch**: planned against actual distance, every stop with its time and status.', 'ثم تابع كل رحلة في **Dispatch**: المسافة المخططة مقابل الفعلية، وكل توقف بوقته وحالته.'),
    ], { kw: 'scheduled route trip waypoint start point end point via points difference on demand مجدول رحلة نقاط توقف',
      note: S('Settings that are the same as On-demand (drivers, time windows, notifications, POD and more) are explained under **On-demand → Setting, page by page**.', 'الإعدادات المشتركة مع التوصيل عند الطلب (السائقون، الفترات الزمنية، الإشعارات، إثبات التسليم وغيرها) مشروحة في **On-demand ← Setting, page by page**.') }),

    /* ---------------- Orders ---------------- */
    T('lsc-orders', 'sorders', S('The Orders page explained', 'شرح صفحة الطلبات'),
      S('Find, filter and select orders before you plan a route or create a trip.', 'ابحث عن الطلبات وصفّها وحددها قبل تخطيط المسار أو إنشاء الرحلة.'), [
      S('Click **Orders** in the top bar.', 'انقر **Orders** في الشريط العلوي.'),
      S('Set the date range, and filter by **All Cities**, **All Area** or **All Merchants** if you need to. The funnel button filters by **Time Window**.', 'حدد الفترة الزمنية، وصفِّ حسب **All Cities** أو **All Area** أو **All Merchants** عند الحاجة. زر القمع يصفّي حسب **Time Window**.'),
      S('The tabs split orders by status: **All**, **New**, **Un assigned**, **Assigned**, **In Progress**, **Failed** and **Completed**. In **All**, the **ROUTE PLAN** column shows which plan an order belongs to.', 'تقسّم التبويبات الطلبات حسب الحالة: **All** و**New** و**Un assigned** و**Assigned** و**In Progress** و**Failed** و**Completed**. في **All** يظهر عمود **ROUTE PLAN** الخطة التي ينتمي إليها الطلب.'),
      S('Type in **Search** to find an order by number, contact or address.', 'اكتب في **Search** للبحث عن طلب برقمه أو جهة الاتصال أو العنوان.'),
      S('Right-click an order for **Edit**, **Print QR**, **Print** and **Delete**. Tick the order first.', 'انقر بالزر الأيمن على الطلب لـ **Edit** و**Print QR** و**Print** و**Delete**. حدد الطلب أولًا.'),
      S('The **⋮** at the top right has **Import**, **Export to xls**, **Print QR** and **Print**.', 'زر **⋮** أعلى اليمين فيه **Import** و**Export to xls** و**Print QR** و**Print**.'),
      S('Tick orders in the **New** tab: a bar appears at the bottom with the number of orders, pickups and deliveries, and the buttons **PLAN ROUTE** and **CREATE TRIP**.', 'حدد طلبات في تبويب **New**: يظهر شريط في الأسفل بعدد الطلبات والاستلامات والتسليمات، وزرا **PLAN ROUTE** و**CREATE TRIP**.'),
    ], { kw: 'orders list filter search status tabs plan route create trip select orders right click الطلبات تصفية',
      demo: [
        D('o-list', [16, 100, 1552, 136], 'The tabs split orders by status.', 'تقسّم التبويبات الطلبات حسب الحالة.', L),
        D('o-list', [155, 62, 950, 90], 'Date range, city, area and merchant filters.', 'الفترة الزمنية ومرشحات المدينة والمنطقة والتاجر.', L),
        D('o-filter', [110, 95, 338, 175], 'The funnel button filters by **Time Window**.', 'زر القمع يصفّي حسب **Time Window**.', L),
        D('o-rclick', [560, 224, 642, 346], 'Right-click a ticked order for **Edit**, **Print QR**, **Print** or **Delete**.', 'انقر بالزر الأيمن على طلب محدد لـ **Edit** أو **Print QR** أو **Print** أو **Delete**.', L),
        D('o-more', [1378, 88, 1540, 212], '**⋮**: **Import**, **Export to xls**, **Print QR**, **Print**.', '**⋮**: **Import** و**Export to xls** و**Print QR** و**Print**.', L),
        D('o-all', [348, 178, 560, 404], 'In **All**, **ROUTE PLAN** shows the plan each order is in.', 'في **All** يبيّن **ROUTE PLAN** الخطة التي فيها كل طلب.', L),
        D('o-selected', [28, 212, 52, 340], 'Tick the orders for one trip.', 'حدد طلبات الرحلة الواحدة.'),
        D('o-selected', [494, 686, 1074, 720], 'The bar shows the count, then **PLAN ROUTE** or **CREATE TRIP**.', 'يعرض الشريط العدد، ثم **PLAN ROUTE** أو **CREATE TRIP**.', L),
      ] }),

    T('lsc-order-new', 'sorders', S('Create an order', 'إنشاء طلب'),
      S('Add one order by hand: number, address, date, time and items.', 'أضف طلبًا يدويًا: الرقم والعنوان والتاريخ والوقت والأصناف.'), [
      S('In **Orders**, click **New**.', 'في **Orders** انقر **New**.'),
      S('**Order No** is filled in for you. Type your own or click **GENERATE**. Pick the **Merchant** if you use merchants.', 'يُملأ **Order No** تلقائيًا. اكتب رقمك أو انقر **GENERATE**. اختر **Merchant** إن كنت تستخدم التجار.'),
      S('Under **Fulfilment Info** choose the **Order Type** (**Delivery** or **Pickup**), type the **Contact**, and type the **Location** and pick the address from the list.', 'في **Fulfilment Info** اختر **Order Type** (**Delivery** أو **Pickup**)، واكتب **Contact**، واكتب **Location** واختر العنوان من القائمة.'),
      S('Set **Choose date** and **Select time** (required), and the **Time Window** if you use one.', 'حدد **Choose date** و**Select time** (إلزامي)، و**Time Window** إن كنت تستخدمه.'),
      S('Under **Order Details**, type the **Item** and **Qty** and click **ADD**. An order needs at least one item.', 'في **Order Details** اكتب **Item** و**Qty** وانقر **ADD**. يحتاج الطلب صنفًا واحدًا على الأقل.'),
      S('Below: package count, weight, **Payment Mode**, **Shipment Type**, **Repeat Order** for regular orders and **Asset Type** if a special vehicle is needed. Click **SUBMIT**.', 'في الأسفل: عدد الطرود والوزن و**Payment Mode** و**Shipment Type** و**Repeat Order** للطلبات المتكررة و**Asset Type** إذا لزمت مركبة خاصة. انقر **SUBMIT**.'),
    ], { kw: 'new order add order create order item qty submit طلب جديد',
      note: S('If you see **Please add items**, add at least one item and click **ADD** before **SUBMIT**.', 'إذا ظهرت **Please add items** فأضف صنفًا واحدًا على الأقل وانقر **ADD** قبل **SUBMIT**.'),
      demo: [
        D('o-list', [1449, 62, 1506, 88], 'In **Orders**, click **New**.', 'في **Orders** انقر **New**.'),
        D('o-new1', [38, 170, 392, 201], '**Order No**: type one or click **GENERATE**.', '**Order No**: اكتب رقمًا أو انقر **GENERATE**.', L),
        D('o-new1', [38, 295, 390, 322], 'Choose the **Order Type**.', 'اختر **Order Type**.', L),
        D('o-newfilled', [38, 392, 766, 423], 'Type the **Contact** and pick the **Location** from the list.', 'اكتب **Contact** واختر **Location** من القائمة.', L),
        D('o-newfilled', [790, 447, 1141, 478], 'Set the date and time.', 'حدد التاريخ والوقت.', L),
        D('o-new1', [38, 572, 1230, 603], 'Add at least one **Item**, then **ADD**.', 'أضف صنفًا **Item** واحدًا على الأقل ثم **ADD**.', L),
        D('o-new2', [28, 236, 1528, 420], 'Packages, weight, payment and shipment details.', 'الطرود والوزن والدفع وتفاصيل الشحن.', L),
        D('o-new2', [1452, 721, 1536, 753], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
      ] }),

    T('lsc-order-import', 'sorders', S('Import orders from Excel', 'استيراد الطلبات من Excel'),
      S('Upload many orders at once with the sample file.', 'ارفع طلبات كثيرة دفعة واحدة بالملف النموذجي.'), [
      S('In **Orders**, click **⋮** at the top right and choose **Import**. A bar opens above the tabs.', 'في **Orders** انقر **⋮** أعلى اليمين واختر **Import**. يظهر شريط فوق التبويبات.'),
      S('Click **Sample File** to download the template, and fill one row per order. Keep the column names.', 'انقر **Sample File** لتنزيل القالب، واملأ صفًا لكل طلب، واترك أسماء الأعمدة كما هي.'),
      S('Click **Browse…**, choose your file, then click **UPLOAD**. The orders appear in the **New** tab.', 'انقر **Browse…** واختر الملف ثم **UPLOAD**. تظهر الطلبات في تبويب **New**.'),
    ], { kw: 'import orders excel upload sample file bulk orders استيراد الطلبات',
      demo: [
        D('o-more', [1386, 92, 1530, 114], 'Click **⋮**, then **Import**.', 'انقر **⋮** ثم **Import**.'),
        D('o-import', [186, 112, 258, 133], '**Sample File** downloads the template.', '**Sample File** ينزّل القالب.', L),
        D('o-import', [698, 108, 1072, 137], 'Choose your file with **Browse…**, then **UPLOAD**.', 'اختر الملف عبر **Browse…** ثم **UPLOAD**.'),
      ] }),

    /* ---------------- Route planning ---------------- */
    T('lsc-plan-route', 'sroute', S('Plan an optimised route (PLAN ROUTE)', 'تخطيط مسار محسّن (PLAN ROUTE)'),
      S('Let the route planner put the stops in the best order, then dispatch the trip to a driver.', 'دع مخطط المسارات يرتب التوقفات بأفضل ترتيب، ثم أرسل الرحلة إلى السائق.'), [
      S('In **Orders → New**, tick the orders for the route and click **PLAN ROUTE**.', 'في **Orders ← New** حدد طلبات المسار وانقر **PLAN ROUTE**.'),
      S('The route planner opens. At the top: the start (**S**) and end (**E**) locations and the start time, from **Route Setup**. Under **Stops** you see every order, and the map shows them as numbered pins.', 'يفتح مخطط المسارات. في الأعلى: موقع البداية (**S**) والنهاية (**E**) ووقت البدء من **Route Setup**. تحت **Stops** ترى كل الطلبات، وتظهر على الخريطة كدبابيس مرقمة.'),
      S('Click **Add drivers**, tick one or more drivers and click **CONFIRM**. With several drivers, the planner splits the stops between them.', 'انقر **Add drivers** وحدد سائقًا أو أكثر وانقر **CONFIRM**. مع عدة سائقين يوزّع المخطط التوقفات بينهم.'),
      S('Need more stops? Use **Search for stops** or **Import** a spreadsheet. The bin icon removes a stop.', 'تحتاج توقفات أخرى؟ استخدم **Search for stops** أو **Import** من جدول. أيقونة السلة تحذف التوقف.'),
      S('Click **Create Plan**. Wait for **Route Plan Processing** to finish.', 'انقر **Create Plan** وانتظر انتهاء **Route Plan Processing**.'),
      S('The plan appears on **Route Plans** as **Not Dispatched**, with trips, drivers, stops, distance and time. Tick the trip to see its route on the map.', 'تظهر الخطة في **Route Plans** بحالة **Not Dispatched** مع الرحلات والسائقين والتوقفات والمسافة والوقت. حدد الرحلة لترى مسارها على الخريطة.'),
      S('Click **View** to check the stops in their new order, each with its arrival time. **Optimized** lists the planned stops, **Rejected** the ones that did not fit.', 'انقر **View** لمراجعة التوقفات بترتيبها الجديد مع وقت الوصول لكل منها. **Optimized** يعرض التوقفات المخططة، و**Rejected** التي لم تتسع.'),
      S('Click **Create Task** (or **Dispatch** on the trip’s **⋮** menu). The plan turns **Dispatched** and the trip appears on **Dispatch** for the driver.', 'انقر **Create Task** (أو **Dispatch** من قائمة **⋮** للرحلة). تصبح الخطة **Dispatched** وتظهر الرحلة في **Dispatch** للسائق.'),
    ], { kw: 'plan route route planner optimise optimize optimization best route create plan dispatch add drivers تخطيط المسار تحسين',
      menu: ['plan route', 'create plan'],
      note: S('Dispatching sends the trip to the driver’s app straight away. Check the stops and the driver before you click **Create Task**.', 'الإرسال يوصل الرحلة إلى تطبيق السائق فورًا. راجع التوقفات والسائق قبل النقر على **Create Task**.'),
      demo: [
        D('o-selected', [28, 212, 52, 340], 'Tick the orders for the route.', 'حدد طلبات المسار.'),
        D('o-selected', [862, 692, 940, 715], 'Click **PLAN ROUTE**.', 'انقر **PLAN ROUTE**.'),
        D('rp-plan1', [24, 130, 508, 188], 'Start (**S**) and end (**E**) come from **Route Setup**.', 'تأتي البداية (**S**) والنهاية (**E**) من **Route Setup**.', L),
        D('rp-plan1', [24, 390, 508, 620], 'Every selected order is a stop.', 'كل طلب محدد هو توقف.', L),
        D('rp-plan1', [35, 262, 497, 289], 'Click **Add drivers**.', 'انقر **Add drivers**.'),
        D('rp-drivers', [40, 212, 70, 236], 'Tick the driver.', 'حدد السائق.'),
        D('rp-drivers', [417, 78, 510, 111], 'Click **CONFIRM**.', 'انقر **CONFIRM**.'),
        D('rp-plan2', [25, 726, 123, 753], 'Click **Create Plan**.', 'انقر **Create Plan**.'),
        D('rp-processing', [392, 16, 1176, 178], 'The planner works out the best route.', 'يحسب المخطط أفضل مسار.', L),
        D('rp-map', [37, 122, 766, 291], 'The plan: trips, drivers, stops, distance and time.', 'الخطة: الرحلات والسائقون والتوقفات والمسافة والوقت.', L),
        D('rp-map', [790, 122, 1527, 764], 'Tick the trip to see its route.', 'حدد الرحلة لترى مسارها.', L),
        D('rp-plans', [690, 137, 722, 156], 'Click **View**.', 'انقر **View**.'),
        D('rp-optimized', [40, 430, 500, 700], 'The stops in their best order, with arrival times.', 'التوقفات بأفضل ترتيب مع أوقات الوصول.', L),
        D('rp-optimized', [25, 726, 124, 754], 'Click **Create Task** to dispatch.', 'انقر **Create Task** للإرسال.'),
        D('rp-dispatched', [284, 131, 348, 148], 'The plan is now **Dispatched**.', 'أصبحت الخطة **Dispatched**.', L),
      ] }),

    T('lsc-create-trip', 'sroute', S('Create a trip without optimisation (CREATE TRIP)', 'إنشاء رحلة بدون تحسين (CREATE TRIP)'),
      S('Turn the selected orders into one trip straight away, in your own order.', 'حوّل الطلبات المحددة إلى رحلة واحدة فورًا، بترتيبك أنت.'), [
      S('In **Orders → New**, tick the orders and click **CREATE TRIP**.', 'في **Orders ← New** حدد الطلبات وانقر **CREATE TRIP**.'),
      S('Type a **Trip Name**.', 'اكتب **Trip Name**.'),
      S('Check the **Start Location** and **End Location**. Click **+ Create new** to add a new place.', 'تحقق من **Start Location** و**End Location**. انقر **+ Create new** لإضافة مكان جديد.'),
      S('Set the **Task Create Date** and **Time** the trip starts, and click **SUBMIT**.', 'حدد **Task Create Date** و**Time** بداية الرحلة، وانقر **SUBMIT**.'),
      S('The trip appears on **Dispatch → Unassigned**. Click **Assign** on its card to give it to a driver.', 'تظهر الرحلة في **Dispatch ← Unassigned**. انقر **Assign** على بطاقتها لإسنادها إلى سائق.'),
    ], { kw: 'create trip without optimisation direct trip manual trip assign إنشاء رحلة بدون تحسين',
      menu: ['create trip'],
      note: S('Use **PLAN ROUTE** when the stop order matters, for example many stops across the city. **CREATE TRIP** keeps the order as it is.', 'استخدم **PLAN ROUTE** عندما يهم ترتيب التوقفات، مثل توقفات كثيرة عبر المدينة. **CREATE TRIP** يُبقي الترتيب كما هو.'),
      demo: [
        D('o-selected', [28, 212, 52, 340], 'Tick the orders.', 'حدد الطلبات.'),
        D('o-selected', [954, 692, 1030, 715], 'Click **CREATE TRIP**.', 'انقر **CREATE TRIP**.'),
        D('o-createtrip', [408, 90, 1160, 123], 'Type a **Trip Name**.', 'اكتب **Trip Name**.'),
        D('o-createtrip', [408, 150, 1160, 190], 'Check the start and end locations.', 'تحقق من موقعي البداية والنهاية.', L),
        D('o-createtrip', [408, 217, 1160, 252], 'Set the date and start time.', 'حدد التاريخ ووقت البدء.', L),
        D('o-createtrip', [1083, 279, 1163, 311], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
        D('d-unassigned', [62, 155, 284, 250], 'The trip waits in **Unassigned**.', 'تنتظر الرحلة في **Unassigned**.', L),
        D('d-unassigned', [214, 230, 278, 247], 'Click **Assign** to choose the driver.', 'انقر **Assign** لاختيار السائق.'),
      ] }),

    T('lsc-route-plans', 'sroute', S('Route Plans page and menus', 'صفحة Route Plans وقوائمها'),
      S('Open saved plans from MORE → Route Planner, and what each menu item does.', 'افتح الخطط المحفوظة من MORE ← Route Planner، ووظيفة كل بند في القوائم.'), [
      S('Click **MORE** in the top bar and choose **Route Planner**. **Route Plans** lists the plans for the dates you pick; the map counts **Trips** and **Stops**.', 'انقر **MORE** في الشريط العلوي واختر **Route Planner**. تعرض **Route Plans** الخطط للتواريخ المختارة، وتعدّ الخريطة **Trips** و**Stops**.'),
      S('**NEW** (or **Create New**) starts an empty plan: add drivers, then stops with **Search for stops** or **Import stops from spreadsheet**.', '**NEW** (أو **Create New**) يبدأ خطة فارغة: أضف السائقين ثم التوقفات عبر **Search for stops** أو **Import stops from spreadsheet**.'),
      S('Each plan card shows its status (**Not Dispatched** or **Dispatched**), who made it, and its trips, drivers, stops, distance and time.', 'تعرض بطاقة كل خطة حالتها (**Not Dispatched** أو **Dispatched**) ومن أنشأها ورحلاتها وسائقيها وتوقفاتها والمسافة والوقت.'),
      S('The plan’s **⋮**: **Dispatch** (send all its trips), **Recurring Dispatch** (send it again on chosen days), **Duplicate** (copy the plan), **Print** and **Export to xls**.', '**⋮** الخطة: **Dispatch** (إرسال كل رحلاتها) و**Recurring Dispatch** (إرسالها تلقائيًا في أيام محددة) و**Duplicate** (نسخ الخطة) و**Print** و**Export to xls**.'),
      S('A trip’s **⋮** in the **ACTION** column: **Dispatch**, **Recurring Dispatch**, **Print** and **Export to xls** for that one trip.', '**⋮** الرحلة في عمود **ACTION**: **Dispatch** و**Recurring Dispatch** و**Print** و**Export to xls** لتلك الرحلة وحدها.'),
    ], { kw: 'route plans route planner more menu recurring dispatch duplicate plan export print خطط المسارات',
      menu: ['route planner', 'route plans', 'recurring dispatch'],
      demo: [
        D('rp-list', [1366, 67, 1527, 92], '**ROUTE SETUP** and **NEW** are at the top right.', '**ROUTE SETUP** و**NEW** أعلى اليمين.', L),
        D('rp-list', [417, 67, 630, 91], 'Pick the dates to list.', 'اختر التواريخ.', L),
        D('rp-plans', [29, 122, 766, 291], 'Each plan with its status and totals.', 'كل خطة بحالتها وإجمالياتها.', L),
        D('rp-planmenu', [588, 160, 752, 316], 'Plan **⋮**: Dispatch, Recurring Dispatch, Duplicate, Print, Export.', '**⋮** الخطة: Dispatch وRecurring Dispatch وDuplicate وPrint وExport.', L),
        D('rp-tripmenu', [578, 277, 742, 402], 'Trip **⋮**: the same for one trip.', '**⋮** الرحلة: نفس البنود لرحلة واحدة.', L),
      ] }),

    T('lsc-route-setup', 'sroute', S('Route Setup: configure the route planner', 'Route Setup: إعداد مخطط المسارات'),
      S('Default start and end, times, driver limits and road rules the planner uses.', 'البداية والنهاية الافتراضية والأوقات وحدود السائقين وقواعد الطريق التي يستخدمها المخطط.'), [
      S('Open **MORE → Route Planner** and click **ROUTE SETUP**. (The same settings are in **Setting → Route Setup**, and on a plan via the small **Route Setup** button.)', 'افتح **MORE ← Route Planner** وانقر **ROUTE SETUP**. (الإعدادات نفسها في **Setting ← Route Setup**، وفي الخطة عبر زر **Route Setup** الصغير.)'),
      S('**Route Configuration**: the **Start Location** and **Start Time**. Choose how the route ends: **End Location** (a fixed place), **Return To Start Location**, or **End Location As Route Last Address** (stop at the last delivery). Optional **End Time**.', '**Route Configuration**: **Start Location** و**Start Time**. اختر كيف ينتهي المسار: **End Location** (مكان ثابت) أو **Return To Start Location** أو **End Location As Route Last Address** (الانتهاء عند آخر تسليم). و**End Time** اختياري.'),
      S('**Default duration/Service time (In mins)**: how long the driver spends at each stop when an order gives no time.', '**Default duration/Service time (In mins)**: الوقت الذي يقضيه السائق في كل توقف إذا لم يحدد الطلب وقتًا.'),
      S('**Enable Zone-wise Route Optimization & Driver Allocation**: plan routes per geozone, and give each zone only to the drivers assigned to it.', '**Enable Zone-wise Route Optimization & Driver Allocation**: تخطيط المسارات لكل منطقة جغرافية، وإسناد كل منطقة فقط للسائقين المخصصين لها.'),
      S('**Driver Configuration**: **Max Distance By Driver (in kms)**, **Max Driving Time By Driver (in mins)**, **Min Jobs Per Driver** and **Max Jobs Per Driver** (0 = no limit).', '**Driver Configuration**: **Max Distance By Driver (in kms)** و**Max Driving Time By Driver (in mins)** و**Min Jobs Per Driver** و**Max Jobs Per Driver** (0 = بلا حد).'),
      S('**Route Distribution Type**: **Minimize the time taken to complete all the tasks**, **Minimize the distance taken to complete all the tasks**, **Minimize the number of vehicles**, or **Distribute tasks equally to all the selected Drivers**.', '**Route Distribution Type**: **Minimize the time…** (أقل وقت) أو **Minimize the distance…** (أقل مسافة) أو **Minimize the number of vehicles** (أقل عدد مركبات) أو **Distribute tasks equally…** (توزيع متساوٍ على السائقين).'),
      S('**Road Condition Configuration**: **Side Of The Road** (**Either Side**, **Only Left Side** or **Only Right Side** of the road for stops) and **Consider Traffic** (use historical traffic). Click **SUBMIT** on each tab.', '**Road Condition Configuration**: **Side Of The Road** (التوقف على **Either Side** أو **Only Left Side** أو **Only Right Side**) و**Consider Traffic** (استخدام بيانات الازدحام السابقة). انقر **SUBMIT** في كل تبويب.'),
    ], { kw: 'route setup route configuration driver configuration road condition start location end location service time max jobs distribution traffic side of road إعداد المسار',
      menu: ['route setup', 'route configuration', 'driver configuration', 'road condition configuration'],
      demo: [
        D('rp-list', [1366, 67, 1458, 92], 'Click **ROUTE SETUP**.', 'انقر **ROUTE SETUP**.'),
        D('rp-setup1', [204, 180, 1351, 229], 'Start location and start time.', 'موقع البداية ووقت البدء.', L),
        D('rp-setup1', [204, 250, 622, 268], 'How the route ends.', 'كيف ينتهي المسار.', L),
        D('rp-setup1', [790, 360, 1351, 426], 'Default service time at each stop.', 'وقت الخدمة الافتراضي في كل توقف.', L),
        D('rp-setup1', [204, 352, 765, 414], 'Zone-wise optimisation and driver allocation.', 'التحسين والإسناد حسب المنطقة.', L),
        D('rp-setup2', [204, 180, 1351, 334], 'Driver limits: distance, driving time, min and max jobs.', 'حدود السائق: المسافة ووقت القيادة وأقل وأكثر عدد مهام.', L),
        D('rp-setup2', [204, 355, 765, 428], '**Route Distribution Type**: time, distance, fewer vehicles or equal share.', '**Route Distribution Type**: الوقت أو المسافة أو أقل مركبات أو توزيع متساوٍ.', L),
        D('rp-setup3', [204, 150, 1351, 277], 'Side of the road and traffic.', 'جهة الطريق والازدحام.', L),
        D('rp-setup3', [1273, 328, 1355, 360], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
      ] }),

    /* ---------------- Dispatch ---------------- */
    T('lsc-monitor', 'sdispatch', S('Monitor a trip on Dispatch', 'مراقبة الرحلة في Dispatch'),
      S('Follow each trip stop by stop: planned against actual, times and proof of delivery.', 'تابع كل رحلة توقفًا بتوقف: المخطط مقابل الفعلي، والأوقات، وإثبات التسليم.'), [
      S('Click **Dispatch**. The left column counts trips by status: **All Task**, **Unassigned**, **Assigned**, **In Progress**, **On Hold**, **Failed** and **Completed**.', 'انقر **Dispatch**. يعدّ العمود الأيسر الرحلات حسب الحالة: **All Task** و**Unassigned** و**Assigned** و**In Progress** و**On Hold** و**Failed** و**Completed**.'),
      S('Each card is one trip: its name, start (**S**) and end (**E**), driver and status. The counter at the top right of the card shows stops done out of total.', 'كل بطاقة رحلة واحدة: اسمها والبداية (**S**) والنهاية (**E**) والسائق والحالة. يعرض العداد أعلى البطاقة التوقفات المنجزة من الإجمالي.'),
      S('Click a card. **Details** shows **Planned** against **Actual** distance and time, the driver, the number of stops (**Stoppage**) and **Halt Time**; the map draws the route.', 'انقر على البطاقة. يعرض **Details** المسافة والوقت **Planned** مقابل **Actual**، والسائق، وعدد التوقفات (**Stoppage**) و**Halt Time**، وترسم الخريطة المسار.'),
      S('Below: every stop in order (**Start**, each **Delivery** or **Pickup**, then the end), with contact, time, priority and how far away it is. **View Details** shows items, payment, **OTP**, QR code, signature and attachments; the arrows move to the next stop.', 'في الأسفل: كل توقف بالترتيب (**Start** ثم كل **Delivery** أو **Pickup** ثم النهاية) مع جهة الاتصال والوقت والأولوية والمسافة. **View Details** يعرض الأصناف والدفع و**OTP** ورمز QR والتوقيع والمرفقات، والأسهم تنقلك للتوقف التالي.'),
      S('A stop’s **⋮** has **Edit** and **Cancel** for that one stop.', '**⋮** التوقف فيه **Edit** و**Cancel** لذلك التوقف وحده.'),
      S('**Activity** lists what happened on the trip, such as the zones detected for each stop.', '**Activity** يسرد ما جرى في الرحلة، مثل المناطق المكتشفة لكل توقف.'),
    ], { kw: 'dispatch monitor trip route monitoring planned actual stops waypoint view details proof of delivery otp activity مراقبة الرحلة',
      demo: [
        D('d-assigned', [0, 50, 57, 570], 'Trips by status.', 'الرحلات حسب الحالة.', L),
        D('d-assigned', [62, 155, 284, 376], 'Each card is one trip.', 'كل بطاقة رحلة واحدة.', L),
        D('d-trip', [62, 155, 284, 264], 'Click a trip.', 'انقر على رحلة.'),
        D('d-trip', [296, 125, 512, 245], 'Planned against actual, driver and stops.', 'المخطط مقابل الفعلي والسائق والتوقفات.', L),
        D('d-trip', [300, 380, 505, 520], 'Each stop with time, priority and distance.', 'كل توقف بوقته وأولويته ومسافته.', L),
        D('d-trip', [515, 50, 1530, 764], 'The route on the map.', 'المسار على الخريطة.', L),
        D('d-trip', [318, 496, 420, 515], 'Click **View Details**.', 'انقر **View Details**.'),
        D('d-waypoint', [296, 418, 505, 600], 'Proof of delivery: **OTP**, QR, signature, attachments.', 'إثبات التسليم: **OTP** وQR والتوقيع والمرفقات.', L),
        D('d-stopmenu', [362, 402, 490, 458], 'A stop’s **⋮**: **Edit** or **Cancel**.', '**⋮** التوقف: **Edit** أو **Cancel**.', L),
        D('d-activity', [296, 128, 505, 330], '**Activity**: what happened on the trip.', '**Activity**: ما جرى في الرحلة.', L),
      ] }),

    T('lsc-trip-menu', 'sdispatch', S('Trip card menu (⋮) explained', 'شرح قائمة بطاقة الرحلة (⋮)'),
      S('Edit, Re-Assign, change the status, sync, print and more for a whole trip.', 'التعديل وإعادة الإسناد وتغيير الحالة والمزامنة والطباعة وغيرها للرحلة كاملة.'), [
      S('On **Dispatch**, click **⋮** on a trip card.', 'في **Dispatch** انقر **⋮** على بطاقة الرحلة.'),
      S('**Edit**: change the trip, its stops or driver. **Re-Assign**: give it to another driver.', '**Edit**: تعديل الرحلة أو توقفاتها أو سائقها. **Re-Assign**: إسنادها لسائق آخر.'),
      S('**Delete**: remove the trip completely. This cannot be undone.', '**Delete**: حذف الرحلة نهائيًا، ولا يمكن التراجع.'),
      S('**Mark As Running**, **Mark As On Hold**, **Mark As Completed**, **Mark As Cancel**: change the trip’s status by hand, for example when the driver’s phone is offline.', '**Mark As Running** و**Mark As On Hold** و**Mark As Completed** و**Mark As Cancel**: تغيير حالة الرحلة يدويًا، مثلًا عندما يكون هاتف السائق غير متصل.'),
      S('**Sync**: send the latest details to the driver app again. **Print** and **Print QR Code**: print the trip sheet and QR labels.', '**Sync**: إعادة إرسال آخر التفاصيل إلى تطبيق السائق. **Print** و**Print QR Code**: طباعة ورقة الرحلة وملصقات QR.'),
      S('**Detect Territory**: find the zones of every stop. **Re Create Task**: make a copy of the trip. **Export to xls**: download it to Excel.', '**Detect Territory**: معرفة مناطق كل التوقفات. **Re Create Task**: إنشاء نسخة من الرحلة. **Export to xls**: تنزيلها إلى Excel.'),
      S('The **⋮** next to the list title has **Export All**, **Print QR** and **Bulk Assign** (give many trips to drivers at once).', '**⋮** بجانب عنوان القائمة فيه **Export All** و**Print QR** و**Bulk Assign** (إسناد رحلات كثيرة دفعة واحدة).'),
    ], { kw: 'trip menu re-assign reassign mark as running on hold completed cancel sync print qr detect territory re create task export bulk assign قائمة الرحلة',
      note: S('Use **Mark As Cancel** instead of **Delete** when you need to keep the history.', 'استخدم **Mark As Cancel** بدل **Delete** إذا أردت الاحتفاظ بالسجل.'),
      demo: [
        D('d-tripmenu', [140, 184, 277, 586], 'Click **⋮** on a trip card.', 'انقر **⋮** على بطاقة الرحلة.', L),
        D('d-tripmenu', [150, 188, 270, 240], '**Edit** or **Re-Assign**.', '**Edit** أو **Re-Assign**.', L),
        D('d-tripmenu', [150, 284, 270, 400], 'Change the status by hand.', 'غيّر الحالة يدويًا.', L),
        D('d-tripmenu', [150, 404, 270, 584], 'Sync, print, territory, copy, export.', 'المزامنة والطباعة والمنطقة والنسخ والتصدير.', L),
        D('d-listmenu', [150, 80, 278, 180], 'List **⋮**: **Export All**, **Print QR**, **Bulk Assign**.', '**⋮** القائمة: **Export All** و**Print QR** و**Bulk Assign**.', L),
      ] }),

    T('lsc-create-task', 'sdispatch', S('Create a trip by hand (start, waypoints, end)', 'إنشاء رحلة يدويًا (بداية، نقاط توقف، نهاية)'),
      S('Build a trip on Dispatch with the red +: start point, pickups and deliveries, end point.', 'أنشئ رحلة في Dispatch عبر + الأحمر: نقطة بداية واستلامات وتسليمات ونقطة نهاية.'), [
      S('On **Dispatch**, click the red **+** at the bottom of the list and choose **Create Task**.', 'في **Dispatch** انقر **+** الأحمر أسفل القائمة واختر **Create Task**.'),
      S('Under **Task Detail**, type the **Trip Name** and set the **Schedule Date**. Optionally pick the **Team**, **Driver**, **Asset Type** and a **Note**.', 'في **Task Detail** اكتب **Trip Name** وحدد **Schedule Date**. واختر عند الحاجة **Team** و**Driver** و**Asset Type** و**Note**.'),
      S('Under **Route Details**, start with **Stop Type** = **Start Point**: pick the **Address** (a saved POI, or **+Create new**) and **Date And Time**, then click **ADD**.', 'في **Route Details** ابدأ بـ **Stop Type** = **Start Point**: اختر **Address** (مكانًا محفوظًا أو **+Create new**) و**Date And Time** ثم انقر **ADD**.'),
      S('Add each waypoint: **Stop Type** **Delivery** or **Pickup**, **Contact**, **Contact No**, **Order ID**, item and **Qty**, **Payment Method** and **Address**, then **ADD**. **MORE** shows shipping charges, shipment type, priority, packages and weight.', 'أضف كل نقطة توقف: **Stop Type** **Delivery** أو **Pickup**، و**Contact** و**Contact No** و**Order ID** والصنف و**Qty** و**Payment Method** و**Address**، ثم **ADD**. يعرض **MORE** رسوم الشحن ونوع الشحنة والأولوية والطرود والوزن.'),
      S('Finish with **Stop Type** = **End Point** and **ADD**.', 'اختم بـ **Stop Type** = **End Point** ثم **ADD**.'),
      S('The **WAYPOINTS** table lists every stop with its time; drag the handle to change the order, or click **OPTIMIZE** to let Fleetroot order them. The map shows the route, distance and duration.', 'يعرض جدول **WAYPOINTS** كل توقف بوقته؛ اسحب المقبض لتغيير الترتيب أو انقر **OPTIMIZE** ليرتبها Fleetroot. تعرض الخريطة المسار والمسافة والمدة.'),
      S('Click **SUBMIT**. With a driver chosen the trip goes to **Assigned**, otherwise to **Unassigned**.', 'انقر **SUBMIT**. إذا اخترت سائقًا تذهب الرحلة إلى **Assigned**، وإلا إلى **Unassigned**.'),
    ], { kw: 'create task create trip manual via points waypoints start point end point pickup delivery optimize add stops إنشاء مهمة نقاط توقف',
      demo: [
        D('d-plus', [250, 705, 280, 735], 'Click the red **+**.', 'انقر **+** الأحمر.'),
        D('d-plus', [168, 650, 274, 672], 'Choose **Create Task**.', 'اختر **Create Task**.'),
        D('t-new', [25, 115, 258, 141], 'Type the **Trip Name**.', 'اكتب **Trip Name**.'),
        D('t-new', [539, 115, 1285, 141], 'Optional: team, driver, asset type.', 'اختياري: الفريق والسائق ونوع المركبة.', L),
        D('t-new', [25, 236, 258, 262], 'First stop: **Start Point**.', 'أول توقف: **Start Point**.', L),
        D('t-new', [1053, 236, 1285, 262], 'Pick the **Address**.', 'اختر **Address**.'),
        D('t-new', [1053, 284, 1117, 320], 'Click **ADD**.', 'انقر **ADD**.'),
        D('t-pickup', [25, 160, 515, 249], 'Next stop: **Pickup** or **Delivery**, contact and order ID.', 'التوقف التالي: **Pickup** أو **Delivery** وجهة الاتصال ورقم الطلب.', L),
        D('t-pickup', [1053, 160, 1285, 186], 'Its address.', 'عنوانه.', L),
        D('t-pickup', [1053, 208, 1117, 243], '**ADD** it.', 'انقر **ADD**.'),
        D('t-more', [25, 336, 1543, 514], '**MORE**: charges, shipment, priority, packages, weight.', '**MORE**: الرسوم والشحنة والأولوية والطرود والوزن.', L),
        D('t-filled', [35, 378, 777, 546], 'Start, waypoints and end point. Drag to reorder.', 'البداية ونقاط التوقف والنهاية. اسحب لإعادة الترتيب.', L),
        D('t-filled', [688, 345, 754, 366], '**OPTIMIZE** puts the stops in the best order.', '**OPTIMIZE** يرتب التوقفات بأفضل ترتيب.', L),
        D('t-filled', [796, 115, 1028, 141], 'Choose the **Driver**.', 'اختر **Driver**.'),
        D('t-filled', [1466, 722, 1547, 754], 'Click **SUBMIT**.', 'انقر **SUBMIT**.'),
      ] }),

    T('lsc-bulk-import', 'sdispatch', S('Bulk import trips from Excel', 'استيراد الرحلات دفعة واحدة من Excel'),
      S('Upload many trips with their stops from the sample file.', 'ارفع رحلات كثيرة بتوقفاتها من الملف النموذجي.'), [
      S('On **Dispatch**, click the red **+** and choose **Bulk Import**. The **Task Import** window opens.', 'في **Dispatch** انقر **+** الأحمر واختر **Bulk Import**. تفتح نافذة **Task Import**.'),
      S('Click **Sample File** to download the template. Fill the rows for each trip and its stops; keep the column names.', 'انقر **Sample File** لتنزيل القالب. املأ صفوف كل رحلة وتوقفاتها، واترك أسماء الأعمدة.'),
      S('Click **Browse…**, choose the file, then **UPLOAD**. The trips appear on **Dispatch**.', 'انقر **Browse…** واختر الملف ثم **UPLOAD**. تظهر الرحلات في **Dispatch**.'),
    ], { kw: 'bulk import trips tasks excel upload sample file استيراد الرحلات',
      note: S('If a row is rejected, check the date format and that every address has a location.', 'إذا رُفض صف، تحقق من تنسيق التاريخ ومن أن لكل عنوان موقعًا.'),
      demo: [
        D('d-plus', [250, 705, 280, 735], 'Click the red **+**.', 'انقر **+** الأحمر.'),
        D('d-plus', [168, 680, 274, 702], 'Choose **Bulk Import**.', 'اختر **Bulk Import**.'),
        D('d-import', [348, 102, 420, 120], '**Sample File** downloads the template.', '**Sample File** ينزّل القالب.', L),
        D('d-import', [648, 93, 1022, 129], 'Choose the file, then **UPLOAD**.', 'اختر الملف ثم **UPLOAD**.'),
      ] }),

    T('lsc-drivers-panel', 'sdispatch', S('Drivers panel on Dispatch', 'لوحة السائقين في Dispatch'),
      S('See which drivers are on or off duty while you plan.', 'اعرف السائقين المناوبين وغير المناوبين أثناء التخطيط.'), [
      S('On **Dispatch**, click the blue arrow at the top right.', 'في **Dispatch** انقر السهم الأزرق أعلى اليمين.'),
      S('Choose **Individual** or **Team**, then **All**, **On Duty** or **Off Duty**. Use the magnifier to search and the red **+** to add a driver.', 'اختر **Individual** أو **Team** ثم **All** أو **On Duty** أو **Off Duty**. استخدم المكبّر للبحث و**+** الأحمر لإضافة سائق.'),
      S('Drivers go **On Duty** from the rider app. Only on-duty drivers receive automatic assignments.', 'يصبح السائق **On Duty** من تطبيق السائق، والمناوبون فقط يتلقون الإسناد التلقائي.'),
    ], { kw: 'drivers panel on duty off duty riders team dispatch السائقون مناوب',
      demo: [D('d-drivers', [1340, 50, 1568, 160], '**Individual** / **Team**, then **All**, **On Duty** or **Off Duty**.', '**Individual** / **Team** ثم **All** أو **On Duty** أو **Off Duty**.', L)] }),

  );
})();

/* =====================================================================
   Add-Ons: common to every product (MORE → Add-On)
   Screenshots: the lsc-as-* and lsc-ao-* images, 1568 x 764.
   ===================================================================== */
(function () {
  const KB = window.KB;
  KB.groups.addons = { en: 'Add-Ons explained', ar: 'شرح الإضافات' };
  const A = (id, t, sum, steps, extra = {}) => ({ id, module: 'addons', group: 'addons', t, sum, steps, ...extra });
  const S = (en, ar) => ({ en, ar });
  const B = (x1, y1, x2, y2) => [+((x1 + x2) / 2 / 15.68).toFixed(1), +((y1 + y2) / 2 / 7.64).toFixed(1), +((x2 - x1) / 15.68).toFixed(1), +((y2 - y1) / 7.64).toFixed(1)];
  const D = (img, box, en, ar, act) => (act ? { img: 'lsc-' + img, at: B(...box), act, en, ar } : { img: 'lsc-' + img, at: B(...box), en, ar });
  const L = 'look';
  KB.topics.push(
    /* ---------------- Add-Ons ---------------- */
    A('add-ons', S('The Add-Ons page', 'صفحة الإضافات Add-Ons'),
      S('Where to switch extra features on, what the price labels mean, and how to configure them.', 'أين تفعّل الميزات الإضافية، ومعنى علامات السعر، وكيف تُعدّها.'), [
      S('Click **MORE** in the top bar and choose **Add-On**. The page is the same in Fleet Management and Last Mile Delivery; you see the add-ons for your subscription.', 'انقر **MORE** في الشريط العلوي واختر **Add-On**. الصفحة نفسها في إدارة الأسطول والتوصيل، وتظهر الإضافات الخاصة باشتراكك.'),
      S('**All Apps** shows everything; **Activated** shows only what you use. The number shows how many are listed. Search by name, or filter **All**, **Free**, **Paid** or **On Requested**.', '**All Apps** يعرض الكل، و**Activated** يعرض المفعّل فقط، والرقم يبيّن العدد. ابحث بالاسم أو صفِّ **All** أو **Free** أو **Paid** أو **On Requested**.'),
      S('Tabs: **Channel** (email, SMS and WhatsApp senders), **Dispatch** (delivery features), **E-Commerce** (online stores), **Utility** (links, broadcast, route planner, white label) and **All**.', 'التبويبات: **Channel** (مزودو البريد وSMS وواتساب) و**Dispatch** (ميزات التوصيل) و**E-Commerce** (المتاجر) و**Utility** (الروابط والبث ومخطط المسارات والعلامة الخاصة) و**All**.'),
      S('Price labels: **FREE**, a monthly price such as **$ 20/Per Month**, **One Time**, or **Custom**. The switch turns an add-on on or off; **Activated On** shows the date.', 'علامات السعر: **FREE** أو سعر شهري مثل **$ 20/Per Month** أو **One Time** أو **Custom**. المفتاح يفعّل الإضافة أو يوقفها، و**Activated On** يبيّن التاريخ.'),
      S('**CONFIGURE** opens the add-on’s settings. **CONTACT SUPPORT** and **ON REQUEST** mean Fleetroot switches it on for you: contact support.', '**CONFIGURE** يفتح إعدادات الإضافة. **CONTACT SUPPORT** و**ON REQUEST** يعنيان أن Fleetroot يفعّلها لك: تواصل مع الدعم.'),
    ], { kw: 'add-on addon add ons integrations more menu activated free paid configure contact support on request الإضافات',
      menu: ['add-on', 'addons'],
      note: S('Paid add-ons are billed to your subscription. Check with Fleetroot support before you switch one on.', 'الإضافات المدفوعة تُحتسب في اشتراكك. راجع دعم Fleetroot قبل تفعيل أي منها.'),
      demo: [
        D('as-channel', [130, 66, 290, 90], '**All Apps** or **Activated**, and the count.', '**All Apps** أو **Activated** والعدد.', L),
        D('as-channel', [36, 112, 385, 142], 'Channel, Dispatch, E-Commerce, Utility, All.', 'Channel وDispatch وE-Commerce وUtility وAll.', L),
        D('as-channel', [1138, 64, 1556, 92], 'Search, or filter by price type.', 'ابحث أو صفِّ حسب نوع السعر.', L),
        D('as-dispatch1', [37, 163, 523, 279], 'Name, price label and the on/off switch.', 'الاسم وعلامة السعر ومفتاح التشغيل.', L),
        D('as-dispatch1', [51, 243, 143, 269], '**CONFIGURE** opens its settings.', '**CONFIGURE** يفتح إعداداتها.', L),
        D('as-dispatch1', [876, 242, 1008, 270], '**CONTACT SUPPORT**: Fleetroot switches it on.', '**CONTACT SUPPORT**: يفعّلها Fleetroot.', L),
      ] }),

    A('addons-channel', S('Channel add-ons: email, SMS and WhatsApp', 'إضافات Channel: البريد وSMS وواتساب'),
      S('Which provider sends your customer emails and SMS messages.', 'أي مزود يرسل رسائل البريد وSMS لعملائك.'), [
      S('**SMTP**: send emails through your own mail server, so customers get them from your address.', '**SMTP**: إرسال البريد عبر خادم بريدك، فتصل الرسائل للعملاء من عنوانك.'),
      S('**Sms country**, **Twilio** (email): send emails through SMS Country or Twilio.', '**Sms country** و**Twilio** (للبريد): إرسال البريد عبر SMS Country أو Twilio.'),
      S('SMS providers: **Bulk Sms**, **Twilio**, **Sms Country**, **Nexmo**, **SMSGlobal**, **SMS Broadnet** and **SMS Synapse**. Switch on the one you have an account with and enter its details.', 'مزودو SMS: **Bulk Sms** و**Twilio** و**Sms Country** و**Nexmo** و**SMSGlobal** و**SMS Broadnet** و**SMS Synapse**. فعّل المزود الذي لديك حساب معه وأدخل بياناته.'),
      S('**WhatsApp app** (**Custom**, **ON REQUEST**): send delivery updates on WhatsApp. Contact support to set it up.', '**WhatsApp app** (**Custom** و**ON REQUEST**): إرسال تحديثات التوصيل عبر واتساب. تواصل مع الدعم لإعداده.'),
      S('These are all **FREE** add-ons; you pay the provider for the messages you send.', 'كلها إضافات **FREE**، وتدفع للمزود ثمن الرسائل التي ترسلها.'),
    ], { kw: 'smtp email sms twilio nexmo smsglobal broadnet synapse bulk sms sms country whatsapp channel add-on رسائل',
      demo: [
        D('as-channel', [37, 163, 527, 278], '**SMTP**: email from your own server.', '**SMTP**: البريد من خادمك.', L),
        D('as-channel', [539, 163, 1531, 278], 'Email through SMS Country or Twilio.', 'البريد عبر SMS Country أو Twilio.', L),
        D('as-channel', [37, 292, 1531, 535], 'SMS providers.', 'مزودو SMS.', L),
        D('as-channel', [539, 549, 1029, 664], '**WhatsApp app**: on request.', '**WhatsApp app**: عند الطلب.', L),
      ] }),

    A('addons-dispatch', S('Dispatch add-ons, one by one', 'إضافات Dispatch بندًا بندًا'),
      S('Every delivery feature on the Dispatch tab, what it does and what you can configure.', 'كل ميزة توصيل في تبويب Dispatch، ووظيفتها وما يمكن إعداده.'), [
      S('**Duplicate tasks** (FREE): find and manage duplicate tasks. **Recurring Task**: repeat tasks on a schedule.', '**Duplicate tasks** (مجانية): اكتشاف المهام المكررة وإدارتها. **Recurring Task**: تكرار المهام حسب جدول.'),
      S('**Secure pick up location**: hide the exact pickup location in the customer’s tracking link.', '**Secure pick up location**: إخفاء موقع الاستلام الدقيق في رابط التتبع للعميل.'),
      S('**QR Code and Shipping Label Management**: QR scanning in the rider app and printing labels. **CONFIGURE** chooses the **Shipping label format type** and which fields appear (company, delivery to, address, contact, dates, order no, amount, QR code), with a live preview.', '**QR Code and Shipping Label Management**: مسح QR في تطبيق السائق وطباعة الملصقات. يحدد **CONFIGURE** نوع تنسيق الملصق والحقول الظاهرة (الشركة، المستلم، العنوان، الهاتف، التواريخ، رقم الطلب، المبلغ، رمز QR) مع معاينة مباشرة.'),
      S('**Partial pick up and deliveries**: **CONFIGURE** switches on **Enable Partial Pickup** and **Enable Partial Deliveries**, so riders can pick up or deliver only part of the items.', '**Partial pick up and deliveries**: يفعّل **CONFIGURE** خياري **Enable Partial Pickup** و**Enable Partial Deliveries** ليستلم السائق أو يسلّم جزءًا من الأصناف.'),
      S('**Order Return**: partial or full returns. **Enable Rider to Add/Edit Item** (FREE): riders add or change items in the app. **Delivery Instruction** (FREE): guidelines for drivers on each delivery.', '**Order Return**: الإرجاع الجزئي أو الكامل. **Enable Rider to Add/Edit Item** (مجانية): يضيف السائق الأصناف أو يعدّلها في التطبيق. **Delivery Instruction** (مجانية): تعليمات للسائق في كل تسليم.'),
      S('**Driver wallet**: rider earnings and cash collected.', '**Driver wallet**: أرباح السائقين والنقد المحصّل.'),
      S('Proof of delivery: **POD Extras** (**CONFIGURE** sets how many photos, more than 2), **POD Image Compression** (FREE; a slider sets how much photos are compressed: more compression, lower quality), **POD-OTP** (customer gives a one-time code), **POD - PDF Attachment** (accept PDFs) and **POD - By Item** (proof for each item).', 'إثبات التسليم: **POD Extras** (يحدد **CONFIGURE** عدد الصور لأكثر من 2)، و**POD Image Compression** (مجانية؛ شريط يحدد نسبة ضغط الصور: ضغط أكثر = جودة أقل)، و**POD-OTP** (رمز لمرة واحدة من العميل)، و**POD - PDF Attachment** (قبول ملفات PDF)، و**POD - By Item** (إثبات لكل صنف).'),
      S('**Customer master** (**CONFIGURE** opens **Customers**), **Hub management** (pickups through hubs), **Customer Feedback Capture and Escalation** (low ratings are escalated) and **Merchants** (create and manage merchants).', '**Customer master** (يفتح **CONFIGURE** صفحة **Customers**)، و**Hub management** (الاستلام عبر المراكز)، و**Customer Feedback Capture and Escalation** (تصعيد التقييمات المنخفضة)، و**Merchants** (إنشاء التجار وإدارتهم).'),
    ], { kw: 'duplicate tasks recurring task secure pickup qr shipping label partial pickup partial delivery order return driver wallet delivery instruction pod extras compression otp pdf by item customer master hub merchants إضافات التوصيل',
      demo: [
        D('as-dispatch1', [37, 163, 1518, 280], 'Duplicate tasks, secure pickup, recurring task.', 'المهام المكررة والاستلام الآمن والمهام المتكررة.', L),
        D('ao-qr', [327, 90, 766, 124], 'Shipping label: choose the format…', 'ملصق الشحن: اختر التنسيق…', L),
        D('ao-qr', [327, 176, 1224, 229], '…tick the fields to print…', '…حدد الحقول المطبوعة…', L),
        D('ao-qr', [327, 240, 1228, 476], '…and check the preview.', '…وراجع المعاينة.', L),
        D('ao-partial', [340, 72, 1216, 137], 'Partial pickup and partial delivery.', 'الاستلام الجزئي والتسليم الجزئي.', L),
        D('as-dispatch2', [37, 194, 1518, 326], 'Rider edits items, driver wallet, delivery instruction.', 'تعديل الأصناف والمحفظة وتعليمات التسليم.', L),
        D('ao-podextra', [483, 90, 1073, 124], '**POD Extras**: how many photos.', '**POD Extras**: عدد الصور.', L),
        D('ao-podcomp', [495, 78, 1060, 132], '**POD Image Compression**: drag to set.', '**POD Image Compression**: اسحب للتحديد.', L),
        D('as-dispatch2', [37, 339, 1518, 600], 'OTP, PDF and per-item proof; customer master.', 'إثبات OTP وPDF ولكل صنف؛ سجل العملاء.', L),
        D('as-dispatch2', [37, 612, 1518, 740], 'Hubs, feedback escalation, merchants.', 'المراكز وتصعيد التقييمات والتجار.', L),
      ] }),

    A('addons-ecom', S('E-Commerce and Utility add-ons', 'إضافات E-Commerce وUtility'),
      S('Bring orders in from your online store, and the utility extras.', 'جلب الطلبات من متجرك الإلكتروني، والإضافات المساعدة.'), [
      S('**E-Commerce** syncs orders from your store into Fleetroot automatically: **Shopify** (FREE, switch on), **Fleetroot OMS** (FREE), **Woo Commerce** and **Big Commerce** (FREE, on request), **Magento** and **Grubtech** (one-time fee, on request).', '**E-Commerce** يزامن طلبات متجرك مع Fleetroot تلقائيًا: **Shopify** (مجانية، فعّلها)، و**Fleetroot OMS** (مجانية)، و**Woo Commerce** و**Big Commerce** (مجانية، عند الطلب)، و**Magento** و**Grubtech** (رسوم لمرة واحدة، عند الطلب).'),
      S('**Utility → Bitly** and **Fleetroot** (FREE): shorten the links in customer messages, such as tracking links.', '**Utility ← Bitly** و**Fleetroot** (مجانية): تقصير الروابط في رسائل العملاء مثل روابط التتبع.'),
      S('**Broadcast**: send one message to all drivers.', '**Broadcast**: إرسال رسالة واحدة لكل السائقين.'),
      S('**Route Planner**: plans efficient routes (the PLAN ROUTE feature). **CONFIGURE** shows your **Package Type**: **20 Points 1 Driver**, **200 Points Multiple Driver**, **500 Points Multiple Driver** or **2000 Points Multiple Driver**, the most stops and drivers one plan can have.', '**Route Planner**: تخطيط مسارات فعّالة (ميزة PLAN ROUTE). يعرض **CONFIGURE** **Package Type**: **20 Points 1 Driver** أو **200 Points Multiple Driver** أو **500 Points Multiple Driver** أو **2000 Points Multiple Driver**، وهو أقصى عدد توقفات وسائقين في الخطة.'),
      S('**White Label App** (**Custom**): the rider app with your own brand. Contact support.', '**White Label App** (**Custom**): تطبيق السائق بعلامتك التجارية. تواصل مع الدعم.'),
      S('Sensor add-ons in **All** (temperature, humidity, fuel level, battery voltage, engine temperature, horometer, door, refuel, seat belt, aircon) show those GPS sensor readings when your devices have them.', 'إضافات الحساسات في **All** (الحرارة والرطوبة ومستوى الوقود وجهد البطارية وحرارة المحرك وعداد الساعات والباب والتزود بالوقود وحزام الأمان والمكيف) تعرض قراءات حساسات GPS إذا كانت أجهزتك مزودة بها.'),
    ], { kw: 'shopify woocommerce bigcommerce magento grubtech fleetroot oms bitly short link broadcast route planner package white label sensors temperature متجر',
      demo: [
        D('as-ecom', [37, 163, 1531, 410], 'Online stores that sync orders.', 'المتاجر التي تزامن الطلبات.', L),
        D('as-utility', [37, 163, 1029, 279], 'Short links with Bitly or Fleetroot.', 'روابط قصيرة عبر Bitly أو Fleetroot.', L),
        D('as-utility', [1041, 163, 1531, 279], '**Broadcast** to all drivers.', '**Broadcast** لكل السائقين.', L),
        D('as-utility', [37, 292, 527, 407], '**Route Planner** add-on.', 'إضافة **Route Planner**.', L),
        D('ao-routeplanner', [565, 90, 1003, 118], 'Its **Package Type**: stops and drivers per plan.', '**Package Type**: التوقفات والسائقون لكل خطة.', L),
        D('as-utility', [539, 292, 1029, 407], '**White Label App**: your own brand.', '**White Label App**: علامتك التجارية.', L),
      ] }),

    A('addons-ai-connector', S('Use Fleetroot in Claude or ChatGPT', 'استخدام Fleetroot في Claude أو ChatGPT'),
      S('Connect your Fleetroot account to your own Claude or ChatGPT and ask questions about your fleet in plain words.', 'اربط حساب Fleetroot بـ Claude أو ChatGPT الخاص بك واسأل عن أسطولك بكلمات بسيطة.'), [
      S('In this Knowledge Base, open your account menu (your initials, top right) and click **Claude and ChatGPT**. Copy the **Connector address**.', 'في قاعدة المعرفة هذه، افتح قائمة حسابك (أحرف اسمك أعلى اليمين) وانقر **Claude and ChatGPT**، ثم انسخ **Connector address**.'),
      S('**Claude** (any plan): open **Customize → Connectors**, click **Add custom connector**, name it **Fleetroot**, paste the address and click **Add**.', '**Claude** (أي اشتراك): افتح **Customize → Connectors** وانقر **Add custom connector**، وسمِّه **Fleetroot**، والصق العنوان وانقر **Add**.'),
      S('**ChatGPT** (Business, Enterprise or Edu): your workspace admin turns on **Developer mode**, then opens **Settings → Apps → Create**, names it **Fleetroot**, pastes the address and chooses **OAuth**.', '**ChatGPT** (Business أو Enterprise أو Edu): يفعّل مسؤول مساحة العمل **Developer mode**، ثم يفتح **Settings → Apps → Create** ويسمّيه **Fleetroot** ويلصق العنوان ويختار **OAuth**.'),
      S('Click **Connect**. A Fleetroot page opens: sign in with your Knowledge Base email and password and click **Allow**.', 'انقر **Connect**. تفتح صفحة Fleetroot: سجّل الدخول ببريد وكلمة مرور قاعدة المعرفة وانقر **Allow**.'),
      S('Ask questions in a new chat, for example: “Which vehicles idled more than 2 hours yesterday?” or “Make an Excel of last week’s trips for D 89862.” Excel files come as a download link that works for 24 hours.', 'اطرح أسئلتك في محادثة جديدة، مثل: “ما المركبات التي توقفت بالمحرك يعمل أكثر من ساعتين أمس؟” أو “اعمل ملف Excel لرحلات D 89862 الأسبوع الماضي.” تصل ملفات Excel كرابط تنزيل صالح 24 ساعة.'),
      S('To disconnect, open **Claude and ChatGPT** in your account menu and click **Disconnect** next to the app.', 'لإلغاء الربط، افتح **Claude and ChatGPT** من قائمة حسابك وانقر **Disconnect** بجانب التطبيق.'),
    ], { kw: 'claude chatgpt ai connector mcp ask questions artificial intelligence openai anthropic integration الذكاء الاصطناعي',
      note: S('The connection only reads your data. It can’t create, change or delete anything in Fleetroot. Your account must be set up by Fleetroot support first; whole-fleet reports are limited to 31 days.', 'الربط يقرأ بياناتك فقط، ولا يستطيع إنشاء أو تعديل أو حذف أي شيء في Fleetroot. يجب أن يجهّز دعم Fleetroot حسابك أولًا، وتقارير الأسطول كاملًا محدودة بـ31 يومًا.') }),
  );
})();

/* ---------------------------------------------------------------------
   Downloads: PDF documents shown on a module's home page (public/downloads/)
   --------------------------------------------------------------------- */
window.KB.downloads = {
  fleet: [
    { id: 'fleet-manual', kind: 'manual',
      t: { en: 'Fleet Management User Manual', ar: 'دليل المستخدم: إدارة الأسطول' },
      d: { en: 'The complete step-by-step guide, with screenshots: tracking, reports, alerts, maintenance and setup.', ar: 'الدليل الكامل خطوة بخطوة مع لقطات الشاشة: التتبع والتقارير والتنبيهات والصيانة والإعداد.' },
      meta: 'PDF · 55 pages · 4 MB', href: 'downloads/fleetroot-fleet-management-user-manual.pdf' },
    { id: 'fleet-features', kind: 'list',
      t: { en: 'Fleet Management Features List', ar: 'قائمة ميزات إدارة الأسطول' },
      d: { en: 'All 108 features of the Premium plan on two pages, grouped by area.', ar: 'جميع ميزات الباقة المميزة (108 ميزة) في صفحتين، مصنّفة حسب المجال.' },
      meta: 'PDF · 2 pages · 190 KB', href: 'downloads/fleetroot-fleet-management-features-list.pdf' },
  ],
  lastmile: [
    { id: 'lmd-manual', kind: 'manual',
      t: { en: 'Last Mile Delivery User Manual', ar: 'دليل المستخدم: التوصيل للميل الأخير' },
      d: { en: 'The complete step-by-step guide, with screenshots: orders, dispatch, route planning, proof of delivery, reports and setup, for On-demand and Scheduled.', ar: 'الدليل الكامل خطوة بخطوة مع لقطات الشاشة: الطلبات والإرسال وتخطيط المسارات وإثبات التسليم والتقارير والإعداد، للتوصيل الفوري والمجدول.' },
      meta: 'PDF · 55 pages · 5 MB', href: 'downloads/fleetroot-last-mile-delivery-user-manual.pdf' },
    { id: 'lmd-features', kind: 'list',
      t: { en: 'Last Mile Delivery Features List', ar: 'قائمة ميزات التوصيل للميل الأخير' },
      d: { en: 'All 138 features in 11 areas, marked for On-demand and Scheduled delivery.', ar: 'جميع الميزات (138 ميزة) في 11 مجالًا، مع توضيح ما يخص التوصيل الفوري والمجدول.' },
      meta: 'PDF · 3 pages · 240 KB', href: 'downloads/fleetroot-last-mile-delivery-features-list.pdf' },
  ],
};
