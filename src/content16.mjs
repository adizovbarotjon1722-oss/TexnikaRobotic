// 24-bosqich: Otabek & Barotjon, Robot va PLC ustalari. Yangi brend, yangi tuzilma: 6 yo'nalish (robot dasturi, PLC, sensorlar, monitoring + AI,
// tizimli tekshiruv va error proofing, o'qitish). Barcha matnlar shu loyiha uchun yozilgan.
// O'rinbosarlar: {brand}, {hours}, {wm} (texts() to'ldiradi).
export const content16 = {
  uz: {
    rs: {
      tagline: 'Robot va PLC ustalari',
      status: { run: 'RUN', text: 'Muhandis navbatda', reply: 'Javob {hours} soat ichida', area: 'Toshkent va butun O‘zbekiston' },
      nav: { robots: 'Robotlar', plc: 'PLC', sensors: 'Sensorlar', monitoring: 'Monitoring + AI', ep: 'Error proofing', training: 'O‘qitish', tools: 'Vositalar', all: 'Barcha yo‘nalishlar' },
      tools: [
        { k: 'errors', icon: 'alert', name: 'Xato kodlari bazasi', text: 'ABB, KUKA, Siemens kodlari: ma’nosi va nima qilish kerak.', href: 'errors/' },
        { k: 'ai', icon: 'spark', name: 'AI tashxis', text: 'Kod yoki rasmni yuboring, ehtimoliy sabab darhol chiqadi.', href: '#contact' },
        { k: 'diag', icon: 'wrench', name: 'Joyiga chiqish narxi', text: 'Masofaga qarab hisoblanadi, oldindan ko‘rinadi.', href: 'diagnostics/' },
        { k: 'track', icon: 'search', name: 'Ariza holati', text: 'Ariza raqami bo‘yicha ish qaysi bosqichda.', href: 'track/' },
        { k: 'videos', icon: 'play', name: 'Video darslar', text: 'Real uskunada yozilgan qisqa ko‘rsatmalar.', href: 'videos/' },
        { k: 'manuals', icon: 'book', name: 'Qo‘llanmalar', text: 'Muhandis tayyorlagan PDF ko‘rsatmalar.', href: 'manuals/' },
        { k: 'team', icon: 'team', name: 'Muhandislar', text: 'Kim ishlaydi, tajriba va bajarilgan ishlar.', href: 'team/' },
        { k: 'warranty', icon: 'shield', name: 'Kafolat', text: 'Shartlar va kafolatni raqam bo‘yicha tekshirish.', href: 'warranty/' }
      ],
      home: {
        metaTitle: 'Robot servis va PLC ta’mirlash: ABB, KUKA, Siemens | {brand}, Robot va PLC ustalari',
        metaDesc: 'ABB va KUKA robotlarining dasturiy nosozliklari, PLC xatolari va sensorlar bilan ishlash. AI bilan onlayn monitoring, tizimli tekshiruv, error proofing va xodimlarni o‘qitish. Toshkent va butun O‘zbekiston.',
        kw: 'robot servis, robot ta’mirlash, sanoat robotlari, ABB robot servis, KUKA servis, KUKA robot ta’miri, PLC ta’mirlash, PLC servis, PLC dasturlash, Siemens PLC, TIA Portal, avtomatlashtirish, uskunalarni ta’mirlash, sensor sozlash, error proofing, poka-yoke, uskunalar monitoringi, SCADA, sun’iy intellekt, robot o‘qitish, Toshkent',
        eyebrow: 'Robot · PLC · Sensor · AI',
        h1k: 'Robot servis va PLC ta’mirlash · ABB · KUKA · Siemens',
        h1a: 'Liniya to‘xtadimi?',
        h1b: 'Sababini topamiz va qaytarilmasligini ta’minlaymiz.',
        lead: 'ABB va KUKA robotlarining dasturiy nosozliklari, PLC va sensor xatolari. Avval tuzatamiz, keyin tekshiruv tizimi, error proofing, monitoring va o‘qitish bilan shu xato qayta chiqmasligiga erishamiz.',
        cta: 'Muammoni yuborish', cta2: 'Xato kodini qidirish',
        logTitle: 'Ish jurnali', logNote: 'Namuna yozuvlar: odatiy ishlar shunday ko‘rinadi',
        log: [
          ['08:14', 'KUKA KR C4', 'O‘qlar kalibrlanmagan (mastering)', 'EMD bilan qayta kalibrlandi, backup olindi'],
          ['10:02', 'ABB IRC5', 'Motion supervision to‘xtatdi', 'Payload qayta hisoblandi, sinov sikli o‘tdi'],
          ['11:47', 'S7-1500', 'BF: PROFINET qurilmasi uzildi', 'Ulagich almashtirildi, diagnostika signali qo‘shildi'],
          ['14:30', 'Sensor B12', 'Yolg‘on ishlash, liniya to‘xtaydi', 'Ekranlangan kabel, filtr vaqti, IO-Link nazorati']
        ],
        stats: [['{hours} soat', 'javob berish vaqti'], ['{wm} oy', 'bajarilgan ishga kafolat'], ['3 til', 'o‘zbek, rus, ingliz'], ['24/7', 'ariza qabul qilinadi']],
        dirEyebrow: 'Yo‘nalishlar', dirTitle: 'Olti yo‘nalish, bitta maqsad: liniya to‘xtamasin', dirLead: 'Har bir yo‘nalishda ikki ish qilamiz: hozirgi nosozlikni tuzatamiz va keyingisining oldini olamiz.', more: 'Batafsil',
        protoEyebrow: 'Ish tartibi', protoTitle: 'Signaldan tasdiqgacha besh qadam', protoLead: 'Har bir ariza shu tartibda yuradi. Qaysi bosqichda ekanini ariza raqami bo‘yicha ko‘rib turasiz.',
        proto: [
          ['Signal', 'Xato kodi, displey rasmi yoki videoni yuborasiz. AI darhol ehtimoliy sababni aytadi.'],
          ['Tashxis', 'Muhandis masofadan tahlil qiladi, ish hajmi va narxni ishdan oldin yozma kelishamiz.'],
          ['Tuzatish', 'Avval dastur va parametrlar nusxasi, keyin tuzatish. Xavfsizlik qoidalari bilan.'],
          ['Tasdiq', 'Yuklama ostida sinov, oldin va keyin o‘lchovlar, yozma hisobot.'],
          ['Oldini olish', 'Shu xato qaytmasligi uchun tekshiruv, error proofing, monitoring yoki o‘qitish taklif qilinadi.']
        ],
        triadTitle: 'Biz faqat tuzatib ketmaymiz',
        triad: [
          ['FIX', 'Tuzatamiz', 'Robot dasturi, PLC, sensor va aloqa nosozliklari. Sababi o‘lchov va jurnal bilan isbotlanadi.'],
          ['PREVENT', 'Oldini olamiz', 'Tizimli tekshiruv jadvali, error proofing va AI monitoring: muammo avariyaga aylanmasdan ko‘rinadi.'],
          ['TEACH', 'O‘rgatamiz', 'Xodimlaringiz shu uskunada amaliy o‘qiydi va oddiy nosozlikni o‘zi bartaraf qiladi.']
        ],
        toolsTitle: 'Bepul vositalar', toolsLead: 'Ro‘yxatdan o‘tmasdan ishlaydi.',
        contactTitle: 'Muammoni yozing yoki rasmini yuboring',
        teamTitle: 'Muhandislar va bajarilgan ishlar'
      },
      dirs: [
        {
          k: 'robots', href: 'robots/', icon: 'robot', code: 'D1', name: 'ABB va KUKA: dasturiy nosozliklar', short: 'Robot to‘xtagan, dastur yo‘qolgan yoki xato kodi chiqyapti.',
          bullets: ['RAPID va KRL dasturlari', 'Mastering va kalibrlash', 'Backup va tiklash'],
          metaTitle: 'ABB va KUKA robot servis: dasturiy nosozliklar, RAPID, KRL | {brand}',
          metaDesc: 'ABB IRC5/OmniCore va KUKA KR C4/C5 robotlarining dasturiy nosozliklari: RAPID va KRL dasturlari, mastering, payload, TCP, xavfsizlik konfiguratsiyasi, backup. Toshkent va O‘zbekiston bo‘ylab.',
          kw: 'ABB robot dasturi, KUKA robot dasturi, RAPID dasturlash, KRL dasturlash, KUKA mastering, ABB kalibrlash, robot backup, ABB 50204, motion supervision',
          h1: 'ABB va KUKA robotlarining dasturiy nosozliklari',
          lead: 'Robot to‘xtab qoldi, kalibrlash yo‘qoldi yoki dastur kutilganidek ishlamayapti. Kontroller jurnalidan sababni topamiz, dasturni tuzatamiz va keyingi safar tez tiklanish uchun to‘liq backup qoldiramiz.',
          faultsTitle: 'Tez-tez uchraydigan holatlar',
          faults: [
            ['Motion supervision yoki to‘qnashuv signali', 'Payload yoki asbob ma’lumoti noto‘g‘ri, sezgirlik chegarasi', 'Payload aniqlanadi, asbob ma’lumoti yangilanadi, chegara asoslab sozlanadi'],
            ['O‘qlar kalibrlanmagan (mastering yo‘qolgan)', 'Batareya, enkoder kabeli yoki SMB xotirasi', 'Sabab bartaraf qilinadi, qayta kalibrlash va pozitsiyalar tekshiruvi'],
            ['Nuqtalar siljigan, detal noto‘g‘ri olinadi', 'TCP yoki baza (work object) o‘zgargan', 'TCP qayta o‘lchanadi, baza tiklanadi, nuqtalar sinovdan o‘tadi'],
            ['Dastur yo‘qolgan yoki buzilgan', 'Backup yo‘q, xotira xatosi', 'Mavjud nusxadan tiklanadi yoki dastur qayta yoziladi'],
            ['PLC bilan aloqa uzildi', 'PROFINET / EtherNet/IP sozlamasi, signal xaritasi', 'Konfiguratsiya va signal xaritasi tekshiriladi, diagnostika qo‘shiladi'],
            ['Xavfsizlik konfiguratsiyasi xatosi', 'SafeMove yoki SafeOperation parametrlari', 'Konfiguratsiya tekshiriladi va hujjatlashtiriladi']
          ],
          doTitle: 'Nima qilamiz',
          do: ['RAPID va KRL dasturlarini tuzatish, o‘zgartirish va yangi vazifa qo‘shish', 'Mastering, kalibrlash, TCP va baza o‘lchash', 'To‘liq backup, versiyalar tarixi va tiklash rejasi', 'Tsikl vaqtini qisqartirish va harakat trayektoriyasini optimallash', 'Robot va PLC o‘rtasidagi signal almashinuvini sozlash'],
          outTitle: 'Ish oxirida qo‘lingizda',
          out: ['Sabab va bajarilgan ish yozilgan hisobot', 'Dastur va parametrlarning yangi nusxasi', 'Shu xato qaytmasligi uchun tavsiyalar', 'Bajarilgan ishga {wm} oy kafolat'],
          faq: [['Robot modeli eski bo‘lsa ham ishlaysizmi?', 'Ha. ABB S4C+, IRC5, OmniCore va KUKA KR C2, KR C4, KR C5 kontrollerlari bilan ishlaymiz.'], ['Masofadan yordam bera olasizmi?', 'Ko‘p holatda ha: xato jurnali, rasm va backup bo‘yicha sabab topiladi. Kerak bo‘lsa joyiga chiqamiz.']],
          cta: 'Robot muammosini yuborish'
        },
        {
          k: 'plc', href: 'plc/', icon: 'plc', code: 'D2', name: 'PLC: xatolarni tuzatish va oldini olish', short: 'CPU STOP, aloqa uzilishi, modul yoki dastur xatosi.',
          bullets: ['Siemens, Mitsubishi, Omron', 'PROFINET va Modbus', 'Dastur nusxasi va nazorat'],
          metaTitle: 'PLC ta’mirlash va xatolarni oldini olish: Siemens S7, Mitsubishi, Omron | {brand}',
          metaDesc: 'PLC nosozliklari: CPU STOP, SF/BF xatolari, PROFINET va Profibus uzilishi, I/O modullar, analog signallar, yo‘qolgan dastur. Xatolarning oldini olish: nusxa, diagnostika signallari, dastur tekshiruvi.',
          kw: 'PLC xatosi, PLC ta’miri, Siemens S7 xato, CPU STOP, PROFINET xatosi, PLC dasturlash, TIA Portal, PLC backup, ремонт ПЛК',
          h1: 'PLC xatolarini tuzatish va oldini olish',
          lead: 'PLC to‘xtasa, butun liniya to‘xtaydi. Avval dastur nusxasini olamiz, diagnostika buferidan sababni topamiz va tuzatamiz. Keyin dasturga nazorat va signallar qo‘shamiz: keyingi muammo avariyadan oldin ko‘rinadi.',
          faultsTitle: 'Tez-tez uchraydigan holatlar',
          faults: [
            ['CPU STOP holatida', 'Dasturdagi xato, vaqt chegarasi (cycle time), modul yo‘qligi', 'Diagnostika buferi tahlil qilinadi, dastur tuzatiladi, himoya qo‘shiladi'],
            ['Qizil SF yoki BF chirog‘i', 'Tarmoq qurilmasi uzilgan, kabel, ulagich, nom yoki manzil', 'Topologiya tekshiriladi, nosoz qism topiladi, signal qo‘shiladi'],
            ['Analog qiymat sakraydi', 'Ekranlash, yerga ulash, 4–20 mA zanjiri', 'Zanjir o‘lchanadi, ekranlash tuzatiladi, filtr sozlanadi'],
            ['Kirish yoki chiqish ishlamaydi', 'Modul kanali, saqlagich, tashqi zanjir', 'Kanal o‘lchanadi, modul ta’mirlanadi yoki almashtiriladi'],
            ['Dastur yo‘qolgan, nusxa yo‘q', 'Xotira kartasi, batareya, hujjat yo‘qligi', 'Dastur tiklanadi yoki qayta yoziladi, nusxa tizimi joriy qilinadi']
          ],
          doTitle: 'Nima qilamiz',
          do: ['Siemens S7-300/400/1200/1500, Mitsubishi, Omron, Allen-Bradley, Delta va boshqa PLC lar', 'Diagnostika buferi va tarmoq topologiyasini tahlil qilish', 'Dasturni tuzatish, o‘zgartirish va hujjatlashtirish', 'HMI va SCADA bilan aloqani tiklash', 'Oldini olish: nusxa jadvali, diagnostika signallari, watchdog va dastur tekshiruvi'],
          outTitle: 'Ish oxirida qo‘lingizda',
          out: ['Ishlayotgan dasturning sanalangan nusxasi', 'Xato sababi va tuzatish hisoboti', 'Avariyadan oldin ogohlantiruvchi signallar ro‘yxati', 'Bajarilgan ishga {wm} oy kafolat'],
          faq: [['Dastur parol bilan himoyalangan bo‘lsa-chi?', 'Faqat egasining roziligi va hujjatlari bilan ishlaymiz. Himoyani chetlab o‘tmaymiz.'], ['Modulni ta’mirlaysizmi?', 'Mumkin bo‘lsa plata darajasida ta’mirlaymiz, aks holda almashtirishni tavsiya qilamiz.']],
          cta: 'PLC muammosini yuborish'
        },
        {
          k: 'sensors', href: 'sensors/', icon: 'probe', code: 'D3', name: 'Sensorlar bilan ishlash', short: 'Yolg‘on signal, o‘lchov siljishi yoki sensor umuman ko‘rmaydi.',
          bullets: ['Tanlash va o‘rnatish', 'Sozlash va kalibrlash', 'IO-Link diagnostikasi'],
          metaTitle: 'Sanoat sensorlari: tanlash, sozlash, nosozliklarni tuzatish, IO-Link | {brand}',
          metaDesc: 'Induktiv, optik, lazer, ultratovush, bosim va harorat sensorlari, enkoderlar. Yolg‘on signal, shovqin, siljish va noto‘g‘ri ulanish sabablarini topish va tuzatish. IO-Link bilan doimiy nazorat.',
          kw: 'sensor sozlash, sanoat sensorlari, induktiv sensor, optik sensor, enkoder xatosi, IO-Link, sensor nosozligi, PNP NPN, датчики настройка',
          h1: 'Sensorlar: tanlash, sozlash va nosozliklarni tuzatish',
          lead: 'Ko‘p to‘xtashlarning sababi bitta sensor: yolg‘on signal beradi, ifloslangan yoki noto‘g‘ri o‘rnatilgan. Signalni o‘lchab sababini topamiz, sozlaymiz va sensor holatini PLC orqali doimiy kuzatiladigan qilamiz.',
          faultsTitle: 'Tez-tez uchraydigan holatlar',
          faults: [
            ['Sensor ba’zan yolg‘on ishlaydi', 'Elektromagnit shovqin, ekranlanmagan kabel, filtr yo‘q', 'Kabel trassasi va ekranlash tuzatiladi, kirish filtri sozlanadi'],
            ['Optik sensor detalni ko‘rmaydi', 'Linza ifloslangan, reflektor siljigan, fon yorug‘ligi', 'Tozalash, joylashuv va sezgirlik sozlanadi, zaxira sozlama saqlanadi'],
            ['O‘lchov qiymati asta siljiydi', 'Harorat, eskirish, kalibrlash muddati o‘tgan', 'Etalon bilan kalibrlanadi, siljish chegarasiga signal qo‘yiladi'],
            ['Enkoder xatosi, pozitsiya yo‘qoladi', 'Kabel, ulagich, mexanik zarb', 'Signal ossillograf bilan tekshiriladi, nosoz qism almashtiriladi'],
            ['Yangi sensor ishlamaydi', 'PNP/NPN, NO/NC yoki kuchlanish mos emas', 'Mos turi tanlanadi, ulanish sxemasi hujjatlashtiriladi']
          ],
          doTitle: 'Nima qilamiz',
          do: ['Vazifaga mos sensor turini tanlash: induktiv, sig‘imli, optik, lazer, ultratovush, bosim, harorat, enkoder', 'O‘rnatish, sozlash va kalibrlash', 'Signalni multimetr va ossillograf bilan tekshirish', 'IO-Link orqali sensor holati, ifloslanish va siljishni PLC da ko‘rsatish', 'Sensorlar ro‘yxati, sozlamalar va ehtiyot rejasi'],
          outTitle: 'Ish oxirida qo‘lingizda',
          out: ['Har bir sensor sozlamasi yozilgan ro‘yxat', 'Ulanish sxemasi va o‘lchov natijalari', 'Ogohlantiruvchi signallar (ifloslanish, siljish)', 'Bajarilgan ishga {wm} oy kafolat'],
          faq: [['Sensor brendi muhimmi?', 'Yo‘q. Sick, Balluff, ifm, Pepperl+Fuchs, Omron, Autonics va boshqa brendlar bilan ishlaymiz.'], ['IO-Link nima beradi?', 'Sensor faqat signal emas, o‘z holatini ham yuboradi: ifloslanish, harorat, ish soati. Muammo oldindan ko‘rinadi.']],
          cta: 'Sensor muammosini yuborish'
        },
        {
          k: 'monitoring', href: 'monitoring/', icon: 'chart', code: 'D4', name: 'Onlayn monitoring va sun’iy intellekt', short: 'Liniya holati, to‘xtashlar va ogohlantirishlar telefoningizda.',
          bullets: ['PLC dan ma’lumot yig‘ish', 'OEE va to‘xtash sabablari', 'AI bilan anomaliyani topish'],
          metaTitle: 'Uskunalar onlayn monitoringi va sun’iy intellekt: OEE, avariyalar, oldindan ogohlantirish | {brand}',
          metaDesc: 'PLC va sensorlardan ma’lumotni onlayn yig‘ish, liniya holati, OEE, to‘xtash sabablari va avariyalar telefoningizda. Sun’iy intellekt g‘ayritabiiy holatni oldindan topadi va sababini tushuntiradi.',
          kw: 'uskunalar monitoringi, onlayn monitoring, OEE, SCADA, sun’iy intellekt sanoat, predictive maintenance, anomaliya, OPC UA, Modbus TCP, мониторинг оборудования',
          h1: 'Uskunalarni onlayn kuzatish va sun’iy intellekt bilan integratsiya',
          lead: 'Qog‘oz jurnal va qo‘ng‘iroqlar o‘rniga liniya holatini real vaqtda ko‘rasiz. PLC va sensorlardan ma’lumot yig‘amiz, sun’iy intellekt odatdan tashqari o‘zgarishni topib, avariyadan oldin ogohlantiradi.',
          faultsTitle: 'Qanday muammoni hal qiladi',
          faults: [
            ['To‘xtash sababi noma’lum', 'Hech kim qayd qilmaydi yoki qo‘lda yoziladi', 'Har bir to‘xtash vaqti va sababi avtomatik yoziladi'],
            ['Avariya to‘satdan bo‘ladi', 'Harorat, tok yoki tebranish asta o‘sgani ko‘rinmagan', 'AI odatiy holatdan chetlanishni topib, oldindan xabar beradi'],
            ['Rahbar liniyani ko‘rmaydi', 'Ma’lumot faqat operator panelida', 'Holat, OEE va avariyalar telefonda va Telegramda'],
            ['Xizmat muddati o‘tkazib yuboriladi', 'Ish soati hisoblanmaydi', 'Ish soati bo‘yicha texnik xizmat eslatmalari']
          ],
          doTitle: 'Nima qilamiz',
          do: ['PLC, robot va sensorlardan ma’lumot yig‘ish: OPC UA, Modbus TCP, S7, MQTT', 'Liniya holati, OEE, to‘xtash sabablari va avariyalar paneli', 'Telegram va SMS orqali ogohlantirish', 'Sun’iy intellekt: anomaliyani topish, sabab tushuntirish, texnik xizmatni bashorat qilish', 'Mavjud SCADA bilan birlashtirish'],
          outTitle: 'Natija',
          out: ['Ishlayotgan monitoring paneli (veb va telefon)', 'Oylik hisobot: OEE, to‘xtashlar, eng ko‘p takrorlangan avariyalar', 'Ogohlantirish qoidalari ro‘yxati', 'Xodimlar uchun qisqa o‘qitish'],
          faq: [['Uskunamiz eski, ulab bo‘ladimi?', 'Ko‘p holatda ha: PLC orqali yoki qo‘shimcha sensor va kichik shlyuz bilan.'], ['Ma’lumot qayerda saqlanadi?', 'Siz tanlaysiz: korxonangiz serverida yoki bulutda. Kirish faqat sizning xodimlaringizga.']],
          cta: 'Monitoring bo‘yicha maslahat'
        },
        {
          k: 'ep', href: 'error-proofing/', icon: 'shield', code: 'D5', name: 'Tizimli tekshiruv va error proofing', short: 'Bir xil xato qayta-qayta chiqmasligi uchun tizim quramiz.',
          bullets: ['Tekshiruv jadvali va audit', 'Poka-yoke yechimlari', 'PLC blokirovkalari'],
          metaTitle: 'Error proofing (poka-yoke) va uskunalarni tizimli tekshirish | {brand}',
          metaDesc: 'Uskunalar uchun tizimli tekshiruv jadvali, audit va error proofing (poka-yoke): sensor nazorati, PLC blokirovkalari, raqamli nazorat varaqalari. Takrorlanuvchi xatolar va brakni kamaytirish.',
          kw: 'error proofing, poka-yoke, uskuna auditi, tizimli tekshiruv, nazorat varaqasi, FMEA, brakni kamaytirish, PLC blokirovka, защита от ошибок',
          h1: 'Tizimli tekshiruv va error proofing',
          lead: 'Bir xil nosozlik har oy qaytsa, muammo detalda emas, tizimda. Uskunani tekshirib, xavf nuqtalarini topamiz va xatoni jismonan yoki dasturiy imkonsiz qiladigan yechimlar joriy qilamiz.',
          faultsTitle: 'Qanday muammoni hal qiladi',
          faults: [
            ['Bir xil xato qayta-qayta chiqadi', 'Asl sabab topilmagan, faqat oqibati tuzatilgan', '5 Why va FMEA bilan asl sabab topiladi'],
            ['Operator xatosi tufayli brak', 'Detal noto‘g‘ri joylashadi, qadam o‘tkazib yuboriladi', 'Sensor nazorati va PLC blokirovkasi xatoni imkonsiz qiladi'],
            ['Texnik xizmat esdan chiqadi', 'Jadval yo‘q yoki qog‘ozda', 'QR kodli raqamli tekshiruv varaqalari va eslatmalar'],
            ['Yangi xodim tez xato qiladi', 'Ish tartibi yozilmagan', 'Bosqichma-bosqich ko‘rsatma va panel ogohlantirishlari']
          ],
          doTitle: 'Nima qilamiz',
          do: ['Uskunalarni tizimli tekshirish va xavf nuqtalari ro‘yxati', 'FMEA va 5 Why bilan asl sababni topish', 'Poka-yoke: detal borligi va yo‘nalishini sensor bilan tekshirish, mexanik moslamalar', 'PLC da blokirovkalar va ketma-ketlik nazorati', 'Raqamli nazorat varaqalari va texnik xizmat jadvali'],
          outTitle: 'Ish oxirida qo‘lingizda',
          out: ['Tekshiruv hisoboti va xavf nuqtalari xaritasi', 'Joriy qilingan error proofing yechimlari ro‘yxati', 'Tekshiruv jadvali va nazorat varaqalari', 'Natijani o‘lchash: brak va to‘xtashlar oldin va keyin'],
          faq: [['Error proofing qimmatmi?', 'Ko‘p yechim oddiy: bitta sensor yoki dasturdagi blokirovka. Avval eng qimmatga tushayotgan xatolardan boshlaymiz.'], ['Tekshiruv qancha vaqt oladi?', 'Bitta liniya uchun odatda 1–3 kun, keyin hisobot va reja.']],
          cta: 'Tekshiruvga buyurtma berish'
        },
        {
          k: 'training', href: 'training/', icon: 'cap', code: 'D6', name: 'Xodimlarni o‘qitish', short: 'Operator va muhandislaringiz robot va PLC bilan mustaqil ishlaydi.',
          bullets: ['ABB va KUKA dasturlash', 'PLC va sensorlar', 'Amaliyot va sertifikat'],
          metaTitle: 'ABB, KUKA robotlari va PLC bo‘yicha xodimlarni o‘qitish, sertifikat | {brand}',
          metaDesc: 'Operator va muhandislar uchun amaliy kurslar: ABB RAPID, KUKA KRL, robot xavfsizligi, Siemens TIA Portal, sensorlar va nosozliklarni topish. Korxonangizda yoki onlayn, test va sertifikat bilan.',
          kw: 'robot o‘qitish, KUKA kursi, ABB kursi, RAPID kursi, KRL kursi, PLC kursi, TIA Portal o‘qitish, operator o‘qitish, обучение роботы',
          h1: 'ABB, KUKA robotlari va PLC bo‘yicha xodimlarni o‘qitish',
          lead: 'Har chaqiruvda tashqi muhandis kutish qimmat. Xodimlaringizni o‘z uskunangizda o‘qitamiz: robotni xavfsiz boshqarish, dasturni o‘zgartirish, oddiy nosozlikni topish va bartaraf qilish.',
          faultsTitle: 'Kurslar',
          faults: [
            ['Robot operatori', 'Xavfsizlik, qo‘lda boshqarish, dasturni ishga tushirish, oddiy xatolar', '2–3 kun, boshlang‘ich'],
            ['ABB RAPID yoki KUKA KRL dasturchi', 'Nuqtalar, TCP, baza, signallar, mantiq, backup', '5 kun, o‘rta'],
            ['PLC va TIA Portal', 'Dastur tuzilishi, diagnostika, PROFINET, HMI', '5 kun, o‘rta'],
            ['Sensorlar va nosozlik topish', 'Turlari, ulanish, o‘lchov, IO-Link, tipik nosozliklar', '2 kun, boshlang‘ich'],
            ['Texnik xizmat muhandisi', 'Tizimli tekshiruv, error proofing, monitoringdan foydalanish', '3 kun, yuqori']
          ],
          doTitle: 'Qanday o‘qitamiz',
          do: ['Korxonangizda, o‘z uskunangizda yoki onlayn', 'Nazariya kam, amaliyot ko‘p: real xatolarni birga topamiz', 'Har modul oxirida test', 'Video darslar va qo‘llanmalar o‘qishdan keyin ham ochiq', 'Rahbar uchun xodimlar natijasi hisoboti'],
          outTitle: 'Natija',
          out: ['Sertifikat (onlayn tekshiriladi)', 'Xodimlar uchun eslatma qo‘llanmalar', 'Oddiy nosozliklarni o‘zi bartaraf qiladigan jamoa', 'Keyingi savollar uchun qo‘llab-quvvatlash'],
          faq: [['Guruh necha kishidan iborat?', 'Amaliyot uchun 2–6 kishi qulay. Kattaroq guruhni bo‘lib o‘qitamiz.'], ['Onlayn kurslar bormi?', 'Ha, O‘quv markazida video darslar, testlar va sertifikat bor.']],
          cta: 'O‘qitishga ariza', academy: 'O‘quv markaziga o‘tish'
        }
      ],
      dirPage: { faultCols: ['Belgi', 'Ehtimoliy sabab', 'Yechim'], courseCols: ['Kurs', 'Mavzular', 'Davomiyligi'], faqTitle: 'Savollar', other: 'Boshqa yo‘nalishlar', crumbs: 'Yo‘nalishlar' },
      footer: {
        tagline: 'Robot, PLC va sensor nosozliklarini tuzatish va oldini olish',
        cols: ['Yo‘nalishlar', 'Vositalar', 'Kompaniya'],
        company: [['team/', 'Muhandislar'], ['portfolio/', 'Bajarilgan ishlar'], ['warranty/', 'Kafolat'], ['support/', 'Yordam'], ['services/', 'Barcha xizmatlar']],
        own: 'Sayt matni, dizayni va logotipi {brand} mulki. Ruxsatsiz nusxa olish taqiqlanadi.',
        tm: 'ABB, KUKA, Siemens va boshqa brend nomlari faqat qaysi uskuna bilan ishlashimizni ko‘rsatish uchun yozilgan va ularning egalariga tegishli. {brand} mustaqil servis bo‘lib, bu kompaniyalarning rasmiy vakili emas.'
      }
    }
  },
  ru: {
    rs: {
      tagline: 'Мастера роботов и ПЛК',
      status: { run: 'RUN', text: 'Инженер на связи', reply: 'Ответ в течение {hours} ч', area: 'Ташкент и весь Узбекистан' },
      nav: { robots: 'Роботы', plc: 'ПЛК', sensors: 'Датчики', monitoring: 'Мониторинг + AI', ep: 'Error proofing', training: 'Обучение', tools: 'Инструменты', all: 'Все направления' },
      tools: [
        { k: 'errors', icon: 'alert', name: 'База кодов ошибок', text: 'Коды ABB, KUKA, Siemens: что означают и что делать.', href: 'errors/' },
        { k: 'ai', icon: 'spark', name: 'AI-диагностика', text: 'Пришлите код или фото, вероятная причина сразу.', href: '#contact' },
        { k: 'diag', icon: 'wrench', name: 'Цена выезда', text: 'Считается по расстоянию, видна заранее.', href: 'diagnostics/' },
        { k: 'track', icon: 'search', name: 'Статус заявки', text: 'На каком этапе работа, по номеру заявки.', href: 'track/' },
        { k: 'videos', icon: 'play', name: 'Видеоуроки', text: 'Короткие инструкции на реальном оборудовании.', href: 'videos/' },
        { k: 'manuals', icon: 'book', name: 'Инструкции', text: 'PDF-материалы, подготовленные инженером.', href: 'manuals/' },
        { k: 'team', icon: 'team', name: 'Инженеры', text: 'Кто работает, опыт и выполненные работы.', href: 'team/' },
        { k: 'warranty', icon: 'shield', name: 'Гарантия', text: 'Условия и проверка гарантии по номеру.', href: 'warranty/' }
      ],
      home: {
        metaTitle: 'Сервис роботов и ремонт ПЛК: ABB, KUKA, Siemens | {brand}, мастера роботов и ПЛК',
        metaDesc: 'Программные неисправности роботов ABB и KUKA, ошибки ПЛК и работа с датчиками. Онлайн-мониторинг с AI, системные проверки, error proofing и обучение персонала. Ташкент и весь Узбекистан.',
        kw: 'сервис роботов, ремонт промышленных роботов, промышленные роботы, сервис ABB, сервис KUKA, ремонт роботов KUKA, ремонт ПЛК, программирование ПЛК, Siemens S7, TIA Portal, автоматизация производства, наладка оборудования, ремонт оборудования, настройка датчиков, error proofing, poka-yoke, мониторинг оборудования, SCADA, искусственный интеллект, обучение роботы, Ташкент',
        eyebrow: 'Робот · ПЛК · Датчик · AI',
        h1k: 'Сервис роботов и ремонт ПЛК · ABB · KUKA · Siemens',
        h1a: 'Линия остановилась?',
        h1b: 'Найдём причину и сделаем так, чтобы она не повторилась.',
        lead: 'Программные неисправности роботов ABB и KUKA, ошибки ПЛК и датчиков. Сначала устраняем, затем системой проверок, error proofing, мониторингом и обучением добиваемся, чтобы ошибка не вернулась.',
        cta: 'Отправить проблему', cta2: 'Найти код ошибки',
        logTitle: 'Журнал работ', logNote: 'Примеры записей: так выглядят типовые работы',
        log: [
          ['08:14', 'KUKA KR C4', 'Оси не отъюстированы (mastering)', 'Повторная юстировка EMD, сделан бэкап'],
          ['10:02', 'ABB IRC5', 'Остановка по Motion supervision', 'Пересчитан payload, тестовый цикл пройден'],
          ['11:47', 'S7-1500', 'BF: потеряно устройство PROFINET', 'Заменён разъём, добавлен диагностический сигнал'],
          ['14:30', 'Датчик B12', 'Ложные срабатывания, линия встаёт', 'Экранированный кабель, фильтр, контроль IO-Link']
        ],
        stats: [['{hours} ч', 'время ответа'], ['{wm} мес.', 'гарантия на работу'], ['3 языка', 'узбекский, русский, английский'], ['24/7', 'приём заявок']],
        dirEyebrow: 'Направления', dirTitle: 'Шесть направлений, одна цель: линия не должна стоять', dirLead: 'В каждом направлении делаем две вещи: устраняем текущую неисправность и предотвращаем следующую.', more: 'Подробнее',
        protoEyebrow: 'Порядок работы', protoTitle: 'Пять шагов от сигнала до подтверждения', protoLead: 'Каждая заявка идёт по этому порядку. Этап видно по номеру заявки.',
        proto: [
          ['Сигнал', 'Присылаете код ошибки, фото дисплея или видео. AI сразу называет вероятную причину.'],
          ['Диагностика', 'Инженер анализирует удалённо, объём и цену согласуем письменно до работ.'],
          ['Устранение', 'Сначала копия программы и параметров, затем ремонт. С соблюдением техники безопасности.'],
          ['Подтверждение', 'Испытание под нагрузкой, замеры до и после, письменный отчёт.'],
          ['Предотвращение', 'Чтобы ошибка не вернулась, предлагаем проверки, error proofing, мониторинг или обучение.']
        ],
        triadTitle: 'Мы не просто ремонтируем',
        triad: [
          ['FIX', 'Устраняем', 'Неисправности программ роботов, ПЛК, датчиков и связи. Причина подтверждается замерами и журналами.'],
          ['PREVENT', 'Предотвращаем', 'График системных проверок, error proofing и AI-мониторинг: проблема видна до аварии.'],
          ['TEACH', 'Обучаем', 'Ваш персонал учится на своём оборудовании и сам устраняет простые неисправности.']
        ],
        toolsTitle: 'Бесплатные инструменты', toolsLead: 'Работают без регистрации.',
        contactTitle: 'Опишите проблему или пришлите фото',
        teamTitle: 'Инженеры и выполненные работы'
      },
      dirs: [
        {
          k: 'robots', href: 'robots/', icon: 'robot', code: 'D1', name: 'ABB и KUKA: программные неисправности', short: 'Робот остановился, программа потеряна или висит код ошибки.',
          bullets: ['Программы RAPID и KRL', 'Юстировка и калибровка', 'Бэкап и восстановление'],
          metaTitle: 'Сервис роботов ABB и KUKA: программные неисправности, RAPID, KRL | {brand}',
          metaDesc: 'Программные неисправности роботов ABB IRC5/OmniCore и KUKA KR C4/C5: программы RAPID и KRL, юстировка, payload, TCP, конфигурация безопасности, бэкап. Ташкент и весь Узбекистан.',
          kw: 'программирование ABB, программирование KUKA, RAPID, KRL, юстировка KUKA, калибровка ABB, бэкап робота, ABB 50204, motion supervision',
          h1: 'Программные неисправности роботов ABB и KUKA',
          lead: 'Робот встал, юстировка слетела или программа работает не так. Находим причину по журналу контроллера, исправляем программу и оставляем полный бэкап для быстрого восстановления в будущем.',
          faultsTitle: 'Частые ситуации',
          faults: [
            ['Motion supervision или сигнал столкновения', 'Неверный payload или данные инструмента, порог чувствительности', 'Определяется payload, обновляются данные инструмента, порог настраивается обоснованно'],
            ['Оси не отъюстированы (сбой mastering)', 'Батарея, кабель энкодера или память SMB', 'Причина устраняется, повторная юстировка и проверка позиций'],
            ['Точки сместились, деталь берётся неверно', 'Изменился TCP или база (work object)', 'TCP перемеряется, база восстанавливается, точки проверяются'],
            ['Программа потеряна или повреждена', 'Нет бэкапа, ошибка памяти', 'Восстановление из копии или программа пишется заново'],
            ['Пропала связь с ПЛК', 'Настройка PROFINET / EtherNet/IP, карта сигналов', 'Проверяется конфигурация и карта сигналов, добавляется диагностика'],
            ['Ошибка конфигурации безопасности', 'Параметры SafeMove или SafeOperation', 'Конфигурация проверяется и документируется']
          ],
          doTitle: 'Что делаем',
          do: ['Исправление, изменение программ RAPID и KRL, добавление новых задач', 'Юстировка, калибровка, измерение TCP и баз', 'Полный бэкап, история версий и план восстановления', 'Сокращение времени цикла и оптимизация траекторий', 'Настройка обмена сигналами между роботом и ПЛК'],
          outTitle: 'Что вы получаете',
          out: ['Отчёт с причиной и выполненной работой', 'Новая копия программ и параметров', 'Рекомендации, чтобы ошибка не повторилась', 'Гарантия {wm} мес. на работу'],
          faq: [['Работаете со старыми моделями?', 'Да. Контроллеры ABB S4C+, IRC5, OmniCore и KUKA KR C2, KR C4, KR C5.'], ['Можно помочь удалённо?', 'Часто да: причина находится по журналу ошибок, фото и бэкапу. При необходимости выезжаем.']],
          cta: 'Отправить проблему с роботом'
        },
        {
          k: 'plc', href: 'plc/', icon: 'plc', code: 'D2', name: 'ПЛК: устранение и предотвращение ошибок', short: 'CPU STOP, обрыв связи, ошибка модуля или программы.',
          bullets: ['Siemens, Mitsubishi, Omron', 'PROFINET и Modbus', 'Копии программ и контроль'],
          metaTitle: 'Устранение и предотвращение ошибок ПЛК: Siemens S7, Mitsubishi, Omron | {brand}',
          metaDesc: 'Неисправности ПЛК: CPU STOP, ошибки SF/BF, обрыв PROFINET и Profibus, модули ввода-вывода, аналоговые сигналы, потерянная программа. Предотвращение: копии, диагностические сигналы, проверка программы.',
          kw: 'ошибка ПЛК, ремонт ПЛК, ошибка Siemens S7, CPU STOP, ошибка PROFINET, программирование ПЛК, TIA Portal, бэкап ПЛК',
          h1: 'Устранение и предотвращение ошибок ПЛК',
          lead: 'Когда встаёт ПЛК, встаёт вся линия. Сначала делаем копию программы, по диагностическому буферу находим причину и устраняем. Затем добавляем в программу контроль и сигналы: следующая проблема будет видна до аварии.',
          faultsTitle: 'Частые ситуации',
          faults: [
            ['CPU в STOP', 'Ошибка программы, превышение времени цикла, нет модуля', 'Анализ диагностического буфера, исправление программы, добавление защиты'],
            ['Красный SF или BF', 'Потеряно сетевое устройство, кабель, разъём, имя или адрес', 'Проверка топологии, поиск неисправного узла, добавление сигнала'],
            ['Скачет аналоговое значение', 'Экранирование, заземление, цепь 4–20 мА', 'Замер цепи, исправление экранирования, настройка фильтра'],
            ['Не работает вход или выход', 'Канал модуля, предохранитель, внешняя цепь', 'Замер канала, ремонт или замена модуля'],
            ['Программа потеряна, копии нет', 'Карта памяти, батарея, нет документации', 'Восстановление или новая программа, внедрение системы копий']
          ],
          doTitle: 'Что делаем',
          do: ['Siemens S7-300/400/1200/1500, Mitsubishi, Omron, Allen-Bradley, Delta и другие ПЛК', 'Анализ диагностического буфера и топологии сети', 'Исправление, изменение и документирование программы', 'Восстановление связи с HMI и SCADA', 'Предотвращение: график копий, диагностические сигналы, watchdog и проверка программы'],
          outTitle: 'Что вы получаете',
          out: ['Датированная копия рабочей программы', 'Отчёт о причине и устранении', 'Список сигналов, предупреждающих до аварии', 'Гарантия {wm} мес. на работу'],
          faq: [['А если программа защищена паролем?', 'Работаем только с согласия и документами владельца. Защиту не обходим.'], ['Ремонтируете модули?', 'Если возможно, на уровне платы, иначе рекомендуем замену.']],
          cta: 'Отправить проблему с ПЛК'
        },
        {
          k: 'sensors', href: 'sensors/', icon: 'probe', code: 'D3', name: 'Работа с датчиками', short: 'Ложный сигнал, дрейф измерения или датчик не видит деталь.',
          bullets: ['Подбор и установка', 'Настройка и калибровка', 'Диагностика IO-Link'],
          metaTitle: 'Промышленные датчики: подбор, настройка, устранение неисправностей, IO-Link | {brand}',
          metaDesc: 'Индуктивные, оптические, лазерные, ультразвуковые датчики, давления и температуры, энкодеры. Поиск и устранение ложных срабатываний, помех, дрейфа и неверного подключения. Постоянный контроль через IO-Link.',
          kw: 'настройка датчиков, промышленные датчики, индуктивный датчик, оптический датчик, ошибка энкодера, IO-Link, неисправность датчика, PNP NPN',
          h1: 'Датчики: подбор, настройка и устранение неисправностей',
          lead: 'Причина многих остановок в одном датчике: ложно срабатывает, загрязнён или неверно установлен. Измеряем сигнал, находим причину, настраиваем и делаем состояние датчика постоянно видимым через ПЛК.',
          faultsTitle: 'Частые ситуации',
          faults: [
            ['Датчик иногда ложно срабатывает', 'Электромагнитные помехи, неэкранированный кабель, нет фильтра', 'Исправление трассы и экранирования, настройка входного фильтра'],
            ['Оптический датчик не видит деталь', 'Загрязнена линза, сместился отражатель, засветка', 'Очистка, настройка положения и чувствительности, сохранение резервной настройки'],
            ['Значение медленно дрейфует', 'Температура, износ, просрочена калибровка', 'Калибровка по эталону, сигнал на порог дрейфа'],
            ['Ошибка энкодера, теряется позиция', 'Кабель, разъём, механический удар', 'Проверка сигнала осциллографом, замена неисправного элемента'],
            ['Новый датчик не работает', 'Не совпадает PNP/NPN, NO/NC или напряжение', 'Подбор подходящего типа, документирование схемы подключения']
          ],
          doTitle: 'Что делаем',
          do: ['Подбор типа под задачу: индуктивный, ёмкостной, оптический, лазерный, ультразвуковой, давления, температуры, энкодер', 'Установка, настройка и калибровка', 'Проверка сигнала мультиметром и осциллографом', 'Вывод состояния датчика, загрязнения и дрейфа в ПЛК через IO-Link', 'Перечень датчиков, настроек и план запаса'],
          outTitle: 'Что вы получаете',
          out: ['Перечень с настройками каждого датчика', 'Схема подключения и результаты замеров', 'Предупреждающие сигналы (загрязнение, дрейф)', 'Гарантия {wm} мес. на работу'],
          faq: [['Важен ли бренд датчика?', 'Нет. Работаем с Sick, Balluff, ifm, Pepperl+Fuchs, Omron, Autonics и другими.'], ['Что даёт IO-Link?', 'Датчик передаёт не только сигнал, но и своё состояние: загрязнение, температуру, наработку. Проблема видна заранее.']],
          cta: 'Отправить проблему с датчиком'
        },
        {
          k: 'monitoring', href: 'monitoring/', icon: 'chart', code: 'D4', name: 'Онлайн-мониторинг и искусственный интеллект', short: 'Состояние линии, простои и предупреждения на вашем телефоне.',
          bullets: ['Сбор данных из ПЛК', 'OEE и причины простоев', 'Поиск аномалий с AI'],
          metaTitle: 'Онлайн-мониторинг оборудования и искусственный интеллект: OEE, аварии, раннее предупреждение | {brand}',
          metaDesc: 'Онлайн-сбор данных из ПЛК и датчиков: состояние линии, OEE, причины простоев и аварии на телефоне. Искусственный интеллект заранее находит отклонения и объясняет причину.',
          kw: 'мониторинг оборудования, онлайн-мониторинг, OEE, SCADA, искусственный интеллект промышленность, predictive maintenance, аномалии, OPC UA, Modbus TCP',
          h1: 'Онлайн-мониторинг оборудования и интеграция с искусственным интеллектом',
          lead: 'Вместо бумажных журналов и звонков вы видите состояние линии в реальном времени. Собираем данные из ПЛК и датчиков, искусственный интеллект находит необычные изменения и предупреждает до аварии.',
          faultsTitle: 'Какие проблемы решает',
          faults: [
            ['Причина простоя неизвестна', 'Никто не фиксирует или пишут вручную', 'Время и причина каждого простоя записываются автоматически'],
            ['Авария происходит внезапно', 'Не было видно медленного роста температуры, тока или вибрации', 'AI находит отклонение от нормы и заранее сообщает'],
            ['Руководитель не видит линию', 'Данные только на панели оператора', 'Состояние, OEE и аварии на телефоне и в Telegram'],
            ['Пропускается срок ТО', 'Наработка не считается', 'Напоминания о ТО по моточасам']
          ],
          doTitle: 'Что делаем',
          do: ['Сбор данных из ПЛК, роботов и датчиков: OPC UA, Modbus TCP, S7, MQTT', 'Панель состояния линии, OEE, причин простоев и аварий', 'Оповещения в Telegram и SMS', 'Искусственный интеллект: поиск аномалий, объяснение причин, прогноз ТО', 'Объединение с существующей SCADA'],
          outTitle: 'Результат',
          out: ['Работающая панель мониторинга (веб и телефон)', 'Ежемесячный отчёт: OEE, простои, самые частые аварии', 'Список правил оповещения', 'Короткое обучение персонала'],
          faq: [['Оборудование старое, можно подключить?', 'Чаще всего да: через ПЛК или с дополнительным датчиком и небольшим шлюзом.'], ['Где хранятся данные?', 'Выбираете вы: на сервере предприятия или в облаке. Доступ только у ваших сотрудников.']],
          cta: 'Консультация по мониторингу'
        },
        {
          k: 'ep', href: 'error-proofing/', icon: 'shield', code: 'D5', name: 'Системные проверки и error proofing', short: 'Строим систему, чтобы одна и та же ошибка не повторялась.',
          bullets: ['График проверок и аудит', 'Решения poka-yoke', 'Блокировки в ПЛК'],
          metaTitle: 'Error proofing (poka-yoke) и системная проверка оборудования | {brand}',
          metaDesc: 'График системных проверок оборудования, аудит и error proofing (poka-yoke): контроль датчиками, блокировки в ПЛК, цифровые чек-листы. Снижение повторяющихся ошибок и брака.',
          kw: 'error proofing, poka-yoke, защита от ошибок, аудит оборудования, системная проверка, чек-лист, FMEA, снижение брака, блокировки ПЛК',
          h1: 'Системные проверки и error proofing',
          lead: 'Если одна и та же неисправность возвращается каждый месяц, проблема не в детали, а в системе. Проверяем оборудование, находим точки риска и внедряем решения, которые делают ошибку физически или программно невозможной.',
          faultsTitle: 'Какие проблемы решает',
          faults: [
            ['Одна ошибка повторяется снова и снова', 'Корневая причина не найдена, устранялось только следствие', 'Корневая причина находится методами 5 Why и FMEA'],
            ['Брак из-за ошибки оператора', 'Деталь ставится неверно, пропускается шаг', 'Контроль датчиками и блокировка в ПЛК делают ошибку невозможной'],
            ['ТО забывается', 'Графика нет или он на бумаге', 'Цифровые чек-листы с QR-кодом и напоминания'],
            ['Новый сотрудник быстро ошибается', 'Порядок работы не описан', 'Пошаговая инструкция и предупреждения на панели']
          ],
          doTitle: 'Что делаем',
          do: ['Системная проверка оборудования и перечень точек риска', 'Поиск корневой причины методами FMEA и 5 Why', 'Poka-yoke: контроль наличия и ориентации детали датчиком, механические фиксаторы', 'Блокировки и контроль последовательности в ПЛК', 'Цифровые чек-листы и график ТО'],
          outTitle: 'Что вы получаете',
          out: ['Отчёт о проверке и карта точек риска', 'Перечень внедрённых решений error proofing', 'График проверок и чек-листы', 'Измерение результата: брак и простои до и после'],
          faq: [['Error proofing это дорого?', 'Многие решения простые: один датчик или блокировка в программе. Начинаем с ошибок, которые обходятся дороже всего.'], ['Сколько длится проверка?', 'Для одной линии обычно 1–3 дня, затем отчёт и план.']],
          cta: 'Заказать проверку'
        },
        {
          k: 'training', href: 'training/', icon: 'cap', code: 'D6', name: 'Обучение персонала', short: 'Ваши операторы и инженеры работают с роботами и ПЛК самостоятельно.',
          bullets: ['Программирование ABB и KUKA', 'ПЛК и датчики', 'Практика и сертификат'],
          metaTitle: 'Обучение персонала: роботы ABB, KUKA и ПЛК, сертификат | {brand}',
          metaDesc: 'Практические курсы для операторов и инженеров: ABB RAPID, KUKA KRL, безопасность роботов, Siemens TIA Portal, датчики и поиск неисправностей. На вашем предприятии или онлайн, с тестом и сертификатом.',
          kw: 'обучение роботы, курс KUKA, курс ABB, курс RAPID, курс KRL, курс ПЛК, обучение TIA Portal, обучение операторов',
          h1: 'Обучение персонала работе с роботами ABB, KUKA и ПЛК',
          lead: 'Ждать внешнего инженера на каждый вызов дорого. Обучаем ваших сотрудников на вашем оборудовании: безопасное управление роботом, изменение программы, поиск и устранение простых неисправностей.',
          faultsTitle: 'Курсы',
          faults: [
            ['Оператор робота', 'Безопасность, ручное управление, запуск программы, простые ошибки', '2–3 дня, начальный'],
            ['Программист ABB RAPID или KUKA KRL', 'Точки, TCP, базы, сигналы, логика, бэкап', '5 дней, средний'],
            ['ПЛК и TIA Portal', 'Структура программы, диагностика, PROFINET, HMI', '5 дней, средний'],
            ['Датчики и поиск неисправностей', 'Типы, подключение, замеры, IO-Link, типовые неисправности', '2 дня, начальный'],
            ['Инженер по ТО', 'Системные проверки, error proofing, работа с мониторингом', '3 дня, продвинутый']
          ],
          doTitle: 'Как обучаем',
          do: ['На вашем предприятии, на вашем оборудовании или онлайн', 'Мало теории, много практики: вместе находим реальные ошибки', 'Тест в конце каждого модуля', 'Видеоуроки и инструкции доступны и после обучения', 'Отчёт о результатах сотрудников для руководителя'],
          outTitle: 'Результат',
          out: ['Сертификат (проверяется онлайн)', 'Памятки для сотрудников', 'Команда, которая сама устраняет простые неисправности', 'Поддержка по дальнейшим вопросам'],
          faq: [['Сколько человек в группе?', 'Для практики удобно 2–6 человек. Большую группу делим.'], ['Есть онлайн-курсы?', 'Да, в Учебном центре есть видеоуроки, тесты и сертификат.']],
          cta: 'Заявка на обучение', academy: 'Перейти в Учебный центр'
        }
      ],
      dirPage: { faultCols: ['Признак', 'Вероятная причина', 'Решение'], courseCols: ['Курс', 'Темы', 'Длительность'], faqTitle: 'Вопросы', other: 'Другие направления', crumbs: 'Направления' },
      footer: {
        tagline: 'Устранение и предотвращение неисправностей роботов, ПЛК и датчиков',
        cols: ['Направления', 'Инструменты', 'Компания'],
        company: [['team/', 'Инженеры'], ['portfolio/', 'Выполненные работы'], ['warranty/', 'Гарантия'], ['support/', 'Помощь'], ['services/', 'Все услуги']],
        own: 'Тексты, дизайн и логотип сайта принадлежат {brand}. Копирование без разрешения запрещено.',
        tm: 'ABB, KUKA, Siemens и другие названия брендов указаны только для обозначения оборудования, с которым мы работаем, и принадлежат их владельцам. {brand} является независимым сервисом и не представляет эти компании официально.'
      }
    }
  },
  en: {
    rs: {
      tagline: 'Robot & PLC Masters',
      status: { run: 'RUN', text: 'Engineer on duty', reply: 'Reply within {hours} h', area: 'Tashkent and all of Uzbekistan' },
      nav: { robots: 'Robots', plc: 'PLC', sensors: 'Sensors', monitoring: 'Monitoring + AI', ep: 'Error proofing', training: 'Training', tools: 'Tools', all: 'All directions' },
      tools: [
        { k: 'errors', icon: 'alert', name: 'Error code library', text: 'ABB, KUKA, Siemens codes: what they mean and what to do.', href: 'errors/' },
        { k: 'ai', icon: 'spark', name: 'AI diagnosis', text: 'Send a code or photo and get the likely cause right away.', href: '#contact' },
        { k: 'diag', icon: 'wrench', name: 'Call-out price', text: 'Calculated by distance and shown up front.', href: 'diagnostics/' },
        { k: 'track', icon: 'search', name: 'Request status', text: 'See which stage your job is at, by request number.', href: 'track/' },
        { k: 'videos', icon: 'play', name: 'Video lessons', text: 'Short guides recorded on real equipment.', href: 'videos/' },
        { k: 'manuals', icon: 'book', name: 'Manuals', text: 'PDF guides prepared by the engineer.', href: 'manuals/' },
        { k: 'team', icon: 'team', name: 'Engineers', text: 'Who does the work, experience and completed jobs.', href: 'team/' },
        { k: 'warranty', icon: 'shield', name: 'Warranty', text: 'Terms and a warranty check by number.', href: 'warranty/' }
      ],
      home: {
        metaTitle: 'Robot service and PLC repair: ABB, KUKA, Siemens | {brand}, Robot & PLC Masters',
        metaDesc: 'Software faults on ABB and KUKA robots, PLC errors and sensor work. Online monitoring with AI, systematic inspections, error proofing and staff training. Tashkent and all of Uzbekistan.',
        kw: 'robot service, industrial robot repair, industrial robots, ABB robot service, KUKA service, KUKA robot repair, PLC repair, PLC programming, Siemens S7, TIA Portal, industrial automation, equipment maintenance, sensor setup, error proofing, poka-yoke, equipment monitoring, SCADA, artificial intelligence, robot training, Uzbekistan',
        eyebrow: 'Robot · PLC · Sensor · AI',
        h1k: 'Robot service and PLC repair · ABB · KUKA · Siemens',
        h1a: 'Line stopped?',
        h1b: 'We find the cause and make sure it does not come back.',
        lead: 'Software faults on ABB and KUKA robots, PLC and sensor errors. We fix them first, then use inspections, error proofing, monitoring and training so the same fault does not return.',
        cta: 'Send the problem', cta2: 'Look up an error code',
        logTitle: 'Job log', logNote: 'Sample entries: this is what typical jobs look like',
        log: [
          ['08:14', 'KUKA KR C4', 'Axes not mastered', 'Remastered with EMD, backup saved'],
          ['10:02', 'ABB IRC5', 'Stopped by motion supervision', 'Payload recalculated, test cycle passed'],
          ['11:47', 'S7-1500', 'BF: PROFINET device lost', 'Connector replaced, diagnostic alarm added'],
          ['14:30', 'Sensor B12', 'False triggers stop the line', 'Shielded cable, input filter, IO-Link check']
        ],
        stats: [['{hours} h', 'response time'], ['{wm} months', 'warranty on work'], ['3 languages', 'Uzbek, Russian, English'], ['24/7', 'requests accepted']],
        dirEyebrow: 'Directions', dirTitle: 'Six directions, one goal: keep the line running', dirLead: 'In every direction we do two things: fix the current fault and prevent the next one.', more: 'Details',
        protoEyebrow: 'How we work', protoTitle: 'Five steps from signal to sign-off', protoLead: 'Every request follows this order. You can see the stage by request number.',
        proto: [
          ['Signal', 'You send the error code, a photo of the display or a video. AI names the likely cause right away.'],
          ['Diagnosis', 'An engineer analyses it remotely, and we agree the scope and price in writing before work.'],
          ['Fix', 'A backup of the program and parameters first, then the repair. With proper safety procedures.'],
          ['Sign-off', 'A test under load, before and after measurements, a written report.'],
          ['Prevention', 'So the fault does not return, we propose inspections, error proofing, monitoring or training.']
        ],
        triadTitle: 'We do not just fix and leave',
        triad: [
          ['FIX', 'We fix', 'Robot program, PLC, sensor and communication faults. The cause is proven with measurements and logs.'],
          ['PREVENT', 'We prevent', 'Systematic inspection schedules, error proofing and AI monitoring: problems show up before they become breakdowns.'],
          ['TEACH', 'We teach', 'Your staff learn on your own equipment and clear simple faults themselves.']
        ],
        toolsTitle: 'Free tools', toolsLead: 'They work without signing up.',
        contactTitle: 'Describe the problem or send a photo',
        teamTitle: 'Engineers and completed jobs'
      },
      dirs: [
        {
          k: 'robots', href: 'robots/', icon: 'robot', code: 'D1', name: 'ABB and KUKA: software faults', short: 'The robot has stopped, the program is lost or an error code is showing.',
          bullets: ['RAPID and KRL programs', 'Mastering and calibration', 'Backup and restore'],
          metaTitle: 'ABB and KUKA robot service: software faults, RAPID, KRL | {brand}',
          metaDesc: 'Software faults on ABB IRC5/OmniCore and KUKA KR C4/C5 robots: RAPID and KRL programs, mastering, payload, TCP, safety configuration, backups. Tashkent and across Uzbekistan.',
          kw: 'ABB robot programming, KUKA robot programming, RAPID programming, KRL programming, KUKA mastering, ABB calibration, robot backup, ABB 50204, motion supervision',
          h1: 'Software faults on ABB and KUKA robots',
          lead: 'The robot has stopped, mastering is lost or the program does not do what it should. We find the cause in the controller log, fix the program and leave a full backup so you can recover quickly next time.',
          faultsTitle: 'Common situations',
          faults: [
            ['Motion supervision or collision alarm', 'Wrong payload or tool data, sensitivity threshold', 'Payload identified, tool data updated, threshold set with a reason'],
            ['Axes not mastered', 'Battery, encoder cable or SMB memory', 'Cause removed, remastering and position check'],
            ['Points have shifted, parts are picked wrongly', 'TCP or base (work object) has changed', 'TCP remeasured, base restored, points tested'],
            ['Program lost or corrupted', 'No backup, memory error', 'Restored from a copy or rewritten'],
            ['Communication with the PLC is lost', 'PROFINET / EtherNet/IP settings, signal map', 'Configuration and signal map checked, diagnostics added'],
            ['Safety configuration error', 'SafeMove or SafeOperation parameters', 'Configuration checked and documented']
          ],
          doTitle: 'What we do',
          do: ['Fix and change RAPID and KRL programs and add new tasks', 'Mastering, calibration, TCP and base measurement', 'Full backup, version history and a recovery plan', 'Shorter cycle time and optimised motion paths', 'Signal exchange between the robot and the PLC'],
          outTitle: 'What you get',
          out: ['A report with the cause and the work done', 'A fresh copy of programs and parameters', 'Recommendations so the fault does not return', '{wm}-month warranty on the work'],
          faq: [['Do you work with older models?', 'Yes. ABB S4C+, IRC5, OmniCore and KUKA KR C2, KR C4, KR C5 controllers.'], ['Can you help remotely?', 'Often yes: the cause is found from the error log, photos and a backup. We come on site when needed.']],
          cta: 'Send a robot problem'
        },
        {
          k: 'plc', href: 'plc/', icon: 'plc', code: 'D2', name: 'PLC: fixing and preventing errors', short: 'CPU in STOP, lost communication, module or program error.',
          bullets: ['Siemens, Mitsubishi, Omron', 'PROFINET and Modbus', 'Program backups and checks'],
          metaTitle: 'PLC repair and error prevention: Siemens S7, Mitsubishi, Omron | {brand}',
          metaDesc: 'PLC faults: CPU STOP, SF/BF errors, PROFINET and Profibus dropouts, I/O modules, analog signals, lost programs. Prevention: backups, diagnostic alarms, program review.',
          kw: 'PLC error, PLC repair, Siemens S7 error, CPU STOP, PROFINET error, PLC programming, TIA Portal, PLC backup',
          h1: 'Fixing and preventing PLC errors',
          lead: 'When the PLC stops, the whole line stops. We back up the program first, find the cause in the diagnostic buffer and fix it. Then we add checks and alarms to the program, so the next problem shows up before it becomes a breakdown.',
          faultsTitle: 'Common situations',
          faults: [
            ['CPU in STOP', 'Program error, cycle time exceeded, missing module', 'Diagnostic buffer analysed, program fixed, protection added'],
            ['Red SF or BF light', 'Network device lost, cable, connector, name or address', 'Topology checked, faulty node found, alarm added'],
            ['Analog value jumps', 'Shielding, grounding, 4–20 mA loop', 'Loop measured, shielding fixed, filter set'],
            ['Input or output does not work', 'Module channel, fuse, external circuit', 'Channel measured, module repaired or replaced'],
            ['Program lost, no copy', 'Memory card, battery, no documentation', 'Program restored or rewritten, a backup system introduced']
          ],
          doTitle: 'What we do',
          do: ['Siemens S7-300/400/1200/1500, Mitsubishi, Omron, Allen-Bradley, Delta and other PLCs', 'Diagnostic buffer and network topology analysis', 'Fix, change and document the program', 'Restore communication with HMI and SCADA', 'Prevention: backup schedule, diagnostic alarms, watchdog and program review'],
          outTitle: 'What you get',
          out: ['A dated copy of the working program', 'A report on the cause and the fix', 'A list of alarms that warn before a breakdown', '{wm}-month warranty on the work'],
          faq: [['What if the program is password protected?', 'We only work with the owner’s consent and documents. We do not bypass protection.'], ['Do you repair modules?', 'At board level where possible, otherwise we recommend replacement.']],
          cta: 'Send a PLC problem'
        },
        {
          k: 'sensors', href: 'sensors/', icon: 'probe', code: 'D3', name: 'Working with sensors', short: 'False signals, drifting readings or a sensor that does not see the part.',
          bullets: ['Selection and installation', 'Setup and calibration', 'IO-Link diagnostics'],
          metaTitle: 'Industrial sensors: selection, setup, troubleshooting, IO-Link | {brand}',
          metaDesc: 'Inductive, optical, laser, ultrasonic, pressure and temperature sensors and encoders. Finding and fixing false triggers, noise, drift and wrong wiring. Continuous monitoring with IO-Link.',
          kw: 'sensor setup, industrial sensors, inductive sensor, optical sensor, encoder fault, IO-Link, sensor fault, PNP NPN',
          h1: 'Sensors: selection, setup and troubleshooting',
          lead: 'Many stops come down to one sensor that triggers falsely, is dirty or is mounted wrong. We measure the signal, find the cause, set it up and make the sensor’s condition visible through the PLC all the time.',
          faultsTitle: 'Common situations',
          faults: [
            ['The sensor sometimes triggers falsely', 'Electromagnetic noise, unshielded cable, no filter', 'Cable route and shielding fixed, input filter set'],
            ['The optical sensor does not see the part', 'Dirty lens, shifted reflector, ambient light', 'Cleaning, position and sensitivity set, backup setting saved'],
            ['The reading slowly drifts', 'Temperature, wear, overdue calibration', 'Calibrated against a reference, alarm on the drift limit'],
            ['Encoder error, position is lost', 'Cable, connector, mechanical shock', 'Signal checked with an oscilloscope, faulty part replaced'],
            ['A new sensor does not work', 'PNP/NPN, NO/NC or voltage mismatch', 'Right type selected, wiring diagram documented']
          ],
          doTitle: 'What we do',
          do: ['Choose the right type: inductive, capacitive, optical, laser, ultrasonic, pressure, temperature, encoder', 'Installation, setup and calibration', 'Signal checks with a multimeter and an oscilloscope', 'Sensor condition, dirt and drift shown in the PLC through IO-Link', 'A sensor list, settings and a spares plan'],
          outTitle: 'What you get',
          out: ['A list with the settings of every sensor', 'Wiring diagram and measurement results', 'Warning alarms (dirt, drift)', '{wm}-month warranty on the work'],
          faq: [['Does the sensor brand matter?', 'No. We work with Sick, Balluff, ifm, Pepperl+Fuchs, Omron, Autonics and others.'], ['What does IO-Link give you?', 'The sensor sends its condition as well as its signal: dirt, temperature, operating hours. Problems show up early.']],
          cta: 'Send a sensor problem'
        },
        {
          k: 'monitoring', href: 'monitoring/', icon: 'chart', code: 'D4', name: 'Online monitoring and artificial intelligence', short: 'Line status, stops and warnings on your phone.',
          bullets: ['Data collection from PLCs', 'OEE and downtime causes', 'Anomaly detection with AI'],
          metaTitle: 'Online equipment monitoring with artificial intelligence: OEE, alarms, early warning | {brand}',
          metaDesc: 'Online data collection from PLCs and sensors: line status, OEE, downtime causes and alarms on your phone. Artificial intelligence spots unusual behaviour early and explains the cause.',
          kw: 'equipment monitoring, online monitoring, OEE, SCADA, industrial AI, predictive maintenance, anomaly detection, OPC UA, Modbus TCP',
          h1: 'Online equipment monitoring integrated with artificial intelligence',
          lead: 'Instead of paper logs and phone calls, you see the state of the line in real time. We collect data from PLCs and sensors, and artificial intelligence spots unusual changes and warns you before a breakdown.',
          faultsTitle: 'What it solves',
          faults: [
            ['The cause of a stop is unknown', 'Nobody records it, or it is written by hand', 'The time and cause of every stop are recorded automatically'],
            ['Breakdowns come out of nowhere', 'A slow rise in temperature, current or vibration went unseen', 'AI detects deviation from normal and warns in advance'],
            ['Managers cannot see the line', 'Data only on the operator panel', 'Status, OEE and alarms on the phone and in Telegram'],
            ['Service intervals are missed', 'Operating hours are not counted', 'Service reminders based on operating hours']
          ],
          doTitle: 'What we do',
          do: ['Data collection from PLCs, robots and sensors: OPC UA, Modbus TCP, S7, MQTT', 'A dashboard with line status, OEE, downtime causes and alarms', 'Alerts via Telegram and SMS', 'Artificial intelligence: anomaly detection, cause explanation, service prediction', 'Integration with an existing SCADA'],
          outTitle: 'Result',
          out: ['A working monitoring dashboard (web and phone)', 'Monthly report: OEE, stops, most frequent alarms', 'A list of alert rules', 'Short training for your staff'],
          faq: [['Our equipment is old. Can it be connected?', 'Usually yes: through the PLC, or with an extra sensor and a small gateway.'], ['Where is the data stored?', 'You choose: on your company’s server or in the cloud. Only your staff have access.']],
          cta: 'Ask about monitoring'
        },
        {
          k: 'ep', href: 'error-proofing/', icon: 'shield', code: 'D5', name: 'Systematic inspection and error proofing', short: 'We build a system so the same mistake does not keep coming back.',
          bullets: ['Inspection schedule and audit', 'Poka-yoke solutions', 'PLC interlocks'],
          metaTitle: 'Error proofing (poka-yoke) and systematic equipment inspection | {brand}',
          metaDesc: 'Systematic inspection schedules for equipment, audits and error proofing (poka-yoke): sensor checks, PLC interlocks, digital checklists. Fewer repeat faults and less scrap.',
          kw: 'error proofing, poka-yoke, equipment audit, systematic inspection, checklist, FMEA, scrap reduction, PLC interlock',
          h1: 'Systematic inspection and error proofing',
          lead: 'If the same fault comes back every month, the problem is not the part, it is the system. We inspect the equipment, find the risk points and introduce solutions that make the mistake physically or logically impossible.',
          faultsTitle: 'What it solves',
          faults: [
            ['The same fault keeps returning', 'The root cause was never found, only the effect was fixed', 'Root cause found with 5 Why and FMEA'],
            ['Scrap caused by operator mistakes', 'Parts are placed wrongly, a step is skipped', 'Sensor checks and PLC interlocks make the mistake impossible'],
            ['Maintenance gets forgotten', 'No schedule, or only on paper', 'Digital checklists with QR codes and reminders'],
            ['New staff make mistakes quickly', 'The procedure is not written down', 'Step-by-step instructions and panel warnings']
          ],
          doTitle: 'What we do',
          do: ['Systematic equipment inspection and a list of risk points', 'Root cause analysis with FMEA and 5 Why', 'Poka-yoke: sensor checks for part presence and orientation, mechanical fixtures', 'Interlocks and sequence checks in the PLC', 'Digital checklists and a maintenance schedule'],
          outTitle: 'What you get',
          out: ['An inspection report and a risk point map', 'A list of the error proofing solutions introduced', 'Inspection schedule and checklists', 'Measured results: scrap and stops before and after'],
          faq: [['Is error proofing expensive?', 'Many solutions are simple: one sensor or an interlock in the program. We start with the mistakes that cost the most.'], ['How long does an inspection take?', 'Usually 1–3 days for one line, then a report and a plan.']],
          cta: 'Order an inspection'
        },
        {
          k: 'training', href: 'training/', icon: 'cap', code: 'D6', name: 'Staff training', short: 'Your operators and engineers work with robots and PLCs on their own.',
          bullets: ['ABB and KUKA programming', 'PLCs and sensors', 'Practice and a certificate'],
          metaTitle: 'Staff training: ABB and KUKA robots and PLCs, with a certificate | {brand}',
          metaDesc: 'Hands-on courses for operators and engineers: ABB RAPID, KUKA KRL, robot safety, Siemens TIA Portal, sensors and troubleshooting. At your plant or online, with a test and a certificate.',
          kw: 'robot training, KUKA course, ABB course, RAPID course, KRL course, PLC course, TIA Portal training, operator training',
          h1: 'Staff training on ABB and KUKA robots and PLCs',
          lead: 'Waiting for an outside engineer for every call is expensive. We train your staff on your own equipment: operating the robot safely, changing the program, and finding and clearing simple faults.',
          faultsTitle: 'Courses',
          faults: [
            ['Robot operator', 'Safety, manual jogging, starting programs, simple errors', '2–3 days, beginner'],
            ['ABB RAPID or KUKA KRL programmer', 'Points, TCP, bases, signals, logic, backup', '5 days, intermediate'],
            ['PLC and TIA Portal', 'Program structure, diagnostics, PROFINET, HMI', '5 days, intermediate'],
            ['Sensors and troubleshooting', 'Types, wiring, measurement, IO-Link, typical faults', '2 days, beginner'],
            ['Maintenance engineer', 'Systematic inspection, error proofing, using monitoring', '3 days, advanced']
          ],
          doTitle: 'How we teach',
          do: ['At your plant, on your equipment, or online', 'Little theory, lots of practice: we find real faults together', 'A test at the end of every module', 'Video lessons and manuals stay available after the course', 'A results report on your staff for the manager'],
          outTitle: 'Result',
          out: ['A certificate (verifiable online)', 'Quick-reference notes for staff', 'A team that clears simple faults itself', 'Support for follow-up questions'],
          faq: [['How many people per group?', '2–6 people is best for practice. We split larger groups.'], ['Are there online courses?', 'Yes, the Training Centre has video lessons, tests and a certificate.']],
          cta: 'Apply for training', academy: 'Go to the Training Centre'
        }
      ],
      dirPage: { faultCols: ['Symptom', 'Likely cause', 'Solution'], courseCols: ['Course', 'Topics', 'Duration'], faqTitle: 'Questions', other: 'Other directions', crumbs: 'Directions' },
      footer: {
        tagline: 'Fixing and preventing faults on robots, PLCs and sensors',
        cols: ['Directions', 'Tools', 'Company'],
        company: [['team/', 'Engineers'], ['portfolio/', 'Completed jobs'], ['warranty/', 'Warranty'], ['support/', 'Support'], ['services/', 'All services']],
        own: 'The site text, design and logo belong to {brand}. Copying without permission is prohibited.',
        tm: 'ABB, KUKA, Siemens and other brand names are used only to show which equipment we work with and belong to their owners. {brand} is an independent service and does not officially represent these companies.'
      }
    }
  }
};
