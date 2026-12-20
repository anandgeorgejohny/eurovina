import { NextRequest, NextResponse } from "next/server";

// ─────────────────────────────────────────────────────────────
// Rule-based multilingual chatbot — NO external API calls
// ─────────────────────────────────────────────────────────────

type Lang = "en" | "hi" | "ur" | "bn" | "si" | "ne" | "tl" | "ar";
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

// Script-based language detection
function detectLanguage(text: string): Lang {
  if (/[\u0900-\u097F]/.test(text)) return "hi";
  if (/[\u0600-\u06FF]/.test(text)) {
    // Distinguish Urdu vs Arabic by common Urdu-specific characters
    if (/[\u06BE\u06C1\u06C2\u06D2]/.test(text)) return "ur";
    return "ar";
  }
  if (/[\u0980-\u09FF]/.test(text)) return "bn";
  if (/[\u0D80-\u0DFF]/.test(text)) return "si";
  return "en";
}

function detectIntent(msg: string): IntentKey {
  const m = msg.toLowerCase();
  if (/\b(hi|hello|hey|salaam|namaste|salam|مرحبا|नमस्ते|হ্যালো|ආයුබෝවන්|नमस्कार)\b/.test(m)) return "greeting";
  if (/\b(country|countries|destination|where|malta|portugal|poland|germany|دول|देश|দেশ)\b/.test(m)) return "destinations";
  if (/\b(apply|application|how to|process|steps|start|درخواست|आवेदन|আবেদন)\b/.test(m)) return "apply";
  if (/\b(document|docs|required|checklist|certificate|passport|وثائق|दستاویزات|कागजात|নথি)\b/.test(m)) return "documents";
  if (/\b(schengen|tourist|visit|short stay|90 day|شنغن|शेंगेन|শেনজেন)\b/.test(m)) return "schengen";
  if (/\b(student|study|university|college|admission|degree|طالب|छात्र|শিক্ষার্থী)\b/.test(m)) return "student";
  if (/\b(cost|fee|price|how much|money|رسوم|शुल्क|ফি)\b/.test(m)) return "cost";
  if (/\b(contact|book|consultation|appointment|اتصال|संपर्क|যোগাযোগ)\b/.test(m)) return "contact";
  if (/\b(help|assist|service|support|مساعدة|मदद|সাহায্য)\b/.test(m)) return "help";
  return "fallback";
}

const RESPONSES: Record<Lang, Record<IntentKey, string>> = {
  en: {
    greeting: "Welcome to Eurovian Migration! I can help with European work permits, Schengen visas, student admissions, and more. What would you like to know?",
    help: "I can help with: European work permits & destinations, how to apply, documents required, Schengen visa guidance, student visas & admissions, fees, and booking a consultation. Which topic interests you?",
    destinations: "Eurovian serves 21 European corridors. Unskilled Employer Hubs (10): Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania, Bulgaria, Slovakia, Lithuania. Skilled Worker Hubs (12): Germany, Netherlands, Denmark, Austria, France, Spain, Estonia, Czech Republic, Belgium, Finland, Sweden, Portugal (D3).",
    apply: "To apply: 1. Submit enquiry on our website. 2. Eligibility review. 3. Document preparation. 4. Employer matching. 5. Permit/visa filing. 6. Embassy appointment guidance. 7. Post-arrival support. Book a free consultation to begin!",
    documents: "Required documents: valid passport (6+ months), UAE residence visa & Emirates ID, educational certificates (attested), work experience letters, medical certificate, police clearance, bank statements (3-6 months), passport photos.",
    schengen: "Schengen Visa covers 29 European countries. Type C: up to 90 days per 180-day period. For tourism, business, family visits. We prepare your full dossier including itinerary, insurance, accommodation & financial documents.",
    student: "Eurovian assists with European student visas & admissions: course shortlisting, SOP preparation, blocked account guidance, D-visa filing, pre-departure briefing. Countries include Germany, Netherlands, France, Austria, Czech Republic.",
    cost: "Fees vary by visa type and country complexity. For exact pricing, book a consultation at eurovianmigration.com/contact where our advisors give a detailed breakdown based on your profile.",
    contact: "Contact Eurovian: website eurovianmigration.com, book consultation at /contact#consultation-form. We serve UAE residents from India, Pakistan, Bangladesh, Nepal, Sri Lanka, Philippines and more.",
    fallback: "I didn't catch that. I can help with work permits, Schengen visas, student admissions, or booking a consultation. Visit /contact#consultation-form to speak with an advisor.",
  },
  hi: {
    greeting: "Eurovian Migration में स्वागत है! यूरोपीय वर्क परमिट, शेंगेन वीज़ा, छात्र प्रवेश के बारे में आपकी मदद कर सकता हूँ। क्या जानना चाहते हैं?",
    help: "मैं इनमें मदद कर सकता हूँ: वर्क परमिट, कैसे आवेदन करें, आवश्यक दस्तावेज़, शेंगेन वीज़ा, छात्र वीज़ा, शुल्क और परामर्श बुकिंग।",
    destinations: "Eurovian 21 यूरोपीय मार्गों पर सेवा देता है। अकुशल हब: माल्टा, पुर्तगाल, पोलैंड, हंगरी, सर्बिया, क्रोएशिया, रोमानिया, बुल्गारिया, स्लोवाकिया, लिथुआनिया। कुशल हब: जर्मनी, नीदरलैंड, डेनमार्क, ऑस्ट्रिया, फ्रांस, स्पेन और अधिक।",
    apply: "आवेदन के चरण: 1. वेबसाइट पर पूछताछ 2. योग्यता समीक्षा 3. दस्तावेज़ तैयारी 4. नियोक्ता मिलान 5. परमिट/वीज़ा फाइलिंग 6. दूतावास नियुक्ति 7. पहुंचने के बाद सहायता। आज ही निःशुल्क परामर्श बुक करें!",
    documents: "आवश्यक दस्तावेज़: वैध पासपोर्ट, UAE निवास वीज़ा, शैक्षिक प्रमाण पत्र, कार्य अनुभव पत्र, चिकित्सा प्रमाण पत्र, पुलिस क्लियरेंस, बैंक स्टेटमेंट, पासपोर्ट आकार की तस्वीरें।",
    schengen: "शेंगेन वीज़ा 29 यूरोपीय देशों को कवर करता है। 180 दिनों में 90 दिन तक। पर्यटन, व्यापार, परिवार यात्रा के लिए। हम पूरा दस्तावेज़ तैयार करते हैं।",
    student: "Eurovian यूरोपीय छात्र वीज़ा में मदद करता है: कोर्स चयन, SOP तैयारी, वित्तीय प्रमाण, D-वीज़ा फाइलिंग।",
    cost: "शुल्क वीज़ा प्रकार और देश पर निर्भर करती है। सटीक जानकारी के लिए परामर्श बुक करें: eurovianmigration.com/contact",
    contact: "Eurovian से संपर्क करें: eurovianmigration.com या /contact#consultation-form पर परामर्श बुक करें।",
    fallback: "मैं पूरी तरह नहीं समझ पाया। वर्क परमिट, शेंगेन वीज़ा, छात्र प्रवेश के बारे में पूछें या /contact पर जाएं।",
  },
  ur: {
    greeting: "Eurovian Migration میں خوش آمدید! یورپی ورک پرمٹ، شینگن ویزا، طلباء ویزا کے بارے میں مدد کر سکتا ہوں۔ کیا جاننا چاہتے ہیں؟",
    help: "مدد مل سکتی ہے: ورک پرمٹ، درخواست کا طریقہ، ضروری دستاویزات، شینگن ویزا، طلباء ویزا، فیس، اور مشاورت بکنگ۔",
    destinations: "Eurovian 21 یورپی راستوں پر خدمات دیتا ہے۔ غیر ہنر مند ہب: مالٹا، پرتگال، پولینڈ، ہنگری، سربیا، کروشیا، رومانیہ، بلغاریہ، سلوواکیہ، لتھوانیہ۔ ہنر مند ہب: جرمنی، ہالینڈ، ڈنمارک، آسٹریا، فرانس، اسپین اور مزید۔",
    apply: "درخواست کے مراحل: 1۔ ویب سائٹ پر استفسار 2۔ اہلیت جائزہ 3۔ دستاویزات تیاری 4۔ آجر ملاپ 5۔ پرمٹ/ویزا فائلنگ 6۔ سفارت خانہ ملاقات 7۔ پہنچنے کے بعد سہارا۔",
    documents: "ضروری دستاویزات: درست پاسپورٹ، UAE ویزا، تعلیمی سرٹیفکیٹس، کام کا تجربہ خط، طبی سرٹیفکیٹ، پولیس کلیئرنس، بینک بیان، تصاویر۔",
    schengen: "شینگن ویزا 29 یورپی ممالک کا احاطہ کرتا ہے۔ 180 دن میں 90 دن تک۔ سیاحت، کاروبار، خاندانی دورے کے لیے۔",
    student: "Eurovian یورپی طلباء ویزا میں مدد کرتا ہے: کورس انتخاب، SOP تیاری، مالیاتی ثبوت، D-ویزا فائلنگ۔",
    cost: "فیس ویزا قسم اور ملک کے مطابق مختلف ہوتی ہے۔ مشاورت بک کریں: eurovianmigration.com/contact",
    contact: "Eurovian سے رابطہ: eurovianmigration.com یا /contact#consultation-form",
    fallback: "پوری طرح سمجھ نہیں آیا۔ ورک پرمٹ، شینگن ویزا، طلباء ویزا کے بارے میں پوچھیں۔",
  },
  bn: {
    greeting: "Eurovian Migration-এ স্বাগতম! ইউরোপীয় ওয়ার্ক পারমিট, শেনজেন ভিসা, শিক্ষার্থী ভর্তি সম্পর্কে সাহায্য করতে পারি। কী জানতে চান?",
    help: "সাহায্য করতে পারি: ওয়ার্ক পারমিট, আবেদন প্রক্রিয়া, নথিপত্র, শেনজেন ভিসা, শিক্ষার্থী ভিসা, ফি, পরামর্শ বুকিং।",
    destinations: "Eurovian ২১টি ইউরোপীয় করিডোর পরিসেবা করে। অদক্ষ হাব: মাল্টা, পর্তুগাল, পোল্যান্ড, হাঙ্গেরি, সার্বিয়া, ক্রোয়েশিয়া, রোমানিয়া, বুলগেরিয়া, স্লোভাকিয়া, লিথুয়ানিয়া। দক্ষ হাব: জার্মানি, নেদারল্যান্ডস, ডেনমার্ক, অস্ট্রিয়া, ফ্রান্স, স্পেন ও আরও।",
    apply: "আবেদনের ধাপ: ১. ওয়েবসাইটে আবেদন ২. যোগ্যতা পর্যালোচনা ৩. নথি প্রস্তুতি ৪. নিয়োগকর্তা মিলান ৫. ভিসা দাখিল ৬. দূতাবাস অ্যাপয়েন্টমেন্ট ৭. আগমনের পরের সহায়তা।",
    documents: "প্রয়োজনীয় নথি: বৈধ পাসপোর্ট, UAE ভিসা, শিক্ষাগত সনদ, কর্ম অভিজ্ঞতার চিঠি, চিকিৎসা সনদ, পুলিশ ক্লিয়ারেন্স, ব্যাংক স্টেটমেন্ট, ছবি।",
    schengen: "শেনজেন ভিসা ২৯টি ইউরোপীয় দেশ কভার করে। ১৮০ দিনে ৯০ দিন। পর্যটন, ব্যবসা, পারিবারিক ভ্রমণের জন্য।",
    student: "Eurovian ইউরোপীয় শিক্ষার্থী ভিসা সহায়তা দেয়: কোর্স নির্বাচন, SOP প্রস্তুতি, আর্থিক প্রমাণ, D-ভিসা দাখিল।",
    cost: "ফি ভিসার ধরন ও দেশ অনুযায়ী পরিবর্তিত হয়। পরামর্শ বুক করুন: eurovianmigration.com/contact",
    contact: "Eurovian যোগাযোগ: eurovianmigration.com বা /contact#consultation-form",
    fallback: "সম্পূর্ণ বুঝতে পারিনি। ওয়ার্ক পারমিট, শেনজেন ভিসা, শিক্ষার্থী ভর্তি বিষয়ে জিজ্ঞেস করুন।",
  },
  si: {
    greeting: "Eurovian Migration වෙත සාදරයෙන් පිළිගනිමු! යුරෝපීය රැකියා බලපත්‍ර, ෂෙන්ජෙන් වීසා, සිසු ඇතුළත්කිරීම් ගැන සහාය කළ හැකිය.",
    help: "සහාය කළ හැකි: රැකියා බලපත්‍ර, ඉල්ලුම් කිරීම, ලේඛන, ෂෙන්ජෙන් වීසා, සිසු වීසා, ගාස්තු, උපදේශන.",
    destinations: "Eurovian 21 යුරෝපීය මාර්ගවල සේවය කරයි. අකුශල් හබ්: Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania, Bulgaria, Slovakia, Lithuania. කුශල් හබ්: Germany, Netherlands, Denmark, Austria, France, Spain සහ තවත්.",
    apply: "ඉල්ලුම් කිරීමේ පියවර: 1. වෙබ් අඩවිය 2. සුදුසුකම් 3. ලේඛන 4. සේවා යෝජකයා 5. බලපත්‍ර 6. තාන‌‌පතිනි 7. සහාය.",
    documents: "අවශ්‍ය ලේඛන: ගමන් බලපත්‍රය, UAE ලේඛන, අධ්‍යාපනික සහතික, රැකියා අත්දැකීම්, වෛද්‍ය සහතිකය, පොලිස් බලය, බැංකු ලේඛන, ඡායාරූප.",
    schengen: "ෂෙන්ජෙන් වීසාව 29 යුරෝපීය රටවල් ආවරණය කරයි. 180 දිනකදී 90 දිනක්. සංචාරය, ව්‍යාපාරය, පවුල් සඳහා.",
    student: "Eurovian සිසු වීසා සහාය: පාඨමාලා, SOP, මූල්‍ය ලේඛන, D-වීසා.",
    cost: "ගාස්තු වෙනස් වේ. නිශ්චිත ගාස්තු: eurovianmigration.com/contact",
    contact: "Eurovian: eurovianmigration.com / /contact#consultation-form",
    fallback: "නිශ්චිත නොවේ. රැකියා බලපත්‍ර, ෂෙන්ජෙන් වීසා, සිසු ඇතුළත්කිරීම් ගැන අසන්න.",
  },
  ne: {
    greeting: "Eurovian Migration मा स्वागत! युरोपीय वर्क परमिट, शेंगेन भिसा, विद्यार्थी भर्नाबारे मद्दत गर्न सक्छु। के जान्न चाहनुहुन्छ?",
    help: "मद्दत गर्न सकिने विषयहरू: वर्क परमिट, आवेदन प्रक्रिया, कागजातहरू, शेंगेन भिसा, विद्यार्थी भिसा, शुल्क, परामर्श।",
    destinations: "Eurovian ले २१ युरोपीय मार्गहरूमा सेवा दिन्छ। अकुशल हब: माल्टा, पोर्चुगल, पोल्यान्ड, हङ्गेरी, सर्बिया, क्रोएसिया, रोमानिया, बुल्गेरिया, स्लोभाकिया, लिथुआनिया। कुशल हब: जर्मनी, नेदरल्यान्ड्स, डेनमार्क, अस्ट्रिया, फ्रान्स, स्पेन र थप।",
    apply: "आवेदनका चरणहरू: १. वेबसाइट २. योग्यता ३. कागजात ४. नियोक्ता ५. परमिट/भिसा ६. दूतावास ७. सहायता।",
    documents: "आवश्यक कागजातहरू: पासपोर्ट, UAE भिसा, शैक्षिक प्रमाणपत्र, काम अनुभव पत्र, चिकित्सा, प्रहरी, बैंक, फोटो।",
    schengen: "शेंगेन भिसा २९ युरोपीय देशहरू कभर गर्छ। १८०-दिनमा ९० दिन। पर्यटन, व्यापार, परिवार भ्रमणका लागि।",
    student: "Eurovian युरोपीय छात्र भिसा सहायता: कोर्स, SOP, वित्तीय, D-भिसा।",
    cost: "शुल्क भिसा प्रकार अनुसार फरक। परामर्शका लागि: eurovianmigration.com/contact",
    contact: "Eurovian: eurovianmigration.com / /contact#consultation-form",
    fallback: "पूर्ण रूपमा बुझिनँ। वर्क परमिट, शेंगेन भिसा, विद्यार्थी भर्नाबारे सोध्नुहोस्।",
  },
  tl: {
    greeting: "Maligayang pagdating sa Eurovian Migration! Maaari kitang tulungan sa European work permits, Schengen visas, at student admissions. Ano ang gusto mong malaman?",
    help: "Maaari akong tumulong sa: work permits, proseso ng aplikasyon, mga dokumento, Schengen visa, student visa, bayarin, at pag-book ng konsultasyon.",
    destinations: "Nagsisilbi ang Eurovian sa 21 European corridors. Unskilled Hubs: Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania, Bulgaria, Slovakia, Lithuania. Skilled Hubs: Germany, Netherlands, Denmark, Austria, France, Spain at iba pa.",
    apply: "Mga hakbang sa aplikasyon: 1. Isumite ang kahilingan 2. Suriin ang pagiging karapat-dapat 3. Paghahanda ng dokumento 4. Employer matching 5. Pag-file ng permit/visa 6. Embassy appointment 7. Post-arrival support.",
    documents: "Mga kinakailangang dokumento: pasaporte, UAE visa, mga sertipiko, liham ng karanasan, medikal, police clearance, bank statements, litrato.",
    schengen: "Sinasaklaw ng Schengen Visa ang 29 European na bansa. Hanggang 90 araw sa 180 araw. Para sa turismo, negosyo, pamilya.",
    student: "Tinutulungan ng Eurovian sa student visa: pagpili ng kurso, SOP, pinansiyal na patunay, D-visa filing.",
    cost: "Nag-iiba ang bayarin. Para sa eksaktong presyo, mag-book ng konsultasyon: eurovianmigration.com/contact",
    contact: "Makipag-ugnayan: eurovianmigration.com / /contact#consultation-form",
    fallback: "Hindi ko naunawaan. Maaari kang magtanong tungkol sa work permits, Schengen visa, o student admission.",
  },
  ar: {
    greeting: "مرحباً بك في Eurovian Migration! يمكنني مساعدتك في تصاريح العمل الأوروبية، تأشيرات شنغن، قبول الطلاب. ماذا تريد أن تعرف؟",
    help: "يمكنني المساعدة في: تصاريح العمل، كيفية التقديم، الوثائق، تأشيرة شنغن، تأشيرة الطالب، الرسوم، وحجز استشارة.",
    destinations: "تخدم Eurovian 21 ممراً أوروبياً. مراكز غير الماهر: مالطا، البرتغال، بولندا، المجر، صربيا، كرواتيا، رومانيا، بلغاريا، سلوفاكيا، ليتوانيا. مراكز الماهرين: ألمانيا، هولندا، الدنمارك، النمسا، فرنسا، إسبانيا وأكثر.",
    apply: "خطوات التقديم: ١- استفسار عبر الموقع ٢- مراجعة الأهلية ٣- تحضير الوثائق ٤- مطابقة صاحب العمل ٥- تقديم التأشيرة ٦- موعد السفارة ٧- دعم ما بعد الوصول.",
    documents: "الوثائق المطلوبة: جواز سفر ساري، تأشيرة UAE، شهادات دراسية، خطابات خبرة، شهادة طبية، حسن السيرة، كشوفات بنكية، صور.",
    schengen: "تأشيرة شنغن تغطي 29 دولة أوروبية. حتى 90 يوماً في 180 يوماً. للسياحة، الأعمال، زيارة العائلة.",
    student: "تساعد Eurovian في تأشيرات الطلاب: اختيار المسار، SOP، الإثبات المالي، تأشيرة D.",
    cost: "تختلف الرسوم حسب نوع التأشيرة. للحصول على تفاصيل: eurovianmigration.com/contact",
    contact: "تواصل مع Eurovian: eurovianmigration.com / /contact#consultation-form",
    fallback: "لم أفهم رسالتك. يمكنك السؤال عن تصاريح العمل، تأشيرة شنغن، أو قبول الطلاب.",
  },
};

// ─────────────────────────────────────────────────────────────
// Route handler
// ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message: string = typeof body.message === "string" ? body.message : "";
    const forcedLang: string = typeof body.language === "string" ? body.language : "";

    // Determine language
    let lang: Lang = "en";
    if (forcedLang && Object.keys(RESPONSES).includes(forcedLang)) {
      lang = forcedLang as Lang;
    } else {
      lang = detectLanguage(message);
    }

    const intent = detectIntent(message);
    const reply = RESPONSES[lang][intent] ?? RESPONSES[lang].fallback;

    return NextResponse.json({ reply, detectedLanguage: lang });
  } catch {
    return NextResponse.json(
      { reply: "Something went wrong. Please try again.", detectedLanguage: "en" },
      { status: 500 }
    );
  }
}
