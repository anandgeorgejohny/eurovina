"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { SITE } from "@/lib/site";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
type Lang = "en" | "hi" | "ur" | "bn" | "si" | "ne" | "tl" | "ar";
type Role = "bot" | "user";
interface Message {
  id: number;
  role: Role;
  text: string;
  ts: string;
}

// ─────────────────────────────────────────────
// Language Config
// ─────────────────────────────────────────────
const LANG_CHIPS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "hi", label: "हिंदी" },
  { code: "ur", label: "اردو" },
  { code: "bn", label: "বাংলা" },
  { code: "si", label: "සිංහල" },
  { code: "ne", label: "नेपाली" },
  { code: "tl", label: "Tagalog" },
  { code: "ar", label: "عربي" },
];

const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  hi: "Hindi",
  ur: "Urdu",
  bn: "Bengali",
  si: "Sinhala",
  ne: "Nepali",
  tl: "Tagalog",
  ar: "Arabic",
};

// ─────────────────────────────────────────────
// Script-based language detection
// ─────────────────────────────────────────────
function detectLang(text: string): Lang {
  if (/[\u0900-\u097F]/.test(text)) return "hi"; // Devanagari → Hindi (also Nepali but default hi)
  if (/[\u0600-\u06FF]/.test(text)) return "ur"; // Arabic script → Urdu (also Arabic)
  if (/[\u0980-\u09FF]/.test(text)) return "bn"; // Bengali
  if (/[\u0D80-\u0DFF]/.test(text)) return "si"; // Sinhala
  return "en";
}

// ─────────────────────────────────────────────
// Rule-based responses (all 8 languages)
// ─────────────────────────────────────────────
type IntentKey =
  | "greeting"
  | "help"
  | "destinations"
  | "apply"
  | "documents"
  | "schengen"
  | "student"
  | "cost"
  | "contact"
  | "fallback";

const RESPONSES: Record<Lang, Record<IntentKey, string>> = {
  en: {
    greeting:
      "👋 Welcome to Eurovian Migration! I'm your AI assistant. I can help you with European work permits, Schengen visas, student admissions, destinations, and how to apply. What would you like to know?",
    help: "I can help you with:\n• European work permit destinations\n• How to apply & documents required\n• Schengen visa guidance\n• Student visas & university admissions\n• Fees & cost estimates\n• Booking a consultation\n\nWhich topic interests you?",
    destinations:
      "🌍 Eurovian serves 21 European corridors:\n\nUnskilled Employer Hubs (10): Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania, Bulgaria, Slovakia, Lithuania\n\nSkilled Worker Hubs (12): Germany, Netherlands, Denmark, Austria, France, Spain, Estonia, Czech Republic, Belgium, Finland, Sweden, Portugal (D3)",
    apply:
      "📋 To apply through Eurovian:\n1. Submit your enquiry via our website\n2. We review your profile & eligibility\n3. Document preparation & dossier assembly\n4. Employer matching (for work permits)\n5. Work permit or visa filing\n6. Embassy appointment guidance\n7. Post-arrival registration support\n\nBook a free consultation to begin!",
    documents:
      "📄 Standard documents required:\n• Valid passport (6+ months validity)\n• UAE residence visa & Emirates ID\n• Educational certificates (attested)\n• Work experience letters\n• Medical certificate\n• Police clearance certificate\n• Bank statements (3-6 months)\n• Passport-size photographs\n\nSpecific requirements vary by country and visa type.",
    schengen:
      "🇪🇺 Schengen Visa covers 29 European countries. Key facts:\n• Type C: Up to 90 days per 180-day period\n• For tourism, business, family visits\n• Apply at the embassy of your main destination\n• We prepare your full dossier including itinerary, insurance, accommodation & financial docs\n\nWant to start your Schengen application?",
    student:
      "🎓 Eurovian assists with European student visas & university admissions:\n• Course shortlisting at accredited universities\n• Application & SOP preparation\n• Blocked account & financial proof guidance\n• Student D-visa filing\n• Pre-departure briefing\n\nCountries: Germany, Netherlands, France, Austria, Czech Republic & more.",
    cost:
      "💰 Our consultation is the first step. Service fees vary based on the visa type, country, and complexity of your case.\n\n📞 For exact pricing, we recommend booking a consultation where our advisors will give you a detailed breakdown based on your specific profile.\n\nBook at eurovianmigration.com/contact",
    contact:
      "📞 Get in touch with Eurovian:\n• Website: eurovianmigration.com\n• Book a consultation: /contact#consultation-form\n• We serve UAE residents from India, Pakistan, Bangladesh, Nepal, Sri Lanka, Philippines & more\n\nOur team responds in writing with clear next steps.",
    fallback:
      "I didn't quite catch that. I can help you with European work permits, Schengen visas, student admissions, destinations, or how to apply. Would you like to speak with one of our advisors directly? Visit /contact#consultation-form to book a session.",
  },
  hi: {
    greeting:
      "👋 Eurovian Migration में आपका स्वागत है! मैं आपका AI सहायक हूँ। मैं आपको यूरोपीय वर्क परमिट, शेंगेन वीज़ा, छात्र प्रवेश, और आवेदन प्रक्रिया में मदद कर सकता हूँ। आप क्या जानना चाहते हैं?",
    help: "मैं इन विषयों में सहायता कर सकता हूँ:\n• यूरोपीय वर्क परमिट\n• आवेदन कैसे करें और आवश्यक दस्तावेज़\n• शेंगेन वीज़ा मार्गदर्शन\n• छात्र वीज़ा और विश्वविद्यालय प्रवेश\n• शुल्क अनुमान\n• परामर्श बुकिंग\n\nकौन सा विषय आपकी रुचि है?",
    destinations:
      "🌍 Eurovian 21 यूरोपीय मार्गों पर सेवा देता है:\n\nअकुशल नियोक्ता हब (10): माल्टा, पुर्तगाल, पोलैंड, हंगरी, सर्बिया, क्रोएशिया, रोमानिया, बुल्गारिया, स्लोवाकिया, लिथुआनिया\n\nकुशल वर्कर हब (12): जर्मनी, नीदरलैंड, डेनमार्क, ऑस्ट्रिया, फ्रांस, स्पेन, एस्टोनिया, चेक गणराज्य, बेल्जियम, फ़िनलैंड, स्वीडन, पुर्तगाल",
    apply:
      "📋 Eurovian के माध्यम से आवेदन करने के चरण:\n1. अपनी पूछताछ वेबसाइट पर जमा करें\n2. हम आपकी योग्यता की समीक्षा करते हैं\n3. दस्तावेज़ तैयारी\n4. नियोक्ता मिलान\n5. वर्क परमिट या वीज़ा फाइलिंग\n6. दूतावास नियुक्ति मार्गदर्शन\n7. पहुंचने के बाद सहायता\n\nआज ही निःशुल्क परामर्श बुक करें!",
    documents:
      "📄 आवश्यक मानक दस्तावेज़:\n• वैध पासपोर्ट (6+ महीने)\n• UAE निवास वीज़ा और एमिरेट्स ID\n• शैक्षिक प्रमाण पत्र (अनुप्रमाणित)\n• कार्य अनुभव पत्र\n• चिकित्सा प्रमाण पत्र\n• पुलिस क्लियरेंस प्रमाण पत्र\n• बैंक स्टेटमेंट (3-6 महीने)\n• पासपोर्ट आकार की तस्वीरें",
    schengen:
      "🇪🇺 शेंगेन वीज़ा 29 यूरोपीय देशों को कवर करता है।\n• टाइप C: 180-दिन की अवधि में 90 दिन तक\n• पर्यटन, व्यापार, परिवार की यात्रा के लिए\n• अपने मुख्य गंतव्य देश के दूतावास में आवेदन करें\n• हम पूरा दस्तावेज़ तैयार करते हैं",
    student:
      "🎓 Eurovian यूरोपीय छात्र वीज़ा और विश्वविद्यालय प्रवेश में सहायता करता है:\n• कोर्स चयन\n• SOP और आवेदन तैयारी\n• वित्तीय प्रमाण मार्गदर्शन\n• छात्र D-वीज़ा फाइलिंग\n\nदेश: जर्मनी, नीदरलैंड, फ्रांस, ऑस्ट्रिया और अधिक।",
    cost:
      "💰 शुल्क वीज़ा प्रकार और देश के अनुसार अलग-अलग होती है। सटीक जानकारी के लिए कृपया हमारे सलाहकार से परामर्श बुक करें।\n\neuropvianmigration.com/contact पर जाएं।",
    contact:
      "📞 Eurovian से संपर्क करें:\n• वेबसाइट: eurovianmigration.com\n• परामर्श बुक करें: /contact#consultation-form\n• हम भारत, पाकिस्तान, बांग्लादेश, नेपाल, श्रीलंका और फिलीपींस के UAE निवासियों की सेवा करते हैं।",
    fallback:
      "मैं आपकी बात पूरी तरह नहीं समझ पाया। कृपया यूरोपीय वर्क परमिट, शेंगेन वीज़ा, छात्र प्रवेश या परामर्श बुकिंग के बारे में पूछें। आप /contact पर जाकर हमारे सलाहकार से भी बात कर सकते हैं।",
  },
  ur: {
    greeting:
      "👋 Eurovian Migration میں خوش آمدید! میں آپ کا AI مددگار ہوں۔ میں آپ کو یورپی ورک پرمٹ، شینگن ویزا، طلباء کی تعلیم، اور درخواست کے عمل میں مدد کر سکتا ہوں۔ آپ کیا جاننا چاہتے ہیں؟",
    help: "میں ان موضوعات میں مدد کر سکتا ہوں:\n• یورپی ورک پرمٹ\n• درخواست کیسے کریں اور ضروری دستاویزات\n• شینگن ویزا رہنمائی\n• طلباء ویزا اور یونیورسٹی داخلہ\n• فیس کا تخمینہ\n• مشاورت بکنگ\n\nکونسا موضوع آپ کے لیے اہم ہے؟",
    destinations:
      "🌍 Eurovian 21 یورپی راستوں پر خدمات فراہم کرتا ہے:\n\nغیر ہنر مند آجر مراکز (10): مالٹا، پرتگال، پولینڈ، ہنگری، سربیا، کروشیا، رومانیہ، بلغاریہ، سلوواکیہ، لتھوانیہ\n\nہنر مند ورکر مراکز (12): جرمنی، ہالینڈ، ڈنمارک، آسٹریا، فرانس، اسپین، ایسٹونیا، چیک جمہوریہ، بیلجیم، فن لینڈ، سویڈن، پرتگال",
    apply:
      "📋 Eurovian کے ذریعے درخواست کے مراحل:\n1. ویب سائٹ پر درخواست جمع کریں\n2. ہم آپ کی اہلیت کا جائزہ لیتے ہیں\n3. دستاویزات کی تیاری\n4. آجر سے ملاپ\n5. ورک پرمٹ یا ویزا فائلنگ\n6. سفارت خانہ ملاقات کی رہنمائی\n7. پہنچنے کے بعد سہارا\n\nآج ہی مفت مشاورت بک کریں!",
    documents:
      "📄 ضروری معیاری دستاویزات:\n• درست پاسپورٹ (6+ ماہ)\n• UAE رہائشی ویزا اور امارات ID\n• تعلیمی سرٹیفکیٹس (تصدیق شدہ)\n• کام کا تجربہ خط\n• طبی سرٹیفکیٹ\n• پولیس کلیئرنس\n• بینک بیان (3-6 ماہ)\n• پاسپورٹ سائز تصاویر",
    schengen:
      "🇪🇺 شینگن ویزا 29 یورپی ممالک کا احاطہ کرتا ہے:\n• قسم C: 180 دن کی مدت میں 90 دن تک\n• سیاحت، کاروبار، خاندانی دورے کے لیے\n• اپنی اہم منزل کے سفارت خانے میں درخواست کریں\n• ہم پورا دستاویزات تیار کرتے ہیں",
    student:
      "🎓 Eurovian یورپی طلباء ویزا اور داخلے میں مدد کرتا ہے:\n• کورس کا انتخاب\n• SOP اور درخواست کی تیاری\n• مالیاتی ثبوت کی رہنمائی\n• طلباء D-ویزا فائلنگ\n\nممالک: جرمنی، ہالینڈ، فرانس، آسٹریا اور مزید۔",
    cost:
      "💰 فیس ویزا کی قسم اور ملک کے مطابق مختلف ہوتی ہے۔ درست معلومات کے لیے مشاورت بک کریں۔\n\neurovianmigration.com/contact",
    contact:
      "📞 Eurovian سے رابطہ کریں:\n• ویب سائٹ: eurovianmigration.com\n• مشاورت بک کریں: /contact#consultation-form\n• ہم ہندوستان، پاکستان، بنگلہ دیش، نیپال، سری لنکا اور فلپائن کے UAE رہائشیوں کی خدمت کرتے ہیں۔",
    fallback:
      "میں آپ کی بات پوری طرح نہیں سمجھ پایا۔ براہ کرم یورپی ورک پرمٹ، شینگن ویزا، طلباء داخلہ یا مشاورت بکنگ کے بارے میں پوچھیں۔",
  },
  bn: {
    greeting:
      "👋 Eurovian Migration-এ আপনাকে স্বাগতম! আমি আপনার AI সহকারী। আমি আপনাকে ইউরোপীয় ওয়ার্ক পারমিট, শেনজেন ভিসা, শিক্ষার্থী ভর্তি এবং আবেদন প্রক্রিয়া সম্পর্কে সাহায্য করতে পারি। আপনি কী জানতে চান?",
    help: "আমি এই বিষয়গুলোতে সাহায্য করতে পারি:\n• ইউরোপীয় ওয়ার্ক পারমিট\n• কীভাবে আবেদন করবেন এবং প্রয়োজনীয় নথিপত্র\n• শেনজেন ভিসা নির্দেশনা\n• শিক্ষার্থী ভিসা ও বিশ্ববিদ্যালয় ভর্তি\n• ফি অনুমান\n• পরামর্শ বুকিং\n\nকোন বিষয়টি আপনার আগ্রহের?",
    destinations:
      "🌍 Eurovian ২১টি ইউরোপীয় করিডোর পরিসেবা করে:\n\nঅদক্ষ নিয়োগকর্তা হাব (১০): মাল্টা, পর্তুগাল, পোল্যান্ড, হাঙ্গেরি, সার্বিয়া, ক্রোয়েশিয়া, রোমানিয়া, বুলগেরিয়া, স্লোভাকিয়া, লিথুয়ানিয়া\n\nদক্ষ কর্মী হাব (১২): জার্মানি, নেদারল্যান্ডস, ডেনমার্ক, অস্ট্রিয়া, ফ্রান্স, স্পেন, এস্তোনিয়া, চেক প্রজাতন্ত্র, বেলজিয়াম, ফিনল্যান্ড, সুইডেন, পর্তুগাল",
    apply:
      "📋 Eurovian-এর মাধ্যমে আবেদনের ধাপ:\n১. ওয়েবসাইটে আবেদন জমা দিন\n২. আমরা আপনার যোগ্যতা পর্যালোচনা করব\n৩. নথি প্রস্তুতি\n৪. নিয়োগকর্তা মিলান\n৫. ওয়ার্ক পারমিট বা ভিসা দাখিল\n৬. দূতাবাস অ্যাপয়েন্টমেন্ট নির্দেশনা\n৭. আগমনের পরের সহায়তা\n\nআজই বিনামূল্যে পরামর্শ বুক করুন!",
    documents:
      "📄 প্রয়োজনীয় মানক নথিপত্র:\n• বৈধ পাসপোর্ট (৬+ মাস)\n• UAE বাসস্থান ভিসা ও এমিরেটস আইডি\n• শিক্ষাগত সনদ (প্রত্যয়িত)\n• কর্ম অভিজ্ঞতার চিঠি\n• চিকিৎসা সনদ\n• পুলিশ ক্লিয়ারেন্স\n• ব্যাংক স্টেটমেন্ট (৩-৬ মাস)\n• পাসপোর্ট আকারের ছবি",
    schengen:
      "🇪🇺 শেনজেন ভিসা ২৯টি ইউরোপীয় দেশ কভার করে:\n• টাইপ সি: ১৮০ দিনের মধ্যে ৯০ দিন পর্যন্ত\n• পর্যটন, ব্যবসা, পারিবারিক ভ্রমণের জন্য\n• আপনার প্রধান গন্তব্যের দূতাবাসে আবেদন করুন\n• আমরা সম্পূর্ণ নথি প্রস্তুত করি",
    student:
      "🎓 Eurovian ইউরোপীয় শিক্ষার্থী ভিসা ও ভর্তিতে সহায়তা করে:\n• কোর্স নির্বাচন\n• SOP ও আবেদন প্রস্তুতি\n• আর্থিক প্রমাণ নির্দেশনা\n• শিক্ষার্থী D-ভিসা দাখিল\n\nদেশ: জার্মানি, নেদারল্যান্ডস, ফ্রান্স, অস্ট্রিয়া ও আরও।",
    cost:
      "💰 ফি ভিসার ধরন ও দেশ অনুযায়ী পরিবর্তিত হয়। সঠিক তথ্যের জন্য পরামর্শ বুক করুন।\n\neurovianmigration.com/contact",
    contact:
      "📞 Eurovian-এর সাথে যোগাযোগ করুন:\n• ওয়েবসাইট: eurovianmigration.com\n• পরামর্শ বুক করুন: /contact#consultation-form\n• আমরা ভারত, পাকিস্তান, বাংলাদেশ, নেপাল, শ্রীলঙ্কা ও ফিলিপাইনের UAE বাসিন্দাদের সেবা করি।",
    fallback:
      "আমি আপনার কথা সম্পূর্ণ বুঝতে পারিনি। ইউরোপীয় ওয়ার্ক পারমিট, শেনজেন ভিসা, শিক্ষার্থী ভর্তি বা পরামর্শ বুকিং সম্পর্কে জিজ্ঞেস করুন।",
  },
  si: {
    greeting:
      "👋 Eurovian Migration වෙත සාදරයෙන් පිළිගනිමු! මම ඔබේ AI සහකාරිය. යුරෝපීය රැකියා බලපත්‍ර, ෂෙන්ජෙන් වීසා, සිසු ඇතුළත්කිරීම් සහ ඉල්ලුම් ක්‍රියාවලිය ගැන ඔබට සහාය කළ හැකිය. ඔබ දැන ගැනීමට කැමති කුමක්ද?",
    help: "මට මෙම මාතෘකා ගැන සහාය කළ හැකිය:\n• යුරෝපීය රැකියා බලපත්‍ර\n• ඉල්ලුම් කරන ආකාරය සහ ලේඛන\n• ෂෙන්ජෙන් වීසා මාර්ගෝපදේශය\n• සිසු වීසා සහ විශ්ව විද්‍යාල ඇතුළත්කිරීම්\n• ගාස්තු ගණනය\n• උපදේශන වෙන්කිරීම",
    destinations:
      "🌍 Eurovian 21 යුරෝපීය මාර්ගවලට සේවා සපයයි:\n\nඅකුශල් සේවා යෝජක කේන්ද්‍ර (10): Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania, Bulgaria, Slovakia, Lithuania\n\nකුශල් කම්කරු කේන්ද්‍ර (12): Germany, Netherlands, Denmark, Austria, France, Spain, Estonia, Czech Republic, Belgium, Finland, Sweden, Portugal",
    apply:
      "📋 Eurovian හරහා ඉල්ලුම් කිරීමේ පියවර:\n1. වෙබ් අඩවිය හරහා ඔබේ ඉල්ලුම ඉදිරිපත් කරන්න\n2. අපි ඔබේ සුදුසුකම් සමාලෝචනය කරමු\n3. ලේඛන සකස් කිරීම\n4. සේවා යෝජකයා සම්බන්ධ කිරීම\n5. රැකියා බලපත්‍ර හෝ වීසා ලිපිකරණය\n6. තාන‌‌පතිනි හමුව මාර්ගෝපදේශය\n7. පැමිණීමෙන් පසු සහාය\n\nඅදම නොමිලේ උපදේශනය වෙන් කරන්න!",
    documents:
      "📄 අවශ්‍ය ලේඛන:\n• වලංගු ගමන් බලපත්‍රය\n• UAE නේවාසික වීසා සහ Emirates ID\n• අධ්‍යාපනික සහතික\n• රැකියා අත්දැකීම් ලිපි\n• වෛද්‍ය සහතිකය\n• පොලිස් බලය\n• බැංකු ගිණුම් ප්‍රකාශ\n• ගමන් බලපත්‍ර ප්‍රමාණ ඡායාරූප",
    schengen:
      "🇪🇺 ෂෙන්ජෙන් වීසාව 29 යුරෝපීය රටවල් ආවරණය කරයි:\n• C වර්ගය: 180 දිනකදී 90 දිනක් දක්වා\n• සංචාරය, ව්‍යාපාරය, පවුල් සංචාරය සඳහා\n• ඔබේ ප්‍රධාන ගමනාන්තයේ තාන‌‌පතිනි ආයතනයෙන් ඉල්ලුම් කරන්න",
    student:
      "🎓 Eurovian යුරෝපීය සිසු වීසා සහ ඇතුළත්කිරීම් සඳහා සහාය කරයි:\n• පාඨමාලා තේරීම\n• SOP සහ ඉල්ලුම් සූදානම\n• මූල්‍ය සාක්ෂි මාර්ගෝපදේශය\n• සිසු D-වීසා ලිපිකරණය",
    cost:
      "💰 ගාස්තු වීසා වර්ගය සහ රටට අනුව වෙනස් වේ. නිශ්චිත තොරතුරු සඳහා උපදේශනය වෙන් කරන්න.\n\neurovianmigration.com/contact",
    contact:
      "📞 Eurovian සම්බන්ධ කරගන්න:\n• වෙබ් අඩවිය: eurovianmigration.com\n• උපදේශනය: /contact#consultation-form",
    fallback:
      "ඔබ ලිව්වේ කුමක්දැයි නිශ්චිත නොවේ. යුරෝපීය රැකියා බලපත්‍ර, ෂෙන්ජෙන් වීසා, සිසු ඇතුළත්කිරීම් ගැන අසන්න. /contact#consultation-form හරහා ද ඔබට අපේ උපදේශකයන් හමුවිය හැකිය.",
  },
  ne: {
    greeting:
      "👋 Eurovian Migration मा स्वागत छ! म तपाईंको AI सहायक हुँ। म तपाईंलाई युरोपीय वर्क परमिट, शेंगेन भिसा, विद्यार्थी भर्ना र आवेदन प्रक्रियामा मद्दत गर्न सक्छु। तपाईं के जान्न चाहनुहुन्छ?",
    help: "म यी विषयहरूमा सहायता गर्न सक्छु:\n• युरोपीय वर्क परमिट\n• आवेदन कसरी गर्ने र आवश्यक कागजातहरू\n• शेंगेन भिसा मार्गदर्शन\n• विद्यार्थी भिसा र विश्वविद्यालय भर्ना\n• शुल्क अनुमान\n• परामर्श बुकिङ\n\nकुन विषयमा रुचि छ?",
    destinations:
      "🌍 Eurovian ले २१ युरोपीय मार्गहरूमा सेवा दिन्छ:\n\nअकुशल नियोक्ता हब (१०): माल्टा, पोर्चुगल, पोल्यान्ड, हङ्गेरी, सर्बिया, क्रोएसिया, रोमानिया, बुल्गेरिया, स्लोभाकिया, लिथुआनिया\n\nकुशल कामदार हब (१२): जर्मनी, नेदरल्यान्ड्स, डेनमार्क, अस्ट्रिया, फ्रान्स, स्पेन, एस्टोनिया, चेक गणतन्त्र, बेल्जियम, फिनल्यान्ड, स्विडेन, पोर्चुगल",
    apply:
      "📋 Eurovian मार्फत आवेदनका चरणहरू:\n१. वेबसाइटमा आवेदन पेश गर्नुहोस्\n२. हामी तपाईंको योग्यता समीक्षा गर्छौं\n३. कागजात तयारी\n४. नियोक्ता मिलान\n५. वर्क परमिट वा भिसा फाइलिङ\n६. दूतावास अपोइन्टमेन्ट मार्गदर्शन\n७. आगमन पछिको सहायता\n\nआज नै नि:शुल्क परामर्श बुक गर्नुहोस्!",
    documents:
      "📄 आवश्यक मानक कागजातहरू:\n• वैध पासपोर्ट (६+ महिना)\n• UAE आवास भिसा र एमिरेट्स आईडी\n• शैक्षिक प्रमाणपत्र (प्रमाणित)\n• काम अनुभव पत्र\n• चिकित्सा प्रमाणपत्र\n• प्रहरी क्लियरेन्स\n• बैंक विवरण (३-६ महिना)\n• पासपोर्ट आकारको फोटो",
    schengen:
      "🇪🇺 शेंगेन भिसा २९ युरोपीय देशहरू कभर गर्छ:\n• टाइप C: १८०-दिनको अवधिमा ९० दिनसम्म\n• पर्यटन, व्यापार, पारिवारिक भ्रमणका लागि\n• आफ्नो मुख्य गन्तव्यको दूतावासमा आवेदन गर्नुहोस्",
    student:
      "🎓 Eurovian ले युरोपीय विद्यार्थी भिसा र भर्नामा सहायता गर्छ:\n• कोर्स छनोट\n• SOP र आवेदन तयारी\n• वित्तीय प्रमाण मार्गदर्शन\n• विद्यार्थी D-भिसा फाइलिङ",
    cost:
      "💰 शुल्क भिसा प्रकार र देश अनुसार फरक हुन्छ। सटीक जानकारीका लागि परामर्श बुक गर्नुहोस्।\n\neurovianmigration.com/contact",
    contact:
      "📞 Eurovian सँग सम्पर्क गर्नुहोस्:\n• वेबसाइट: eurovianmigration.com\n• परामर्श: /contact#consultation-form\n• हामी भारत, पाकिस्तान, बंगलादेश, नेपाल, श्रीलंका र फिलिपिन्सका UAE बासिन्दाहरूलाई सेवा दिन्छौं।",
    fallback:
      "मैले तपाईंको कुरा पूर्ण रूपमा बुझिनँ। युरोपीय वर्क परमिट, शेंगेन भिसा, विद्यार्थी भर्ना वा परामर्श बुकिङबारे सोध्नुहोस्।",
  },
  tl: {
    greeting:
      "👋 Maligayang pagdating sa Eurovian Migration! Ako ang iyong AI assistant. Maaari kitang tulungan sa European work permits, Schengen visas, pagpasok sa unibersidad, at proseso ng aplikasyon. Ano ang gusto mong malaman?",
    help: "Maaari akong tumulong sa mga sumusunod:\n• European work permits\n• Paano mag-apply at mga kinakailangang dokumento\n• Gabay sa Schengen visa\n• Student visa at admission sa unibersidad\n• Pagtatantya ng bayarin\n• Pag-book ng konsultasyon\n\nAno ang interesado sa iyo?",
    destinations:
      "🌍 Nagsisilbi ang Eurovian sa 21 European corridors:\n\nUnskilled Employer Hubs (10): Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania, Bulgaria, Slovakia, Lithuania\n\nSkilled Worker Hubs (12): Germany, Netherlands, Denmark, Austria, France, Spain, Estonia, Czech Republic, Belgium, Finland, Sweden, Portugal",
    apply:
      "📋 Mga hakbang para mag-apply sa Eurovian:\n1. Isumite ang iyong kahilingan sa website\n2. Susuriin namin ang iyong pagiging karapat-dapat\n3. Paghahanda ng dokumento\n4. Pagtutugma ng employer\n5. Pag-file ng work permit o visa\n6. Gabay sa appointment sa embahada\n7. Suporta pagkatapos dumating\n\nMag-book ng libreng konsultasyon ngayon!",
    documents:
      "📄 Mga kinakailangang dokumento:\n• Wastong pasaporte (6+ buwan)\n• UAE residence visa at Emirates ID\n• Mga sertipiko ng edukasyon (overified)\n• Liham ng karanasan sa trabaho\n• Medikal na sertipiko\n• Police clearance\n• Bank statements (3-6 buwan)\n• Passport size na litrato",
    schengen:
      "🇪🇺 Sinasaklaw ng Schengen Visa ang 29 European na bansa:\n• Type C: Hanggang 90 araw sa loob ng 180-araw na panahon\n• Para sa turismo, negosyo, pagbisita sa pamilya\n• Mag-apply sa embahada ng iyong pangunahing destinasyon",
    student:
      "🎓 Tinutulungan ng Eurovian ang student visa at admission sa Europa:\n• Pagpili ng kurso\n• Paghahanda ng SOP at aplikasyon\n• Gabay sa pinansiyal na patunay\n• Pag-file ng student D-visa\n\nMga bansa: Germany, Netherlands, France, Austria at iba pa.",
    cost:
      "💰 Nag-iiba ang bayarin ayon sa uri ng visa at bansa. Para sa eksaktong impormasyon, mag-book ng konsultasyon.\n\neurovianmigration.com/contact",
    contact:
      "📞 Makipag-ugnayan sa Eurovian:\n• Website: eurovianmigration.com\n• Mag-book ng konsultasyon: /contact#consultation-form\n• Nagsisilbi kami sa mga UAE residents mula India, Pakistan, Bangladesh, Nepal, Sri Lanka, at Philippines.",
    fallback:
      "Hindi ko ganap na naunawaan ang iyong mensahe. Maaari kang magtanong tungkol sa European work permits, Schengen visa, student admission, o pag-book ng konsultasyon.",
  },
  ar: {
    greeting:
      "👋 مرحباً بك في Eurovian Migration! أنا مساعدك الذكاء الاصطناعي. يمكنني مساعدتك في تصاريح العمل الأوروبية، تأشيرات شنغن، قبول الطلاب، وعملية التقديم. ماذا تريد أن تعرف؟",
    help: "يمكنني المساعدة في:\n• تصاريح العمل الأوروبية\n• كيفية التقديم والوثائق المطلوبة\n• إرشادات تأشيرة شنغن\n• تأشيرة الطالب والقبول الجامعي\n• تقدير الرسوم\n• حجز استشارة\n\nأي موضوع يهمك؟",
    destinations:
      "🌍 تخدم Eurovian 21 ممراً أوروبياً:\n\nمراكز العمل غير الماهر (10): مالطا، البرتغال، بولندا، المجر، صربيا، كرواتيا، رومانيا، بلغاريا، سلوفاكيا، ليتوانيا\n\nمراكز العمال المهرة (12): ألمانيا، هولندا، الدنمارك، النمسا، فرنسا، إسبانيا، إستونيا، جمهورية التشيك، بلجيكا، فنلندا، السويد، البرتغال",
    apply:
      "📋 خطوات التقديم عبر Eurovian:\n١. تقديم استفسارك عبر الموقع\n٢. نراجع ملفك وأهليتك\n٣. تحضير الوثائق\n٤. مطابقة صاحب العمل\n٥. تقديم تصريح العمل أو التأشيرة\n٦. إرشادات موعد السفارة\n٧. دعم ما بعد الوصول\n\nاحجز استشارة مجانية الآن!",
    documents:
      "📄 الوثائق المطلوبة:\n• جواز سفر ساري (6+ أشهر)\n• تأشيرة إقامة الإمارات وبطاقة الهوية\n• الشهادات الدراسية (موثقة)\n• خطابات خبرة العمل\n• الشهادة الطبية\n• شهادة حسن السيرة\n• كشوفات بنكية (3-6 أشهر)\n• صور بحجم جواز السفر",
    schengen:
      "🇪🇺 تأشيرة شنغن تغطي 29 دولة أوروبية:\n• النوع C: حتى 90 يوماً خلال فترة 180 يوماً\n• للسياحة، الأعمال، زيارة العائلة\n• قدّم طلبك في سفارة وجهتك الرئيسية\n• نحضّر الملف الكامل",
    student:
      "🎓 تساعد Eurovian في تأشيرات الطلاب والقبول في الجامعات الأوروبية:\n• اختيار المسار الدراسي\n• تحضير SOP والطلب\n• إرشادات الإثبات المالي\n• تقديم تأشيرة D للطالب\n\nالدول: ألمانيا، هولندا، فرنسا، النمسا والمزيد.",
    cost:
      "💰 تختلف الرسوم حسب نوع التأشيرة والدولة. للحصول على معلومات دقيقة، احجز استشارة.\n\neurovianmigration.com/contact",
    contact:
      "📞 تواصل مع Eurovian:\n• الموقع: eurovianmigration.com\n• احجز استشارة: /contact#consultation-form\n• نخدم المقيمين في الإمارات من الهند وباكستان وبنغلاديش ونيبال وسريلانكا والفلبين.",
    fallback:
      "لم أفهم رسالتك تماماً. يمكنك السؤال عن تصاريح العمل الأوروبية، تأشيرة شنغن، قبول الطلاب، أو حجز استشارة.",
  },
};

// ─────────────────────────────────────────────
// Intent detection
// ─────────────────────────────────────────────
function detectIntent(msg: string): IntentKey {
  const m = msg.toLowerCase();
  if (/\b(hi|hello|hey|salaam|namaste|namaskar|namas|salam|مرحبا|नमस्ते|হ্যালো|হেলো|안녕|你好|ආයුබෝවන්|नमस्कार)\b/.test(m)) return "greeting";
  if (/\b(country|countries|destination|destinations|where|malta|portugal|poland|germany|europe|دول|देश|দেশ)\b/.test(m)) return "destinations";
  if (/\b(apply|application|how to|process|steps|start|begin|درخواست|आवेदन|আবেদন)\b/.test(m)) return "apply";
  if (/\b(document|docs|required|need|checklist|certificate|passport|وثائق|دستاویزات|कागजात|নথি)\b/.test(m)) return "documents";
  if (/\b(schengen|tourist|visit|short stay|90 day|شنغن|شینگن|শেনজেন|শেংগেন)\b/.test(m)) return "schengen";
  if (/\b(student|study|university|college|admission|degree|master|bachelor|طالب|छात्र|শিক্ষার্থী)\b/.test(m)) return "student";
  if (/\b(cost|fee|price|charge|how much|money|رسوم|تكلفة|शुल्क|ফি)\b/.test(m)) return "cost";
  if (/\b(contact|phone|email|book|consultation|appointment|اتصال|संपर्क|যোগাযোগ)\b/.test(m)) return "contact";
  if (/\b(help|assist|service|what can|support|مساعدة|मदद|সাহায্য)\b/.test(m)) return "help";
  return "fallback";
}

// ─────────────────────────────────────────────
// Timestamp helper
// ─────────────────────────────────────────────
function nowTs() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// ─────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────
export function ChatBot() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hideLauncher, setHideLauncher] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [userForcedLang, setUserForcedLang] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "bot",
      text: RESPONSES.en.greeting,
      ts: nowTs(),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const idRef = useRef(2);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isRtl = lang === "ar" || lang === "ur";

  // Hide floating launcher on /contact or whenever an enquiry form is visible / focused
  useEffect(() => {
    if (pathname?.startsWith("/contact")) {
      setHideLauncher(true);
      return;
    }

    const formTargets = Array.from(
      document.querySelectorAll(
        "#consultation-form, #service-enquiry, #schengen-enquiry, #enquire, form[data-enquiry-form]"
      )
    );
    const intersecting = new Set<Element>();
    let formFocused = false;

    const update = () => {
      setHideLauncher(formFocused || intersecting.size > 0);
    };

    const observer =
      typeof IntersectionObserver !== "undefined" && formTargets.length > 0
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  intersecting.add(entry.target);
                } else {
                  intersecting.delete(entry.target);
                }
              }
              update();
            },
            { threshold: 0.05 }
          )
        : null;

    formTargets.forEach((el) => observer?.observe(el));

    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("form[data-enquiry-form], #consultation-form, #service-enquiry, #schengen-enquiry, #enquire")) {
        formFocused = true;
        update();
      }
    };
    const onFocusOut = () => {
      formFocused = false;
      update();
    };

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    update();

    return () => {
      observer?.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, [pathname]);

  // Close chat dialog on Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Auto-scroll
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!text.trim()) return;

      const userMsg: Message = {
        id: idRef.current++,
        role: "user",
        text: text.trim(),
        ts: nowTs(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setTyping(true);

      // Detect language if user hasn't forced
      let activeLang = lang;
      if (!userForcedLang) {
        const detected = detectLang(text);
        if (detected !== lang) {
          setLang(detected);
          activeLang = detected;
        }
      }

      // Simulate typing delay
      const delay = 600 + Math.random() * 600;
      setTimeout(() => {
        const intent = detectIntent(text);
        const reply = RESPONSES[activeLang][intent];
        setMessages((prev) => [
          ...prev,
          { id: idRef.current++, role: "bot", text: reply, ts: nowTs() },
        ]);
        setTyping(false);
      }, delay);
    },
    [lang, userForcedLang]
  );

  const handleLangChip = (code: Lang) => {
    setLang(code);
    setUserForcedLang(true);
    setMessages((prev) => [
      ...prev,
      {
        id: idRef.current++,
        role: "bot",
        text: RESPONSES[code].greeting,
        ts: nowTs(),
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Stacked Floating WhatsApp + Chat Icon Buttons (hidden on /contact & while forms are visible) */}
      {!open && !hideLauncher && (
        <div className="fixed right-5 bottom-5 z-[180] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
          {/* WhatsApp Icon Button — Positioned Above Chat */}
          <a
            href={
              SITE.contact.whatsapp
                ? `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
                    "Hello Eurovian Migration, I would like guidance on a European pathway."
                  )}`
                : "/contact#consultation-form"
            }
            target={SITE.contact.whatsapp ? "_blank" : undefined}
            rel={SITE.contact.whatsapp ? "noopener noreferrer" : undefined}
            aria-label="Contact Eurovian Migration on WhatsApp"
            className="group relative flex h-13 w-13 items-center justify-center rounded-full border border-white/50 bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.75)] transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-6px_rgba(37,211,102,0.9)] active:scale-95"
          >
            {/* Expanding hover tooltip */}
            <span className="pointer-events-none absolute right-[calc(100%+10px)] whitespace-nowrap rounded-full border border-white/25 bg-[#061747]/92 px-3 py-1.5 font-sans text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100">
              WhatsApp Us
            </span>
            {/* Ambient pulse ring */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#25D366]/70 motion-safe:animate-ping"
            />
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="relative z-10 h-6.5 w-6.5 transition-transform duration-300 group-hover:rotate-6"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.79 14.08c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
            </svg>
          </a>

          {/* Animated Chat Icon Button */}
          <button
            type="button"
            onClick={() => {
              setOpen(true);
              setTimeout(() => inputRef.current?.focus(), 400);
            }}
            aria-label="Open Eurovian guidance chat"
            className="group relative flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border border-[#E8CA7A]/80 bg-gradient-to-br from-[#E8CA7A] via-[#D9B55C] to-[#C49A3E] text-[#08142E] shadow-[0_10px_30px_-6px_rgba(217,181,92,0.85),inset_0_1px_1px_rgba(255,255,255,0.6)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-6px_rgba(217,181,92,0.95)] active:scale-95"
          >
            {/* Expanding hover tooltip */}
            <span className="pointer-events-none absolute right-[calc(100%+10px)] whitespace-nowrap rounded-full border border-white/25 bg-[#061747]/92 px-3 py-1.5 font-sans text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100">
              Ask Eurovian AI
            </span>
            {/* Subtle glowing halo pulse */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#E8CA7A]/75 motion-safe:animate-pulse"
            />
            <MessageCircle
              className="relative z-10 h-6 w-6 transition-transform duration-300 group-hover:-rotate-12"
              strokeWidth={2.2}
            />
          </button>
        </div>
      )}

      {/* Chat window */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Eurovian AI Chat"
        className={`fixed z-[300] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]
          bottom-0 right-0 w-full
          sm:bottom-6 sm:right-6 sm:w-[420px]
          ${open ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-6 opacity-0 pointer-events-none"}`}
        style={{ maxHeight: "100svh" }}
      >
        <div
          className="flex flex-col overflow-hidden border border-[rgba(255,255,255,0.18)] shadow-[0_32px_80px_-24px_rgba(3,13,44,0.55)]"
          style={{
            height: "580px",
            maxHeight: "calc(100svh - 1.5rem)",
            borderRadius: "1.25rem 1.25rem 0 0",
            background: "linear-gradient(180deg, rgba(255,255,255,0.97) 0%, rgba(248,249,252,0.97) 100%)",
            backdropFilter: "blur(32px) saturate(200%)",
            WebkitBackdropFilter: "blur(32px) saturate(200%)",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between gap-3 px-5 py-4"
            style={{ background: "#030D2C" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B68F43]"
                style={{ background: "rgba(201,164,92,0.15)" }}
              >
                <MessageCircle className="h-4.5 w-4.5 text-[#C9A45C]" strokeWidth={2} />
              </div>
              <div>
                <p className="font-sans text-[13px] font-bold tracking-[0.04em] text-white">
                  Eurovian AI
                </p>
                <p className="text-[11px] text-[#C9A45C]">
                  Responding in {LANG_NAMES[lang]}
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2.2} />
            </button>
          </div>

          {/* Language chips */}
          <div
            className="flex gap-1.5 overflow-x-auto px-4 py-2.5 scrollbar-hide"
            style={{ borderBottom: "1px solid rgba(6,23,71,0.1)", background: "#F8F9FC" }}
          >
            {LANG_CHIPS.map((chip) => (
              <button
                key={chip.code}
                onClick={() => handleLangChip(chip.code)}
                className={`shrink-0 rounded-full border px-3 py-1 font-sans text-[11.5px] font-semibold transition-all
                  ${lang === chip.code
                    ? "border-[#B68F43] bg-[#C9A45C] text-[#030D2C]"
                    : "border-[rgba(6,23,71,0.15)] bg-white text-[#111C33] hover:border-[#C9A45C]"
                  }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div
            dir={isRtl ? "rtl" : "ltr"}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[14.5px] leading-[1.6] shadow-sm
                    ${msg.role === "bot"
                      ? "rounded-tl-sm bg-[#061747] text-white"
                      : "rounded-tr-sm bg-[#FAF8F3] text-[#111C33] border border-[rgba(6,23,71,0.1)]"
                    }`}
                  style={{ whiteSpace: "pre-line", fontFamily: "'Inter', sans-serif" }}
                >
                  {msg.text}
                  <div
                    className={`mt-1 text-[11px] ${msg.role === "bot" ? "text-white/60" : "text-[#334155]/70"}`}
                  >
                    {msg.ts}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-tl-sm bg-[#061747] px-4 py-3 shadow-sm">
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-[#C9A45C] animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2.5 border-t border-[rgba(6,23,71,0.1)] bg-white px-4 py-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              dir={isRtl ? "rtl" : "ltr"}
              placeholder="Ask about European work, study, or visit routes…"
              className="flex-1 rounded-full border border-[rgba(6,23,71,0.18)] bg-[#F8F9FC] px-4 py-2.5 font-sans text-base text-[#111C33] placeholder:text-[#334155]/65 outline-none focus:border-[#C9A45C] focus:ring-2 focus:ring-[#C9A45C]/20"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C9A45C] text-[#030D2C] transition-all hover:bg-[#E4C47C] disabled:opacity-40"
            >
              {typing ? (
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.2} />
              ) : (
                <Send className="h-4 w-4" strokeWidth={2.2} />
              )}
            </button>
          </form>

          {/* Footer */}
          <div
            className="py-2 text-center text-[10.5px] text-[#334155]/60"
            style={{ background: "#F8F9FC", borderTop: "1px solid rgba(6,23,71,0.07)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Powered by <span className="font-semibold text-[#061747]">Eurovian AI</span>
          </div>
        </div>
      </div>
    </>
  );
}
