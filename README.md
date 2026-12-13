# BDRIS — জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা

a2i UI Design Challenge-এর জন্য তৈরি সম্পূর্ণ স্থির ওয়েবসাইট: চারটি মূল ফ্রেম, দ্বিভাষিক (বাংলা ডিফল্ট, EN টগল), বিনা বিল্ড-স্টেপে — শুধু HTML + CSS + ভ্যানিলা JS।

A static, bilingual (Bangla default, English toggle) site for the a2i UI Design Challenge: four core frames, plain HTML/CSS/vanilla JS, no build step.

## চালানো · Run

```bash
cd a2i
python3 -m http.server 8000
# → http://localhost:8000/
```

যেকোনো স্ট্যাটিক সার্ভার চলবে (VS Code Live Server, `npx serve`, GitHub Pages)। `file://` দিয়েও খোলা যায়, তবে ফন্ট ও localStorage ভালো কাজ করতে সার্ভারই ভালো।

## ফাইল গঠন · Structure

```
index.html                      লঞ্চার — সব পাতার তালিকা
favicon.svg
bd-logo-bengali.png             সরকারি লোগো (বাংলা) — ব্র্যান্ড মার্ক, ফুটার
bd-logo-english.png             সরকারি লোগো (ইংরেজি) — home-english পাতায়
css/tokens.css                  ডিজাইন টোকেন (রঙ, টাইপ, স্পেসিং, ছায়া, মোশন)
css/base.css                    রিসেট, টাইপোগ্রাফি, ফোকাস, ইউটিলিটি
css/components.css              বাটন, কার্ড, টাইল, ফর্ম, ধাপ-সূচি, আপলোড, ট্যাব…
css/layout.css                  ফ্রেম, হেডার, হিরো, সেকশন, ফুটার, ওভারলে, সাইডবার
js/app.js                       দ্বিভাষিক অভিধান (I18N) + সব ইন্টার‍্যাকশন
frames/1-home-desktop.html      ফ্রেম ১ — হোম, ১৪৪০px
frames/2-home-mobile.html       ফ্রেম ২ — হোম, ৩৯০px
frames/3-birth-service-desktop.html   ফ্রেম ৩ — জন্ম আবেদন, ১৪৪০px
frames/4-birth-service-mobile.html    ফ্রেম ৪ — জন্ম আবেদন, ৩৯০px
components/components.html      কম্পোনেন্ট শিট (রঙ, টাইপ, সব উপাদান)
states/home-english.html        হোমের ইংরেজি অবস্থা (lang="en")
states/birth-submitted.html     আবেদন দাখিলের পরের স্ক্রিন
PRODUCT.md, DESIGN_NOTES.md     পণ্য ও ডিজাইন নথি
```

## ফ্রেম তালিকা · Frame table (Figma import-এর জন্য)

| # | ফাইল | প্রস্থ | `data-frame` | খুলুন |
|---|------|--------|--------------|--------|
| ১ | `frames/1-home-desktop.html` | 1440px | `1-home-desktop` | `/frames/1-home-desktop.html` |
| ২ | `frames/2-home-mobile.html` | 390px | `2-home-mobile` | `/frames/2-home-mobile.html` |
| ৩ | `frames/3-birth-service-desktop.html` | 1440px | `3-birth-service-desktop` | `/frames/3-birth-service-desktop.html` |
| ৪ | `frames/4-birth-service-mobile.html` | 390px | `4-birth-service-mobile` | `/frames/4-birth-service-mobile.html` |

হেল্পার পাতা: `/components/components.html`, `/states/home-english.html`, `/states/birth-submitted.html`।

## Figma-য় আমদানি · Figma import

1. লোকাল সার্ভার চালু রাখুন এবং উপরের টেবিলের যেকোনো ফ্রেম URL খুলুন (১৪৪০px ট্যাবে, ডেস্কটপ; ৩৯০px-এ মোবাইল ভিউ)।
2. Figma-তে **html.to.design** প্লাগইন ব্যবহার করে URL পেস্ট করুন — ফ্রেমটি লেয়ার ট্রি সহ আসবে। প্রতিটি ফ্রেমের জন্য আলাদাভাবে করুন।
3. লেয়ার নাম ইতিমধ্যে বসানো: প্রতিটি উপাদানে `data-frame` / `data-section` / `data-component` অ্যাট্রিবিউট আছে, তাই Figma-তে `Tile/BirthRegistration`, `Overlay/VerifyCertificate`-এর মতো নাম পাবেন।
4. **টোকেন → Figma Variables**: `css/tokens.css`-এর প্রতিটি `--name` একটি Variable হিসেবে ইমপোর্ট করুন (Color, Number/Dimension, String/Typography গ্রুপ)। সবুজ `--green-700: #006A4E` = প্রাথমিক, `--red-600: #F42A41` = অ্যাকসেন্ট, `--amber-700: #B45309` = সতর্কতা।
5. ফন্ট: **Noto Sans Bengali** (বাংলা) ও **Inter** (ল্যাটিন/সংখ্যা), Google Fonts থেকে।
6. Auto Layout: সব লেআউট flex/grid — ঘরগুলো Figma-তে Auto Layout হিসেবেই আসবে; শুধু ছোট ব্যাজ ও কোণার অলঙ্কারে অবস্থান নির্দিষ্ট।

## PDF রপ্তানি · PDF export

যেকোনো ফ্রেম ব্রাউজারে খুলে **Print → Save as PDF** (Destination: *Save as PDF*, Layout: *Portrait*, Background graphics: *on*)। প্রতিটি ফ্রেম ঠিক তার প্রস্থে ছাপা হয় (১৪৪০/৩৯০px ফ্রেম `@page` অনুযায়ী সাজে)। পাতার ভেতরে কোনো স্টিকি বা ওভারলে ডিফল্ট অবস্থায় লুকানো, তাই PDF পরিষ্কার থাকে।

## ইন্টার‍্যাকশন · What works

- **ভাষা**: `বাংলা | EN` টগল — সব লেখা, প্লেসহোল্ডার, aria-লেবেল ও সংখ্যা বাংলা/ইংরেজি অঙ্কে বদলায়; পছন্দ `localStorage`-এ থাকে (নিরাপদ try/catch)।
- **ধাপ-সূচি**: ৪ ধাপ ক্লিক করে যাওয়া যায়, সক্রিয় ধাপে `aria-current="step"`, সম্পন্ন ধাপে টিক।
- **সংযুক্তি**: আপলোড স্লট চাপলে `সংযুক্ত হয়েছে ⇄ প্রয়োজন` — সাইডবারের হিসাব ও পর্যালোচনার তালিকা সঙ্গে সঙ্গে আপডেট হয়।
- **ঠিকানা**: সুইচ বন্ধ করলে আলাদা স্থায়ী ঠিকানার ঘর দেখা যায়।
- **দাখিল**: `আবেদন দাখিল করুন` → নিশ্চিতকরণ প্যানেল, আবেদন নম্বর `২০২৬-জন্ম-০১২৮৪৭`, প্রিন্ট বাটন কাজ করে।
- **সনদ যাচাই / আবেদনের অবস্থা**: ওভারলে, ১৭-সংখ্যার যাচাই (বাংলা ও ইংরেজি দুই ধরনের অঙ্কই চলে), Esc দিয়ে বন্ধ + ফোকাস ট্র্যাপ; স্যাম্পল নম্বর টিক থাকলে `অপেক্ষমাণ ↔ ইস্যুকৃত` দুই রকম ফলাফল দেখা যায়।
- **হিরো লুকআপ**: ১৭-সংখ্যা দিলে যাচাই ওভারলে খোলে ও নম্বর বসিয়ে দেয়।
- **সেবার টাইল** (মৃত্যু/সংশোধন/পুনঃমুদ্রণ): একটি সাধারণ তথ্য-ওভারলে খোলে — আলাদা পাতা নেই (নিচে "পরিচিত সীমাবদ্ধতা")।
- **হেল্পলাইন উইজেট**: হটলাইন ডান-নিচের উইজেটে — চাপলে ৩৩৩ / ৯৯৯ / ১৬১৫২, Esc বা বাইরে ক্লিক করলে বন্ধ; অ্যাপ্লিকেশন পাতায় স্টিকি নয়, তাই ঘর ঢাকে না।
- **মেনু**: হ্যামবার্গার বোতাম মোবাইল হেডারের ডান পাশে; মেনু সরল তালিকা — প্রতিটি অপশন বক্স (আউটলাইন বাটনের মতো), বাঁ পাশে আইকন (হোম, সেবা, কাগজপত্র, বিজ্ঞপ্তি, ঘড়ি, শিল্ড, প্লাস, গ্লোব, অ্যাক্সেসিবিলিটি), `আবেদন করুন` ভরা বক্স; ভাষা টগল ও অ্যাক্সেসিবিলিটি বোতাম একই বক্সে এক সারিতে (১২৫% লেখায় সেই বক্স মোড়ে না কাটে); ডেস্কটপ হেডারে ভাষা ও অ্যাক্সেসিবিলিটি আলাদা বোতাম।
- **অ্যাক্সেসিবিলিটি ড্রয়ার**: উচ্চ কনট্রাস্ট, লেখা ১০০%/১২৫%, কম গতি, শক্ত ফোকাস রিং — সেটিং `localStorage`-এ থাকে, রিসেট বাটন আছে।
- **কি-বোর্ড**: ট্যাব তীর-কী দিয়ে ঘোরানো যায়, স্কিপ-লিংক, দৃশ্যমান ফোকাস রিং, লাইভ রিজিয়নে ঘটনার ঘোষণা।

## অ্যাক্সেসিবিলিটি · Accessibility

WCAG 2.2 AA লক্ষ্য করে: বডি লেখা ≥১৭px, বাংলা লাইন-হাইট ≥১.৬৫, শিরোনাম ≥১.৩৫, ছোট লেখা ≥১২px, টাচ-টার্গেট ≥৪৪px (মোবাইল প্রাথমিক বাটন ৪৮px), রঙ-নিরপেক্ষ স্ট্যাটাস (আইকন + লেখা সবসময়), সব ইনপুটে স্থায়ী লেবেল। পরীক্ষা: উচ্চ কনট্রাস্ট ও ১২৫% টেক্সট স্কেলে চারটি ফ্রেম ধরে রাখে।

## ধারণা ও সীমাবদ্ধতা · Assumptions & known gaps

- হটলাইন নম্বর **৩৩৩ / ৯৯৯ / ১৬১৫২** ধরে নেওয়া; বিজ্ঞপ্তি ও নমুনা ফলাফল কাল্পনিক (প্রদর্শনের জন্য)।
- নমুনা সনদনম্বর `১৯৯০০১২৩৪৫৬৭৮৯০১২`, আবেদন নম্বর `২০২৬-জন্ম-০১২৮৪৭`।
- মৃত্যু / সংশোধন / পুনঃমুদ্রণ টাইল আলাদা পাতার বদলে একটি **সাধারণ তথ্য-ওভারলে** খোলে (`?service=death|correction|reprint` দিয়েও খোলা যায়)।
- `/states/` পাতাগুলো ফ্রেমের সহায়ক অবস্থা; মূল চার ফ্রেমই চ্যালেঞ্জের ডেলিভারেবল।
- সব নমুনা তথ্য (সনদ/আবেদন নম্বর, বিজ্ঞপ্তি, যাচাইয়ের ফলাফল) কাল্পনিক ডেমো তথ্য; আসল ব্যক্তিগত তথ্য ব্যবহার করা হয়নি। · All sample data is fictional demo data.
- ফি, ৪৫ দিনের সময়সীমা ও কাগজের তালিকা চ্যালেঞ্জ ব্রিফ অনুযায়ী; আনুষ্ঠানিক উৎসের সঙ্গে মিলিয়ে নেওয়া হয়নি। · Fees, the 45-day window, and document lists follow the brief and have not been verified against official sources.
- ফ্রেমগুলো নির্দিষ্ট প্রস্থের (১৪৪০/৩৯০px) — ছোট উইন্ডোতে ডেস্কটপ ফ্রেম স্ক্রল হবে, এটি ইচ্ছাকৃত (Figma ক্যানভাসের মতো)।

## ডেলিভারির আগে চেকলিস্ট · Pre-delivery checklist

- [ ] চার ফ্রেম ১৪৪০px / ৩৯০px-এ অনুভূমিক স্ক্রল ছাড়া খোলে · Four frames open at 1440/390 with no horizontal scroll
- [ ] বাংলা ও ইংরেজি উভয় অবস্থায় কোনো অনুবাদ-কী বাদ নেই · No missing i18n keys in either language
- [ ] উচ্চ কনট্রাস্ট ও ১২৫% লেখায় কিছু কাটা পড়ে না · Nothing clips in high-contrast and 125% text scale
- [ ] শুধু কি-বোর্ডে ধাপ-সূচি, ওভারলে, ড্রয়ার ও ভাষা টগল চলে · Keyboard-only pass works
- [ ] ইনপুটের বর্ডার `--input-border` (≥৩:১) · Input borders use `--input-border` (≥3:1)
- [ ] ডিফল্ট অবস্থায় `fixed`, `backdrop-filter`, `clip-path` নেই; মোবাইল অ্যাকশন বার ইন-ফ্লো · No fixed/backdrop-filter/clip-path in default state; mobile action bar is in-flow
- [ ] সব নমুনা তথ্য কাল্পনিক হিসেবে চিহ্নিত · All sample data labelled as fictional
- [ ] ফি, সময়সীমা ও প্রয়োজনীয় কাগজ কেবল ব্রিফ/সরকারি সূত্র থেকে · Fees, deadlines, and documents only from the brief or official sources
- [ ] ৪-পাতার PDF (ফ্রেম ১→৪) ও ভিউ-অনলি Figma প্রোটোটাইপ লিংক প্রস্তুত · 4-page PDF and view-only Figma prototype link ready

## ডকুমেন্ট · Docs

- `PRODUCT.md` — দর্শক, উদ্দেশ্য, সফলতার মাপকাঠি (impeccable skill-এর প্রোডাক্ট গেট অনুযায়ী)।
- `DESIGN_NOTES.md` — মোটিফ পরিবার, রঙের ব্যবহার, টাইপ স্কেল, কোন পাতায় কোন অলঙ্কার।
- `.impeccable/surfaces/index-html.md` — ডিজাইন দিকনির্দেশনার চুক্তি (কমিটে রাখুন)।
- `AGENTS.md` — এজেন্ট (OpenCode) এর জন্য প্রকল্পের নিয়ম ও graphify নির্দেশনা।
