/**
 * Agrimart Local-Language Voice Chatbot Widget
 * Drop into index.html with: <script src="agrimart-voice-chatbot.js" defer></script>
 * Supports: English, Hindi, Dogri, Kashmiri, Urdu, Pahari, Kishtwari, Bhadarwahi, Gojri.
 */
(function () {
  "use strict";

  const LANGUAGES = [
    {
      id: "en",
      name: "English",
      nativeName: "English",
      speechLang: "en-IN",
      ttsLang: "en-IN",
      nativeVoiceNote: false,
      dir: "ltr",
      welcome: "Namaste! I am Agrimart Assistant. Ask by voice or tap a button to shop, sell crops, check reviews, or get fertilizer safety help.",
      placeholder: "Type or press mic to speak...",
      micListening: "Listening...",
      micUnsupported: "Voice input is not supported in this browser; please type or tap a quick button below.",
      speakOn: "Voice On",
      speakOff: "Muted",
      chips: [
        { intent: "buy", label: "How to buy produce?" },
        { intent: "sell", label: "How to sell as farmer?" },
        { intent: "pay", label: "UPI / Cash payment" },
        { intent: "safety", label: "Crop & fertilizer help" },
        { intent: "reviews", label: "Check reviews" }
      ],
      replies: {
        buy: "Tap 'I'm a customer' (or Continue as guest), browse Stores or Nearby, add items to Cart, and checkout using UPI QR, Razorpay, or Cash on Delivery.",
        sell: "Choose 'I'm a farmer', open your Storefront, and tap '+ Add item' on any shelf (01–10) with a photo, price, and quantity.",
        pay: "Agrimart supports direct vendor UPI QR (GPay, PhonePe, Fampay), Razorpay, and Cash on Delivery.",
        safety: "Open More → Help tool to check safe usage, dosage warnings, and mixing rules for any fertilizer or pesticide before applying.",
        reviews: "Open the Reviews tab in the farmer workspace to see customer ratings and feedback on your products.",
        fallback: "I can help you browse stores, add farmer products, pay via UPI/COD, check reviews, or use the Crop Safety Help tool. Try tapping a quick option below!"
      }
    },
    {
      id: "hi",
      name: "Hindi",
      nativeName: "हिन्दी",
      speechLang: "hi-IN",
      ttsLang: "hi-IN",
      nativeVoiceNote: false,
      dir: "ltr",
      welcome: "नमस्ते! मैं एग्रीमार्ट सहायक हूँ। बोलकर या नीचे दिए बटन दबाकर खरीददारी, फसल बेचने, रिव्यू या खाद-दवाई की जानकारी लें।",
      placeholder: "लिखें या माइक दबाकर बोलें...",
      micListening: "सुन रहा हूँ...",
      micUnsupported: "इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है; कृपया टाइप करें या नीचे बटन चुनें।",
      speakOn: "आवाज़ चालू",
      speakOff: "म्यूट",
      chips: [
        { intent: "buy", label: "सामान कैसे खरीदें?" },
        { intent: "sell", label: "किसान फसल कैसे बेचें?" },
        { intent: "pay", label: "UPI / नकद भुगतान" },
        { intent: "safety", label: "खाद-दवाई की जानकारी" },
        { intent: "reviews", label: "रिव्यू देखें" }
      ],
      replies: {
        buy: "'I'm a customer' चुनें, पास की दुकानें या ऑफ़र देखें, कार्ट में सामान जोड़ें और UPI QR या कैश ऑन डिलीवरी से ऑर्डर करें।",
        sell: "'I'm a farmer' चुनें, स्टोरफ़्रंट में किसी भी शेल्फ़ पर '+ Add item' दबाकर फ़ोटो, दाम और मात्रा डालें।",
        pay: "आप विक्रेता के UPI QR (GPay, PhonePe), Razorpay या कैश ऑन डिलीवरी से भुगतान कर सकते हैं।",
        safety: "किसी भी खाद या कीटनाशक के उपयोग और चेतावनी के लिए More → Help tool खोलें और नाम लिखें।",
        reviews: "किसान डैशबोर्ड में Reviews टैब खोलकर ग्राहकों की रेटिंग और राय देखें।",
        fallback: "मैं खरीददारी, किसान स्टोर में उत्पाद जोड़ने, UPI भुगतान, रिव्यू और खाद सुरक्षा में मदद कर सकता हूँ। नीचे कोई विकल्प चुनें।"
      }
    },
    {
      id: "doi",
      name: "Dogri",
      nativeName: "डोगरी (Dogri)",
      speechLang: "hi-IN",
      ttsLang: "hi-IN",
      nativeVoiceNote: true,
      dir: "ltr",
      welcome: "नमस्ते जी! मैं एग्रीमार्ट मददगार आं। तुस बोलियै जां थल्ले दित्ते बटन दबाइयै समान खरीदने, फसल बेचने ते खाद-दवाई दी जानकारी लैई सकदे ओ।",
      placeholder: "लिखो जां माइक दबाइयै बोलो...",
      micListening: "सुना करदा आं...",
      micUnsupported: "इस ब्राउज़र च वॉइस इनपुट नेईं चलदा; लिखो जां बटन दबाओ।",
      speakOn: "आवाज़ चालू",
      speakOff: "चुप",
      chips: [
        { intent: "buy", label: "समान कि'यां खरीदना?" },
        { intent: "sell", label: "फसल कि'यां बेचनी?" },
        { intent: "pay", label: "UPI / नकद पैसे" },
        { intent: "safety", label: "खाद-दवाई सहायता" },
        { intent: "reviews", label: "ग्राहकें दी राय" }
      ],
      replies: {
        buy: "'I'm a customer' चुनो, नेड़े दी दुकानें दिक्खो, कार्ट च समान पाओ ते UPI QR जां कैश ऑन डिलीवरी कन्नै आर्डर करो।",
        sell: "'I'm a farmer' चुनो, अपनी दुकान च '+ Add item' दबाइयै फसल दी फोटो, कीमत ते वजन पाओ।",
        pay: "तुस सीधे किसान दे UPI QR, Razorpay जां कैश ऑन डिलीवरी राहीं पैसे देई सकदे ओ।",
        safety: "कोई बी खाद जां दवाई बरतने शा पैह्ले More → Help tool च जाइयै ओह्दे नुकसान ते तरीके दी जांच करो।",
        reviews: "अपने डैशबोर्ड च Reviews पर जाइयै दिक्खो जे ग्राहकें तुंदे समान बारे क्या आक्खेआ ऐ।",
        fallback: "मैं तुंदी दुकान खोलने, समान खरीदने, पैसे देने ते खाद सुरक्षा च मदद करी सकदा आं। थल्ले बटने पर क्लिक करो।"
      }
    },
    {
      id: "ks",
      name: "Kashmiri",
      nativeName: "کٲشُر / कॉशुर",
      speechLang: "ur-IN",
      ttsLang: "hi-IN",
      nativeVoiceNote: true,
      dir: "ltr",
      welcome: "آداب / नमस्कार! بؤ چھُس ایگری مارٹ مددگار۔ تُہؠ ہؠکِو بٔلِتھ یا بٹن دَبٲوِتھ چیز مۄل ہؠتھ، فصل کٔنِتھ تہٕ کھادِ ہُنٛد حال پٔرِتھ۔",
      placeholder: "لیکھو یا مائیک دَبٲوِتھ بولِو...",
      micListening: "بوزان چھُس...",
      micUnsupported: "یَتھ براؤزرس منٛز آواز چھَنہٕ سپورٹ کَران؛ مہربٲنی کٔرِتھ لیکھو یا بٹن دَبٲوِو۔",
      speakOn: "آواز چالو",
      speakOff: "بند",
      chips: [
        { intent: "buy", label: "چیز کِتھ کٔنؠ ہؠکون؟" },
        { intent: "sell", label: "فصل کِتھ کٔنؠ کٔنون؟" },
        { intent: "pay", label: "UPI / کیش پیمنٹ" },
        { intent: "safety", label: "کھاد تہٕ دواہ مدد" },
        { intent: "reviews", label: "کسٹمر ریویو وُچھو" }
      ],
      replies: {
        buy: "'I'm a customer' ژٲرِو، نزدیٖکی دُکان وُچھِو، کارٹَس منٛز چیز تھٲوِو تہٕ UPI یا کیش آن ڈیلیوری سۭتؠ آرڈر کٔرِو۔",
        sell: "'I'm a farmer' ژٲرِو تہٕ '+ Add item' دَبٲوِتھ پنٕنؠ فصل، فوٹو تہٕ قیمت دَرٕج کٔرِو۔",
        pay: "تُہؠ ہؠکِو سیدھے UPI QR، Razorpay یا کیش آن ڈیلیوری ذٔریعہٕ پیمنٹ کٔرِتھ۔",
        safety: "کانٛہہ تہِ کھاد یا دواہ اِستِمال کرنہٕ برونٛہہ More → Help tool منٛز وُچھِو۔",
        reviews: "فارمر ڈیش بورڈس منٛز Reviews ٹیب کھولِتھ گاہکن ہٕنٛز راے وُچھِو۔",
        fallback: "بؤ ہؠکۆ چیز ہؠنَس، فصل کٕنَنَس، پیمنٹس تہٕ کھادِ ہٕنٛز معلومات دِنَس منٛز مدد کٔرِتھ۔"
      }
    },
    {
      id: "ur",
      name: "Urdu",
      nativeName: "اردو",
      speechLang: "ur-IN",
      ttsLang: "ur-PK",
      nativeVoiceNote: false,
      dir: "rtl",
      welcome: "السلام علیکم! میں ایگری مارٹ اسسٹنٹ ہوں۔ آپ بول کر یا نیچے دیے گئے بٹن دبا کر خریداری، فصل فروخت، ریویوز یا کھاد کی معلومات حاصل کر سکتے ہیں۔",
      placeholder: "لکھیں یا مائیک دبا کر بولیں...",
      micListening: "سن رہا ہوں...",
      micUnsupported: "اس براؤزر میں وائس ان پٹ دستیاب نہیں ہے؛ براہِ کرم لکھیں یا نیچے بٹن منتخب کریں۔",
      speakOn: "آواز آن",
      speakOff: "خاموش",
      chips: [
        { intent: "buy", label: "سامان کیسے خریدیں؟" },
        { intent: "sell", label: "کسان فصل کیسے بیچیں؟" },
        { intent: "pay", label: "UPI / نقد ادائیگی" },
        { intent: "safety", label: "کھاد اور دوا کی معلومات" },
        { intent: "reviews", label: "ریویوز دیکھیں" }
      ],
      replies: {
        buy: "'I'm a customer' منتخب کریں، قریبی دکانیں دیکھیں، کارٹ میں سامان شامل کریں اور UPI QR یا کیش آن ڈیلیوری سے آرڈر کریں۔",
        sell: "'I'm a farmer' منتخب کریں اور '+ Add item' دبا کر اپنی مصنوعات کی تصویر، قیمت اور مقدار شامل کریں۔",
        pay: "آپ دکاندار کے UPI QR، Razorpay یا کیش آن ڈیلیوری کے ذریعے ادائیگی کر سکتے ہیں۔",
        safety: "کسی بھی کھاد یا اسپرے کے استعمال سے پہلے More → Help tool کھول کر احتیاطی تدابیر چیک کریں۔",
        reviews: "اپنے کسان ڈیش بورڈ میں Reviews سیکشن کھول کر گاہکوں کی رائے دیکھیں۔",
        fallback: "میں خریداری، کسان اسٹور، ادائیگی، ریویوز اور کھاد کی حفاظت کے بارے میں مدد کر سکتا ہوں۔"
      }
    },
    {
      id: "phr",
      name: "Pahari",
      nativeName: "पहाड़ी / پہاڑی",
      speechLang: "hi-IN",
      ttsLang: "hi-IN",
      nativeVoiceNote: true,
      dir: "ltr",
      welcome: "सलाम / नमस्ते! मैं एग्रीमार्ट मददगार हां। तुस बोलियै जां थल्ले बटन दबाइयै समान खरीदने, फसल बेचने ते खाद दी जाणकारी लेई सकदे ओ।",
      placeholder: "लिखो जां माइक दबाइयै बोलो...",
      micListening: "सुनना पया हां...",
      micUnsupported: "इस ब्राउज़र च आवाज़ नहीं चलदी; लिखो जां बटन दबाओ।",
      speakOn: "आवाज़ चालु",
      speakOff: "चुप",
      chips: [
        { intent: "buy", label: "समान किवें खरीदिए?" },
        { intent: "sell", label: "फसल किवें बेचिए?" },
        { intent: "pay", label: "UPI / कैश पेमेंट" },
        { intent: "safety", label: "खाद-दवाई मदद" },
        { intent: "reviews", label: "रिव्यू दिक्खो" }
      ],
      replies: {
        buy: "'I'm a customer' चुणो, नेड़े दे स्टोर दिक्खो, कार्ट च समान पाओ ते UPI जां कैश ऑन डिलीवरी नाल आर्डर करो।",
        sell: "'I'm a farmer' चुणो, '+ Add item' दबाइयै फोटो, मोल ते मात्रा पाओ।",
        pay: "तुस UPI QR, Razorpay जां कैश ऑन डिलीवरी नाल पैसे देई सकदे ओ।",
        safety: "खाद जां दवाई वापरने तों पैह्लें More → Help tool विच नाम लिखियै जांच कर लओ।",
        reviews: "फार्मर डैशबोर्ड विच Reviews खोलियै लोकां दी राय दिक्खो।",
        fallback: "मैं समान खरीदने, बेचने, पेमेंट ते खाद-दवाई दी जानकारी विच मदद कर सकदा हां।"
      }
    },
    {
      id: "kht",
      name: "Kishtwari",
      nativeName: "किश्तवाड़ी / کشتواڑی",
      speechLang: "hi-IN",
      ttsLang: "hi-IN",
      nativeVoiceNote: true,
      dir: "ltr",
      welcome: "नमस्कार / आदाब! बु छुस एग्रीमार्ट मददगार। तुह्य बोइलय जां बٹن दबाइयै चीज मोल हेथ, फसल बेचिय ते खाद-दवाई जानकारी नी सकिव।",
      placeholder: "लिखिव जां माइक दबाइव...",
      micListening: "बोजान छुस...",
      micUnsupported: "अथ ब्राउज़र मंज़ आवाज़ काम न करन; लिखिव जां बٹن दबाइव।",
      speakOn: "आवाज़ चालु",
      speakOff: "बंद",
      chips: [
        { intent: "buy", label: "चीज किथ कनीं हेय?" },
        { intent: "sell", label: "फसल किथ कनीं बेचिय?" },
        { intent: "pay", label: "UPI / नकद पेमेंट" },
        { intent: "safety", label: "खाद-दवाई सुरक्षा" },
        { intent: "reviews", label: "रिव्यू वुछिव" }
      ],
      replies: {
        buy: "'I'm a customer' चुणिव, नज़दीकी दुकान वुछिव, कार्ट मंज़ चीज थविय ते UPI जां कैश ऑन डिलीवरी स्यथ ऑर्डर करिव।",
        sell: "'I'm a farmer' चुणिव ते '+ Add item' दबाइयै फोटो, मोल ते वजन दर्ज करिव।",
        pay: "तुह्य UPI QR, Razorpay जां कैश ऑन डिलीवरी स्यथ पेमेंट करी सकिव।",
        safety: "कांह त खाद जां दवाई इस्तेमाल करने ब्रोंठ More → Help tool मंज़ जांच करिव।",
        reviews: "फार्मर डैशबोर्ड मंज़ Reviews खोलिय ग्राहकें हुंद राय वुछिव।",
        fallback: "बु चीज हेनस, फसल बेचनस, पेमेंट ते खाद मदद मंज़ तुहंज़ मदद करी सकस।"
      }
    },
    {
      id: "bhd",
      name: "Bhadarwahi",
      nativeName: "भद्रवाही (Bhadarwahi)",
      speechLang: "hi-IN",
      ttsLang: "hi-IN",
      nativeVoiceNote: true,
      dir: "ltr",
      welcome: "नमस्कार जी! अऊं एग्रीमार्ट मददगार आं। तुस बोलियै जां बटन दबाइयै समान घिन्नी सकदे, फसल बेची सकदे ते खाद-दवाई दी जानकारी लैई सकदे।",
      placeholder: "लिखो जां माइक दबाइयै बोलो...",
      micListening: "सुणदा आं...",
      micUnsupported: "इस ब्राउज़र मंझ वॉइस इनपुट नीं चल्दा; लिखो जां बटन दबाओ।",
      speakOn: "आवाज़ चालु",
      speakOff: "चुप",
      chips: [
        { intent: "buy", label: "समान कियां घिन्नणा?" },
        { intent: "sell", label: "फसल कियां बेचणी?" },
        { intent: "pay", label: "UPI / कैश देना" },
        { intent: "safety", label: "खाद-दवाई जांच" },
        { intent: "reviews", label: "ग्राहक रिव्यू हेरो" }
      ],
      replies: {
        buy: "'I'm a customer' चुणो, नेड़े दी हट्टी हेरो, कार्ट मंझ पाओ ते UPI QR जां कैश ऑन डिलीवरी कन्ने ऑर्डर करो।",
        sell: "'I'm a farmer' चुणो ते '+ Add item' दबाइयै फोटो, मोल ते तोल लिखो।",
        pay: "तुस सीधे UPI QR, Razorpay जां कैश ऑन डिलीवरी कन्ने पैसे देई सकदे।",
        safety: "कोई बी खाद जां दवाई लाणे तां पैह्लें More → Help tool मंझ नावं लिखियै हेरो।",
        reviews: "फार्मर डैशबोर्ड मंझ Reviews खोलियै ग्राहकें दी राय हेरो।",
        fallback: "अऊं समान घिन्नणे, बेचणे, पेमेंट ते खाद सुरक्षा मंझ तुंदी मदद करी सकदा आं।"
      }
    },
    {
      id: "gju",
      name: "Gojri",
      nativeName: "गोजरी / گوجری",
      speechLang: "hi-IN",
      ttsLang: "hi-IN",
      nativeVoiceNote: true,
      dir: "ltr",
      welcome: "अस्सलाम अलैकुम / नमस्ते! मैं एग्रीमार्ट मददगार हां। तुस बोलके या बटन दबाके सौदा खरीद सको, फसल बेच सको ते खाद-दवाई की जानकारी ले सको।",
      placeholder: "लिखो या माइक दबाके बोलो...",
      micListening: "सुण रयो हां...",
      micUnsupported: "इस ब्राउज़र में आवाज़ कोनी चाले; लिखो या नीचे बटन दबाओ।",
      speakOn: "आवाज़ चालु",
      speakOff: "बंद",
      chips: [
        { intent: "buy", label: "सौदा किकर खरीदां?" },
        { intent: "sell", label: "फसल किकर बेचां?" },
        { intent: "pay", label: "UPI / नकद पेमेंट" },
        { intent: "safety", label: "खाद-दवाई मदद" },
        { intent: "reviews", label: "रिव्यू देखो" }
      ],
      replies: {
        buy: "'I'm a customer' चुणो, नेड़े का स्टोर देखो, कार्ट में डालो ते UPI QR या कैश ऑन डिलीवरी नाल ऑर्डर करो।",
        sell: "'I'm a farmer' चुणो ते '+ Add item' दबाके फोटो, दाम ते वजन डालो।",
        pay: "तुस सीधा किसान के UPI QR, Razorpay या कैश ऑन डिलीवरी नाल पैसे दे सको।",
        safety: "कोई भी खाद या दवाई इस्तेमाल करणे सूं पैह्लें More → Help tool में जाके जांच कर लो।",
        reviews: "फार्मर डैशबोर्ड में Reviews खोलके ग्राहक की राय देखो।",
        fallback: "मैं सौदा खरीदने, फसल बेचने, पेमेंट ते खाद सुरक्षा में तुमारी मदद कर सकूं।"
      }
    }
  ];

  // Cross-language keyword matcher (English + Romanized + Devanagari + Perso-Arabic)
  function detectIntent(text) {
    const q = (text || "").toLowerCase();
    if (/review|rating|feedback|रिव्यू|राय|ریویو|راے|ग्राहकें|हेरो/.test(q)) return "reviews";
    if (/fertilizer|pesticide|urea|herbicide|chemical|safety|help tool|खाद|दवाई|दवा|کھاد|دواہ|دوا|सुरक्षा|जांच/.test(q)) return "safety";
    if (/upi|qr|pay|cash|cod|razorpay|गूगल पे|पैसे|नकद|भुगतान|ادائیگی|پیمنٹ|کیش/.test(q)) return "pay";
    if (/sell|farmer|add item|storefront|shelf|upload|बेच|किसान|फसल|کسان|فصل|کٔنون|बेचणी|बेचां/.test(q)) return "sell";
    if (/buy|order|cart|shop|store|nearby|offer|खरीद|सामान|सौदा|दुकान|چیز|مۄل|خریدیں|घिन्नणा/.test(q)) return "buy";
    return "fallback";
  }

  // Navigate directly inside Agrimart's real DOM when embedded in Agrimart
  function navigateAgrimartIfPresent(intent) {
    const selectorMap = {
      buy: ['a[href="#customerStoresPage"]', 'a[href="#customerOffersPage"]', 'button[data-role="customer"]'],
      sell: ['#itemGrid button', 'a[href="#guestView"]', 'button[data-role="vendor"]'],
      pay: ['a[href="#customerCart"]', '#openCheckout'],
      safety: ['a[href="#helpTool"]'],
      reviews: ['a[href="#reviews"]']
    };
    const candidates = selectorMap[intent] || [];
    for (const sel of candidates) {
      const el = document.querySelector(sel);
      if (el && el.offsetParent !== null) {
        el.click();
        return;
      }
    }
    // Fallback for hidden menu items inside Farmer "More" menu
    if (intent === "safety") {
      const helpLink = document.querySelector('a[href="#helpTool"]');
      if (helpLink) helpLink.click();
    }
  }

  const STORAGE_KEY = "agrimart_voice_lang";
  let currentLangId = localStorage.getItem(STORAGE_KEY) || "en";
  if (!LANGUAGES.some((l) => l.id === currentLangId)) currentLangId = "en";
  let ttsEnabled = true;
  let recognition = null;
  let isListening = false;

  function getLang() {
    return LANGUAGES.find((l) => l.id === currentLangId) || LANGUAGES[0];
  }

  function speakText(text, langCode) {
    if (!ttsEnabled || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = langCode;
      utter.rate = 0.96;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Ignore speech synthesis errors on restricted environments
    }
  }

  function injectStyles() {
    if (document.getElementById("agrimart-voice-bot-styles")) return;
    const style = document.createElement("style");
    style.id = "agrimart-voice-bot-styles";
    style.textContent = `
      #agrimart-vb-root {
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 99999;
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      }
      #agrimart-vb-fab {
        display: flex;
        align-items: center;
        gap: 8px;
        background: #1a3324;
        color: #f5f2eb;
        border: 1.5px solid #8fb996;
        border-radius: 999px;
        padding: 12px 18px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
      }
      #agrimart-vb-fab:hover {
        background: #244532;
      }
      #agrimart-vb-panel {
        display: none;
        flex-direction: column;
        width: min(370px, calc(100vw - 24px));
        height: min(540px, calc(100vh - 90px));
        background: #16261d;
        color: #f5f2eb;
        border: 1px solid #3c5a47;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.5);
        margin-bottom: 12px;
      }
      #agrimart-vb-panel.open {
        display: flex;
      }
      .agrimart-vb-header {
        background: #101d15;
        padding: 12px 14px;
        border-bottom: 1px solid #2e4838;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .agrimart-vb-title {
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 0.02em;
      }
      .agrimart-vb-controls {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .agrimart-vb-btn-sm {
        background: #243b2d;
        color: #e9e4d9;
        border: 1px solid #3e5e4a;
        border-radius: 8px;
        padding: 5px 8px;
        font-size: 12px;
        cursor: pointer;
      }
      .agrimart-vb-langbar {
        padding: 8px 12px;
        background: #1c3124;
        border-bottom: 1px solid #2e4838;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .agrimart-vb-langrow {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .agrimart-vb-langrow label {
        font-size: 12px;
        color: #b7c9bd;
        white-space: nowrap;
      }
      #agrimart-vb-lang {
        flex: 1;
        background: #101d15;
        color: #f5f2eb;
        border: 1px solid #486b55;
        border-radius: 8px;
        padding: 6px 8px;
        font-size: 13px;
      }
      .agrimart-vb-note {
        font-size: 11px;
        color: #b7c9bd;
        line-height: 1.3;
      }
      #agrimart-vb-messages {
        flex: 1;
        overflow-y: auto;
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .agrimart-vb-msg {
        max-width: 88%;
        padding: 10px 12px;
        border-radius: 12px;
        font-size: 13.5px;
        line-height: 1.45;
      }
      .agrimart-vb-msg.bot {
        align-self: flex-start;
        background: #233b2d;
        border: 1px solid #355441;
      }
      .agrimart-vb-msg.user {
        align-self: flex-end;
        background: #d8e2cf;
        color: #132219;
        font-weight: 500;
      }
      .agrimart-vb-replay {
        margin-top: 6px;
        background: transparent;
        border: 1px solid #567a63;
        color: #cfe0d4;
        border-radius: 6px;
        padding: 2px 7px;
        font-size: 11px;
        cursor: pointer;
      }
      #agrimart-vb-chips {
        padding: 8px 12px;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        border-top: 1px solid #2a4234;
        background: #14221a;
      }
      .agrimart-vb-chip {
        background: #22382b;
        color: #e9e4d9;
        border: 1px solid #446651;
        border-radius: 999px;
        padding: 5px 10px;
        font-size: 12px;
        cursor: pointer;
      }
      .agrimart-vb-chip:hover {
        background: #2d4b3a;
      }
      .agrimart-vb-inputbar {
        display: flex;
        gap: 6px;
        padding: 10px 12px;
        background: #101d15;
        border-top: 1px solid #2e4838;
      }
      #agrimart-vb-input {
        flex: 1;
        background: #1c3124;
        color: #f5f2eb;
        border: 1px solid #456852;
        border-radius: 10px;
        padding: 8px 10px;
        font-size: 13px;
      }
      #agrimart-vb-mic {
        background: #2f573f;
        color: #fff;
        border: 1px solid #6fa381;
        border-radius: 10px;
        padding: 0 12px;
        font-size: 15px;
        cursor: pointer;
      }
      #agrimart-vb-mic.listening {
        background: #b9382c;
        border-color: #f39a91;
      }
      #agrimart-vb-send {
        background: #dce5d3;
        color: #132219;
        border: none;
        border-radius: 10px;
        padding: 0 12px;
        font-weight: 700;
        font-size: 13px;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  function buildUI() {
    injectStyles();
    if (document.getElementById("agrimart-vb-root")) return;

    const root = document.createElement("div");
    root.id = "agrimart-vb-root";
    root.innerHTML = `
      <div id="agrimart-vb-panel" role="dialog" aria-label="Agrimart Voice Assistant">
        <div class="agrimart-vb-header">
          <div class="agrimart-vb-title">Agrimart Voice Help</div>
          <div class="agrimart-vb-controls">
            <button type="button" id="agrimart-vb-tts" class="agrimart-vb-btn-sm"></button>
            <button type="button" id="agrimart-vb-close" class="agrimart-vb-btn-sm" aria-label="Close voice assistant">✕</button>
          </div>
        </div>
        <div class="agrimart-vb-langbar">
          <div class="agrimart-vb-langrow">
            <label for="agrimart-vb-lang">Language:</label>
            <select id="agrimart-vb-lang" aria-label="Select language"></select>
          </div>
          <div id="agrimart-vb-note" class="agrimart-vb-note"></div>
        </div>
        <div id="agrimart-vb-messages" aria-live="polite"></div>
        <div id="agrimart-vb-chips"></div>
        <form id="agrimart-vb-form" class="agrimart-vb-inputbar">
          <button type="button" id="agrimart-vb-mic" title="Speak" aria-label="Speak">🎤</button>
          <input id="agrimart-vb-input" type="text" autocomplete="off" />
          <button id="agrimart-vb-send" type="submit">Send</button>
        </form>
      </div>
      <button type="button" id="agrimart-vb-fab" aria-label="Open local language voice assistant">
        <span>🎤</span>
        <span>Voice Help (9 Languages)</span>
      </button>
    `;
    document.body.appendChild(root);

    const panel = document.getElementById("agrimart-vb-panel");
    const fab = document.getElementById("agrimart-vb-fab");
    const closeBtn = document.getElementById("agrimart-vb-close");
    const ttsBtn = document.getElementById("agrimart-vb-tts");
    const langSelect = document.getElementById("agrimart-vb-lang");
    const noteEl = document.getElementById("agrimart-vb-note");
    const messagesEl = document.getElementById("agrimart-vb-messages");
    const chipsEl = document.getElementById("agrimart-vb-chips");
    const form = document.getElementById("agrimart-vb-form");
    const input = document.getElementById("agrimart-vb-input");
    const micBtn = document.getElementById("agrimart-vb-mic");

    LANGUAGES.forEach((lang) => {
      const opt = document.createElement("option");
      opt.value = lang.id;
      opt.textContent = `${lang.name} — ${lang.nativeName}`;
      langSelect.appendChild(opt);
    });
    langSelect.value = currentLangId;

    function addMessage(sender, text, langObj, shouldSpeak) {
      const div = document.createElement("div");
      div.className = `agrimart-vb-msg ${sender}`;
      div.dir = langObj.dir || "ltr";
      const body = document.createElement("div");
      body.textContent = text;
      div.appendChild(body);

      if (sender === "bot") {
        const replay = document.createElement("button");
        replay.type = "button";
        replay.className = "agrimart-vb-replay";
        replay.textContent = "🔊 Listen";
        replay.addEventListener("click", () => speakText(text, langObj.ttsLang));
        div.appendChild(replay);
        if (shouldSpeak) speakText(text, langObj.ttsLang);
      }

      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function renderLanguageUI(speakWelcome) {
      const lang = getLang();
      ttsBtn.textContent = ttsEnabled ? `🔊 ${lang.speakOn}` : `🔇 ${lang.speakOff}`;
      input.placeholder = lang.placeholder;
      input.dir = lang.dir || "ltr";
      noteEl.textContent = lang.nativeVoiceNote
        ? `Regional phrase pack active for ${lang.name}; browser voice uses Hindi/Urdu speech fallback.`
        : `Native ${lang.name} voice & text support active.`;

      chipsEl.innerHTML = "";
      lang.chips.forEach((chip) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "agrimart-vb-chip";
        btn.textContent = chip.label;
        btn.addEventListener("click", () => {
          addMessage("user", chip.label, lang, false);
          const reply = lang.replies[chip.intent] || lang.replies.fallback;
          addMessage("bot", reply, lang, true);
          navigateAgrimartIfPresent(chip.intent);
        });
        chipsEl.appendChild(btn);
      });

      messagesEl.innerHTML = "";
      addMessage("bot", lang.welcome, lang, speakWelcome);
    }

    function handleQuery(rawText) {
      const query = rawText.trim();
      if (!query) return;
      const lang = getLang();
      addMessage("user", query, lang, false);
      const intent = detectIntent(query);
      const reply = lang.replies[intent] || lang.replies.fallback;
      addMessage("bot", reply, lang, true);
      navigateAgrimartIfPresent(intent);
    }

    fab.addEventListener("click", () => {
      const isOpen = panel.classList.toggle("open");
      if (isOpen && messagesEl.children.length === 0) {
        renderLanguageUI(false);
      }
    });

    closeBtn.addEventListener("click", () => {
      panel.classList.remove("open");
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    });

    ttsBtn.addEventListener("click", () => {
      ttsEnabled = !ttsEnabled;
      if (!ttsEnabled && "speechSynthesis" in window) window.speechSynthesis.cancel();
      const lang = getLang();
      ttsBtn.textContent = ttsEnabled ? `🔊 ${lang.speakOn}` : `🔇 ${lang.speakOff}`;
    });

    langSelect.addEventListener("change", () => {
      currentLangId = langSelect.value;
      localStorage.setItem(STORAGE_KEY, currentLangId);
      renderLanguageUI(true);
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleQuery(input.value);
      input.value = "";
    });

    micBtn.addEventListener("click", () => {
      const lang = getLang();
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        addMessage("bot", lang.micUnsupported, lang, true);
        return;
      }
      if (isListening && recognition) {
        recognition.stop();
        return;
      }
      recognition = new SpeechRec();
      recognition.lang = lang.speechLang;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        isListening = true;
        micBtn.classList.add("listening");
        input.placeholder = lang.micListening;
      };
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || "";
        if (transcript) handleQuery(transcript);
      };
      recognition.onerror = () => {
        addMessage("bot", lang.micUnsupported, lang, false);
      };
      recognition.onend = () => {
        isListening = false;
        micBtn.classList.remove("listening");
        input.placeholder = getLang().placeholder;
      };
      recognition.start();
    });

    renderLanguageUI(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildUI);
  } else {
    buildUI();
  }
})();
