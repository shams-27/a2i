/* ============================================================
   BDRIS — interactions + bilingual dictionary
   Plain ES5-compatible DOM code; no build step, no dependencies.
   Every visible string lives in I18N as [bn, en].
   ============================================================ */
(function () {
  'use strict';

  var I18N = {
    /* ---- Chrome / accessibility ---- */
    "a11y.skip": ["মূল কন্টেন্টে যান", "Skip to main content"],
    "a11y.textSize": ["লেখার আকার", "Text size"],
    "hot.label": ["হটলাইন", "Hotline"],
    "hot.333": ["৩৩৩", "333"],
    "hot.999": ["৯৯৯", "999"],
    "hot.999t": ["জরুরি সেবা", "Emergency services"],
    "hot.16152": ["১৬১৫২", "16152"],
    "lang.group": ["ভাষা নির্বাচন", "Language selection"],
    "lang.changed": ["ভাষা পরিবর্তন হয়েছে", "Language changed"],
    "menu.toggle": ["মেনু খুলুন", "Open menu"],
    "menu.close": ["মেনু বন্ধ করুন", "Close menu"],
    "help.region": ["হেল্পলাইন", "Helpline"],
    "nav.main": ["প্রধান নেভিগেশন", "Main navigation"],
    "nav.home": ["হোম", "Home"],
    "nav.services": ["সেবা", "Services"],
    "nav.guide": ["কাগজপত্র", "Documents"],
    "nav.notices": ["বিজ্ঞপ্তি", "Notices"],
    "nav.status": ["আবেদনের অবস্থা", "Status"],
    "nav.verify": ["সনদ যাচাই", "Verify"],
    "nav.apply": ["আবেদন করুন", "Apply now"],
    "brand.name": ["জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা", "BDRIS"],
    "brand.tag": ["অনলাইন সেবা", "Online service"],

    /* ---- Home: hero ---- */
    "hero.kicker": ["সেবা কেন্দ্রে না গিয়েই", "Without visiting a service centre"],
    "hero.title": ["জন্ম নিবন্ধন এখন ঘরে বসেই", "Birth registration, straight from home"],
    "hero.sub": ["আবেদন করা, অবস্থা দেখা আর সনদ যাচাই — সব সেবা এক জায়গায়, যেকোনো সময়, বিনামূল্যে।",
      "Apply, track and verify — every service in one place, at any time, free of charge."],
    "lookup.label": ["সনদ বা আবেদনের নম্বর দিয়ে খুঁজুন", "Search by certificate or application number"],
    "lookup.ph": ["১৭ সংখ্যার সনদনম্বর লিখুন", "Enter the 17-digit certificate number"],
    "lookup.go": ["খুঁজুন", "Search"],
    "lookup.hint": ["নম্বরটি সনদের নিচে বা আবেদনের রসিদে পাওয়া যাবে।", "The number is printed at the bottom of the certificate or on the application receipt."],
    "lookup.err": ["১৭ সংখ্যার নম্বর লিখুন — বাংলা ও ইংরেজি দুই ধরনের সংখ্যাই চলবে।", "Enter a 17-digit number — Bengali and English digits both work."],
    "chip.birth": ["জন্ম নিবন্ধন আবেদন", "Birth registration"],
    "chip.death": ["মৃত্যু নিবন্ধন", "Death registration"],
    "chip.verify": ["সনদ যাচাই", "Verify certificate"],
    "chip.status": ["আবেদনের অবস্থা", "Application status"],

    /* ---- Home: services ---- */
    "sec.services.title": ["সেবাসমূহ", "Services"],
    "sec.services.intro": ["যে সেবাটি দরকার সেটি বেছে নিন। প্রতিটি আবেদন চারটি ধাপে সম্পন্ন হয় এবং অগ্রগতি সংরক্ষিত থাকে।",
      "Pick the service you need. Every application runs in four steps and your progress is saved."],
    "sec.services.count": ["৬টি অনলাইন সেবা", "6 online services"],
    "tile.birth.title": ["জন্ম নিবন্ধন", "Birth registration"],
    "tile.birth.sub": ["নবজাতকের নিবন্ধন", "Newborn registration"],
    "tile.birth.badge": ["জনপ্রিয়", "Popular"],
    "tile.birth.desc": ["জন্মের ৪৫ দিনের মধ্যে আবেদন করুন। অভিভাবকের পরিচয়পত্র ও হাসপাতালের প্রমাণপত্র যুক্ত করলেই হবে।",
      "Apply within 45 days of birth — the guardian's NID and the hospital record are enough."],
    "tile.birth.meta1": ["৪ ধাপ", "4 steps"],
    "tile.birth.meta2": ["৭ কর্মদিবস", "7 working days"],
    "tile.birth.meta3": ["বিনামূল্যে", "Free"],
    "tile.cta": ["আবেদন শুরু করুন", "Start application"],
    "tile.death.title": ["মৃত্যু নিবন্ধন", "Record a death"],
    "tile.death.sub": ["মৃত্যুর নিবন্ধন", "Recording a death"],
    "tile.death.desc": ["মৃত্যুর তারিখ থেকে ১ বছরের মধ্যে নিবন্ধন করা যায়। মৃত্যুপ্রমাণপত্র ও পরিচয়পত্র প্রয়োজন।",
      "A death can be registered within one year. A death certificate and an NID are required."],
    "tile.detail": ["বিস্তারিত দেখুন", "View details"],
    "tile.correction.title": ["সংশোধন", "Correction"],
    "tile.correction.sub": ["ভুল তথ্য সংশোধন", "Fix wrong details"],
    "tile.correction.desc": ["নাম, জন্মতারিখ বা ঠিকানায় ভুল থাকলে মূল কাগজপত্রসহ সংশোধনের আবেদন করুন।",
      "If the name, date of birth or address is wrong, apply with the original documents."],
    "tile.reprint.title": ["পুনঃমুদ্রণ", "Reprint"],
    "tile.reprint.sub": ["হারানো সনদের অনুলিপি", "Copy of a lost certificate"],
    "tile.reprint.desc": ["সনদ হারিয়ে গেলে বা নষ্ট হয়ে গেলে অনুলিপি তুলে নিন — পুরোনো নিবন্ধন নম্বর দিলেই হবে।",
      "Lost or damaged? Order a copy using the old registration number."],
    "tile.reprint.meta1": ["৩ কর্মদিবস", "3 working days"],
    "tile.reprint.meta2": ["অনলাইনে ডাউনলোড", "Download online"],
    "tile.verify.title": ["সনদ যাচাই", "Verify certificate"],
    "tile.verify.sub": ["নম্বর দিয়ে যাচাই", "Check by number"],
    "tile.verify.desc": ["১৭ সংখ্যার সনদনম্বর লিখে সনদটি আসল কি না তা যাচাই করুন।",
      "Enter the 17-digit number to check whether the certificate is genuine."],
    "tile.check": ["এখনই যাচাই করুন", "Verify now"],
    "tile.status.title": ["আবেদনের অবস্থা", "Status"],
    "tile.status.sub": ["কোন ধাপে আছে", "Which step it is at"],
    "tile.status.desc": ["আবেদনের নম্বর দিয়ে দেখুন আপনার আবেদনটি যাচাই হয়েছে না এখনো অপেক্ষমাণ।",
      "Enter the application number to see whether it is verified or still pending."],
    "tile.track": ["অবস্থা দেখুন", "Track status"],

    /* ---- Home: quick guide ---- */
    "qg.title": ["কী কী কাগজ লাগবে", "Which documents you need"],
    "qg.intro": ["বয়স অনুযায়ী প্রয়োজনীয় কাগজপত্রের তালিকা দেখুন। তালিকাটি প্রিন্ট করে রাখুন।",
      "See the document list for each age group — and keep a printed copy."],
    "qg.tabsAria": ["বয়স অনুযায়ী তালিকা", "Lists by age group"],
    "qg.tab1": ["শিশু (০–৫ বছর)", "Child (0–5 years)"],
    "qg.tab2": ["কিশোর (৬–১৮ বছর)", "Teen (6–18 years)"],
    "qg.tab3": ["প্রাপ্তবয়স্ক (১৮+)", "Adult (18+)"],
    "qg.c1.d1": ["হাসপাতাল বা ক্লিনিকের জন্মপ্রমাণপত্র", "Birth record from the hospital or clinic"],
    "qg.c1.n1": ["মূল কপি ও ফটোকপি — দুটোই", "Original and photocopy — both"],
    "qg.c1.d2": ["মায়ের জাতীয় পরিচয়পত্রের কপি", "Copy of the mother's NID"],
    "qg.c1.n2": ["সংখ্যা ও ঠিকানা পরিষ্কার দৃশ্যমান হতে হবে", "Number and address must be clearly visible"],
    "qg.c1.d3": ["বাবার জাতীয় পরিচয়পত্রের কপি", "Copy of the father's NID"],
    "qg.c1.n3": ["NID না থাকলে ভোটার তালিকার কপি চলবে", "Without an NID, a voter roll copy works"],
    "qg.c1.d4": ["বর্তমান ঠিকানার প্রমাণ", "Proof of current address"],
    "qg.c1.n4": ["ইউটিলিটি বিল বা স্থানীয় কাউন্সিলের সনদ", "Utility bill or local council certificate"],
    "qg.c2.d1": ["জন্ম নিবন্ধনের পুরোনো সনদ", "Earlier birth certificate"],
    "qg.c2.n1": ["হারালে পুনঃমুদ্রণের আবেদন করুন", "If lost, apply for a reprint"],
    "qg.c2.d2": ["অভিভাবকের পরিচয়পত্র", "Guardian's NID"],
    "qg.c2.n2": ["মা বা বাবার যেকোনো একটি", "Either the mother's or the father's"],
    "qg.c2.d3": ["স্কুলের ভর্তির সনদ বা জাতীয় পরিচয়পত্র", "School admission record or NID"],
    "qg.c2.n3": ["শিক্ষার্থী পরিচয় প্রমাণের জন্য", "As proof of student identity"],
    "qg.c3.d1": ["জাতীয় পরিচয়পত্র (NID)", "National ID (NID)"],
    "qg.c3.n1": ["স্মার্ট কার্ড বা অনলাইন কপি — যেকোনোটি", "Smart card or online copy — either"],
    "qg.c3.d2": ["জন্ম নিবন্ধনের পুরোনো সনদ", "Earlier birth certificate"],
    "qg.c3.n2": ["সনদ না থাকলে পুনঃমুদ্রণ আবেদন করুন", "No certificate? Apply for a reprint"],
    "qg.c3.d3": ["বৈবাহিক অবস্থার প্রমাণ (প্রযোজ্য ক্ষেত্রে)", "Marital status record (if applicable)"],
    "qg.c3.n3": ["সনদ সংশোধনের আবেদনে প্রয়োজন হতে পারে", "May be needed for a correction application"],
    "rm.title": ["মনে রাখবেন", "Remember"],
    "rm.d1": ["জন্মের ৪৫ দিনের মধ্যে আবেদন করুন", "Apply within 45 days of birth"],
    "rm.n1": ["এর পরে বিলম্ব ফি লাগতে পারে", "A late fee may apply afterwards"],
    "rm.d2": ["ফাইল: PDF, JPG বা JPEG", "Files: PDF, JPG or JPEG"],
    "rm.format": ["প্রতিটি ফাইল: PDF, JPG বা JPEG, সর্বোচ্চ ২ এমবি", "Each file: PDF, JPG or JPEG, up to 2 MB"],
    "rm.d3": ["আবেদন যেকোনো ধাপে সংরক্ষণ করা যায়", "You can save at any step"],
    "rm.n3": ["পরে ফিরে একই নম্বর দিয়ে শেষ করা যাবে", "Return later with the same number to finish"],
    "rm.alertTitle": ["কোনো অর্থ লেনদেন নয়", "No money changes hands"],
    "rm.alertText": ["নিবন্ধন সেবার কোনো ধাপে কোনো টাকা দিতে হবে না। অন্য কেউ টাকা চাইলে অভিযোগ করুন।",
      "No step of registration costs anything. Report anyone who asks for money."],

    /* ---- Home: notices ---- */
    "notices.title": ["সাম্প্রতিক বিজ্ঞপ্তি", "Recent notices"],
    "notices.intro": ["নিবন্ধন ব্যবস্থা সংক্রান্ত সর্বশেষ ঘোষণা ও রক্ষণাবেক্ষণের খবর।",
      "The latest announcements and maintenance news about registration."],
    "n1.date": ["১০ ডিসেম্বর ২০২৬", "10 December 2026"],
    "n1.tag": ["বিজ্ঞপ্তি", "Notice"],
    "n1.title": ["জন্ম নিবন্ধন আবেদনের সময়সীমা সম্পর্কে", "On the deadline for birth registration applications"],
    "n1.summary": ["জন্মের ৪৫ দিনের মধ্যে আবেদন করলে কোনো বিলম্ব ফি ছাড়াই সনদ ইস্যু হবে। এর পরে আবেদনে স্থানীয় উপজেলা কর্মকর্তার অনুমোদন প্রয়োজন।",
      "Applications within 45 days of birth are issued without a late fee. Later applications need the local upazila officer's approval."],
    "n2.date": ["০২ ডিসেম্বর ২০২৬", "2 December 2026"],
    "n2.tag": ["সংশোধন", "Correction"],
    "n2.title": ["সনদে ভুল থাকলে এখন অনলাইনেই সংশোধন", "Certificate errors can now be corrected online"],
    "n2.summary": ["নাম, জন্মতারিখ বা ঠিকানায় ভুল থাকলে মূল কাগজপত্রসহ সংশোধনের আবেদন করুন। গড়ে ১০ কর্মদিবসের মধ্যে সংশোধিত সনদ দেওয়া হয়।",
      "Apply with the original documents to fix a wrong name, date or address. Corrected certificates are normally issued within 10 working days."],
    "n3.date": ["২৫ নভেম্বর ২০২৬", "25 November 2026"],
    "n3.tag": ["রক্ষণাবেক্ষণ", "Maintenance"],
    "n3.title": ["২৭ নভেম্বর রাতে সেবা সাময়িক বন্ধ", "Services briefly closed on the night of 27 November"],
    "n3.summary": ["সন্ধ্যা ১০টা থেকে রাত ১২টা পর্যন্ত তথ্য ব্যবস্থার রক্ষণাবেক্ষণ কাজ চলবে। এই সময় আবেদন জমা দেওয়া যাবে না।",
      "Maintenance runs from 10 pm to midnight. Applications cannot be submitted during that window."],

    /* ---- Footer ---- */
    "f.about": ["বাংলাদেশে জন্ম ও মৃত্যু নিবন্ধনের অনলাইন সেবা। সেবাগুলো বিনামূল্যে এবং যেকোনো সময় ব্যবহার করা যায়।",
      "Online birth and death registration for Bangladesh. Free to use, at any hour."],
    "f.hotlineLabel": ["হটলাইন", "Hotline"],
    "f.hours": ["সকাল ৯টা – রাত ১০টা", "9 am – 10 pm"],
    "f.col1": ["সেবা", "Services"],
    "f.col2": ["সহায়তা", "Help"],
    "f.col3": ["তথ্য", "Information"],
    "f.privacy": ["গোপনীয়তা নীতি", "Privacy policy"],
    "f.terms": ["ব্যবহারের শর্ত", "Terms of use"],
    "f.contact": ["যোগাযোগ", "Contact"],
    "f.rights": ["© ২০২৬ জন্ম ও মৃত্যু নিবন্ধন অধিদপ্তর, গণপ্রজাতন্ত্রী বাংলাদেশ সরকার",
      "© 2026 Office of the Registrar General, Birth & Death Registration, Government of Bangladesh"],
    "f.tagline": ["সব সেবা বিনামূল্যে", "All services are free"],

    /* ---- Application: page head + stepper ---- */
    "bc.aria": ["ব্রেডক্রাম্ব", "Breadcrumb"],
    "bc.home": ["হোম", "Home"],
    "bc.services": ["সেবা", "Services"],
    "bc.birth": ["জন্ম নিবন্ধন", "Birth registration"],
    "f3.title": ["জন্ম নিবন্ধন আবেদন", "Birth registration application"],
    "f3.stepMeta": ["ধাপ ৩ / ৪", "Step 3 / 4"],
    "f3.timeMeta": ["৭ কর্মদিবস", "7 working days"],
    "f3.feeMeta": ["বিনামূল্যে", "Free"],
    "f3.authority": ["কর্তৃপক্ষ: জন্ম ও মৃত্যু নিবন্ধন অধিদপ্তর · আবেদন শুরু ১০ ডিসেম্বর ২০২৬",
      "Authority: Office of the Registrar General · Applications opened 10 December 2026"],
    "f3.overview": ["চারটি ধাপে আবেদন সম্পন্ন হবে। যেকোনো ধাপে থেমে থাকুন — দেওয়া তথ্য স্বয়ংক্রিয়ভাবে সংরক্ষিত থাকবে।",
      "The application runs in four steps. Stop anywhere — what you entered is saved automatically."],
    "step.aria": ["আবেদনের ধাপ", "Application steps"],
    "step.1": ["যোগ্যতা ও ধরন", "Eligibility & type"],
    "step.2": ["শিশুর তথ্য", "Child details"],
    "step.3": ["কাগজপত্র", "Documents"],
    "step.4": ["যাচাই ও দাখিল", "Review & submit"],
    "step.n1": ["১", "1"],
    "step.n2": ["২", "2"],
    "step.n3": ["৩", "3"],
    "step.n4": ["৪", "4"],
    "step.changed": ["ধাপ পরিবর্তন হয়েছে", "Step changed"],

    /* ---- Application: step 1 ---- */
    "s1.title": ["যোগ্যতা ও ধরন", "Eligibility & type"],
    "s1.desc": ["কোন সেবাটির জন্য আবেদন করছেন এবং শিশুটির বয়স কত — তা নির্বাচন করুন।",
      "Choose the service you are applying for and the child's age group."],
    "s1.ageLegend": ["শিশুর বয়স", "Child's age"],
    "s1.age1": ["শিশু (০–৫ বছর)", "Child (0–5 years)"],
    "s1.age1d": ["জন্ম নিবন্ধনের জন্য সবচেয়ে সহজ পথ", "The simplest route for birth registration"],
    "s1.age2": ["কিশোর (৬–১৮ বছর)", "Teen (6–18 years)"],
    "s1.age2d": ["পুরোনো নিবন্ধন খুঁজে পাওয়া যাবে", "The earlier record can be found"],
    "s1.age3": ["প্রাপ্তবয়স্ক (১৮+)", "Adult (18+)"],
    "s1.age3d": ["NID থাকলে আরও দ্রুত যাচাই হয়", "An NID makes verification faster"],
    "s1.typeLegend": ["সেবার ধরন", "Service type"],
    "s1.t1": ["নতুনজন্ম নিবন্ধন", "Newborn registration"],
    "s1.t1d": ["জন্মের ৪৫ দিনের মধ্যে আবেদন", "Apply within 45 days of birth"],
    "s1.t2": ["সংশোধন", "Correction"],
    "s1.t2d": ["নাম বা তারিখে ভুল ঠিক করা", "Fix a wrong name or date"],
    "s1.t3": ["পুনঃমুদ্রণ", "Reprint"],
    "s1.t3d": ["সনদের অনুলিপি তুলে নেওয়া", "Get a copy of the certificate"],
    "s1.t4": ["মৃত্যু নিবন্ধন", "Death registration"],
    "s1.t4d": ["মৃত্যুর ১ বছরের মধ্যে আবেদন", "Apply within one year of death"],

    /* ---- Application: step 2 ---- */
    "s2.title": ["শিশুর তথ্য", "Child details"],
    "s2.desc": ["জন্মপ্রমাণপত্রের সঙ্গে মিলিয়ে তথ্য লিখুন। ইংরেজি নাম সনদে ছাপা হয়।",
      "Enter the details exactly as in the birth record — the English name is printed on the certificate."],
    "s2.f1": ["শিশুর নাম (বাংলা)", "Child's name (Bangla)"],
    "s2.f2": ["শিশুর নাম (ইংরেজি)", "Child's name (English)"],
    "s2.f3": ["লিঙ্গ", "Gender"],
    "s2.f4": ["জন্মের তারিখ", "Date of birth"],
    "s2.h4": ["হাসপাতালের প্রমাণপত্র অনুযায়ী লিখুন", "Enter it as written on the hospital record"],
    "s2.f5": ["জন্মের সময়", "Time of birth"],
    "s2.o1": ["প্রাতঃকাল (৬টা – ১২টা)", "Morning (6 – 12)"],
    "s2.o2": ["দুপুর (১২টা – ৪টা)", "Midday (12 – 4)"],
    "s2.o3": ["সন্ধ্যা (৪টা – ৮টা)", "Evening (4 – 8)"],
    "s2.o4": ["রাত (৮টা – ভোর)", "Night (8 – dawn)"],
    "s2.f6": ["জন্মের স্থান", "Place of birth"],
    "s2.p1": ["হাসপাতাল বা ক্লিনিক", "Hospital or clinic"],
    "s2.p2": ["বাড়ি", "Home"],
    "s2.p3": ["অন্যান্য স্থান", "Elsewhere"],
    "s2.f7": ["প্রতিষ্ঠানের নাম", "Institution name"],
    "s2.v7": ["ঢাকা মেডিকেল কলেজ হাসপাতাল", "Dhaka Medical College Hospital"],
    "s2.f8": ["মায়ের পূর্ণ নাম", "Mother's full name"],
    "s2.v8": ["সুমাইয়া রহমান", "Sumaiya Rahman"],
    "s2.f9": ["মায়ের জাতীয় পরিচয়পত্র নম্বর", "Mother's NID number"],
    "s2.v9": ["১৯৮৭১২৩৪৫৬৭৮৯০১২", "1987123456789012"],
    "s2.f10": ["বাবার পূর্ণ নাম", "Father's full name"],
    "s2.v10": ["মোঃ হাসান আলী", "Md. Hasan Ali"],
    "s2.f11": ["বাবার জাতীয় পরিচয়পত্র নম্বর", "Father's NID number"],
    "s2.v11": ["১৯৮৫১২৩৪৫৬৭৮৯০১২", "1985123456789012"],
    "s2.g1": ["পুরুষ", "Male"],
    "s2.g2": ["নারী", "Female"],
    "s2.g3": ["অন্যান্য", "Other"],
    "s2.v1": ["আরিয়ান হক", "Arian Haque"],
    "s2.v4": ["১২ মার্চ ২০২৪", "12 March 2024"],

    /* ---- Application: step 3 ---- */
    "s3.title": ["কাগজপত্র ও ঠিকানা", "Documents & address"],
    "s3.desc": ["প্রয়োজনীয় কাগজপত্র সংযুক্ত করুন এবং বর্তমান ঠিকানা লিখুন।",
      "Attach the required documents and enter the current address."],
    "s3.docsLegend": ["সংযুক্তি", "Attachments"],
    "s3.u1": ["জন্মপ্রমাণপত্র", "Birth record"],
    "s3.u1h": ["hospital-birth-certificate.pdf", "hospital-birth-certificate.pdf"],
    "s3.u2": ["মায়ের পরিচয়পত্র", "Mother's NID"],
    "s3.u2h": ["mother-nid.jpg", "mother-nid.jpg"],
    "s3.u3": ["বাবার পরিচয়পত্র", "Father's NID"],
    "s3.u3h": ["PDF বা JPG, ২ এমবি পর্যন্ত", "PDF or JPG, up to 2 MB"],
    "s3.u4": ["ঠিকানার প্রমাণ", "Address proof"],
    "s3.u4h": ["ইউটিলিটি বিল বা স্থানীয় সনদ", "Utility bill or local certificate"],
    "s3.attached": ["সংযুক্ত হয়েছে", "Attached"],
    "s3.required": ["প্রয়োজন", "Required"],
    "s3.addrLegend": ["ঠিকানা", "Address"],
    "s3.sameAddr": ["স্থায়ী ঠিকানা বর্তমান ঠিকানার মতো", "Permanent address is the same as the current one"],
    "s3.sameAddrDesc": ["বন্ধ করলে আলাদা স্থায়ী ঠিকানা লিখতে হবে", "Turn off to enter a separate permanent address"],
    "s3.presentAddr": ["বর্তমান ঠিকানা", "Current address"],
    "s3.vPresent": ["বাড়ি ১২, রোড ৩, ধানমন্ডি, ঢাকা — ১২০৯", "House 12, Road 3, Dhanmondi, Dhaka — 1209"],
    "s3.permAddr": ["স্থায়ী ঠিকানা", "Permanent address"],
    "s3.vPerm": ["গ্রাম ওড়াকান্দি, থানাহাট, জিনাইদপুর", "Village Orakandi, Thanahati, Jhenaidah"],
    "s3.helpTitle": ["ছবি বা স্ক্যান কীভাবে তুলবেন", "How to photograph or scan"],
    "s3.helpText": ["কাগজটি সোজা রেখে উপর থেকে ছবি তুলুন। লেখা পরিষ্কার দৃশ্যমান হতে হবে, ছায়া পড়া যাবে না।",
      "Lay the paper flat and shoot from above. The text must be sharp, with no shadow across it."],

    /* ---- Application: step 4 ---- */
    "s4.title": ["যাচাই ও দাখিল", "Review & submit"],
    "s4.desc": ["তথ্যগুলো একবার দেখে নিন। কোনো ভুল থাকলে সংশোধন করে আবার এগিয়ে যান।",
      "Check everything once. If something is wrong, go back and fix it."],
    "rev.title": ["দেওয়া তথ্যের সারসংক্ষেপ", "Summary of what you entered"],
    "rev.k1": ["শিশুর নাম", "Child's name"],
    "rev.k2": ["জন্মের তারিখ", "Date of birth"],
    "rev.k3": ["মা ও বাবা", "Mother & father"],
    "rev.v3": ["সুমাইয়া রহমান · মোঃ হাসান আলী", "Sumaiya Rahman · Md. Hasan Ali"],
    "rev.k4": ["বর্তমান ঠিকানা", "Current address"],
    "rev.k5": ["সংযুক্ত কাগজ", "Attached documents"],
    "rev.v5": ["২ / ৪ সংযুক্ত", "2 of 4 attached"],
    "s4.decl": ["আমি ঘোষণা করছি যে উপরের সব তথ্য আমার জানা সত্য ও সঠিক।",
      "I declare that all of the information above is true and correct to the best of my knowledge."],
    "s4.declDesc": ["মিথ্যা তথ্য দিলে আবেদন বাতিল হতে পারে এবং আইনানুগ ব্যবস্থা নেওয়া হবে।",
      "False information may cancel the application and lead to legal action."],
    "s4.noteTitle": ["দাখিলের পর", "After submission"],
    "s4.noteText": ["আবেদন নম্বর দেওয়া হবে। সেই নম্বর দিয়ে পরে অবস্থা দেখা যাবে — রসিদ সংরক্ষণ করে রাখুন।",
      "You will receive an application number. Keep the receipt — it is how you check the status later."],

    /* ---- Buttons, summary, help ---- */
    "btn.back": ["পিছনে যান", "Go back"],
    "btn.saveNext": ["সংরক্ষণ করে এগিয়ে যান", "Save and continue"],
    "btn.submit": ["আবেদন দাখিল করুন", "Submit application"],
    "sum.title": ["আবেদনের সারসংক্ষেপ", "Application summary"],
    "sum.stepsLabel": ["ধাপ", "Steps"],
    "sum.stepsValue": ["২ / ৪ সম্পন্ন", "2 of 4 done"],
    "sum.stepsAria": ["দুইটি ধাপ সম্পন্ন হয়েছে", "Two steps completed"],
    "sum.k1": ["সেবা", "Service"],
    "sum.v1": ["জন্ম নিবন্ধন", "Birth registration"],
    "sum.k2": ["শিশু", "Child"],
    "sum.k3": ["জন্মতারিখ", "Date of birth"],
    "sum.k4": ["আবেদনকারী", "Applicant"],
    "sum.docsTitle": ["কাগজপত্র", "Documents"],
    "sum.docsValue": ["২ / ৪ সংযুক্ত", "2 of 4 attached"],
    "sum.docsAria": ["দুটি কাগজ সংযুক্ত হয়েছে", "Two documents attached"],
    "help.title": ["সহায়তা প্রয়োজন?", "Need help?"],
    "help.text": ["আবেদন সম্পর্কে কোনো প্রশ্ন থাকলে হটলাইনে কল করুন।", "Call the hotline with any question about your application."],
    "help.call": ["কল করুন", "Call"],

    /* ---- Confirmation ---- */
    "confirm.title": ["আবেদন দাখিল হয়েছে", "Application submitted"],
    "confirm.text": ["আপনার আবেদনটি গ্রহণ করা হয়েছে। যাচাই শেষ হলে এসএমএস করে জানানো হবে।",
      "Your application has been accepted. You will get an SMS once verification is complete."],
    "confirm.idLabel": ["আবেদন নম্বর", "Application number"],
    "confirm.idValue": ["২০২৬-জন্ম-০১২৮৪৭", "BR-2026-012847"],
    "confirm.print": ["আবেদনের কপি প্রিন্ট করুন", "Print a copy of the application"],
    "confirm.status": ["আবেদনের অবস্থা দেখুন", "View application status"],
    "confirm.home": ["হোমে ফিরে যান", "Back to home"],

    /* ---- Submitted state: next steps ---- */
    "ns.title": ["পরবর্তী ধাপ", "What happens next"],
    "ns.d1": ["এসএমএস-এর জন্য অপেক্ষা করুন", "Wait for the SMS"],
    "ns.n1": ["সাধারণত ৭ কর্মদিবসের মধ্যে জানানো হয়", "Usually within 7 working days"],
    "ns.d2": ["আবেদন নম্বর সংরক্ষণ করুন", "Keep the application number"],
    "ns.n2": ["রসিদ ও এসএমএসে একই নম্বর থাকে", "The receipt and the SMS carry the same number"],
    "ns.d3": ["সনদ ইস্যু হলে নিজেই যাচাই করুন", "Verify the certificate yourself once issued"],
    "ns.n3": ["সনদের ১৭ সংখ্যার নম্বর দিয়ে", "With the 17-digit number printed on it"],

    /* ---- Overlays ---- */
    "ov.close": ["বন্ধ করুন", "Close"],
    "ov.cancel": ["বাতিল", "Cancel"],
    "ov.search": ["খুঁজুন", "Search"],
    "ov.sample": ["নমুনা ফলাফল দেখুন", "Show a sample result"],
    "ov.sampleDesc": ["নমুনা নম্বর বসিয়ে দুই ধরনের ফলাফল যাচাই করা যায়", "Try both result types with the sample number"],
    "ov.status.title": ["আবেদনের অবস্থা দেখুন", "Check application status"],
    "ov.status.lead": ["আবেদনের নম্বর লিখে দেখুন এখন কোন ধাপে আছে।", "Enter the application number to see where it stands."],
    "ov.status.label": ["আবেদনের নম্বর", "Application number"],
    "ov.status.ph": ["২০২৬-জন্ম-০১২৮৪৭", "BR-2026-012847"],
    "ov.status.hint": ["নম্বরটি আবেদনের রসিদে পাওয়া যাবে।", "The number is on the application receipt."],
    "ov.verify.title": ["সনদ যাচাই", "Verify certificate"],
    "ov.verify.lead": ["সনদের ১৭ সংখ্যার নম্বর লিখুন। বাংলা ও ইংরেজি — দুই ধরনের সংখ্যাই চলবে।",
      "Enter the 17-digit certificate number. Bengali and English digits both work."],
    "ov.verify.label": ["সনদনম্বর", "Certificate number"],
    "ov.verify.ph": ["১৯৯০০১২৩৪৫৬৭৮৯০১২", "19900123456789012"],
    "ov.verify.hint": ["নম্বরটি সনদের নিচে ছাপা থাকে।", "The number is printed at the bottom of the certificate."],
    "ov.verify.go": ["যাচাই করুন", "Verify"],
    "ov.err": ["সঠিক নম্বর লিখুন।", "Enter a valid number."],

    /* ---- Lookup results ---- */
    "res.pending": ["পর্যালোচনাধীন", "Under review"],
    "res.issued": ["ইস্যুকৃত", "Issued"],
    "res.verified": ["যাচাই সম্পন্ন", "Verification complete"],
    "res.notFound": ["নম্বরটি পাওয়া যায়নি", "Number not found"],
    "res.notFoundText": ["এই নম্বরে কোনো তথ্য পাওয়া যায়নি। নম্বরটি আরেকবার দেখে নিন — অক্ষর বা যতিচিহ্ন এলোমেলো হলে ভুল হতে পারে।",
      "Nothing came back for that number. Check it once more — a stray character or symbol is the usual cause."],
    "res.invalid": ["১৭ সংখ্যার নম্বর লিখুন", "Enter a 17-digit number"],
    "res.kName": ["নাম", "Name"],
    "res.kDob": ["জন্মতারিখ", "Date of birth"],
    "res.kIssued": ["ইস্যুকরণ তারিখ", "Date of issue"],
    "res.kApp": ["আবেদন নম্বর", "Application number"],
    "res.kStage": ["বর্তমান ধাপ", "Current step"],
    "res.kSubmitted": ["দাখিলের তারিখ", "Submitted on"],
    "res.vStage": ["কাগজপত্র যাচাই", "Document check"],
    "res.vPending": ["আপনার আবেদনটি যাচাই করা হচ্ছে। শেষ হলে এসএমএস করে জানানো হবে।",
      "Your application is being verified. You will get an SMS when it is done."],
    "res.vIssued": ["সনদটি সরকারি নিবন্ধনে আছে এবং ইস্যুকৃত হয়েছে।", "The certificate is in the official register and has been issued."],

    /* ---- Service info overlay ---- */
    "svc.timingTitle": ["সময়সীমা", "Time limit"],
    "svc.docsTitle": ["প্রয়োজনীয় কাগজপত্র", "Required documents"],
    "svc.cta": ["আবেদন করুন", "Apply now"],
    "svc.death.title": ["মৃত্যু নিবন্ধন", "Death registration"],
    "svc.death.lead": ["মৃত্যুর তারিখ থেকে ১ বছরের মধ্যে নিবন্ধন করা যায়।", "A death can be registered within one year."],
    "svc.death.timing": ["মৃত্যুর ১ বছরের মধ্যে আবেদন করুন, নাহলে উপজেলা কর্মকর্তার অনুমোদন লাগবে।",
      "Apply within one year of death; afterwards the upazila officer's approval is required."],
    "svc.death.d1": ["হাসপাতাল বা চিকিৎসকের মৃত্যুপ্রমাণপত্র", "Death certificate from the hospital or doctor"],
    "svc.death.d2": ["মৃতের জাতীয় পরিচয়পত্রের কপি", "Copy of the deceased's NID"],
    "svc.death.d3": ["আবেদনকারীর পরিচয়পত্র ও সম্পর্কের প্রমাণ", "Applicant's NID and proof of relationship"],
    "svc.correction.title": ["সংশোধন", "Correction"],
    "svc.correction.lead": ["সনদের ভুল তথ্য মূল কাগজপত্র দিয়ে ঠিক করা যায়।", "Errors on a certificate can be fixed with the original documents."],
    "svc.correction.timing": ["আবেদনের ১০ কর্মদিবসের মধ্যে সংশোধিত সনদ দেওয়া হয়।", "The corrected certificate is issued within 10 working days."],
    "svc.correction.d1": ["সনদের মূল কপি", "Original certificate"],
    "svc.correction.d2": ["সঠিক তথ্যের প্রমাণ কাগজ", "Document proving the correct detail"],
    "svc.correction.d3": ["আবেদনকারীর পরিচয়পত্র", "Applicant's NID"],
    "svc.reprint.title": ["পুনঃমুদ্রণ", "Reprint"],
    "svc.reprint.lead": ["হারানো বা নষ্ট সনদের অনুলিপি অনলাইনেই পাওয়া যায়।", "A lost or damaged certificate can be copied online."],
    "svc.reprint.timing": ["আবেদনের ৩ কর্মদিবসের মধ্যে ডাউনলোড লিংক পাওয়া যাবে।", "The download link arrives within 3 working days."],
    "svc.reprint.d1": ["পুরোনো নিবন্ধন নম্বর", "Old registration number"],
    "svc.reprint.d2": ["আবেদনকারীর পরিচয়পত্র", "Applicant's NID"],
    "svc.reprint.d3": ["হারানোর তথ্য (প্রযোজ্য ক্ষেত্রে)", "Loss report detail (if applicable)"],

    "page.home": ["জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা — হোম", "Birth & Death Registration Information System — Home"],
    "page.homeMobile": ["জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা — হোম (মোবাইল)", "Birth & Death Registration Information System — Home (mobile)"],
    "page.apply": ["জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা — জন্ম নিবন্ধন আবেদন", "Birth & Death Registration Information System — Birth registration application"],
    "page.applyMobile": ["জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা — জন্ম নিবন্ধন আবেদন (মোবাইল)", "Birth & Death Registration Information System — Birth registration application (mobile)"],
    "page.submitted": ["জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা — আবেদন দাখিল", "Birth & Death Registration Information System — Application submitted"],
    "page.englishHome": ["জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা — হোম (ইংরেজি)", "Birth & Death Registration Information System — Home (English)"]
  };

  /* ---------- helpers ---------- */
  var html = document.documentElement;
  var lang = html.lang === 'en' ? 'en' : 'bn';
  var SAMPLE_CERT = '19900123456789012';
  var CHECK_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 13 4 4 10-10"/></svg>';

  function t(key) {
    var entry = I18N[key];
    if (!entry) {
      console.warn('[bdris] missing i18n key: ' + key);
      return '';
    }
    return entry[lang === 'en' ? 1 : 0];
  }

  function toBnDigits(str) {
    return String(str).replace(/[0-9]/g, function (d) { return '০১২৩৪৫৬৭৮৯'.charAt(+d); });
  }

  function toEnDigits(str) {
    return String(str).replace(/[০-৯]/g, function (d) { return String('০১২৩৪৫৬৭৮৯'.indexOf(d)); });
  }

  function esc(str) {
    return String(str).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function store(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* private mode / file:// */ }
  }

  function load(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }

  function announce(message) {
    var live = document.getElementById('live-region');
    if (!live) return;
    live.textContent = '';
    window.setTimeout(function () { live.textContent = message; }, 30);
  }

  /* ---------- language ---------- */
  function setKey(key, bnValue, enValue) {
    I18N[key] = [bnValue, enValue];
    var nodes = document.querySelectorAll('[data-i18n="' + key + '"]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(key);
  }

  function applyText(el, value) {
    var req = el.querySelector('.field__req');
    if (req) {
      for (var i = 0; i < el.childNodes.length; i++) {
        var node = el.childNodes[i];
        if (node.nodeType === 3 && node.textContent.replace(/\s/g, '')) {
          node.textContent = value + ' ';
          return;
        }
      }
    }
    el.textContent = value;
  }

  function applyLang() {
    var i, el, value;
    html.lang = lang;

    var texts = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < texts.length; i++) {
      value = t(texts[i].getAttribute('data-i18n'));
      if (value) applyText(texts[i], value);
    }

    var placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    for (i = 0; i < placeholders.length; i++) {
      value = t(placeholders[i].getAttribute('data-i18n-placeholder'));
      if (value) placeholders[i].setAttribute('placeholder', value);
    }

    var labels = document.querySelectorAll('[data-i18n-aria]');
    for (i = 0; i < labels.length; i++) {
      value = t(labels[i].getAttribute('data-i18n-aria'));
      if (value) labels[i].setAttribute('aria-label', value);
    }

    var titles = document.querySelectorAll('[data-i18n-title]');
    for (i = 0; i < titles.length; i++) {
      value = t(titles[i].getAttribute('data-i18n-title'));
      if (value) titles[i].setAttribute('title', value);
    }

    var values = document.querySelectorAll('[data-i18n-value]');
    for (i = 0; i < values.length; i++) {
      value = t(values[i].getAttribute('data-i18n-value'));
      if (value) values[i].value = value;
    }

    var toggles = document.querySelectorAll('[data-lang]');
    for (i = 0; i < toggles.length; i++) {
      var active = toggles[i].getAttribute('data-lang') === lang;
      toggles[i].classList.toggle('is-active', active);
      toggles[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    syncDynamic();
    store('bdris.lang', lang);
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next === 'en' ? 'en' : 'bn';
    applyLang();
    // generated results are not keyed — clear them so they don't keep the old language
    var results = document.querySelectorAll('#verify-result, #status-result');
    for (var i = 0; i < results.length; i++) results[i].innerHTML = '';
    announce(t('lang.changed'));
  }

  /* ---------- dynamic counters ---------- */
  var appState = { step: 3, submitted: false };

  function attachedCount() {
    return document.querySelectorAll('.upload.is-attached').length;
  }

  function syncDynamic() {
    var i;
    var stepsDone = appState.submitted ? 4 : Math.max(0, appState.step - 1);
    var docs = attachedCount();

    setKey('f3.stepMeta', 'ধাপ ' + toBnDigits(appState.step) + ' / ৪', 'Step ' + appState.step + ' / 4');
    setKey('sum.stepsValue', toBnDigits(stepsDone) + ' / ৪ সম্পন্ন', stepsDone + ' of 4 done');
    setKey('sum.stepsAria', toBnDigits(stepsDone) + 'টি ধাপ সম্পন্ন হয়েছে', stepsDone + ' of 4 steps completed');
    setKey('sum.docsValue', toBnDigits(docs) + ' / ৪ সংযুক্ত', docs + ' of 4 attached');
    setKey('sum.docsAria', toBnDigits(docs) + 'টি কাগজ সংযুক্ত হয়েছে', docs + ' of 4 documents attached');
    setKey('rev.v5', toBnDigits(docs) + ' / ৪ সংযুক্ত', docs + ' of 4 attached');

    var bars = document.querySelectorAll('.app-summary .progress__bar');
    if (bars[0]) bars[0].style.width = (stepsDone / 4 * 100) + '%';
    if (bars[1]) bars[1].style.width = (docs / 4 * 100) + '%';

    var steps = document.querySelectorAll('#stepper .step');
    for (i = 0; i < steps.length; i++) {
      var index = parseInt(steps[i].getAttribute('data-step'), 10);
      var complete = appState.submitted || index < appState.step;
      var active = !appState.submitted && index === appState.step;
      steps[i].classList.toggle('is-complete', complete);
      steps[i].classList.toggle('is-active', active);
      if (active) steps[i].setAttribute('aria-current', 'step');
      else steps[i].removeAttribute('aria-current');
    }
  }

  /* ---------- layers: overlays + drawer (focus trap, Esc) ---------- */
  var openLayer = null;
  var layerOpener = null;

  function focusables(root) {
    return root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
  }

  function openLayerEl(el) {
    if (!el) return;
    if (openLayer && openLayer !== el) openLayer.hidden = true;
    layerOpener = document.activeElement;
    el.hidden = false;
    openLayer = el;
    var first = focusables(el);
    if (first.length) first[0].focus();
    document.addEventListener('keydown', onLayerKey, true);
  }

  function closeLayer() {
    if (!openLayer) return;
    openLayer.hidden = true;
    openLayer = null;
    document.removeEventListener('keydown', onLayerKey, true);
    if (layerOpener && layerOpener.focus) layerOpener.focus();
    layerOpener = null;
  }

  function onLayerKey(event) {
    if (!openLayer) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeLayer();
      return;
    }
    if (event.key !== 'Tab') return;
    var list = focusables(openLayer);
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    if (!openLayer.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- lookup results ---------- */
  function resultBlock(kind, labelKey, textKey, rows) {
    var icon = kind === 'done'
      ? '<path d="m5 13 4 4 10-10"/>'
      : kind === 'progress'
        ? '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'
        : '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.01"/>';
    var html = '<div class="result result--' + kind + '">' +
      '<div class="result__status">' +
      '<span class="result__icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false">' + icon + '</svg></span>' +
      '<span class="result__label">' + esc(t(labelKey)) + '</span>' +
      '</div>' +
      '<p class="callout__text">' + esc(t(textKey)) + '</p>' +
      '<div class="result__list">';
    for (var i = 0; i < rows.length; i++) {
      html += '<div class="result__row"><span class="result__key">' + esc(t(rows[i][0])) +
        '</span><span class="result__value">' + rows[i][1] + '</span></div>';
    }
    return html + '</div></div>';
  }

  function fieldError(input, message) {
    var field = input.closest('.field') || input.parentNode;
    field.classList.add('is-error');
    var box = field.querySelector('.field__error');
    if (!box) {
      box = document.createElement('p');
      box.className = 'field__error';
      box.id = input.id + '-error';
      field.appendChild(box);
    }
    box.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.01"/></svg><span></span>';
    box.querySelector('span').textContent = message;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', box.id);
    announce(message);
  }

  function clearFieldError(input) {
    var field = input.closest('.field') || input.parentNode;
    field.classList.remove('is-error');
    var box = field.querySelector('.field__error');
    if (box) box.parentNode.removeChild(box);
    input.removeAttribute('aria-invalid');
  }

  /* ---------- navigation: menu, tabs, stepper ---------- */
  function setMenuLabel(button, key) {
    // icon-only button: the name lives in aria-label, never in textContent (SVG child)
    button.setAttribute('data-i18n-aria', key);
    button.setAttribute('aria-label', t(key));
  }

  function toggleMenu(button) {
    var menu = document.getElementById('mobile-menu');
    if (!menu) return;
    var willOpen = menu.hidden;
    menu.hidden = !willOpen;
    button.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    setMenuLabel(button, willOpen ? 'menu.close' : 'menu.toggle');
  }

  function closeMenu() {
    var menu = document.getElementById('mobile-menu');
    var button = document.querySelector('[data-action="toggle-menu"]');
    if (menu && !menu.hidden) {
      menu.hidden = true;
      if (button) {
        button.setAttribute('aria-expanded', 'false');
        setMenuLabel(button, 'menu.toggle');
      }
    }
  }

  /* ---------- helpline widget ---------- */
  function toggleHelpline(button) {
    var panel = document.getElementById('helpline-panel');
    if (!panel) return;
    var willOpen = panel.hidden;
    panel.hidden = !willOpen;
    button.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  function closeHelpline() {
    var panel = document.getElementById('helpline-panel');
    var button = document.querySelector('[data-action="toggle-helpline"]');
    if (panel && !panel.hidden) {
      panel.hidden = true;
      if (button) button.setAttribute('aria-expanded', 'false');
    }
  }

  function selectTab(tab) {
    var tabs = document.querySelectorAll('[role="tab"]');
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i] === tab;
      tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
      tabs[i].setAttribute('tabindex', on ? '0' : '-1');
      var panel = document.getElementById(tabs[i].getAttribute('aria-controls'));
      if (panel) {
        panel.classList.toggle('is-active', on);
        panel.hidden = !on;
      }
    }
    tab.focus();
  }

  function goToStep(number) {
    if (appState.submitted) return;
    number = Math.max(1, Math.min(4, number));
    if (number === appState.step) return;
    appState.step = number;

    var panels = document.querySelectorAll('[data-step-panel]');
    for (var i = 0; i < panels.length; i++) {
      panels[i].classList.toggle('is-active',
        parseInt(panels[i].getAttribute('data-step-panel'), 10) === number);
    }

    syncDynamic();
    var stepper = document.getElementById('stepper');
    if (stepper && stepper.scrollIntoView) stepper.scrollIntoView({ block: 'center' });
    announce(t('step.changed') + ' — ' + t('step.' + number));
  }

  function submitApplication() {
    if (appState.step < 4) {
      goToStep(4);
      return;
    }
    if (appState.submitted) return;
    appState.submitted = true;

    var panels = document.querySelectorAll('[data-step-panel]');
    for (var i = 0; i < panels.length; i++) panels[i].classList.remove('is-active');

    var confirmPanel = document.getElementById('confirm-panel');
    if (confirmPanel) {
      confirmPanel.classList.add('is-active');
      if (confirmPanel.scrollIntoView) confirmPanel.scrollIntoView({ block: 'center' });
    }

    var bar = document.querySelector('.action-bar');
    if (bar) bar.hidden = true;

    syncDynamic();
    announce(t('confirm.title') + ' — ' + t('confirm.idLabel') + ': ' + t('confirm.idValue'));
  }

  /* ---------- service info overlay ---------- */
  function setService(key) {
    var parts = { 'service-title': 'title', 'service-lead': 'lead', 'service-timing-text': 'timing' };
    var id;
    for (id in parts) {
      var el = document.getElementById(id);
      if (el) el.setAttribute('data-i18n', 'svc.' + key + '.' + parts[id]);
    }
    var docs = document.querySelectorAll('#service-docs [data-i18n]');
    for (var i = 0; i < docs.length; i++) {
      docs[i].setAttribute('data-i18n', 'svc.' + key + '.d' + (i + 1));
    }
    applyLang();
  }

  /* ---------- upload slots ---------- */
  function toggleUpload(button) {
    var on = !button.classList.contains('is-attached');
    button.classList.toggle('is-attached', on);
    button.setAttribute('aria-pressed', on ? 'true' : 'false');

    var box = button.querySelector('.upload__state');
    if (box) {
      if (on) {
        box.removeAttribute('data-i18n');
        box.className = 'upload__state pill pill--done';
        box.innerHTML = CHECK_SVG + '<span data-i18n="s3.attached"></span>';
      } else {
        box.className = 'upload__state pill pill--meta';
        box.innerHTML = '';
        box.setAttribute('data-i18n', 's3.required');
      }
    }

    applyLang();
    announce(on ? t('s3.attached') : t('s3.required'));
  }

  /* ---------- accessibility settings ---------- */
  var SETTING_ATTRS = {
    contrast: 'data-theme',
    'text-scale': 'data-text-scale',
    motion: 'data-motion',
    focus: 'data-focus'
  };
  var SETTING_DEFAULTS = { contrast: 'normal', 'text-scale': '100', motion: 'full', focus: 'normal' };

  function applySetting(name, value, persist) {
    var attribute = SETTING_ATTRS[name];
    if (!attribute) return;
    if (value === SETTING_DEFAULTS[name]) html.removeAttribute(attribute);
    else html.setAttribute(attribute, value);

    var buttons = document.querySelectorAll('[data-setting="' + name + '"]');
    for (var i = 0; i < buttons.length; i++) {
      var option = buttons[i].getAttribute('data-value');
      // a button without data-value is a toggle: pressed while the setting is off its default
      buttons[i].setAttribute('aria-pressed',
        (option === null ? value !== SETTING_DEFAULTS[name] : option === value) ? 'true' : 'false');
    }
    if (persist !== false) store('bdris.' + name, value);
  }

  function loadSettings() {
    for (var name in SETTING_ATTRS) {
      var saved = load('bdris.' + name);
      if (saved) applySetting(name, saved, false);
    }
  }

  /* ---------- lookups ---------- */
  function runVerify() {
    var input = document.getElementById('verify-number');
    if (!input) return;
    var digits = toEnDigits(input.value).replace(/[^0-9]/g, '');
    var out = document.getElementById('verify-result');
    if (digits.length !== 17) {
      if (out) out.innerHTML = '';
      fieldError(input, t('res.invalid'));
      return;
    }
    clearFieldError(input);
    var display = lang === 'bn' ? toBnDigits(digits) : digits;
    if (out) {
      out.innerHTML = resultBlock('done', 'res.verified', 'res.vIssued', [
        ['ov.verify.label', esc(display)],
        ['res.kName', esc(t('s2.v1'))],
        ['res.kDob', esc(t('s2.v4'))],
        ['res.kIssued', esc(t('n1.date'))]
      ]);
    }
    announce(t('res.verified'));
  }

  function runStatus() {
    var input = document.getElementById('status-number');
    var sample = document.getElementById('status-sample');
    var out = document.getElementById('status-result');
    if (!input || !out) return;
    var raw = input.value.replace(/^\s+|\s+$/g, '');

    if (sample && sample.checked) {
      clearFieldError(input);
      out.innerHTML = resultBlock('progress', 'res.pending', 'res.vPending', [
        ['res.kApp', esc(raw || t('ov.status.ph'))],
        ['res.kStage', esc(t('res.vStage'))],
        ['res.kSubmitted', esc(t('n1.date'))]
      ]);
      announce(t('res.pending'));
      return;
    }

    if (!raw) {
      out.innerHTML = '';
      fieldError(input, t('ov.err'));
      return;
    }
    clearFieldError(input);

    var isSample = raw === '২০২৬-জন্ম-০১২৮৪৭' || raw.toUpperCase() === 'BR-2026-012847';
    if (isSample) {
      out.innerHTML = resultBlock('done', 'res.issued', 'res.vIssued', [
        ['res.kApp', esc(t('confirm.idValue'))],
        ['res.kStage', esc(t('res.vStage'))],
        ['res.kIssued', esc(t('n1.date'))]
      ]);
      announce(t('res.issued'));
    } else {
      out.innerHTML = resultBlock('error', 'res.notFound', 'res.notFoundText', [
        ['ov.status.label', esc(raw)]
      ]);
      announce(t('res.notFound'));
    }
  }

  function runLookup() {
    var form = document.querySelector('form[data-action="lookup"]');
    if (!form) return;
    var input = form.querySelector('input');
    if (!input) return;
    var digits = toEnDigits(input.value).replace(/[^0-9]/g, '');
    var wrap = form;
    var box = wrap.querySelector('.field__error');

    if (digits.length !== 17) {
      if (!box) {
        box = document.createElement('p');
        box.className = 'field__error';
        box.id = 'hero-lookup-error';
        wrap.appendChild(box);
      }
      box.innerHTML = '';
      box.textContent = t('lookup.err');
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', box.id);
      announce(t('lookup.err'));
      return;
    }

    if (box) box.parentNode.removeChild(box);
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');

    var target = document.getElementById('verify-number');
    if (target) target.value = lang === 'bn' ? toBnDigits(digits) : digits;
    openLayerEl(document.getElementById('overlay-verify'));
    runVerify();
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target.closest) return;

    if (!target.closest('.helpline')) closeHelpline();

    var langButton = target.closest('[data-lang]');
    if (langButton) { setLang(langButton.getAttribute('data-lang')); return; }

    var tab = target.closest('[role="tab"]');
    if (tab) { selectTab(tab); return; }

    var step = target.closest('#stepper .step');
    if (step) { goToStep(parseInt(step.getAttribute('data-step'), 10)); return; }

    var upload = target.closest('[data-upload]');
    if (upload) { toggleUpload(upload); return; }

    var setting = target.closest('[data-setting]');
    if (setting) {
      var settingName = setting.getAttribute('data-setting');
      var settingValue = setting.getAttribute('data-value');
      if (settingValue === null) {
        // toggle button: flip between the default and data-value-on
        var current = html.getAttribute(SETTING_ATTRS[settingName]) || SETTING_DEFAULTS[settingName];
        settingValue = current === SETTING_DEFAULTS[settingName]
          ? setting.getAttribute('data-value-on')
          : SETTING_DEFAULTS[settingName];
      }
      if (settingValue) applySetting(settingName, settingValue);
      return;
    }

    var actionEl = target.closest('[data-action]');
    if (!actionEl) return;

    switch (actionEl.getAttribute('data-action')) {
      case 'toggle-menu':
        toggleMenu(actionEl);
        break;
      case 'toggle-helpline':
        toggleHelpline(actionEl);
        break;
      case 'open-status':
        closeMenu();
        openLayerEl(document.getElementById('overlay-status'));
        break;
      case 'open-verify':
        closeMenu();
        openLayerEl(document.getElementById('overlay-verify'));
        break;
      case 'open-service':
        closeMenu();
        setService(actionEl.getAttribute('data-service') || 'death');
        openLayerEl(document.getElementById('overlay-service'));
        break;
      case 'close-overlay':
        closeLayer();
        break;
      case 'back':
        goToStep(appState.step - 1);
        break;
      case 'next':
        goToStep(appState.step + 1);
        break;
      case 'submit':
        submitApplication();
        break;
      case 'print':
        window.print();
        break;
    }
  });

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (form.id === 'verify-form') {
      event.preventDefault();
      runVerify();
    } else if (form.id === 'status-form') {
      event.preventDefault();
      runStatus();
    } else if (form.getAttribute('data-action') === 'lookup') {
      event.preventDefault();
      runLookup();
    }
  });

  document.addEventListener('change', function (event) {
    if (event.target.id === 'same-address') {
      var permanent = document.getElementById('permanent-field');
      if (permanent) permanent.hidden = event.target.checked;
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    var panel = document.getElementById('helpline-panel');
    if (!panel || panel.hidden) return;
    closeHelpline();
    var button = document.querySelector('[data-action="toggle-helpline"]');
    if (button) button.focus();
  });

  document.addEventListener('keydown', function (event) {
    var target = event.target;
    if (!target.closest) return;
    var tab = target.closest('[role="tab"]');
    if (!tab) return;
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
    var index = tabs.indexOf(tab);
    var next = null;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    selectTab(tabs[next]);
  });

  /* ---------- boot ---------- */
  function boot() {
    var locked = html.getAttribute('data-lang-lock');
    if (locked === 'en' || locked === 'bn') {
      lang = locked;
    } else {
      var saved = load('bdris.lang');
      if (saved === 'en' || saved === 'bn') lang = saved;
      else if (html.getAttribute('lang') === 'en') lang = 'en';
    }

    loadSettings();
    applyLang();

    /* Sticky bar is a runtime enhancement: the captured frame keeps it
       in-flow (Figma Auto Layout), and only the 390 target gets sticky. */
    var bar = document.querySelector('.action-bar');
    if (bar && window.matchMedia('(max-width: 599px)').matches) {
      bar.classList.add('is-sticky');
    }

    var service = null;
    if (window.location.search) {
      var match = window.location.search.match(/[?&]service=([a-z]+)/);
      if (match) service = match[1];
    }
    if (service === 'death' || service === 'correction' || service === 'reprint') {
      setService(service);
      openLayerEl(document.getElementById('overlay-service'));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
