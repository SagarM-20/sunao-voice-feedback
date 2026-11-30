import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Mic,
  Square,
  Play,
  Pause,
  RotateCcw,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Volume2,
  VolumeX,
  QrCode,
  Sparkles,
  Store,
  MessageSquare,
  TrendingUp,
  ThumbsUp,
  ThumbsDown,
  AlertCircle,
  Clock,
  Globe,
  Edit3,
  ChevronRight,
  Check,
  X,
  Headphones,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Send,
  HelpCircle,
  Copy,
  ExternalLink,
  KeyRound,
  ChevronDown,
  ChevronUp,
  Sun,
  Moon,
  Smartphone,
  Monitor
} from 'lucide-react';

// ==========================================
// BRAND LOGO COMPONENT (Matches Uploaded Mark)
// ==========================================
function SunaoLogo({ size = 'md' }) {
  const sizes = {
    sm: { box: 'px-2.5 py-1.5 rounded-xl gap-2', barW: 3, heights: [7, 13, 18, 13, 7], text: 'text-base', dot: 'w-1.5 h-1.5' },
    md: { box: 'px-3.5 py-2 rounded-2xl gap-2.5', barW: 3.5, heights: [9, 17, 24, 17, 9], text: 'text-xl', dot: 'w-2 h-2' },
    lg: { box: 'px-5 py-3 rounded-2xl gap-3', barW: 4.5, heights: [12, 22, 30, 22, 12], text: 'text-2xl', dot: 'w-2.5 h-2.5' }
  };
  const s = sizes[size] || sizes.md;

  return (
    <div
      className={`inline-flex items-center ${s.box} bg-[#0A0A0A] shadow-md select-none border border-neutral-800`}
      aria-label="Sunao Logo"
    >
      {/* 5-bar symmetrical peach-amber vertical audio waveform */}
      <svg
        width={s.barW * 5 + 10}
        height={s.heights[2] + 2}
        viewBox={`0 0 ${s.barW * 5 + 10} ${s.heights[2] + 2}`}
        fill="none"
        aria-hidden="true"
      >
        {s.heights.map((h, idx) => {
          const x = idx * (s.barW + 2.5);
          const y = (s.heights[2] + 2 - h) / 2;
          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width={s.barW}
              height={h}
              rx={s.barW / 2}
              fill="#F4B87C"
            />
          );
        })}
      </svg>
      {/* Cream-white rounded wordmark + peach-amber period */}
      <span className={`${s.text} font-extrabold tracking-tight text-[#F5EFE6] leading-none flex items-baseline`}>
        Sunao
        <span className={`inline-block ${s.dot} rounded-full bg-[#F4B87C] ml-0.5`} />
      </span>
    </div>
  );
}

// ==========================================
// BUSINESS LOGO COMPONENT (Real Brand Logo + Fallbacks)
// ==========================================
function BusinessLogoBadge({ business, size = 'lg', isDark = false }) {
  const [imgStage, setImgStage] = useState(0); // 0 = Clearbit, 1 = Google Favicon, 2 = Emoji fallback

  useEffect(() => {
    setImgStage(0);
  }, [business.id]);

  const sizeClasses = {
    sm: 'w-10 h-10 rounded-xl p-1 text-xl',
    md: 'w-14 h-14 rounded-2xl p-1.5 text-2xl',
    lg: 'w-20 h-20 rounded-3xl p-2 text-4xl'
  };

  const borderClass =
    size === 'lg'
      ? isDark
        ? 'border-4 border-neutral-900 shadow-lg'
        : 'border-4 border-white shadow-lg'
      : isDark
      ? 'border border-neutral-700 shadow-sm'
      : 'border border-slate-200 shadow-sm';

  const currentSrc = imgStage === 0 ? business.logoUrl : imgStage === 1 ? business.logoFallbackUrl : null;

  if (!currentSrc) {
    return (
      <div
        className={`${sizeClasses[size] || sizeClasses.lg} ${business.logoBg} text-white flex items-center justify-center shrink-0 ${borderClass}`}
        aria-label={`${business.name} Logo`}
      >
        {business.logoIcon}
      </div>
    );
  }

  return (
    <div
      className={`${sizeClasses[size] || sizeClasses.lg} bg-white flex items-center justify-center overflow-hidden shrink-0 ${borderClass}`}
      aria-label={`${business.name} Logo`}
    >
      <img
        src={currentSrc}
        alt={`${business.name} logo`}
        className="w-full h-full object-contain"
        onError={() => setImgStage((prev) => prev + 1)}
      />
    </div>
  );
}

// ==========================================
// RUNTIME GEMINI API CONFIGURATION
// ==========================================
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || ''; // Runtime-provided when available; falls back cleanly to demo mode when empty

async function fetchGeminiWithBackoff(payload, retries = 3) {
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
  let delay = 1000;

  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        return await response.json();
      }
    } catch (err) {
      if (attempt === retries - 1) throw err;
    }
    await new Promise((r) => setTimeout(r, delay));
    delay *= 2;
  }
  throw new Error('Gemini API request unavailable');
}

// ==========================================
// 15 SUPPORTED LANGUAGES (ENGLISH + 14 INDIC)
// ==========================================
const SUPPORTED_LANGUAGES = [
  { code: 'English', label: 'English', native: 'English', ttsLang: 'en-IN', sttSupported: true },
  { code: 'Hindi', label: 'हिन्दी (Hindi)', native: 'हिन्दी', ttsLang: 'hi-IN', sttSupported: true },
  { code: 'Kannada', label: 'ಕನ್ನಡ (Kannada)', native: 'ಕನ್ನಡ', ttsLang: 'kn-IN', sttSupported: true },
  { code: 'Tamil', label: 'தமிழ் (Tamil)', native: 'தமிழ்', ttsLang: 'ta-IN', sttSupported: true },
  { code: 'Telugu', label: 'తెలుగు (Telugu)', native: 'తెలుగు', ttsLang: 'te-IN', sttSupported: true },
  { code: 'Bengali', label: 'বাংলা (Bengali)', native: 'বাংলা', ttsLang: 'bn-IN', sttSupported: true },
  { code: 'Marathi', label: 'मराठी (Marathi)', native: 'मराठी', ttsLang: 'mr-IN', sttSupported: true },
  { code: 'Gujarati', label: 'ગુજરાતી (Gujarati)', native: 'ગુજરાતી', ttsLang: 'gu-IN', sttSupported: true },
  { code: 'Malayalam', label: 'മലയാളം (Malayalam)', native: 'മലയാളം', ttsLang: 'ml-IN', sttSupported: true },
  { code: 'Punjabi', label: 'ਪੰਜਾਬੀ (Punjabi)', native: 'ਪੰਜਾਬੀ', ttsLang: 'pa-IN', sttSupported: true },
  { code: 'Odia', label: 'ଓଡ଼ିଆ (Odia)', native: 'ଓଡ଼ିଆ', ttsLang: 'or-IN', sttSupported: true },
  { code: 'Urdu', label: 'اردو (Urdu)', native: 'اردو', ttsLang: 'ur-IN', sttSupported: true },
  { code: 'Assamese', label: 'অসমীয়া (Assamese)', native: 'অসমীয়া', ttsLang: 'as-IN', sttSupported: false },
  { code: 'Kashmiri', label: 'कॉशुर / کٲشُر (Kashmiri)', native: 'कॉशुर / کٲشُر', ttsLang: 'ks-IN', sttSupported: false },
  { code: 'Meitei', label: 'ꯃꯤꯇꯩꯂꯣꯟ (Meitei)', native: 'ꯃꯤꯇꯩꯂꯣꯟ', ttsLang: 'mni-IN', sttSupported: false }
];

const UI_STRINGS = {
  English: {
    promptHeadline: '“How was your experience?”',
    speakOwnLang: 'Speak in your own language',
    rateLabel: 'Rate your overall vibe *',
    tapToSpeak: 'TAP TO SPEAK',
    stopBtn: 'STOP',
    consentText: 'I agree to record my voice feedback',
    testSamples: 'Test with sample spoken voices',
    submitBtn: 'Confirm & Submit Feedback',
    anotherBtn: 'Submit Another Response',
    closeBtn: 'Close Page',
    dashboardTitle: 'Ask About Your Customers by Voice',
    ownerAssistantBadge: 'Owner Voice Insights Assistant',
    dashboardSub: 'Tap the mic or select a question below for an instant spoken & written summary grounded in your stored reviews.',
    askPlaceholder: 'Ask e.g. "Which issue should I fix first?"',
    quickPromptsLabel: 'Tap a Voice Question to Ask:',
    totalReviewsLabel: 'Total Voice Reviews',
    posExpLabel: 'Positive Experience',
    mixedExpLabel: 'Mixed (Praise + Issue)',
    negExpLabel: 'Negative / Urgent',
    aspectBreakdownTitle: 'Aspect Sentiment Breakdown',
    prioritizedTitle: 'Prioritized Actionable Recommendations',
    recentFeedbackTitle: 'Recent Feedback',
    searchPlaceholder: 'Search feedback...',
    filterAll: 'All',
    filterPositive: 'Positive',
    filterMixed: 'Mixed',
    filterNegative: 'Negative',
    colDate: 'Date',
    colChannelLang: 'Channel / Language',
    colRating: 'Rating',
    colSentiment: 'Sentiment',
    colFeedback: 'Feedback',
    colAction: 'Action'
  },
  Hindi: {
    promptHeadline: '“आपका अनुभव कैसा रहा?”',
    speakOwnLang: 'अपनी भाषा में बोलें',
    rateLabel: 'एक इमोजी चुनें *',
    tapToSpeak: 'बोलने के लिए दबाएं',
    stopBtn: 'रोकें',
    consentText: 'मैं अपनी आवाज़ रिकॉर्ड करने की सहमति देता/देती हूँ',
    testSamples: 'नमूना आवाज़ों के साथ परीक्षण करें',
    submitBtn: 'पुष्टि करें और सबमिट करें',
    anotherBtn: 'एक और प्रतिक्रिया दें',
    closeBtn: 'पेज बंद करें',
    dashboardTitle: 'आवाज़ से अपने ग्राहकों के बारे में पूछें',
    ownerAssistantBadge: 'मालिक वॉयस इनसाइट्स सहायक',
    dashboardSub: 'समीक्षाओं पर आधारित त्वरित बोलने और लिखित सारांश के लिए माइक दबाएं या नीचे प्रश्न चुनें।',
    askPlaceholder: 'पूछें जैसे "मुझे पहले कौन सी समस्या ठीक करनी चाहिए?"',
    quickPromptsLabel: 'पूछने के लिए एक वॉयस प्रश्न चुनें:',
    totalReviewsLabel: 'कुल वॉयस समीक्षाएं',
    posExpLabel: 'सकारात्मक अनुभव',
    mixedExpLabel: 'मिश्रित (प्रशंसा + समस्या)',
    negExpLabel: 'नकारात्मक / तत्काल',
    aspectBreakdownTitle: 'पहलू भावना विश्लेषण',
    prioritizedTitle: 'प्राथमिकता वाले कार्रवाई योग्य सुझाव',
    recentFeedbackTitle: 'हालिया प्रतिक्रिया',
    searchPlaceholder: 'प्रतिक्रिया खोजें...',
    filterAll: 'सभी',
    filterPositive: 'सकारात्मक',
    filterMixed: 'मिश्रित',
    filterNegative: 'नकारात्मक',
    colDate: 'दिनांक',
    colChannelLang: 'माध्यम / भाषा',
    colRating: 'रेटिंग',
    colSentiment: 'भावना',
    colFeedback: 'प्रतिक्रिया',
    colAction: 'कार्रवाई'
  },
  Kannada: {
    promptHeadline: '“ನಿಮ್ಮ ಅನುಭವ ಹೇಗಿತ್ತು?”',
    speakOwnLang: 'ನಿಮ್ಮದೇ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ',
    rateLabel: 'ಒಂದು ಎಮೋಜಿ ಆಯ್ಕೆಮಾಡಿ *',
    tapToSpeak: 'ಮಾತನಾಡಲು ಒತ್ತಿರಿ',
    stopBtn: 'ನಿಲ್ಲಿಸಿ',
    consentText: 'ನನ್ನ ಧ್ವನಿ ಅಭಿಪ್ರಾಯವನ್ನು ರೆಕಾರ್ಡ್ ಮಾಡಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ',
    testSamples: 'ಮಾದರಿ ಧ್ವನಿಗಳೊಂದಿಗೆ ಪರೀಕ್ಷಿಸಿ',
    submitBtn: 'ದೃಢೀಕರಿಸಿ ಮತ್ತು ಸಲ್ಲಿಸಿ',
    anotherBtn: 'ಮತ್ತೊಂದು ಅಭಿಪ್ರಾಯ ನೀಡಿ',
    closeBtn: 'ಪುಟ ಮುಚ್ಚಿ',
    dashboardTitle: 'ಧ್ವನಿಯ ಮೂಲಕ ಗ್ರಾಹಕರ ಅಭಿಪ್ರಾಯ ಕೇಳಿ',
    ownerAssistantBadge: 'ಮಾಲೀಕರ ಧ್ವನಿ ಒಳನೋಟ ಸಹಾಯಕ',
    dashboardSub: 'ತ್ವರಿತ ಧ್ವನಿ ಮತ್ತು ಲಿಖಿತ ಸಾರಾಂಶಕ್ಕಾಗಿ ಮೈಕ್ ಒತ್ತಿರಿ ಅಥವಾ ಕೆಳಗಿನ ಪ್ರಶ್ನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    askPlaceholder: 'ಕೇಳಿ ಉದಾ. "ನಾನು ಮೊದಲು ಯಾವ ಸಮಸ್ಯೆಯನ್ನು ಸರಿಪಡಿಸಬೇಕು?"',
    quickPromptsLabel: 'ಕೇಳಲು ಧ್ವನಿ ಪ್ರಶ್ನೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ:',
    totalReviewsLabel: 'ಒಟ್ಟು ಧ್ವನಿ ವಿಮರ್ಶೆಗಳು',
    posExpLabel: 'ಸಕಾರಾತ್ಮಕ ಅನುಭವ',
    mixedExpLabel: 'ಮಿಶ್ರ (ಪ್ರಶಂಸೆ + ಸಮಸ್ಯೆ)',
    negExpLabel: 'ನಕಾರಾತ್ಮಕ / ತುರ್ತು',
    aspectBreakdownTitle: 'ಅಂಶಗಳ ಭಾವನೆ ವಿಶ್ಲೇಷಣೆ',
    prioritizedTitle: 'ಆದ್ಯತೆಯ ಕ್ರಮಬದ್ಧ ಶಿಫಾರಸುಗಳು',
    recentFeedbackTitle: 'ಇತ್ತೀಚಿನ ಅಭಿಪ್ರಾಯ',
    searchPlaceholder: 'ಅಭಿಪ್ರಾಯ ಹುಡುಕಿ...',
    filterAll: 'ಎಲ್ಲಾ',
    filterPositive: 'ಸಕಾರಾತ್ಮಕ',
    filterMixed: 'ಮಿಶ್ರ',
    filterNegative: 'ನಕಾರಾತ್ಮಕ',
    colDate: 'ದಿನಾಂಕ',
    colChannelLang: 'ಮಾಧ್ಯಮ / ಭಾಷೆ',
    colRating: 'ರೇಟಿಂಗ್',
    colSentiment: 'ಭಾವನೆ',
    colFeedback: 'ಅಭಿಪ್ರಾಯ',
    colAction: 'ಕ್ರಮ'
  },
  Tamil: {
    promptHeadline: '“உங்கள் அனுபவம் எப்படி இருந்தது?”',
    speakOwnLang: 'உங்கள் சொந்த மொழியில் பேசுங்கள்',
    rateLabel: 'உங்கள் உணர்வைத் தேர்ந்தெடுக்கவும் *',
    tapToSpeak: 'பேச தட்டவும்',
    stopBtn: 'நிறுத்து',
    consentText: 'எனது குரல் கருத்தைப் பதிவு செய்ய சம்மதிக்கிறேன்',
    testSamples: 'மாதிரி குரல்களுடன் சோதிக்கவும்',
    submitBtn: 'உறுதிப்படுத்தி சமர்ப்பிக்கவும்',
    anotherBtn: 'மற்றொரு கருத்தை சமர்ப்பிக்கவும்',
    closeBtn: 'பக்கத்தை மூடு',
    dashboardTitle: 'குரல் மூலம் வாடிக்கையாளர் கருத்துகளைக் கேளுங்கள்',
    ownerAssistantBadge: 'உரிமையாளர் குரல் நுண்ணறிவு உதவியாளர்',
    dashboardSub: 'உடனடி குரல் மற்றும் எழுத்துச் சுருக்கத்தைப் பெற மைக்கைத் தட்டவும் அல்லது கீழே உள்ள கேள்வியைத் தேர்ந்தெடுக்கவும்.',
    askPlaceholder: 'கேளுங்கள் எ.கா. "நான் முதலில் எந்தப் பிரச்சனையை சரிசெய்ய வேண்டும்?"',
    quickPromptsLabel: 'கேட்க ஒரு குரல் கேள்வியைத் தட்டவும்:',
    totalReviewsLabel: 'மொத்த குரல் மதிப்புரைகள்',
    posExpLabel: 'நேர்மறையான அனுபவம்',
    mixedExpLabel: 'கலவையானது (பாராட்டு + சிக்கல்)',
    negExpLabel: 'எதிர்மறை / அவசரம்',
    aspectBreakdownTitle: 'அம்ச உணர்வு பகுப்பாய்வு',
    prioritizedTitle: 'முன்னுரிமை அளிக்கப்பட்ட பரிந்துரைகள்',
    recentFeedbackTitle: 'சமீபத்திய கருத்துகள்',
    searchPlaceholder: 'கருத்துகளைத் தேடுங்கள்...',
    filterAll: 'அனைத்தும்',
    filterPositive: 'நேர்மறை',
    filterMixed: 'கலவை',
    filterNegative: 'எதிர்மறை',
    colDate: 'தேதி',
    colChannelLang: 'சேனல் / மொழி',
    colRating: 'மதிப்பீடு',
    colSentiment: 'உணர்வு',
    colFeedback: 'கருத்து',
    colAction: 'செயல்'
  },
  Telugu: {
    promptHeadline: '“మీ అనుభవం ఎలా ఉంది?”',
    speakOwnLang: 'మీ స్వంత భాషలో మాట్లాడండి',
    rateLabel: 'ఒక ఎమోజీని ఎంచుకోండి *',
    tapToSpeak: 'మాట్లాడటానికి నొక్కండి',
    stopBtn: 'ఆపండి',
    consentText: 'నా వాయిస్ ఫీడ్‌బ్యాక్ రికార్డ్ చేయడానికి నేను అంగీకరిస్తున్నాను',
    testSamples: 'నమూనా స్వరాలతో పరీక్షించండి',
    submitBtn: 'నిర్ధారించి సమర్పించండి',
    anotherBtn: 'మరొక అభిప్రాయం ఇవ్వండి',
    closeBtn: 'పేజీ మూసివేయండి',
    dashboardTitle: 'వాయిస్ ద్వారా మీ కస్టమర్ల గురించి అడగండి',
    ownerAssistantBadge: 'యజమాని వాయిస్ ఇన్‌సైట్స్ అసిస్టెంట్',
    dashboardSub: 'తక్షణ వాయిస్ మరియు వ్రాతపూర్వక సారాంశం కోసం మైక్ నొక్కండి లేదా దిగువ ప్రశ్నను ఎంచుకోండి.',
    askPlaceholder: 'అడగండి ఉదా. "నేను మొదట ఏ సమస్యను పరిష్కరించాలి?"',
    quickPromptsLabel: 'అడగడానికి వాయిస్ ప్రశ్నను నొక్కండి:',
    totalReviewsLabel: 'మొత్తం వాయిస్ సమీక్షలు',
    posExpLabel: 'సానుకూల అనుభవం',
    mixedExpLabel: 'మిశ్రమ (ప్రశంస + సమస్య)',
    negExpLabel: 'ప్రతికూల / అత్యవసర',
    aspectBreakdownTitle: 'అంశాల సెంటిమెంట్ విశ్లేషణ',
    prioritizedTitle: 'ప్రాధాన్యత గల సిఫార్సులు',
    recentFeedbackTitle: 'ఇటీవలి అభిప్రాయం',
    searchPlaceholder: 'అభిప్రాయాన్ని శోధించండి...',
    filterAll: 'అన్నీ',
    filterPositive: 'సానుకూల',
    filterMixed: 'మిశ్రమ',
    filterNegative: 'ప్రతికూల',
    colDate: 'తేదీ',
    colChannelLang: 'ఛానెల్ / భాష',
    colRating: 'రేటింగ్',
    colSentiment: 'సెంటిమెంట్',
    colFeedback: 'అభిప్రాయం',
    colAction: 'చర్య'
  },
  Bengali: {
    promptHeadline: '“আপনার অভিজ্ঞতা কেমন ছিল?”',
    speakOwnLang: 'আপনার নিজের ভাষায় কথা বলুন',
    rateLabel: 'একটি ইমোজি বেছে নিন *',
    tapToSpeak: 'কথা বলতে ট্যাপ করুন',
    stopBtn: 'থামুন',
    consentText: 'আমি আমার ভয়েস ফিডব্যাক রেকর্ড করতে সম্মত',
    testSamples: 'নমুনা কণ্ঠস্বর দিয়ে পরীক্ষা করুন',
    submitBtn: 'নিশ্চিত করুন ও জমা দিন',
    anotherBtn: 'আরেকটি মতামত দিন',
    closeBtn: 'পৃষ্ঠা বন্ধ করুন',
    dashboardTitle: 'ভয়েসের মাধ্যমে আপনার গ্রাহকদের সম্পর্কে জিজ্ঞাসা করুন',
    ownerAssistantBadge: 'মালিক ভয়েস ইনসাইটস সহকারী',
    dashboardSub: 'তাৎক্ষণিক কথ্য ও লিখিত সারাংশ পেতে মাইক ট্যাপ করুন বা নিচের প্রশ্নটি নির্বাচন করুন।',
    askPlaceholder: 'জিজ্ঞাসা করুন যেমন "আমার কোন সমস্যাটি আগে সমাধান করা উচিত?"',
    quickPromptsLabel: 'জিজ্ঞাসা করতে একটি ভয়েস প্রশ্ন ট্যাপ করুন:',
    totalReviewsLabel: 'মোট ভয়েস রিভিউ',
    posExpLabel: 'ইতিবাচক অভিজ্ঞতা',
    mixedExpLabel: 'মিশ্র (প্রশংসা + সমস্যা)',
    negExpLabel: 'নেতিবাচক / জরুরি',
    aspectBreakdownTitle: 'দিকভিত্তিক অনুভূতি বিশ্লেষণ',
    prioritizedTitle: 'অগ্রাধিকারমূলক সুপারিশসমূহ',
    recentFeedbackTitle: 'সাম্প্রতিক মতামত',
    searchPlaceholder: 'মতামত খুঁজুন...',
    filterAll: 'সব',
    filterPositive: 'ইতিবাচক',
    filterMixed: 'মিশ্র',
    filterNegative: 'নেতিবাচক',
    colDate: 'তারিখ',
    colChannelLang: 'মাধ্যম / ভাষা',
    colRating: 'রেটিং',
    colSentiment: 'অনুভূতি',
    colFeedback: 'মতামত',
    colAction: 'পদক্ষেপ'
  },
  Marathi: {
    promptHeadline: '“तुमचा अनुभव कसा होता?”',
    speakOwnLang: 'तुमच्या स्वतःच्या भाषेत बोला',
    rateLabel: 'एक इमोजी निवडा *',
    tapToSpeak: 'बोलण्यासाठी टॅप करा',
    stopBtn: 'थांबा',
    consentText: 'मी माझा व्हॉइस अभिप्राय रेकॉर्ड करण्यास सहमत आहे',
    testSamples: 'नमुना आवाजांसह चाचणी करा',
    submitBtn: 'पुष्टी करा आणि सबमिट करा',
    anotherBtn: 'आणखी एक अभिप्राय द्या',
    closeBtn: 'पृष्ठ बंद करा',
    dashboardTitle: 'आवाजाद्वारे तुमच्या ग्राहकांबद्दल विचारा',
    ownerAssistantBadge: 'मालक व्हॉइस इनसाइट्स सहाय्यक',
    dashboardSub: 'त्वरित बोलका आणि लिखित सारांश मिळवण्यासाठी माइकवर टॅप करा किंवा खालील प्रश्न निवडा.',
    askPlaceholder: 'विचारा उदा. "मी कोणती समस्या आधी सोडवावी?"',
    quickPromptsLabel: 'विचारण्यासाठी व्हॉइस प्रश्न निवडा:',
    totalReviewsLabel: 'एकूण व्हॉइस पुनरावलोकने',
    posExpLabel: 'सकारात्मक अनुभव',
    mixedExpLabel: 'मिश्र (कौतुक + समस्या)',
    negExpLabel: 'नकारात्मक / तातडीचे',
    aspectBreakdownTitle: 'घटक भावना विश्लेषण',
    prioritizedTitle: 'प्राधान्यकृत शिफारसी',
    recentFeedbackTitle: 'अलीकडील अभिप्राय',
    searchPlaceholder: 'अभिप्राय शोधा...',
    filterAll: 'सर्व',
    filterPositive: 'सकारात्मक',
    filterMixed: 'मिश्र',
    filterNegative: 'नकारात्मक',
    colDate: 'दिनांक',
    colChannelLang: 'माध्यम / भाषा',
    colRating: 'रेटिंग',
    colSentiment: 'भावना',
    colFeedback: 'अभिप्राय',
    colAction: 'कृती'
  },
  Gujarati: {
    promptHeadline: '“તમારો અનુભવ કેવો રહ્યો?”',
    speakOwnLang: 'તમારી પોતાની ભાષામાં બોલો',
    rateLabel: 'એક ઇમોજી પસંદ કરો *',
    tapToSpeak: 'બોલવા માટે ટૅપ કરો',
    stopBtn: 'રોકો',
    consentText: 'હું મારો વૉઇસ પ્રતિસાદ રેકોર્ડ કરવા સંમત છું',
    testSamples: 'નમૂના અવાજો સાથે પરીક્ષણ કરો',
    submitBtn: 'પુષ્ટિ કરો અને સબમિટ કરો',
    anotherBtn: 'બીજો પ્રતિસાદ આપો',
    closeBtn: 'પેજ બંધ કરો',
    dashboardTitle: 'અવાજ દ્વારા તમારા ગ્રાહકો વિશે પૂછો',
    ownerAssistantBadge: 'માલિક વૉઇસ ઇનસાઇટ્સ સહાયક',
    dashboardSub: 'ત્વરિત બોલાયેલ અને લેખિત સારાંશ માટે માઇક પર ટૅપ કરો અથવા નીચેનો પ્રશ્ન પસંદ કરો.',
    askPlaceholder: 'પૂછો દા.ત. "મારે પહેલા કઈ સમસ્યા ઉકેલવી જોઈએ?"',
    quickPromptsLabel: 'પૂછવા માટે વૉઇસ પ્રશ્ન પસંદ કરો:',
    totalReviewsLabel: 'કુલ વૉઇસ સમીક્ષાઓ',
    posExpLabel: 'સકારાત્મક અનુભવ',
    mixedExpLabel: 'મિશ્ર (પ્રશંસા + સમસ્યા)',
    negExpLabel: 'નકારાત્મક / તાત્કાલિક',
    aspectBreakdownTitle: 'પાસા ભાવના વિશ્લેષણ',
    prioritizedTitle: 'પ્રાથમિકતા ભલામણો',
    recentFeedbackTitle: 'તાજેતરનો પ્રતિસાદ',
    searchPlaceholder: 'પ્રતિસાદ શોધો...',
    filterAll: 'બધા',
    filterPositive: 'સકારાત્મક',
    filterMixed: 'મિશ્ર',
    filterNegative: 'નકારાત્મક',
    colDate: 'તારીખ',
    colChannelLang: 'માધ્યમ / ભાષા',
    colRating: 'રેટિંગ',
    colSentiment: 'ભાવના',
    colFeedback: 'પ્રતિસાદ',
    colAction: 'પગલું'
  },
  Malayalam: {
    promptHeadline: '“നിങ്ങളുടെ അനുഭവം എങ്ങനെയുണ്ടായിരുന്നു?”',
    speakOwnLang: 'നിങ്ങളുടെ സ്വന്തം ഭാഷയിൽ സംസാരിക്കുക',
    rateLabel: 'ഒരു ഇമോജി തിരഞ്ഞെടുക്കുക *',
    tapToSpeak: 'സംസാരിക്കാൻ ടാപ്പ് ചെയ്യുക',
    stopBtn: 'നിർത്തുക',
    consentText: 'എന്റെ ശബ്ദ അഭിപ്രായം റെക്കോർഡ് ചെയ്യാൻ ഞാൻ സമ്മതിക്കുന്നു',
    testSamples: 'സാമ്പിൾ ശബ്ദങ്ങൾ ഉപയോഗിച്ച് പരിശോധിക്കുക',
    submitBtn: 'സ്ഥിരീകരിച്ച് സമർപ്പിക്കുക',
    anotherBtn: 'മറ്റൊരു അഭിപ്രായം നൽകുക',
    closeBtn: 'പേജ് അടയ്ക്കുക',
    dashboardTitle: 'ശബ്ദത്തിലൂടെ നിങ്ങളുടെ ഉപഭോക്താക്കളെക്കുറിച്ച് ചോദിക്കുക',
    ownerAssistantBadge: 'ഉടമ വോയ്‌സ് ഇൻസൈറ്റ്സ് അസിസ്റ്റന്റ്',
    dashboardSub: 'ഉടനടി ശബ്ദ, എഴുത്ത് സംഗ്രഹത്തിനായി മൈക്ക് ടാപ്പ് ചെയ്യുക അല്ലെങ്കിൽ താഴെയുള്ള ചോദ്യം തിരഞ്ഞെടുക്കുക.',
    askPlaceholder: 'ചോദിക്കുക ഉദാ. "ഞാൻ ആദ്യം ഏത് പ്രശ്നമാണ് പരിഹരിക്കേണ്ടത്?"',
    quickPromptsLabel: 'ചോദിക്കാൻ ഒരു വോയ്‌സ് ചോദ്യം ടാപ്പ് ചെയ്യുക:',
    totalReviewsLabel: 'ആകെ വോയ്‌സ് അവലോകനങ്ങൾ',
    posExpLabel: 'അനുകൂല അനുഭവം',
    mixedExpLabel: 'സമ്മിശ്രം (പ്രശംസ + പ്രശ്നം)',
    negExpLabel: 'പ്രതികൂലം / അടിയന്തിരം',
    aspectBreakdownTitle: 'ഘടക വികാര വിശകലനം',
    prioritizedTitle: 'മുൻഗണനാ നിർദ്ദേശങ്ങൾ',
    recentFeedbackTitle: 'സമീപകാല അഭിപ്രായങ്ങൾ',
    searchPlaceholder: 'അഭിപ്രായങ്ങൾ തിരയുക...',
    filterAll: 'എല്ലാം',
    filterPositive: 'അനുകൂലം',
    filterMixed: 'സമ്മിശ്രം',
    filterNegative: 'പ്രതികൂലം',
    colDate: 'തീയതി',
    colChannelLang: 'ചാനൽ / ഭാഷ',
    colRating: 'റേറ്റിംഗ്',
    colSentiment: 'വികാരം',
    colFeedback: 'അഭിപ്രായം',
    colAction: 'നടപടി'
  },
  Punjabi: {
    promptHeadline: '“ਤੁਹਾਡਾ ਅਨੁਭਵ ਕਿਵੇਂ ਰਿਹਾ?”',
    speakOwnLang: 'ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਬੋਲੋ',
    rateLabel: 'ਇੱਕ ਇਮੋਜੀ ਚੁਣੋ *',
    tapToSpeak: 'ਬੋਲਣ ਲਈ ਟੈਪ ਕਰੋ',
    stopBtn: 'ਰੋਕੋ',
    consentText: 'ਮੈਂ ਆਪਣੀ ਆਵਾਜ਼ ਫੀਡਬੈਕ ਰਿਕਾਰਡ ਕਰਨ ਲਈ ਸਹਿਮਤ ਹਾਂ',
    testSamples: 'ਨਮੂਨਾ ਆਵਾਜ਼ਾਂ ਨਾਲ ਟੈਸਟ ਕਰੋ',
    submitBtn: 'ਪੁਸ਼ਟੀ ਕਰੋ ਅਤੇ ਜਮ੍ਹਾਂ ਕਰੋ',
    anotherBtn: 'ਇੱਕ ਹੋਰ ਜਵਾਬ ਦਿਓ',
    closeBtn: 'ਪੰਨਾ ਬੰਦ ਕਰੋ',
    dashboardTitle: 'ਆਵਾਜ਼ ਰਾਹੀਂ ਆਪਣੇ ਗਾਹਕਾਂ ਬਾਰੇ ਪੁੱਛੋ',
    ownerAssistantBadge: 'ਮਾਲਕ ਵੌਇਸ ਇਨਸਾਈਟਸ ਸਹਾਇਕ',
    dashboardSub: 'ਤੁਰੰਤ ਬੋਲਣ ਅਤੇ ਲਿਖਤੀ ਸਾਰ ਲਈ ਮਾਈਕ ਦਬਾਓ ਜਾਂ ਹੇਠਾਂ ਦਿੱਤਾ ਸਵਾਲ ਚੁਣੋ।',
    askPlaceholder: 'ਪੁੱਛੋ ਜਿਵੇਂ "ਮੈਨੂੰ ਪਹਿਲਾਂ ਕਿਹੜੀ ਸਮੱਸਿਆ ਹੱਲ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ?"',
    quickPromptsLabel: 'ਪੁੱਛਣ ਲਈ ਵੌਇਸ ਸਵਾਲ ਚੁਣੋ:',
    totalReviewsLabel: 'ਕੁੱਲ ਵੌਇਸ ਸਮੀਖਿਆਵਾਂ',
    posExpLabel: 'ਸਕਾਰਾਤਮਕ ਅਨੁਭਵ',
    mixedExpLabel: 'ਮਿਸ਼ਰਤ (ਪ੍ਰਸ਼ੰਸਾ + ਸਮੱਸਿਆ)',
    negExpLabel: 'ਨਕਾਰਾਤਮਕ / ਤੁਰੰਤ',
    aspectBreakdownTitle: 'ਪਹਿਲੂ ਭਾਵਨਾ ਵਿਸ਼ਲੇਸ਼ਣ',
    prioritizedTitle: 'ਤਰਜੀਹੀ ਸਿਫ਼ਾਰਸ਼ਾਂ',
    recentFeedbackTitle: 'ਹਾਲੀਆ ਫੀਡਬੈਕ',
    searchPlaceholder: 'ਫੀਡਬੈਕ ਖੋਜੋ...',
    filterAll: 'ਸਾਰੇ',
    filterPositive: 'ਸਕਾਰਾਤਮਕ',
    filterMixed: 'ਮਿਸ਼ਰਤ',
    filterNegative: 'ਨਕਾਰਾਤਮਕ',
    colDate: 'ਮਿਤੀ',
    colChannelLang: 'ਮਾਧਿਅਮ / ਭਾਸ਼ਾ',
    colRating: 'ਰੇਟਿੰਗ',
    colSentiment: 'ਭਾਵਨਾ',
    colFeedback: 'ਫੀਡਬੈਕ',
    colAction: 'ਕਾਰਵਾਈ'
  },
  Odia: {
    promptHeadline: '“ଆପଣଙ୍କ ଅନୁଭୂତି କିପରି ଥିଲା?”',
    speakOwnLang: 'ଆପଣଙ୍କ ନିଜ ଭାଷାରେ କୁହନ୍ତୁ',
    rateLabel: 'ଗୋଟିଏ ଇମୋଜି ବାଛନ୍ତୁ *',
    tapToSpeak: 'କହିବାକୁ ଟ୍ୟାପ୍ କରନ୍ତୁ',
    stopBtn: 'ବନ୍ଦ କରନ୍ତୁ',
    consentText: 'ମୁଁ ମୋର ଭଏସ୍ ମତାମତ ରେକର୍ଡ କରିବାକୁ ରାଜି',
    testSamples: 'ନମୁନା ସ୍ୱର ସହିତ ପରୀକ୍ଷା କରନ୍ତୁ',
    submitBtn: 'ନିଶ୍ଚିତ କରନ୍ତୁ ଏବଂ ଦାଖଲ କରନ୍ତୁ',
    anotherBtn: 'ଆଉ ଏକ ମତାମତ ଦିଅନ୍ତୁ',
    closeBtn: 'ପୃଷ୍ଠା ବନ୍ଦ କରନ୍ତୁ',
    dashboardTitle: 'ଭଏସ୍ ମାଧ୍ୟମରେ ଆପଣଙ୍କ ଗ୍ରାହକଙ୍କ ବିଷୟରେ ପଚାରନ୍ତୁ',
    ownerAssistantBadge: 'ମାଲିକ ଭଏସ୍ ଇନସାଇଟ୍ସ ସହାୟକ',
    dashboardSub: 'ତୁରନ୍ତ ସାରାଂଶ ପାଇଁ ମାଇକ୍ ଟ୍ୟାପ୍ କରନ୍ତୁ କିମ୍ବା ତଳ ପ୍ରଶ୍ନ ବାଛନ୍ତୁ।',
    askPlaceholder: 'ପଚାରନ୍ତୁ ଉଦାହରଣ: "ମୁଁ ପ୍ରଥମେ କେଉଁ ସମସ୍ୟା ସମାଧାନ କରିବି?"',
    quickPromptsLabel: 'ପଚାରିବାକୁ ଏକ ଭଏସ୍ ପ୍ରଶ୍ନ ବାଛନ୍ତୁ:',
    totalReviewsLabel: 'ମୋଟ ଭଏସ୍ ସମୀକ୍ଷା',
    posExpLabel: 'ସକାରାତ୍ମକ ଅନୁଭୂତି',
    mixedExpLabel: 'ମିଶ୍ରିତ (ପ୍ରଶଂସା + ସମସ୍ୟା)',
    negExpLabel: 'ନକାରାତ୍ମକ / ଜରୁରୀ',
    aspectBreakdownTitle: 'ଦିଗ ଭାବନା ବିଶ୍ଳେଷଣ',
    prioritizedTitle: 'ପ୍ରାଥମିକ ସୁପାରିଶଗୁଡ଼ିକ',
    recentFeedbackTitle: 'ସାମ୍ପ୍ରତିକ ମତାମତ',
    searchPlaceholder: 'ମତାମତ ଖୋଜନ୍ତୁ...',
    filterAll: 'ସମସ୍ତ',
    filterPositive: 'ସକାରାତ୍ମକ',
    filterMixed: 'ମିଶ୍ରିତ',
    filterNegative: 'ନକାରାତ୍ମକ',
    colDate: 'ତାରିଖ',
    colChannelLang: 'ମାଧ୍ୟମ / ଭାଷା',
    colRating: 'ରେটিং',
    colSentiment: 'ଭାବନା',
    colFeedback: 'ମତାମତ',
    colAction: 'ପଦକ୍ଷେପ'
  },
  Urdu: {
    promptHeadline: '”آپ کا تجربہ کیسا رہا؟“',
    speakOwnLang: 'اپنی زبان میں بات کریں',
    rateLabel: 'اپنا تاثر منتخب کریں *',
    tapToSpeak: 'بولنے کے لیے دبائیں',
    stopBtn: 'روکیں',
    consentText: 'میں اپنی آواز میں رائے ریکارڈ کرنے سے اتفاق کرتا/کرتی ہوں',
    testSamples: 'نمونہ آوازوں کے ساتھ آزمائیں',
    submitBtn: 'تصدیق کریں اور جمع کرائیں',
    anotherBtn: 'ایک اور رائے دیں',
    closeBtn: 'صفحہ بند کریں',
    dashboardTitle: 'آواز کے ذریعے اپنے صارفین کے بارے میں پوچھیں',
    ownerAssistantBadge: 'مالک وائس انسائٹس اسسٹنٹ',
    dashboardSub: 'فوری خلاصہ حاصل کرنے کے لیے مائیک دبائیں یا نیچے دیا گیا سوال منتخب کریں۔',
    askPlaceholder: 'پوچھیں مثلاً "مجھے پہلے کون سا مسئلہ حل کرنا چاہیے؟"',
    quickPromptsLabel: 'پوچھنے کے لیے سوال منتخب کریں:',
    totalReviewsLabel: 'کل وائس جائزے',
    posExpLabel: 'مثبت تجربہ',
    mixedExpLabel: 'ملا جلا (تعریف + مسئلہ)',
    negExpLabel: 'منفی / فوری',
    aspectBreakdownTitle: 'پہلو جذبات کا تجزیہ',
    prioritizedTitle: 'ترجیحی سفارشات',
    recentFeedbackTitle: 'حالیہ رائے',
    searchPlaceholder: 'رائے تلاش کریں...',
    filterAll: 'سب',
    filterPositive: 'مثبت',
    filterMixed: 'ملا جلا',
    filterNegative: 'منفی',
    colDate: 'تاریخ',
    colChannelLang: 'ذریعہ / زبان',
    colRating: 'درجہ بندی',
    colSentiment: 'تاثر',
    colFeedback: 'رائے',
    colAction: 'عمل'
  },
  Assamese: {
    promptHeadline: '“আপোনাৰ অভিজ্ঞতা কেনেকুৱা আছিল?”',
    speakOwnLang: 'আপোনাৰ নিজৰ ভাষাত কথা কওক',
    rateLabel: 'এটা ইম’জি বাছনি কৰক *',
    tapToSpeak: 'ক’বলৈ টিপক',
    stopBtn: 'ৰখাব',
    consentText: 'মই মোৰ কণ্ঠস্বৰ মতামত ৰেকৰ্ড কৰিবলৈ সন্মত',
    testSamples: 'নমুনা কণ্ঠস্বৰৰ সৈতে পৰীক্ষা কৰক',
    submitBtn: 'নিশ্চিত কৰক আৰু দাখিল কৰক',
    anotherBtn: 'আন এটা মতামত দিয়ক',
    closeBtn: 'পৃষ্ঠা বন্ধ কৰক',
    dashboardTitle: 'কণ্ঠস্বৰৰ জৰিয়তে আপোনাৰ গ্ৰাহকৰ বিষয়ে সোধক',
    ownerAssistantBadge: 'গৰাকী ভইচ ইনছাইটছ সহায়ক',
    dashboardSub: 'তাৎক্ষণিক সাৰাংশৰ বাবে মাইক টিপক বা তলৰ প্ৰশ্ন বাছনি কৰক।',
    askPlaceholder: 'সোধক যেনে "মই প্ৰথমে কোনটো সমস্যা সমাধান কৰা উচিত?"',
    quickPromptsLabel: 'সুধিবলৈ এটা প্ৰশ্ন বাছনি কৰক:',
    totalReviewsLabel: 'মুঠ ভইচ পৰ্যালোচনা',
    posExpLabel: 'ইতিবাচক অভিজ্ঞতা',
    mixedExpLabel: 'মিশ্ৰিত (প্ৰশংসা + সমস্যা)',
    negExpLabel: 'নেতিবাচক / জৰুৰী',
    aspectBreakdownTitle: 'দিশ অনুভূতি বিশ্লেষণ',
    prioritizedTitle: 'অগ্ৰাধিকাৰ পৰামৰ্শসমূহ',
    recentFeedbackTitle: 'শেহতীয়া মতামত',
    searchPlaceholder: 'মতামত বিচাৰক...',
    filterAll: 'সকলো',
    filterPositive: 'ইতিবাচক',
    filterMixed: 'মিশ্ৰিত',
    filterNegative: 'নেতিবাচক',
    colDate: 'তাৰিখ',
    colChannelLang: 'মাধ্যম / ভাষা',
    colRating: 'ৰেটিং',
    colSentiment: 'অনুভূতি',
    colFeedback: 'মতামত',
    colAction: 'পদক্ষেপ'
  },
  Kashmiri: {
    promptHeadline: '“تُہُنٛد تجربہٕ کِتھ کٔنؠ اوس؟”',
    speakOwnLang: 'پننِس زبانِ مَنٛز بٔلِو',
    rateLabel: 'اکھ ایموجی ژٲرِو *',
    tapToSpeak: 'بولنہٕ خٲطرٕ دَبٲوِو',
    stopBtn: 'رُکٲوِو',
    consentText: 'بہٕ چھُس پنٕنؠ آواز ریکارڈ کرنَس پؠٹھ راضی',
    testSamples: 'نمونہٕ آوازن سٟتؠ وُچھِو',
    submitBtn: 'تصدیق کٔرِو تہٕ جمع کٔرِو',
    anotherBtn: 'بیٚیہِ اکھ راے دِیِو',
    closeBtn: 'صفحہٕ بَنٛد کٔرِو',
    dashboardTitle: 'آوازِ ذٔریعہٕ پننؠن گاہکن مُتعلِق پُژھِو',
    ownerAssistantBadge: 'مٲلِک وائس اسسٹنٹ',
    dashboardSub: 'خلاصہٕ خٲطرٕ مائیک دَبٲوِو یا بۄنہٕ کَنہِ سوال ژٲرِو۔',
    askPlaceholder: 'پُژھِو مثلاً "مےٚ کُس مسلہٕ گۄڈٕ حل کرُن؟"',
    quickPromptsLabel: 'پُژھنہٕ خٲطرٕ سوال ژٲرِو:',
    totalReviewsLabel: 'کُل جائزٕ',
    posExpLabel: 'مثبت تجربہٕ',
    mixedExpLabel: 'مِلِتھ جُلِتھ',
    negExpLabel: 'منفی / فوری',
    aspectBreakdownTitle: 'پہلو تجزیہٕ',
    prioritizedTitle: 'ترجیحی تجویزٕ',
    recentFeedbackTitle: 'حالیہ راے',
    searchPlaceholder: 'راے ژھانڈِو...',
    filterAll: 'سٲری',
    filterPositive: 'مثبت',
    filterMixed: 'مِلِتھ',
    filterNegative: 'منفی',
    colDate: 'تٲریخ',
    colChannelLang: 'ذریعہٕ / زبان',
    colRating: 'ریٹنگ',
    colSentiment: 'تاثر',
    colFeedback: 'راے',
    colAction: 'عمل'
  },
  Meitei: {
    promptHeadline: '“ꯑꯗꯣꯝꯒꯤ ꯊꯦꯡꯅꯈꯤꯕ ꯀꯔꯝꯅ ꯇꯧꯕꯒꯦ?”',
    speakOwnLang: 'ꯑꯗꯣꯝꯒꯤ ꯂꯣꯟꯗ ꯉꯥꯡꯕꯤꯌꯨ',
    rateLabel: 'ꯏꯃꯣꯖꯤ ꯑꯃ ꯈꯟꯕꯤꯌꯨ *',
    tapToSpeak: 'ꯉꯥꯡꯅꯕ ꯅꯝꯃꯨ',
    stopBtn: 'ꯂꯦꯞꯄꯨ',
    consentText: 'ঐꯒꯤ ꯈꯣꯟꯖꯦꯜ ꯔꯦꯀꯣꯔꯗ ꯇꯧꯕꯗ ꯌꯥꯖꯩ',
    testSamples: 'ꯈꯨꯗꯝ ꯈꯣꯟꯖꯦꯜꯁꯤꯡꯅ ꯆꯥꯡꯌꯦꯡ ꯇꯧꯕꯤꯌꯨ',
    submitBtn: 'ꯆꯨꯝꯂꯦ ꯍꯥꯏꯅ ꯊꯥꯖꯤꯟꯕꯤꯌꯨ',
    anotherBtn: 'ꯑꯇꯣꯞꯄ ꯄꯥꯎꯈꯨꯝ ꯑꯃ ꯄꯤꯕꯤꯌꯨ',
    closeBtn: 'ꯂꯃꯥꯏ ꯂꯣꯏꯁꯤꯟꯕ',
    dashboardTitle: 'ꯈꯣꯟꯖꯦꯜꯒꯤ ꯈꯨꯠꯊꯥꯡꯗ ꯀꯁ꯭ꯇꯃꯔꯁꯤꯡꯒꯤ ꯃꯔꯝꯗ ꯍꯪꯕꯤꯌꯨ',
    ownerAssistantBadge: 'ꯃꯄꯨꯒꯤ ꯈꯣꯟꯖꯦꯜ ꯃꯇꯦꯡ ꯄꯥꯡꯕ',
    dashboardSub: 'ꯈꯨꯗꯛꯇ ꯄꯥꯎꯈꯨꯝ ꯐꯪꯅꯕ ꯃꯥꯏꯛ ꯅꯝꯃꯨ ꯅꯠꯇ꯭ꯔꯒ ꯃꯈꯥꯒꯤ ꯋꯥꯍꯪ ꯈꯟꯕꯤꯌꯨ꯫',
    askPlaceholder: 'ꯍꯪꯕꯤꯌꯨ ꯈꯨꯗꯝ ꯑꯣꯏꯅ "ꯀꯔꯝꯕ ꯑꯋꯥꯕ ꯍꯥꯟꯅ ꯁꯦꯝꯒꯗꯒꯦ?"',
    quickPromptsLabel: 'ꯍꯪꯅꯕ ꯋꯥꯍꯪ ꯑꯃ ꯈꯟꯕꯤꯌꯨ:',
    totalReviewsLabel: 'ꯄꯨꯟꯅ ꯈꯣꯟꯖꯦꯜ ꯔꯤꯚꯤꯎꯁꯤꯡ',
    posExpLabel: 'ꯑꯐꯕ ꯊꯦꯡꯅꯈꯤꯕ',
    mixedExpLabel: 'ꯌꯥꯟꯁꯤꯟꯅꯕ',
    negExpLabel: 'ꯐꯠꯇꯕ / ꯑꯊꯨꯕ',
    aspectBreakdownTitle: 'ꯃꯆꯥꯛ ꯅꯩꯅꯕ',
    prioritizedTitle: 'ꯃꯔꯨꯑꯣꯏꯕ ꯄꯥꯎꯇꯥꯛꯁꯤꯡ',
    recentFeedbackTitle: 'ꯍꯧꯖꯤꯛꯀꯤ ꯄꯥꯎꯈꯨꯝ',
    searchPlaceholder: 'ꯄꯥꯎꯈꯨꯝ ꯊꯤꯕ...',
    filterAll: 'ꯄꯨꯝꯅꯃꯛ',
    filterPositive: 'ꯑꯐꯕ',
    filterMixed: 'ꯌꯥꯟꯁꯤꯟꯅꯕ',
    filterNegative: 'ꯐꯠꯇꯕ',
    colDate: 'ꯇꯥꯡ',
    colChannelLang: 'ꯂꯝꯕꯤ / ꯂꯣꯟ',
    colRating: 'ꯔꯦꯇꯤꯡ',
    colSentiment: 'ꯋꯥꯈꯜꯂꯣꯟ',
    colFeedback: 'ꯄꯥꯎꯈꯨꯝ',
    colAction: 'ꯊꯕꯛ'
  }
};

const EMOJI_RATINGS = [
  { value: 1, emoji: '😡', label: 'Very Bad' },
  { value: 2, emoji: '😕', label: 'Poor' },
  { value: 3, emoji: '😐', label: 'Okay' },
  { value: 4, emoji: '🙂', label: 'Good' },
  { value: 5, emoji: '😍', label: 'Loved It' }
];

// ==========================================
// DEMO BUSINESSES & MULTILINGUAL SEED DATA
// ==========================================
const DEMO_BUSINESSES = [
  {
    id: 'biz_kaapi_blr',
    name: 'The Rameshwaram Cafe @ Indiranagar',
    category: 'Cafe & South Indian Tiffin',
    city: '100 Feet Rd, Indiranagar, Bengaluru',
    googlePlaceId: 'ChIJmdq205oXrjsRrn9q3VqwI9g',
    logoUrl: 'https://logo.clearbit.com/therameshwaramcafe.org',
    logoFallbackUrl: 'https://www.google.com/s2/favicons?domain=therameshwaramcafe.org&sz=128',
    bannerImage: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
    heroGradient: 'from-amber-900 via-amber-700 to-orange-600',
    logoBg: 'bg-amber-600',
    logoIcon: '☕',
    featuredProducts: ['Filter Kaapi', 'Benne Masala Dosa', 'Ghee Podi Idli', 'Khara Bath']
  },
  {
    id: 'biz_chaat_del',
    name: "Haldiram's - Chandni Chowk",
    category: 'Street Food & Quick Bites',
    city: 'Chandni Chowk, New Delhi',
    googlePlaceId: 'ChIJowswABv9DDkRlIwWegNm4LA',
    logoUrl: 'https://logo.clearbit.com/haldirams.com',
    logoFallbackUrl: 'https://www.google.com/s2/favicons?domain=haldirams.com&sz=128',
    bannerImage: 'https://images.unsplash.com/photo-1705861145876-2efd5e0392a5?auto=format&fit=crop&w=1000&q=80',
    heroGradient: 'from-rose-900 via-rose-700 to-orange-500',
    logoBg: 'bg-rose-600',
    logoIcon: '🥘',
    featuredProducts: ['Masala Chai', 'Aloo Tikki Chaat', 'Golgappe', 'Paneer Pakora']
  },
  {
    id: 'biz_salon_chn',
    name: 'Naturals Signature Salon',
    category: 'Salon & Grooming',
    city: 'Pondy Bazaar, T. Nagar, Chennai',
    googlePlaceId: 'ChIJl2F1WxlnUjoRXue7f6nB7h4',
    logoUrl: 'https://logo.clearbit.com/naturals.in',
    logoFallbackUrl: 'https://www.google.com/s2/favicons?domain=naturals.in&sz=128',
    bannerImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80',
    heroGradient: 'from-teal-950 via-teal-800 to-emerald-600',
    logoBg: 'bg-teal-600',
    logoIcon: '✂️',
    featuredProducts: ['Herbal Facial', 'Hair Spa', 'Bridal Makeup', 'Beard Styling']
  },
  {
    id: 'biz_kirana_mum',
    name: "Nature's Basket",
    category: 'Local Grocery & Delivery',
    city: 'Hill Rd, Bandra West, Mumbai',
    googlePlaceId: 'ChIJG6JErD_J5zsRgYi9uPlnYTg',
    logoUrl: 'https://logo.clearbit.com/naturesbasket.co.in',
    logoFallbackUrl: 'https://www.google.com/s2/favicons?domain=naturesbasket.co.in&sz=128',
    bannerImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80',
    heroGradient: 'from-indigo-950 via-indigo-800 to-blue-600',
    logoBg: 'bg-indigo-600',
    logoIcon: '🛒',
    featuredProducts: ['Alphonso Mangoes', 'A2 Gir Cow Milk', 'Organic Tur Dal', 'Express Delivery']
  }
];

const SOURCE_CHANNELS = [
  { id: 'QR Code at Table', label: 'QR Code at Store', icon: '📱' },
  { id: 'WhatsApp Link', label: 'WhatsApp Link', icon: '💬' },
  { id: 'Digital Receipt', label: 'Digital Receipt', icon: '🧾' },
  { id: 'SMS Link', label: 'SMS Link', icon: '✉️' }
];

const THANK_YOU_MESSAGES = {
  Kannada: {
    native: 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಅಭಿಪ್ರಾಯವನ್ನು ವ್ಯಾಪಾರದೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ.',
    english: 'Thank you! Your feedback has been shared with the business.',
    ttsLang: 'kn-IN'
  },
  Hindi: {
    native: 'धन्यवाद! आपकी प्रतिक्रिया व्यवसाय के साथ साझा कर दी गई है।',
    english: 'Thank you! Your feedback has been shared with the business.',
    ttsLang: 'hi-IN'
  },
  Tamil: {
    native: 'நன்றி! உங்கள் கருத்து வணிகத்துடன் பகிரப்பட்டது.',
    english: 'Thank you! Your feedback has been shared with the business.',
    ttsLang: 'ta-IN'
  },
  Telugu: {
    native: 'ధన్యవాదాలు! మీ అభిప్రాయం వ్యాపారంతో పంచుకోబడింది.',
    english: 'Thank you! Your feedback has been shared with the business.',
    ttsLang: 'te-IN'
  },
  Bengali: {
    native: 'ধন্যবাদ! আপনার মতামত ব্যবসার সাথে শেয়ার করা হয়েছে।',
    english: 'Thank you! Your feedback has been shared with the business.',
    ttsLang: 'bn-IN'
  },
  Marathi: {
    native: 'धन्यवाद! तुमचा अभिप्राय व्यवसायासोबत शेअर केला आहे.',
    english: 'Thank you! Your feedback has been shared with the business.',
    ttsLang: 'mr-IN'
  },
  Gujarati: {
    native: 'આભાર! તમારો પ્રતિભાવ વ્યવસાય સાથે શેર કરવામાં આવ્યો છે.',
    english: 'Thank you! Your feedback has been shared with the business.',
    ttsLang: 'gu-IN'
  },
  Malayalam: {
    native: 'നന്ദി! നിങ്ങളുടെ അഭിപ്രായം ബിസിനസുമായി പങ്കിട്ടു.',
    english: 'Thank you! Your feedback has been shared with the business.',
    ttsLang: 'ml-IN'
  },
  Punjabi: {
    native: 'ਧੰਨਵਾਦ! ਤੁਹਾਡੀ ਰਾਏ ਕਾਰੋਬਾਰ ਨਾਲ ਸਾਂਝੀ ਕੀਤੀ ਗਈ ਹੈ।',
    english: 'Thank you! Your feedback has been shared with the business.',
    ttsLang: 'pa-IN'
  },
  English: {
    native: 'Thank you! Your feedback has been shared with the business.',
    english: 'Thank you! Your feedback has been shared with the business.',
    ttsLang: 'en-IN'
  }
};

const SAMPLE_VOICE_PRESETS = [
  {
    id: 'preset_kanglish',
    title: 'Kanglish (Kannada + English)',
    subtitle: 'Praises food, complains about slow service',
    badge: 'Kanglish • Bengaluru Accent',
    durationSec: 8,
    isNoisy: false,
    languageConfidence: 0.96,
    detectedLanguage: 'Kanglish (Kannada + English)',
    baseLanguage: 'Kannada',
    transcript:
      'Food chennagittu, Benne Masala Dosa super aagittu, but service tumba slow aagittu matté table clean irlilla.',
    englishTranslation:
      'The food was good, the Benne Masala Dosa was super, but the service was very slow and the table was not clean.',
    uncertainWords: [
      { word: 'irlilla', reason: 'Fast spoken regional contraction', alternatives: ['irlilla', 'agirlilla', 'illa'] },
      { word: 'Benne', reason: 'Local dish name', alternatives: ['Benne', 'Plain', 'Set'] }
    ],
    analysis: {
      detectedLanguage: 'Kanglish (Kannada + English)',
      overallSentiment: 'mixed',
      complaintSeverity: 'medium',
      aspects: [
        { aspect: 'Product Quality', sentiment: 'positive', detail: 'Benne Masala Dosa praised as super and tasty' },
        { aspect: 'Waiting Time', sentiment: 'negative', detail: 'Service was very slow (tumba slow aagittu)' },
        { aspect: 'Cleanliness', sentiment: 'negative', detail: 'Table was not wiped clean before seating' }
      ],
      complaints: [
        'Service waiting time was too long during peak hours',
        'Dining table was not cleaned promptly'
      ],
      suggestions: [
        'Speed up counter and table service during rush hours',
        'Assign dedicated staff to wipe tables immediately after guests leave'
      ],
      recommendedAction:
        'Review kitchen-to-table dispatch workflow to cut waiting times and implement a quick table-sanitization checklist.'
    }
  },
  {
    id: 'preset_hinglish',
    title: 'Hinglish (Hindi + English)',
    subtitle: 'Complains about cold delivery & soggy packaging',
    badge: 'Hinglish • Delhi/Mumbai Accent',
    durationSec: 10,
    isNoisy: false,
    languageConfidence: 0.94,
    detectedLanguage: 'Hinglish (Hindi + English)',
    baseLanguage: 'Hindi',
    transcript:
      'Masala Chai ka taste badhiya tha, lekin delivery 40 minutes late aayi aur Aloo Tikki Chaat bilkul thanda aur soggy ho gaya tha.',
    englishTranslation:
      'The taste of the Masala Chai was great, but the delivery arrived 40 minutes late and the Aloo Tikki Chaat had become completely cold and soggy.',
    uncertainWords: [
      { word: 'soggy', reason: 'Code-switched English adjective', alternatives: ['soggy', 'soft', 'kharab'] }
    ],
    analysis: {
      detectedLanguage: 'Hinglish (Hindi + English)',
      overallSentiment: 'negative',
      complaintSeverity: 'high',
      aspects: [
        { aspect: 'Product Quality', sentiment: 'positive', detail: 'Masala Chai flavour was enjoyed' },
        { aspect: 'Delivery', sentiment: 'negative', detail: '40 minutes late delivery causing cold, soggy Aloo Tikki Chaat' },
        { aspect: 'Packaging', sentiment: 'negative', detail: 'Packaging failed to retain heat and crispness' }
      ],
      complaints: [
        'Order delivery delayed by 40 minutes',
        'Aloo Tikki Chaat arrived cold and soggy due to poor packaging'
      ],
      suggestions: [
        'Pack crispy items separately from hot chutneys',
        'Coordinate faster dispatch with delivery riders'
      ],
      recommendedAction:
        'Switch to compartmentalized foil-lined packaging so chutneys stay separate during delivery, and audit rider handover delays.'
    }
  },
  {
    id: 'preset_tanglish',
    title: 'Tanglish (Tamil + English)',
    subtitle: 'Praises polite staff & fair pricing',
    badge: 'Tanglish • Chennai Accent',
    durationSec: 9,
    isNoisy: false,
    languageConfidence: 0.95,
    detectedLanguage: 'Tanglish (Tamil + English)',
    baseLanguage: 'Tamil',
    transcript:
      'Service romba nalla irundhuchu, staff behavior super polite and pricing kuda romba reasonable ah irukku. Definitely coming back!',
    englishTranslation:
      'The service was very good, staff behavior was super polite and pricing is also very reasonable. Definitely coming back!',
    uncertainWords: [],
    analysis: {
      detectedLanguage: 'Tanglish (Tamil + English)',
      overallSentiment: 'positive',
      complaintSeverity: 'low',
      aspects: [
        { aspect: 'Product Quality', sentiment: 'positive', detail: 'Service quality was rated very good' },
        { aspect: 'Staff Behaviour', sentiment: 'positive', detail: 'Staff were super polite and welcoming' },
        { aspect: 'Pricing', sentiment: 'positive', detail: 'Customer felt pricing was very reasonable' }
      ],
      complaints: [],
      suggestions: ['Keep up the warm hospitality and fair pricing'],
      recommendedAction:
        'Recognize the front-of-house team and invite the customer to post this review on Google Business.'
    }
  },
  {
    id: 'preset_telugu',
    title: 'Telugu (తెలుగు + English)',
    subtitle: 'Praises Filter Kaapi & staff courtesy, notes parking space',
    badge: 'Telugu • Hyderabad/Bengaluru',
    durationSec: 9,
    isNoisy: false,
    languageConfidence: 0.95,
    detectedLanguage: 'Telugu (తెలుగు + English)',
    baseLanguage: 'Telugu',
    transcript:
      'Filter Kaapi taste chala bagundi, staff kuda chala polite ga matladaru. Kani morning time lo two-wheeler parking koncham tight ga undi.',
    englishTranslation:
      'The Filter Kaapi taste is very good, and the staff also spoke very politely. However, during morning hours two-wheeler parking is a bit tight.',
    uncertainWords: [],
    analysis: {
      detectedLanguage: 'Telugu (తెలుగు + English)',
      overallSentiment: 'mixed',
      complaintSeverity: 'low',
      aspects: [
        { aspect: 'Product Quality', sentiment: 'positive', detail: 'Filter Kaapi taste praised as very good' },
        { aspect: 'Staff Behaviour', sentiment: 'positive', detail: 'Staff were polite and courteous' },
        { aspect: 'Waiting Time', sentiment: 'negative', detail: 'Tight morning two-wheeler parking outside' }
      ],
      complaints: ['Limited two-wheeler parking space during morning rush'],
      suggestions: ['Mark clear two-wheeler parking slots in front of the outlet'],
      recommendedAction:
        'Place a neat parking guidance board outside during 8 AM - 11 AM peak hours and commend the counter staff.'
    }
  },
  {
    id: 'preset_bengali',
    title: 'Bengali (বাংলা + English)',
    subtitle: 'Loves crispiness & hygiene, suggests faster UPI counter',
    badge: 'Bengali • Kolkata Accent',
    durationSec: 8,
    isNoisy: false,
    languageConfidence: 0.94,
    detectedLanguage: 'Bengali (বাংলা + English)',
    baseLanguage: 'Bengali',
    transcript:
      'Khawar khub bhalo chhilo ar dokan-ta besh porishkar, kintu cash counter-e billing-er jonyo ektu beshi opekkha korte holo.',
    englishTranslation:
      'The food was very good and the shop is quite clean, but we had to wait a bit too long for billing at the counter.',
    uncertainWords: [],
    analysis: {
      detectedLanguage: 'Bengali (বাংলা + English)',
      overallSentiment: 'mixed',
      complaintSeverity: 'medium',
      aspects: [
        { aspect: 'Product Quality', sentiment: 'positive', detail: 'Food quality was very good' },
        { aspect: 'Cleanliness', sentiment: 'positive', detail: 'Store hygiene and cleanliness appreciated' },
        { aspect: 'Waiting Time', sentiment: 'negative', detail: 'Longer wait at the billing counter' }
      ],
      complaints: ['Billing queue moved slowly during rush'],
      suggestions: ['Add a fast-track UPI QR self-checkout standee'],
      recommendedAction:
        'Display a fast-track UPI QR payment standee next to the counter so repeat customers can pay without waiting.'
    }
  },
  {
    id: 'preset_marathi',
    title: 'Marathi (मराठी + English)',
    subtitle: 'Complains about spicy chutney & delayed parcel handover',
    badge: 'Marathi • Pune/Mumbai Accent',
    durationSec: 9,
    isNoisy: false,
    languageConfidence: 0.93,
    detectedLanguage: 'Marathi (मराठी + English)',
    baseLanguage: 'Marathi',
    transcript:
      'Parcel ghyayla 25 minute thambava lagla ani chutney khupach tikhat hoti, mulanna khata aali nahi.',
    englishTranslation:
      'Had to wait 25 minutes to collect the parcel and the chutney was way too spicy, the kids could not eat it.',
    uncertainWords: [],
    analysis: {
      detectedLanguage: 'Marathi (मराठी + English)',
      overallSentiment: 'negative',
      complaintSeverity: 'medium',
      aspects: [
        { aspect: 'Waiting Time', sentiment: 'negative', detail: '25-minute wait for takeaway parcel' },
        { aspect: 'Product Quality', sentiment: 'negative', detail: 'Chutney spice level was too high for families/children' }
      ],
      complaints: ['25-minute parcel handover delay', 'Chutney was overly spicy'],
      suggestions: ['Offer mild and spicy chutney options for takeaway parcels'],
      recommendedAction:
        'Standardize chutney spice levels and pack a mild chutney option by default for family takeaway orders.'
    }
  },
  {
    id: 'preset_noisy',
    title: 'Heavy Traffic / Horn Noise Test',
    subtitle: 'Demonstrates safe noise handling without inventing words',
    badge: 'Noise Guardrail Test',
    durationSec: 5,
    isNoisy: true,
    languageConfidence: 0.2,
    detectedLanguage: 'Unknown',
    baseLanguage: 'English',
    transcript: '',
    englishTranslation: '',
    uncertainWords: [],
    analysis: null
  }
];

function createUniqueFeedbackId() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const timeSuffix = Date.now().toString(36).slice(-3).toUpperCase();
  return `SUN-${randomDigits}-${timeSuffix}`;
}

const INITIAL_FEEDBACK_RECORDS = [
  {
    id: 'SUN-1042-KPR',
    businessId: 'biz_kaapi_blr',
    timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    sourceChannel: 'QR Code at Table',
    emojiRating: 3,
    processingMode: 'sample_seed',
    detectedLanguage: 'Kanglish (Kannada + English)',
    originalTranscript: 'Food chennagittu, Benne Masala Dosa crispy aagittu, but service tumba slow aagittu.',
    englishTranslation: 'The food was good, the Benne Masala Dosa was crispy, but the service was very slow.',
    overallSentiment: 'mixed',
    complaintSeverity: 'medium',
    aspects: [
      { aspect: 'Product Quality', sentiment: 'positive', detail: 'Crispy Benne Masala Dosa and authentic taste' },
      { aspect: 'Waiting Time', sentiment: 'negative', detail: 'Very slow table service during morning rush' }
    ],
    complaints: ['Service took over 20 minutes after ordering'],
    suggestions: ['Add an extra server during 8 AM - 10 AM breakfast peak'],
    recommendedAction: 'Review morning kitchen dispatch and assign an additional runner for peak breakfast hours.'
  },
  {
    id: 'SUN-1089-KND',
    businessId: 'biz_kaapi_blr',
    timestamp: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
    sourceChannel: 'WhatsApp Link',
    emojiRating: 4,
    processingMode: 'sample_seed',
    detectedLanguage: 'Kannada',
    originalTranscript: 'ಫಿಲ್ಟರ್ ಕಾಫಿ ತುಂಬಾ ಚೆನ್ನಾಗಿತ್ತು, ಆದರೆ ಪಾರ್ಸೆಲ್ ಕೌಂಟರ್‌ನಲ್ಲಿ ಬಿಲ್ಲಿಂಗ್ ತುಂಬಾ ನಿಧಾನವಾಗಿದೆ ಮತ್ತು ಸ್ವಚ್ಛತೆ ಸುಧಾರಿಸಬೇಕು.',
    englishTranslation: 'The Filter Kaapi was very good, but billing at the parcel counter is very slow and cleanliness needs improvement.',
    overallSentiment: 'mixed',
    complaintSeverity: 'medium',
    aspects: [
      { aspect: 'Product Quality', sentiment: 'positive', detail: 'Excellent authentic Filter Kaapi' },
      { aspect: 'Waiting Time', sentiment: 'negative', detail: 'Slow parcel counter billing queue' },
      { aspect: 'Cleanliness', sentiment: 'negative', detail: 'Handwash and parcel waiting area need frequent mopping' }
    ],
    complaints: ['Long wait at parcel billing desk', 'Floor near handwash area was wet'],
    suggestions: ['Separate token counter for coffee parcels', 'Clean handwash area every 30 minutes'],
    recommendedAction: 'Introduce express token billing for coffee takeaway and schedule hourly cleaning near the washbasin.'
  },
  {
    id: 'SUN-1124-HNG',
    businessId: 'biz_kaapi_blr',
    timestamp: new Date(Date.now() - 28 * 3600 * 1000).toISOString(),
    sourceChannel: 'Digital Receipt',
    emojiRating: 1,
    processingMode: 'sample_seed',
    detectedLanguage: 'Hinglish (Hindi + English)',
    originalTranscript: 'Delivery mein Khara Bath thanda aaya aur chutney gir gayi thi packet mein. Packaging strong karo please.',
    englishTranslation: 'In the delivery order, the Khara Bath arrived cold and the chutney had spilled inside the packet. Please make the packaging stronger.',
    overallSentiment: 'negative',
    complaintSeverity: 'high',
    aspects: [
      { aspect: 'Delivery', sentiment: 'negative', detail: 'Food arrived cold and chutney leaked in transit' },
      { aspect: 'Packaging', sentiment: 'negative', detail: 'Chutney pouch leaked inside the delivery bag' }
    ],
    complaints: ['Chutney pouch leaked inside the delivery bag', 'Khara Bath arrived lukewarm'],
    suggestions: ['Use heat-sealed spill-proof tubs for chutney and sambar'],
    recommendedAction: 'Replace plastic tied pouches with snap-lock spill-proof containers for all delivery orders immediately.'
  },
  {
    id: 'SUN-1190-ENG',
    businessId: 'biz_kaapi_blr',
    timestamp: new Date(Date.now() - 45 * 3600 * 1000).toISOString(),
    sourceChannel: 'QR Code at Table',
    emojiRating: 5,
    processingMode: 'sample_seed',
    detectedLanguage: 'English',
    originalTranscript: 'Rava Idli and Filter Kaapi were delicious and very pocket-friendly! Staff were courteous and helped my elderly parents find a seat quickly.',
    englishTranslation: 'Rava Idli and Filter Kaapi were delicious and very pocket-friendly! Staff were courteous and helped my elderly parents find a seat quickly.',
    overallSentiment: 'positive',
    complaintSeverity: 'low',
    aspects: [
      { aspect: 'Product Quality', sentiment: 'positive', detail: 'Delicious Rava Idli and Filter Kaapi' },
      { aspect: 'Pricing', sentiment: 'positive', detail: 'Very pocket-friendly and great value' },
      { aspect: 'Staff Behaviour', sentiment: 'positive', detail: 'Courteous staff assisted elderly guests' }
    ],
    complaints: [],
    suggestions: ['Keep up the warm hospitality'],
    recommendedAction: 'Share positive recognition with the floor staff team during the morning briefing.'
  },
  {
    id: 'SUN-1215-TLG',
    businessId: 'biz_kaapi_blr',
    timestamp: new Date(Date.now() - 52 * 3600 * 1000).toISOString(),
    sourceChannel: 'QR Code at Table',
    emojiRating: 4,
    processingMode: 'sample_seed',
    detectedLanguage: 'Telugu (తెలుగు + English)',
    originalTranscript: 'Filter Kaapi taste chala bagundi, staff kuda chala polite ga matladaru. Kani morning time lo two-wheeler parking koncham tight ga undi.',
    englishTranslation: 'The Filter Kaapi taste is very good, and the staff also spoke very politely. However, during morning hours two-wheeler parking is a bit tight.',
    overallSentiment: 'mixed',
    complaintSeverity: 'low',
    aspects: [
      { aspect: 'Product Quality', sentiment: 'positive', detail: 'Filter Kaapi taste praised as very good' },
      { aspect: 'Staff Behaviour', sentiment: 'positive', detail: 'Polite counter staff' },
      { aspect: 'Waiting Time', sentiment: 'negative', detail: 'Tight two-wheeler parking during breakfast rush' }
    ],
    complaints: ['Limited two-wheeler parking space in the morning'],
    suggestions: ['Designate clear two-wheeler parking cones outside'],
    recommendedAction: 'Place a neat parking guidance sign outside during 8 AM - 11 AM peak hours.'
  },
  {
    id: 'SUN-1258-TML',
    businessId: 'biz_kaapi_blr',
    timestamp: new Date(Date.now() - 68 * 3600 * 1000).toISOString(),
    sourceChannel: 'SMS Link',
    emojiRating: 5,
    processingMode: 'sample_seed',
    detectedLanguage: 'Tanglish (Tamil + English)',
    originalTranscript: 'Benne Dosa and Filter Kaapi combo romba super ah irundhuchu, morning breakfast-ku best spot in Indiranagar!',
    englishTranslation: 'The Benne Dosa and Filter Kaapi combo was super good, best spot in Indiranagar for morning breakfast!',
    overallSentiment: 'positive',
    complaintSeverity: 'low',
    aspects: [
      { aspect: 'Product Quality', sentiment: 'positive', detail: 'Benne Dosa and Filter Kaapi combo praised' },
      { aspect: 'Pricing', sentiment: 'positive', detail: 'Great breakfast value' }
    ],
    complaints: [],
    suggestions: ['Promote breakfast combo specials'],
    recommendedAction: 'Feature the Benne Dosa + Filter Kaapi combo on the morning menu board.'
  },
  {
    id: 'SUN-2014-HNG',
    businessId: 'biz_chaat_del',
    timestamp: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    sourceChannel: 'QR Code at Table',
    emojiRating: 4,
    processingMode: 'sample_seed',
    detectedLanguage: 'Hinglish (Hindi + English)',
    originalTranscript: 'Aloo Tikki Chaat ekdum kurkuri aur tasty thi! Bas sham ko token counter pe bheed bahut hoti hai, UPI scanner doosra laga do.',
    englishTranslation: 'The Aloo Tikki Chaat was super crispy and tasty! Just that in the evening the token counter gets very crowded, please put up a second UPI scanner.',
    overallSentiment: 'positive',
    complaintSeverity: 'low',
    aspects: [
      { aspect: 'Product Quality', sentiment: 'positive', detail: 'Crispy and flavourful Aloo Tikki Chaat' },
      { aspect: 'Waiting Time', sentiment: 'negative', detail: 'Crowded evening token counter' }
    ],
    complaints: ['Evening rush at single UPI payment standee'],
    suggestions: ['Display an extra UPI QR code at both ends of the counter'],
    recommendedAction: 'Place two additional large UPI QR standees along the front counter to speed up evening token collection.'
  },
  {
    id: 'SUN-2067-BNG',
    businessId: 'biz_chaat_del',
    timestamp: new Date(Date.now() - 19 * 3600 * 1000).toISOString(),
    sourceChannel: 'WhatsApp Link',
    emojiRating: 5,
    processingMode: 'sample_seed',
    detectedLanguage: 'Bengali (বাংলা + English)',
    originalTranscript: 'Golgappe ar Masala Chai darun chhilo! Hygiene khub bhalo maintain korechen.',
    englishTranslation: 'The Golgappe and Masala Chai were awesome! You have maintained hygiene very well.',
    overallSentiment: 'positive',
    complaintSeverity: 'low',
    aspects: [
      { aspect: 'Product Quality', sentiment: 'positive', detail: 'Golgappe and Masala Chai loved' },
      { aspect: 'Cleanliness', sentiment: 'positive', detail: 'Hygiene standards appreciated' }
    ],
    complaints: [],
    suggestions: ['Continue strict glove and hygiene standards'],
    recommendedAction: 'Recognize the chaat preparation team for hygiene excellence.'
  },
  {
    id: 'SUN-2109-HND',
    businessId: 'biz_chaat_del',
    timestamp: new Date(Date.now() - 33 * 3600 * 1000).toISOString(),
    sourceChannel: 'Digital Receipt',
    emojiRating: 2,
    processingMode: 'sample_seed',
    detectedLanguage: 'Hindi',
    originalTranscript: 'पनीर पकोड़ा पैकिंग में बिल्कुल नरम हो गया था और हरी चटनी कम थी।',
    englishTranslation: 'The Paneer Pakora became completely soggy in the packaging and there was very little green chutney.',
    overallSentiment: 'negative',
    complaintSeverity: 'medium',
    aspects: [
      { aspect: 'Packaging', sentiment: 'negative', detail: 'Paneer Pakora lost crispiness in sealed plastic box' },
      { aspect: 'Product Quality', sentiment: 'negative', detail: 'Insufficient green chutney portion' }
    ],
    complaints: ['Soggy takeaway packaging for fried snacks', 'Small chutney portion'],
    suggestions: ['Use ventilated paper boxes for fried snacks and standardize chutney cup size'],
    recommendedAction: 'Switch fried snack parcels to perforated breathable boxes and include two chutney cups per portion.'
  },
  {
    id: 'SUN-3018-TML',
    businessId: 'biz_salon_chn',
    timestamp: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
    sourceChannel: 'WhatsApp Link',
    emojiRating: 5,
    processingMode: 'sample_seed',
    detectedLanguage: 'Tanglish (Tamil + English)',
    originalTranscript: 'Herbal Facial result super ah irukku, stylist Priya romba patience oda explain pannanga. Weekend waiting time mattum konjam kammi pannunga.',
    englishTranslation: 'The Herbal Facial result is super, stylist Priya explained everything with great patience. Just reduce the weekend waiting time a bit.',
    overallSentiment: 'positive',
    complaintSeverity: 'low',
    aspects: [
      { aspect: 'Product Quality', sentiment: 'positive', detail: 'Great results from Herbal Facial' },
      { aspect: 'Staff Behaviour', sentiment: 'positive', detail: 'Stylist Priya was patient and informative' },
      { aspect: 'Waiting Time', sentiment: 'negative', detail: 'Weekend waiting time for appointments' }
    ],
    complaints: ['15-20 minute delay on weekend bookings'],
    suggestions: ['Add buffer time between weekend facial slots'],
    recommendedAction: 'Build a 10-minute buffer between weekend facial appointments and commend stylist Priya.'
  },
  {
    id: 'SUN-3074-MLY',
    businessId: 'biz_salon_chn',
    timestamp: new Date(Date.now() - 27 * 3600 * 1000).toISOString(),
    sourceChannel: 'QR Code at Table',
    emojiRating: 4,
    processingMode: 'sample_seed',
    detectedLanguage: 'Malayalam (മലയാളം + English)',
    originalTranscript: 'Hair Spa valare nannayirunnu, AC cooling matram koncham kooduthal aayirunnu.',
    englishTranslation: 'The Hair Spa was very good, only the AC cooling inside the room was a bit too cold.',
    overallSentiment: 'positive',
    complaintSeverity: 'low',
    aspects: [
      { aspect: 'Product Quality', sentiment: 'positive', detail: 'Hair Spa treatment was very relaxing' },
      { aspect: 'Cleanliness', sentiment: 'negative', detail: 'Spa room AC temperature felt too cold' }
    ],
    complaints: ['Spa room AC temperature set too low'],
    suggestions: ['Ask clients their preferred room temperature before starting spa sessions'],
    recommendedAction: 'Set spa room AC to 24°C by default and offer warm towels during hair wash.'
  },
  {
    id: 'SUN-4012-HNG',
    businessId: 'biz_kirana_mum',
    timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    sourceChannel: 'Digital Receipt',
    emojiRating: 3,
    processingMode: 'sample_seed',
    detectedLanguage: 'Hinglish (Hindi + English)',
    originalTranscript: 'Subah A2 Milk aur vegetables 12 minute mein deliver ho gaye! Lekin dhaniya thoda murjhaya hua tha, fresh bhejna agli baar.',
    englishTranslation: 'In the morning A2 Milk and vegetables were delivered in 12 minutes! However, the coriander was slightly wilted, please send fresh ones next time.',
    overallSentiment: 'mixed',
    complaintSeverity: 'medium',
    aspects: [
      { aspect: 'Delivery', sentiment: 'positive', detail: 'Super fast 12-minute morning delivery' },
      { aspect: 'Product Quality', sentiment: 'negative', detail: 'Coriander bunch was slightly wilted' }
    ],
    complaints: ['Leafy greens (coriander) were not fresh'],
    suggestions: ['Check leafy vegetables before packing morning bags'],
    recommendedAction: 'Perform a freshness check on coriander and leafy greens during 6 AM dispatch.'
  },
  {
    id: 'SUN-4065-MRT',
    businessId: 'biz_kirana_mum',
    timestamp: new Date(Date.now() - 22 * 3600 * 1000).toISOString(),
    sourceChannel: 'WhatsApp Link',
    emojiRating: 5,
    processingMode: 'sample_seed',
    detectedLanguage: 'Marathi (मराठी + English)',
    originalTranscript: 'Alphonso Mangoes ekdam god ani fresh hote! Delivery boy pan khup polite hota.',
    englishTranslation: 'The Alphonso Mangoes were super sweet and fresh! The delivery boy was also very polite.',
    overallSentiment: 'positive',
    complaintSeverity: 'low',
    aspects: [
      { aspect: 'Product Quality', sentiment: 'positive', detail: 'Sweet and fresh Alphonso Mangoes' },
      { aspect: 'Staff Behaviour', sentiment: 'positive', detail: 'Polite delivery rider' }
    ],
    complaints: [],
    suggestions: ['Highlight seasonal Alphonso mango boxes on WhatsApp catalog'],
    recommendedAction: 'Feature Alphonso mango seasonal gift boxes on the WhatsApp broadcast catalog and commend the delivery rider.'
  }
];

async function transcribeAudioWithGemini(base64Audio, mimeType, business) {
  const systemInstruction = `You are a multilingual Indian voice feedback transcriber for "${business.name}" (${business.category} in ${business.city}).
Transcribe the customer's exact spoken words, preserving code-switching (e.g., Kanglish, Hinglish, Tanglish, Telugu, Bengali, Marathi) and local dish/product names accurately. Also provide a clear English translation. If the audio is mostly background noise, traffic horns, silence, or unintelligible speech, set isNoisyOrUnclear to true and leave transcript empty. Never invent words.`;

  const payload = {
    contents: [
      {
        role: 'user',
        parts: [
          { text: 'Transcribe this customer voice feedback accurately.' },
          { inlineData: { mimeType: mimeType || 'audio/webm', data: base64Audio } }
        ]
      }
    ],
    systemInstruction: { parts: [{ text: systemInstruction }] },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          isNoisyOrUnclear: { type: 'BOOLEAN' },
          detectedLanguage: { type: 'STRING' },
          baseLanguage: { type: 'STRING' },
          languageConfidence: { type: 'NUMBER' },
          transcript: { type: 'STRING' },
          englishTranslation: { type: 'STRING' },
          uncertainWords: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                word: { type: 'STRING' },
                reason: { type: 'STRING' },
                alternatives: { type: 'ARRAY', items: { type: 'STRING' } }
              }
            }
          }
        }
      }
    }
  };

  const result = await fetchGeminiWithBackoff(payload);
  const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty transcription response');
  return JSON.parse(text);
}

async function analyzeTranscriptWithGemini(transcript, preferredLang, business) {
  const systemInstruction = `You are an AI customer feedback analyst for "${business.name}" (${business.category} in ${business.city}).
Analyze the customer transcript, provide a clear English translation, classify overallSentiment ("positive", "mixed", "negative", or "neutral") and complaintSeverity ("high", "medium", or "low"), extract aspect-level sentiments (e.g., Product Quality, Waiting Time, Cleanliness, Delivery, Packaging, Staff Behaviour, Pricing), list complaints and suggestions, and provide one concrete recommendedAction for the owner.`;

  const payload = {
    contents: [
      {
        role: 'user',
        parts: [{ text: `Transcript: "${transcript}"\nLanguage Hint: ${preferredLang || 'Auto'}` }]
      }
    ],
    systemInstruction: { parts: [{ text: systemInstruction }] },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          detectedLanguage: { type: 'STRING' },
          englishTranslation: { type: 'STRING' },
          overallSentiment: { type: 'STRING' },
          complaintSeverity: { type: 'STRING' },
          aspects: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                aspect: { type: 'STRING' },
                sentiment: { type: 'STRING' },
                detail: { type: 'STRING' }
              }
            }
          },
          complaints: { type: 'ARRAY', items: { type: 'STRING' } },
          suggestions: { type: 'ARRAY', items: { type: 'STRING' } },
          recommendedAction: { type: 'STRING' }
        }
      }
    }
  };

  const result = await fetchGeminiWithBackoff(payload);
  const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty analysis response');
  return JSON.parse(text);
}

function offlineTranslateToEnglish(transcript) {
  const dictionary = [
    // Kannada & Kanglish
    [/ಚೆನ್ನಾಗಿತ್ತು|ಚೆನ್ನಾಗಿದೆ|chennagittu|chennagide/gi, 'was very good'],
    [/ತುಂಬಾ|tumba/gi, 'very'],
    [/ನಿಧಾನವಾಗಿದೆ|ನಿಧಾನ|nidhana/gi, 'is slow'],
    [/ಸ್ವಚ್ಛತೆ|swachate/gi, 'cleanliness'],
    [/ಸುಧಾರಿಸಬೇಕು|sudharisabeku/gi, 'needs improvement'],
    [/ಆಗಿತ್ತು|aagittu/gi, 'was'],
    [/ಇರಲಿಲ್ಲ|irlilla/gi, 'was not'],
    [/ಮತ್ತೆ|matte/gi, 'and'],
    [/ಆದರೆ|aadare/gi, 'but'],
    // Hindi & Hinglish
    [/बहुत अच्छा था|बहुत बढ़िया|badhiya tha|bahut accha/gi, 'was very good'],
    [/बढ़िया|badhiya/gi, 'great'],
    [/लेकिन|lekin/gi, 'but'],
    [/और|aur/gi, 'and'],
    [/ठंडा|thanda/gi, 'cold'],
    [/गिर गई|gir gayi/gi, 'spilled'],
    [/मजबूत करो|strong karo/gi, 'make stronger'],
    [/भीड़ बहुत होती है|bheed bahut hoti hai/gi, 'gets very crowded'],
    // Tamil & Tanglish
    [/ரொம்ப நல்லா இருந்துச்சு|romba nalla irundhuchu/gi, 'was very good'],
    [/ரொம்ப|romba/gi, 'very'],
    [/நல்லா இருக்கு|nalla irukku/gi, 'is good'],
    [/கம்மி பண்ணுங்க|kammi pannunga/gi, 'please reduce']
  ];

  let translated = transcript;
  let wasTranslated = false;
  dictionary.forEach(([pattern, replacement]) => {
    if (pattern.test(translated)) {
      wasTranslated = true;
      translated = translated.replace(pattern, replacement);
    }
  });

  if (wasTranslated) {
    return `${translated.charAt(0).toUpperCase() + translated.slice(1)} [Offline Local Translation]`;
  }
  return transcript;
}

function fallbackAnalyzeTranscript(transcript, preferredLang) {
  const lower = transcript.toLowerCase();
  const translatedText = offlineTranslateToEnglish(transcript);
  const aspects = [];
  const complaints = [];
  const suggestions = [];

  if (
    lower.includes('food') ||
    lower.includes('dosa') ||
    lower.includes('kaapi') ||
    lower.includes('coffee') ||
    lower.includes('chai') ||
    lower.includes('chaat') ||
    lower.includes('taste') ||
    lower.includes('chennagittu') ||
    lower.includes('ಚೆನ್ನಾಗಿತ್ತು') ||
    lower.includes('badhiya') ||
    lower.includes('nalla') ||
    lower.includes('super')
  ) {
    const isNeg = lower.includes('bad') || lower.includes('thanda') || lower.includes('cold') || lower.includes('soggy');
    aspects.push({
      aspect: 'Product Quality',
      sentiment: isNeg ? 'negative' : 'positive',
      detail: isNeg ? 'Customer noted temperature or freshness issues' : 'Customer praised taste and product quality'
    });
  }

  if (
    lower.includes('slow') ||
    lower.includes('late') ||
    lower.includes('wait') ||
    lower.includes('service') ||
    lower.includes('ನಿಧಾನ') ||
    lower.includes('billing')
  ) {
    aspects.push({
      aspect: 'Waiting Time',
      sentiment: 'negative',
      detail: 'Service or billing speed was reported as slow'
    });
    complaints.push('Slow service / long waiting time reported by customer');
    suggestions.push('Review peak-hour staffing and streamline order dispatch');
  }

  if (lower.includes('delivery') || lower.includes('parcel') || lower.includes('leak') || lower.includes('pack')) {
    const isPos = lower.includes('fast') || lower.includes('12 minute');
    aspects.push({
      aspect: 'Delivery',
      sentiment: isPos ? 'positive' : 'negative',
      detail: isPos ? 'Fast delivery praised' : 'Delivery delay or packaging issue noted'
    });
    if (!isPos) {
      complaints.push('Delivery timing or spill-proof packaging issue');
      suggestions.push('Upgrade to sealed spill-proof containers and monitor rider handover');
    }
  }

  if (lower.includes('clean') || lower.includes('ಸ್ವಚ್ಛತೆ') || lower.includes('table') || lower.includes('hygiene')) {
    const isNeg = lower.includes('not') || lower.includes('irlilla') || lower.includes('ಸುಧಾರಿಸಬೇಕು');
    aspects.push({
      aspect: 'Cleanliness',
      sentiment: isNeg ? 'negative' : 'positive',
      detail: isNeg ? 'Table or floor cleanliness needed attention' : 'Clean environment appreciated'
    });
    if (isNeg) {
      complaints.push('Table or store cleanliness was below expectation');
      suggestions.push('Schedule immediate table wiping between customers');
    }
  }

  if (lower.includes('staff') || lower.includes('polite') || lower.includes('courteous') || lower.includes('rude')) {
    const isNeg = lower.includes('rude');
    aspects.push({
      aspect: 'Staff Behaviour',
      sentiment: isNeg ? 'negative' : 'positive',
      detail: isNeg ? 'Staff interaction concern' : 'Polite and helpful staff behavior'
    });
  }

  if (lower.includes('price') || lower.includes('reasonable') || lower.includes('pocket') || lower.includes('expensive')) {
    const isNeg = lower.includes('expensive') || lower.includes('high');
    aspects.push({
      aspect: 'Pricing',
      sentiment: isNeg ? 'negative' : 'positive',
      detail: isNeg ? 'Felt pricing was high' : 'Reasonable, pocket-friendly pricing'
    });
  }

  if (aspects.length === 0) {
    aspects.push({
      aspect: 'Product Quality',
      sentiment: 'positive',
      detail: 'Customer shared overall visit feedback'
    });
  }

  const posCount = aspects.filter((a) => a.sentiment === 'positive').length;
  const negCount = aspects.filter((a) => a.sentiment === 'negative').length;

  let overallSentiment = 'neutral';
  if (posCount > 0 && negCount > 0) overallSentiment = 'mixed';
  else if (posCount > 0) overallSentiment = 'positive';
  else if (negCount > 0) overallSentiment = 'negative';

  let complaintSeverity = 'low';
  if (negCount >= 2 || lower.includes('leak') || lower.includes('40 minutes')) complaintSeverity = 'high';
  else if (negCount === 1) complaintSeverity = 'medium';

  return {
    detectedLanguage: preferredLang || 'Kanglish / Multilingual',
    englishTranslation: translatedText,
    overallSentiment,
    complaintSeverity,
    aspects,
    complaints,
    suggestions: suggestions.length > 0 ? suggestions : ['Continue monitoring customer experience closely'],
    recommendedAction:
      negCount > 0
        ? 'Review waiting times and service workflow during peak hours based on this customer feedback.'
        : 'Share this positive feedback with the store team and encourage a Google review.'
  };
}

async function queryMerchantInsightsWithGemini(question, business, reviews) {
  const compactReviews = reviews.map((r) => ({
    id: r.id,
    language: r.detectedLanguage,
    english: r.englishTranslation,
    sentiment: r.overallSentiment,
    severity: r.complaintSeverity,
    complaints: r.complaints,
    action: r.recommendedAction
  }));

  const systemInstruction = `You are Sunao Voice Assistant for "${business.name}". Answer ONLY from the stored feedback records. Never invent numbers or reviews. Keep spokenAnswer concise (2 sentences max).`;

  const payload = {
    contents: [
      {
        role: 'user',
        parts: [{ text: `Question: "${question}"\nRecords:\n${JSON.stringify(compactReviews)}` }]
      }
    ],
    systemInstruction: { parts: [{ text: systemInstruction }] },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          spokenAnswer: { type: 'STRING' },
          headline: { type: 'STRING' },
          bulletPoints: { type: 'ARRAY', items: { type: 'STRING' } },
          priorityAction: { type: 'STRING' },
          matchingReviewIds: { type: 'ARRAY', items: { type: 'STRING' } }
        }
      }
    }
  };

  const result = await fetchGeminiWithBackoff(payload);
  const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty assistant response');
  return JSON.parse(text);
}

function fallbackMerchantQuery(question, business, reviews) {
  const q = question.toLowerCase();

  if (reviews.length === 0) {
    return {
      spokenAnswer: `There are currently no feedback records stored for ${business.name}.`,
      headline: 'No Feedback Data Yet',
      bulletPoints: ['Share your QR code with customers to start collecting voice reviews.'],
      priorityAction: 'Display the table QR code at your billing counter.',
      matchingReviewIds: []
    };
  }

  if (q.includes('emoji') || q.includes('vibe') || q.includes('mood') || q.includes('rating')) {
    const ratings = reviews.map((r) => r.emojiRating || (r.overallSentiment === 'positive' ? 5 : r.overallSentiment === 'mixed' ? 3 : 2));
    const avg = (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1);
    const lowVibe = reviews.filter((r) => (r.emojiRating || 3) <= 2);
    const politeMismatches = reviews.filter(
      (r) => (r.emojiRating || 3) >= 4 && (r.overallSentiment === 'mixed' || r.overallSentiment === 'negative')
    );
    return {
      spokenAnswer: `Your average customer vibe rating is ${avg} out of 5 across ${reviews.length} reviews. ${
        politeMismatches.length > 0
          ? `Interestingly, ${politeMismatches.length} customer left a happy emoji but voiced a hidden service complaint.`
          : `${lowVibe.length} customer left an unhappy emoji requiring follow-up.`
      }`,
      headline: `Customer Emoji Vibe Analysis (${avg}/5.0 Average)`,
      bulletPoints: [
        `Average Vibe Score: ${avg} / 5.0 across ${reviews.length} submissions.`,
        `Happy Emojis (😍 / 🙂): ${reviews.filter((r) => (r.emojiRating || 3) >= 4).length} customers.`,
        `Unhappy Emojis (😕 / 😡): ${lowVibe.length} customers.`,
        politeMismatches.length > 0
          ? `Polite Emoji vs. Voice Mismatch: ${politeMismatches.length} review(s) had a 🙂 emoji but raised a real complaint in audio!`
          : 'Emoji moods align closely with spoken voice sentiment.'
      ],
      priorityAction:
        politeMismatches[0]?.recommendedAction ||
        lowVibe[0]?.recommendedAction ||
        'Keep monitoring both emoji ratings and voice details.',
      matchingReviewIds: [...lowVibe, ...politeMismatches].map((r) => r.id)
    };
  }

  if (q.includes('delivery') || q.includes('parcel') || q.includes('pack')) {
    const delReviews = reviews.filter(
      (r) =>
        r.aspects?.some((a) => a.aspect.toLowerCase().includes('delivery') || a.aspect.toLowerCase().includes('packaging')) ||
        r.englishTranslation.toLowerCase().includes('delivery') ||
        r.englishTranslation.toLowerCase().includes('parcel')
    );
    const negDel = delReviews.filter((r) => r.overallSentiment === 'negative' || r.complaintSeverity === 'high');
    return {
      spokenAnswer:
        delReviews.length > 0
          ? `You have ${delReviews.length} feedback entries mentioning delivery or packaging at ${business.name}. Customers flagged leaked pouches and late delivery causing food to arrive cold.`
          : `None of the ${reviews.length} reviews for ${business.name} mention delivery issues right now.`,
      headline: `Delivery & Packaging Reviews (${delReviews.length} found)`,
      bulletPoints:
        delReviews.length > 0
          ? delReviews.map((r) => `"${r.englishTranslation}" (${r.detectedLanguage})`)
          : ['No delivery complaints found in current records.'],
      priorityAction:
        negDel[0]?.recommendedAction ||
        'Switch to heat-sealed spill-proof containers for all liquid chutneys and accompaniments.',
      matchingReviewIds: delReviews.map((r) => r.id)
    };
  }

  if (q.includes('like') || q.includes('best') || q.includes('positive') || q.includes('love') || q.includes('good')) {
    const posReviews = reviews.filter((r) => r.overallSentiment === 'positive' || r.overallSentiment === 'mixed');
    return {
      spokenAnswer: `Customers love your core product quality and polite staff! Across ${posReviews.length} reviews, guests praised items like ${business.featuredProducts[0]} and ${business.featuredProducts[1]}, along with pocket-friendly pricing.`,
      headline: `What Customers Love Most at ${business.name}`,
      bulletPoints: [
        `Product Quality received positive praise in ${
          reviews.filter((r) => r.aspects?.some((a) => a.sentiment === 'positive')).length
        } out of ${reviews.length} reviews.`,
        `Signature items praised: ${business.featuredProducts.slice(0, 2).join(', ')}.`,
        'Staff courtesy and pocket-friendly pricing were highlighted by regular visitors.'
      ],
      priorityAction: 'Keep signature quality consistent while addressing peak-hour waiting times.',
      matchingReviewIds: posReviews.map((r) => r.id)
    };
  }

  if (q.includes('first') || q.includes('fix') || q.includes('priority') || q.includes('urgent')) {
    const highSev = reviews.filter((r) => r.complaintSeverity === 'high');
    const medSev = reviews.filter((r) => r.complaintSeverity === 'medium');
    const topIssue = highSev[0] || medSev[0] || reviews[0];
    return {
      spokenAnswer: `Your number one priority to fix first is ${
        highSev.length > 0 ? 'delivery packaging and spill prevention' : 'peak-hour service and billing waiting times'
      }. Action recommended: ${topIssue.recommendedAction}`,
      headline: 'Top Priority Fix Based on Severity & Frequency',
      bulletPoints: [
        `High-severity complaints (${highSev.length}): Delivery leakage and cold food arrival.`,
        `Medium-severity complaints (${medSev.length}): Slow table service and parcel counter billing queues.`,
        `Immediate action: ${topIssue.recommendedAction}`
      ],
      priorityAction: topIssue.recommendedAction,
      matchingReviewIds: [...highSev, ...medSev].map((r) => r.id)
    };
  }

  const withComplaints = reviews.filter((r) => r.complaints && r.complaints.length > 0);
  const allComplaints = withComplaints.flatMap((r) => r.complaints);
  return {
    spokenAnswer: `This week, ${withComplaints.length} out of ${reviews.length} customers raised complaints at ${business.name}. The most common issues are slow table or parcel billing service and spillages during delivery.`,
    headline: `Weekly Complaint Summary (${withComplaints.length} of ${reviews.length} reviews)`,
    bulletPoints: allComplaints.length > 0 ? allComplaints.slice(0, 4) : ['No major complaints recorded this week.'],
    priorityAction:
      withComplaints[0]?.recommendedAction ||
      'Review peak-hour waiting times and assign dedicated staff for express billing.',
    matchingReviewIds: withComplaints.map((r) => r.id)
  };
}

// ==========================================
// SPEECH SYNTHESIS (TTS) HELPER
// ==========================================
function speakText(text, langCode = 'en-IN', onEndCallback = null) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEndCallback) onEndCallback();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode;
    utterance.rate = 0.98;
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === langCode.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langCode.split('-')[0].toLowerCase())) ||
      voices.find((v) => v.lang.includes('IN'));
    if (matchedVoice) utterance.voice = matchedVoice;
    utterance.onend = () => onEndCallback && onEndCallback();
    utterance.onerror = () => onEndCallback && onEndCallback();
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    if (onEndCallback) onEndCallback();
  }
}

// ==========================================
// ISO/IEC 18004 SCANNABLE QR CODE GENERATOR
// ==========================================
const QR_VERSION_CAPACITIES_L = [
  null,
  { totalCodewords: 26, ecCodewordsPerBlock: 7, blocks: 1, maxBytes: 17, align: [] },
  { totalCodewords: 44, ecCodewordsPerBlock: 10, blocks: 1, maxBytes: 32, align: [6, 18] },
  { totalCodewords: 70, ecCodewordsPerBlock: 15, blocks: 1, maxBytes: 53, align: [6, 22] },
  { totalCodewords: 100, ecCodewordsPerBlock: 20, blocks: 1, maxBytes: 78, align: [6, 26] },
  { totalCodewords: 134, ecCodewordsPerBlock: 26, blocks: 1, maxBytes: 106, align: [6, 30] },
  { totalCodewords: 172, ecCodewordsPerBlock: 18, blocks: 2, maxBytes: 134, align: [6, 34] },
  { totalCodewords: 196, ecCodewordsPerBlock: 20, blocks: 2, maxBytes: 154, align: [6, 22, 38] },
  { totalCodewords: 242, ecCodewordsPerBlock: 24, blocks: 2, maxBytes: 192, align: [6, 24, 42] },
  { totalCodewords: 292, ecCodewordsPerBlock: 30, blocks: 2, maxBytes: 230, align: [6, 26, 46] },
  { totalCodewords: 346, ecCodewordsPerBlock: 18, blocks: 4, maxBytes: 271, align: [6, 28, 50] }
];

function computeReedSolomonEC(dataBytes, ecLength) {
  const exp = new Uint8Array(512);
  const log = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    exp[i] = x;
    log[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];
  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : exp[log[a] + log[b]]);
  let gen = [1];
  for (let i = 0; i < ecLength; i++) {
    const next = new Array(gen.length + 1).fill(0);
    const root = exp[i];
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= gfMul(gen[j], root);
    }
    gen = next;
  }
  const msg = new Uint8Array(dataBytes.length + ecLength);
  msg.set(dataBytes, 0);
  for (let i = 0; i < dataBytes.length; i++) {
    const coef = msg[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) msg[i + j] ^= gfMul(gen[j], coef);
    }
  }
  return Array.from(msg.slice(dataBytes.length));
}

function generateStandardQRMatrix(text) {
  const utf8Bytes = Array.from(new TextEncoder().encode(text));
  let version = 1;
  while (version <= 10 && utf8Bytes.length > QR_VERSION_CAPACITIES_L[version].maxBytes) version++;
  if (version > 10) version = 10;

  const spec = QR_VERSION_CAPACITIES_L[version];
  const dataCapacity = spec.totalCodewords - spec.ecCodewordsPerBlock * spec.blocks;
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };

  pushBits(0b0100, 4);
  const countBits = version <= 9 ? 8 : 16;
  const payloadBytes = utf8Bytes.slice(0, spec.maxBytes);
  pushBits(payloadBytes.length, countBits);
  payloadBytes.forEach((b) => pushBits(b, 8));

  const maxDataBits = dataCapacity * 8;
  for (let i = 0; i < 4 && bits.length < maxDataBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i + b];
    codewords.push(byte);
  }

  const pads = [0xec, 0x11];
  let padIdx = 0;
  while (codewords.length < dataCapacity) {
    codewords.push(pads[padIdx % 2]);
    padIdx++;
  }

  const blockSize = Math.floor(dataCapacity / spec.blocks);
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let b = 0; b < spec.blocks; b++) {
    const blockData = codewords.slice(offset, offset + blockSize);
    offset += blockSize;
    dataBlocks.push(blockData);
    ecBlocks.push(computeReedSolomonEC(blockData, spec.ecCodewordsPerBlock));
  }

  const finalCodewords = [];
  for (let i = 0; i < blockSize; i++) {
    for (let b = 0; b < spec.blocks; b++) finalCodewords.push(dataBlocks[b][i]);
  }
  for (let i = 0; i < spec.ecCodewordsPerBlock; i++) {
    for (let b = 0; b < spec.blocks; b++) finalCodewords.push(ecBlocks[b][i]);
  }

  const size = 17 + version * 4;
  const modules = Array.from({ length: size }, () => Array(size).fill(null));
  const isFunction = Array.from({ length: size }, () => Array(size).fill(false));

  const setFunctionModule = (r, c, dark) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      modules[r][c] = Boolean(dark);
      isFunction[r][c] = true;
    }
  };

  const drawFinder = (r0, c0) => {
    for (let dy = -1; dy <= 7; dy++) {
      for (let dx = -1; dx <= 7; dx++) {
        const r = r0 + dy;
        const c = c0 + dx;
        const inOuter = dy >= 0 && dy <= 6 && dx >= 0 && dx <= 6;
        const isBorder = dy === 0 || dy === 6 || dx === 0 || dx === 6;
        const isCenter = dy >= 2 && dy <= 4 && dx >= 2 && dx <= 4;
        setFunctionModule(r, c, inOuter && (isBorder || isCenter));
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    setFunctionModule(6, i, i % 2 === 0);
    setFunctionModule(i, 6, i % 2 === 0);
  }

  const alignCoords = spec.align;
  for (let i = 0; i < alignCoords.length; i++) {
    for (let j = 0; j < alignCoords.length; j++) {
      const r0 = alignCoords[i];
      const c0 = alignCoords[j];
      if ((r0 === 6 && c0 === 6) || (r0 === 6 && c0 === size - 7) || (r0 === size - 7 && c0 === 6)) continue;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          setFunctionModule(r0 + dy, c0 + dx, Math.max(Math.abs(dy), Math.abs(dx)) !== 1);
        }
      }
    }
  }

  setFunctionModule(4 * version + 9, 8, true);
  for (let i = 0; i <= 8; i++) {
    if (!isFunction[8][i]) setFunctionModule(8, i, false);
    if (!isFunction[i][8]) setFunctionModule(i, 8, false);
  }
  for (let i = 0; i < 8; i++) {
    if (!isFunction[8][size - 1 - i]) setFunctionModule(8, size - 1 - i, false);
    if (!isFunction[size - 1 - i][8]) setFunctionModule(size - 1 - i, 8, false);
  }

  const allBits = [];
  finalCodewords.forEach((cw) => {
    for (let b = 7; b >= 0; b--) allBits.push((cw >>> b) & 1);
  });

  let bitIdx = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      const r = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (!isFunction[r][c]) {
          const bit = bitIdx < allBits.length ? Boolean(allBits[bitIdx++]) : false;
          modules[r][c] = (r + c) % 2 === 0 ? !bit : bit;
        }
      }
    }
    upward = !upward;
  }

  const formatBits = 0x77c4;
  const getFormatBit = (i) => ((formatBits >>> i) & 1) === 1;
  for (let i = 0; i <= 5; i++) setFunctionModule(8, i, getFormatBit(14 - i));
  setFunctionModule(8, 7, getFormatBit(8));
  setFunctionModule(8, 8, getFormatBit(7));
  setFunctionModule(7, 8, getFormatBit(6));
  for (let i = 0; i <= 5; i++) setFunctionModule(i, 8, getFormatBit(i));
  for (let i = 0; i < 7; i++) setFunctionModule(size - 1 - i, 8, getFormatBit(14 - i));
  for (let i = 0; i < 8; i++) setFunctionModule(8, size - 8 + i, getFormatBit(7 - i));

  return modules;
}

function BusinessQRCodeSVG({ value, size = 184 }) {
  const matrix = useMemo(() => generateStandardQRMatrix(value), [value]);
  const quietZone = 4;
  const totalModules = matrix.length + quietZone * 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${totalModules} ${totalModules}`}
      shapeRendering="crispEdges"
      className="rounded-xl bg-white p-1.5 shadow-inner border border-slate-200"
      aria-label="Scannable Business Feedback QR Code"
    >
      <rect width={totalModules} height={totalModules} fill="#ffffff" />
      {matrix.map((row, rIdx) =>
        row.map((cell, cIdx) =>
          cell ? (
            <rect key={`${rIdx}-${cIdx}`} x={cIdx + quietZone} y={rIdx + quietZone} width={1} height={1} fill="#0f172a" />
          ) : null
        )
      )}
    </svg>
  );
}

// ==========================================
// MAIN APPLICATION COMPONENT
// ==========================================
export default function App() {
  // Theme State (Persisted in localStorage, defaults to 'light')
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem('sunao_theme') || 'light';
      } catch (e) {
        return 'light';
      }
    }
    return 'light';
  });
  const isDark = theme === 'dark';

  // Device Layout Mode ('pc' | 'mobile', auto-detects small screens initially)
  const [deviceMode, setDeviceMode] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('sunao_device_mode');
        if (saved === 'mobile' || saved === 'pc') return saved;
        return window.innerWidth < 640 ? 'mobile' : 'pc';
      } catch (e) {
        return 'pc';
      }
    }
    return 'pc';
  });
  const isMobileView = deviceMode === 'mobile';

  const handleSetDeviceMode = (mode) => {
    setDeviceMode(mode);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('sunao_device_mode', mode);
      } catch (e) {}
    }
  };

  const formatExactTimestamp = (isoString) => {
    try {
      return new Date(isoString).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
    } catch (e) {
      return isoString;
    }
  };

  const toggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';
    setTheme(nextTheme);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('sunao_theme', nextTheme);
      } catch (e) {}
    }
  };

  // Navigation & Standalone QR Mode State
  const [activeJourney, setActiveJourney] = useState('customer'); // 'customer' | 'merchant'
  const [isStandaloneCustomerMode, setIsStandaloneCustomerMode] = useState(false);
  const [selectedBusinessId, setSelectedBusinessId] = useState(DEMO_BUSINESSES[0].id);
  const [selectedChannel, setSelectedChannel] = useState(SOURCE_CHANNELS[0].id);
  const [preferredUiLang, setPreferredUiLang] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem('sunao_ui_lang') || 'English';
      } catch (e) {
        return 'English';
      }
    }
    return 'English';
  });
  const [showQrModal, setShowQrModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Feedback Records & AI Mode State
  const [feedbackRecords, setFeedbackRecords] = useState(INITIAL_FEEDBACK_RECORDS);
  const [aiModeStatus, setAiModeStatus] = useState(apiKey ? 'live_gemini' : 'key_not_set');
  const [lastTranscriptionSource, setLastTranscriptionSource] = useState(null);

  // Customer Voice Journey State
  const [customerStep, setCustomerStep] = useState('idle');
  const [selectedRating, setSelectedRating] = useState(null);
  const [consentGiven, setConsentGiven] = useState(false);
  const [showSampleDrawer, setShowSampleDrawer] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioBlobUrl, setAudioBlobUrl] = useState(null);
  const [audioBase64, setAudioBase64] = useState(null);
  const [audioMimeType, setAudioMimeType] = useState('audio/webm');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [micPermissionError, setMicPermissionError] = useState(null);

  // Transcription & Review State
  const [activePreset, setActivePreset] = useState(null);
  const [transcriptText, setTranscriptText] = useState('');
  const [englishTranslation, setEnglishTranslation] = useState('');
  const [detectedLanguage, setDetectedLanguage] = useState('Kanglish');
  const [baseLanguage, setBaseLanguage] = useState('English');
  const [languageConfidence, setLanguageConfidence] = useState(0.95);
  const [needsLanguageConfirm, setNeedsLanguageConfirm] = useState(false);
  const [uncertainWords, setUncertainWords] = useState([]);
  const [activeWordPopup, setActiveWordPopup] = useState(null);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [copiedGoogleReview, setCopiedGoogleReview] = useState(false);
  const [googleReviewDraft, setGoogleReviewDraft] = useState('');

  // Merchant Dashboard & Voice Assistant State
  const [assistantListening, setAssistantListening] = useState(false);
  const [assistantQuery, setAssistantQuery] = useState('');
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [assistantResponse, setAssistantResponse] = useState(null);
  const [isSpeakingAssistant, setIsSpeakingAssistant] = useState(false);
  const [sentimentFilter, setSentimentFilter] = useState('all');
  const [dashboardRange, setDashboardRange] = useState('Last 30 days');
  const [feedbackSearchQuery, setFeedbackSearchQuery] = useState('');
  const [selectedReviewDetail, setSelectedReviewDetail] = useState(null);

  // Refs
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerIntervalRef = useRef(null);
  const audioPlayerRef = useRef(null);
  const speechRecRef = useRef(null);
  const liveTranscriptBufferRef = useRef('');

  const selectedBusiness = useMemo(
    () => DEMO_BUSINESSES.find((b) => b.id === selectedBusinessId) || DEMO_BUSINESSES[0],
    [selectedBusinessId]
  );

  const selectedLangObj = useMemo(
    () => SUPPORTED_LANGUAGES.find((l) => l.code === preferredUiLang) || SUPPORTED_LANGUAGES[0],
    [preferredUiLang]
  );

  const t = UI_STRINGS[preferredUiLang] || UI_STRINGS.English;

  // Persist user language choice
  const handleLanguageChange = (newLang) => {
    setPreferredUiLang(newLang);
    setBaseLanguage(newLang);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('sunao_ui_lang', newLang);
      } catch (e) {}
    }
  };

  // Deep-link URL routing: QR links lock into Standalone Customer Mode
  useEffect(() => {
    const applyUrlParams = () => {
      if (typeof window === 'undefined') return;
      const params = new URLSearchParams(window.location.search);
      const bizParam = params.get('biz');
      const srcParam = params.get('src');
      const journeyParam = params.get('journey');

      if (bizParam && DEMO_BUSINESSES.some((b) => b.id === bizParam)) {
        setSelectedBusinessId(bizParam);
        setActiveJourney('customer');
        setIsStandaloneCustomerMode(true);
      }
      if (srcParam && SOURCE_CHANNELS.some((c) => c.id === srcParam)) {
        setSelectedChannel(srcParam);
      }
      if (journeyParam === 'merchant') {
        setActiveJourney('merchant');
        setIsStandaloneCustomerMode(false);
      }
    };

    applyUrlParams();
    window.addEventListener('popstate', applyUrlParams);
    return () => window.removeEventListener('popstate', applyUrlParams);
  }, []);

  const merchantFeedback = useMemo(
    () =>
      feedbackRecords
        .filter((r) => r.businessId === selectedBusinessId)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)),
    [feedbackRecords, selectedBusinessId]
  );

  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // ==========================================
  // CUSTOMER RECORDING & TRANSCRIPTION FLOW
  // ==========================================
  const resetCustomerFlow = () => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      try {
        mediaRecorderRef.current.stop();
      } catch (e) {}
    }
    if (speechRecRef.current) {
      try {
        speechRecRef.current.stop();
      } catch (e) {}
    }
    setCustomerStep('idle');
    setSelectedRating(null);
    setRecordingSeconds(0);
    setAudioBlobUrl(null);
    setAudioBase64(null);
    setIsPlayingAudio(false);
    setActivePreset(null);
    setTranscriptText('');
    setEnglishTranslation('');
    setUncertainWords([]);
    setActiveWordPopup(null);
    setNeedsLanguageConfirm(false);
    setSubmittedRecord(null);
    setCopiedGoogleReview(false);
    setGoogleReviewDraft('');
    setMicPermissionError(null);
    liveTranscriptBufferRef.current = '';
  };

  const startBrowserRecording = async () => {
    if (!consentGiven || !selectedRating) return;
    setMicPermissionError(null);
    setActivePreset(null);
    liveTranscriptBufferRef.current = '';

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });

      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/mp4')
        ? 'audio/mp4'
        : '';
      setAudioMimeType(mimeType || 'audio/webm');

      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(audioChunksRef.current, { type: mimeType || 'audio/webm' });
        setAudioBlobUrl(URL.createObjectURL(blob));
        const reader = new FileReader();
        reader.onloadend = () => {
          setAudioBase64(reader.result?.toString().split(',')[1] || null);
        };
        reader.readAsDataURL(blob);
      };

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        try {
          const recognition = new SpeechRecognition();
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.lang = selectedLangObj.ttsLang || 'en-IN';
          recognition.onresult = (event) => {
            let combined = '';
            for (let i = 0; i < event.results.length; i++) {
              combined += event.results[i][0].transcript + ' ';
            }
            liveTranscriptBufferRef.current = combined.trim();
          };
          recognition.start();
          speechRecRef.current = recognition;
        } catch (e) {}
      }

      mediaRecorderRef.current = recorder;
      recorder.start(250);
      setCustomerStep('recording');
      setRecordingSeconds(0);

      timerIntervalRef.current = setInterval(() => {
        setRecordingSeconds((prev) => {
          if (prev >= 59) {
            stopBrowserRecording();
            return 60;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      setMicPermissionError(
        'Microphone access was blocked or unavailable in this browser frame. You can test the complete flow using the Sample Spoken Audio presets below or enter text manually.'
      );
    }
  };

  const stopBrowserRecording = () => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch (e) {}
    }
    if (speechRecRef.current) {
      try {
        speechRecRef.current.stop();
      } catch (e) {}
    }
    setCustomerStep('recorded');
  };

  const handleSelectSamplePreset = (preset) => {
    if (!consentGiven) return;
    if (!selectedRating) {
      setSelectedRating(preset.analysis?.overallSentiment === 'positive' ? 5 : preset.analysis?.overallSentiment === 'negative' ? 2 : 3);
    }
    setMicPermissionError(null);
    setActivePreset(preset);
    setRecordingSeconds(preset.durationSec);
    setAudioBlobUrl(null);
    setAudioBase64(null);
    setLastTranscriptionSource('sample_preset');
    setCustomerStep('recorded');
  };

  const handleTogglePlayback = () => {
    if (isPlayingAudio) {
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
        audioPlayerRef.current.currentTime = 0;
      }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    if (audioBlobUrl) {
      const audio = new Audio(audioBlobUrl);
      audioPlayerRef.current = audio;
      setIsPlayingAudio(true);
      audio.onended = () => setIsPlayingAudio(false);
      audio.onerror = () => setIsPlayingAudio(false);
      audio.play().catch(() => setIsPlayingAudio(false));
    } else if (activePreset && activePreset.transcript) {
      setIsPlayingAudio(true);
      speakText(
        activePreset.transcript,
        SUPPORTED_LANGUAGES.find((l) => l.code === activePreset.baseLanguage)?.ttsLang || 'en-IN',
        () => setIsPlayingAudio(false)
      );
    }
  };

  const handleDirectSubmitRecording = async () => {
    setCustomerStep('analyzing');

    if (activePreset && activePreset.isNoisy) {
      await new Promise((r) => setTimeout(r, 700));
      setCustomerStep('noisy_error');
      return;
    }

    let finalTranscript = '';
    let finalEnglish = '';
    let finalDetectedLang = preferredUiLang;
    let finalBaseLang = preferredUiLang;
    let structuredAnalysis = null;
    let analysisSourceMode = 'demo_fallback';
    let sourceTag = 'demo_fallback';

    if (activePreset && !audioBase64) {
      await new Promise((r) => setTimeout(r, 650));
      finalTranscript = activePreset.transcript;
      finalEnglish = activePreset.englishTranslation;
      finalDetectedLang = activePreset.detectedLanguage;
      finalBaseLang = activePreset.baseLanguage;
      structuredAnalysis = activePreset.analysis;
      analysisSourceMode = 'sample_preset';
      sourceTag = 'sample_preset';
      setLastTranscriptionSource('sample_preset');
    } else if (audioBase64) {
      try {
        const sttResult = await transcribeAudioWithGemini(audioBase64, audioMimeType, selectedBusiness);
        setAiModeStatus('live_gemini');
        setLastTranscriptionSource('live_gemini');
        sourceTag = 'live_gemini';

        if (sttResult.isNoisyOrUnclear || !sttResult.transcript || sttResult.transcript.trim().length < 2) {
          setCustomerStep('noisy_error');
          return;
        }

        finalTranscript = sttResult.transcript;
        finalEnglish = sttResult.englishTranslation || sttResult.transcript;
        finalDetectedLang = sttResult.detectedLanguage || preferredUiLang;
        finalBaseLang = sttResult.baseLanguage || preferredUiLang;

        structuredAnalysis = await analyzeTranscriptWithGemini(finalTranscript, finalDetectedLang, selectedBusiness);
        analysisSourceMode = 'live_gemini';
      } catch (err) {
        if (liveTranscriptBufferRef.current && liveTranscriptBufferRef.current.trim().length > 2) {
          finalTranscript = liveTranscriptBufferRef.current.trim();
          finalEnglish = offlineTranslateToEnglish(finalTranscript);
          finalDetectedLang = preferredUiLang;
          finalBaseLang = preferredUiLang;
          setLastTranscriptionSource('browser_speech');
          sourceTag = 'browser_speech';
          structuredAnalysis = fallbackAnalyzeTranscript(finalTranscript, finalDetectedLang);
        } else if (recordingSeconds >= 2) {
          finalTranscript = `[Spoken ${preferredUiLang} voice feedback (${recordingSeconds}s audio recorded)]`;
          finalEnglish = `Customer shared ${recordingSeconds}s spoken feedback in ${preferredUiLang} (${EMOJI_RATINGS.find((e) => e.value === (selectedRating || 4))?.label || "Good"} experience).`;
          finalDetectedLang = preferredUiLang;
          finalBaseLang = preferredUiLang;
          setLastTranscriptionSource('audio_captured');
          sourceTag = 'audio_captured';
          structuredAnalysis = {
            detectedLanguage: preferredUiLang,
            englishTranslation: finalEnglish,
            overallSentiment: (selectedRating || 4) >= 4 ? 'positive' : (selectedRating || 4) === 3 ? 'mixed' : 'negative',
            complaintSeverity: (selectedRating || 4) <= 2 ? 'high' : (selectedRating || 4) === 3 ? 'medium' : 'low',
            aspects: [{ aspect: 'Overall Experience', sentiment: (selectedRating || 4) >= 4 ? 'positive' : 'negative', detail: `${recordingSeconds}s voice note captured on mobile` }],
            complaints: (selectedRating || 4) <= 3 ? ['Customer flagged an area for improvement via voice note'] : [],
            suggestions: ['Listen to attached voice recording on Owner Dashboard'],
            recommendedAction: (selectedRating || 4) <= 3 ? 'Review mobile voice recording and follow up on store service.' : 'Share positive voice feedback with store staff.'
          };
        } else {
          setCustomerStep('noisy_error');
          return;
        }
      }
    } else {
      setCustomerStep('noisy_error');
      return;
    }

    setTranscriptText(finalTranscript);
    setEnglishTranslation(finalEnglish);
    setDetectedLanguage(finalDetectedLang);
    setBaseLanguage(finalBaseLang);

    const newEntry = {
      id: createUniqueFeedbackId(),
      businessId: selectedBusiness.id,
      timestamp: new Date().toISOString(),
      sourceChannel: selectedChannel,
      emojiRating: selectedRating || 4,
      processingMode: analysisSourceMode,
      transcriptionSource: sourceTag,
      detectedLanguage: structuredAnalysis?.detectedLanguage || finalDetectedLang,
      originalTranscript: finalTranscript,
      englishTranslation: structuredAnalysis?.englishTranslation || finalEnglish || finalTranscript,
      overallSentiment: (structuredAnalysis?.overallSentiment || 'mixed').toLowerCase(),
      complaintSeverity:
        selectedRating && selectedRating <= 2
          ? 'high'
          : (structuredAnalysis?.complaintSeverity || 'medium').toLowerCase(),
      aspects: structuredAnalysis?.aspects || [],
      complaints: structuredAnalysis?.complaints || [],
      suggestions: structuredAnalysis?.suggestions || [],
      recommendedAction:
        structuredAnalysis?.recommendedAction || 'Review customer feedback and follow up with store staff.'
    };

    setFeedbackRecords((prev) => [newEntry, ...prev]);
    setSubmittedRecord(newEntry);
    setGoogleReviewDraft(newEntry.englishTranslation || '');
    setCustomerStep('submitted');
  };

  const handleReplaceUncertainWord = (originalWord, replacementWord) => {
    const regex = new RegExp(`\\b${originalWord}\\b`, 'gi');
    setTranscriptText((prev) => prev.replace(regex, replacementWord));
    setUncertainWords((prev) => prev.filter((u) => u.word.toLowerCase() !== originalWord.toLowerCase()));
    setActiveWordPopup(null);
  };

  const handleConfirmAndSubmit = async () => {
    if (!transcriptText.trim()) return;
    setCustomerStep('analyzing');

    let structuredAnalysis = null;
    let analysisSourceMode = 'demo_fallback';

    try {
      const geminiAnalysis = await analyzeTranscriptWithGemini(transcriptText, detectedLanguage, selectedBusiness);
      setAiModeStatus('live_gemini');
      analysisSourceMode = 'live_gemini';
      structuredAnalysis = geminiAnalysis;
    } catch (err) {
      analysisSourceMode = 'demo_fallback';
      if (activePreset && activePreset.analysis && transcriptText === activePreset.transcript) {
        structuredAnalysis = activePreset.analysis;
      } else {
        structuredAnalysis = fallbackAnalyzeTranscript(transcriptText, detectedLanguage);
      }
    }

    const newEntry = {
      id: createUniqueFeedbackId(),
      businessId: selectedBusiness.id,
      timestamp: new Date().toISOString(),
      sourceChannel: selectedChannel,
      emojiRating: selectedRating || 4,
      processingMode: analysisSourceMode,
      transcriptionSource: lastTranscriptionSource || analysisSourceMode,
      detectedLanguage: structuredAnalysis.detectedLanguage || detectedLanguage,
      originalTranscript: transcriptText,
      englishTranslation: structuredAnalysis.englishTranslation || englishTranslation || transcriptText,
      overallSentiment: (structuredAnalysis.overallSentiment || 'mixed').toLowerCase(),
      complaintSeverity: (structuredAnalysis.complaintSeverity || 'medium').toLowerCase(),
      aspects: structuredAnalysis.aspects || [],
      complaints: structuredAnalysis.complaints || [],
      suggestions: structuredAnalysis.suggestions || [],
      recommendedAction:
        structuredAnalysis.recommendedAction || 'Review customer feedback and follow up with store staff.'
    };

    setFeedbackRecords((prev) => [newEntry, ...prev]);
    setSubmittedRecord(newEntry);
    setGoogleReviewDraft(newEntry.englishTranslation || '');
    setCustomerStep('submitted');
  };

  // ==========================================
  // MERCHANT VOICE ASSISTANT HANDLERS
  // ==========================================
  const handleAskMerchantQuestion = async (spokenOrTypedQuestion) => {
    const queryText = (spokenOrTypedQuestion || assistantQuery).trim();
    if (!queryText) return;

    setAssistantQuery(queryText);
    setAssistantLoading(true);

    try {
      const res = await queryMerchantInsightsWithGemini(queryText, selectedBusiness, merchantFeedback);
      setAiModeStatus('live_gemini');
      setAssistantResponse({ ...res, processingMode: 'live_gemini' });
      setAssistantLoading(false);
      setIsSpeakingAssistant(true);
      speakText(res.spokenAnswer, selectedLangObj.ttsLang, () => setIsSpeakingAssistant(false));
    } catch (err) {
      const fallbackRes = fallbackMerchantQuery(queryText, selectedBusiness, merchantFeedback);
      setAssistantResponse({ ...fallbackRes, processingMode: 'demo_fallback' });
      setAssistantLoading(false);
      setIsSpeakingAssistant(true);
      speakText(fallbackRes.spokenAnswer, selectedLangObj.ttsLang, () => setIsSpeakingAssistant(false));
    }
  };

  const toggleMerchantVoiceMic = () => {
    if (assistantListening) {
      if (speechRecRef.current) {
        try {
          speechRecRef.current.stop();
        } catch (e) {}
      }
      setAssistantListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      const sampleQ = 'Which issue should I fix first?';
      setAssistantQuery(sampleQ);
      handleAskMerchantQuestion(sampleQ);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = selectedLangObj.ttsLang || 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setAssistantListening(true);
      recognition.onresult = (event) => {
        const spokenQuestion = event.results[0][0].transcript;
        setAssistantListening(false);
        setAssistantQuery(spokenQuestion);
        handleAskMerchantQuestion(spokenQuestion);
      };
      recognition.onerror = () => setAssistantListening(false);
      recognition.onend = () => setAssistantListening(false);

      speechRecRef.current = recognition;
      recognition.start();
    } catch (e) {
      setAssistantListening(false);
    }
  };

  // ==========================================
  // MERCHANT ANALYTICS COMPUTATION
  // ==========================================
  const dashboardStats = useMemo(() => {
    const total = merchantFeedback.length;
    const counts = { positive: 0, mixed: 0, negative: 0, neutral: 0 };
    const emojiCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    const aspectMap = {};
    let ratingSum = 0;
    let politeMismatchCount = 0;

    merchantFeedback.forEach((r) => {
      const s = r.overallSentiment || 'neutral';
      counts[s] = (counts[s] || 0) + 1;

      const inferredRating =
        r.emojiRating ||
        (s === 'positive' ? 5 : s === 'mixed' ? 3 : s === 'negative' ? 2 : 3);
      ratingSum += inferredRating;
      emojiCounts[inferredRating] = (emojiCounts[inferredRating] || 0) + 1;

      if (inferredRating >= 4 && (s === 'mixed' || s === 'negative')) {
        politeMismatchCount += 1;
      }

      (r.aspects || []).forEach((a) => {
        const key = a.aspect;
        if (!aspectMap[key]) {
          aspectMap[key] = { aspect: key, total: 0, positive: 0, negative: 0, neutral: 0 };
        }
        aspectMap[key].total += 1;
        const sent = a.sentiment || 'neutral';
        aspectMap[key][sent] = (aspectMap[key][sent] || 0) + 1;
      });
    });

    const avgRating = total > 0 ? (ratingSum / total).toFixed(1) : '0.0';
    const avgRatingNum = total > 0 ? ratingSum / total : 3;
    const avgEmojiObj =
      EMOJI_RATINGS.find((e) => e.value === Math.round(avgRatingNum)) || EMOJI_RATINGS[2];

    const positivePct = total > 0 ? Math.round((counts.positive / total) * 100) : 0;
    const negativePct = total > 0 ? Math.round((counts.negative / total) * 100) : 0;
    const neutralOrMixedPct = Math.max(0, 100 - positivePct - negativePct);
    const csatScore = total > 0 ? Math.round(((counts.positive + counts.mixed * 0.5) / total) * 100) : 0;
    const npsScore = total > 0 ? Math.round(((counts.positive - counts.negative) / total) * 100) : 0;

    const aspectList = Object.values(aspectMap).sort((a, b) => b.total - a.total);
    const mostLovedAspect =
      [...aspectList].sort((a, b) => b.positive - a.positive)[0]?.aspect?.toLowerCase() || 'food & service';
    const topNegativeAspect =
      [...aspectList].sort((a, b) => b.negative - a.negative)[0]?.aspect?.toLowerCase() || 'table wait times';

    const positiveHighlights = [];
    const negativeHighlights = [];

    merchantFeedback.forEach((r) => {
      const dateStr = new Date(r.timestamp).toLocaleDateString('en-GB');
      (r.aspects || []).forEach((a) => {
        if (a.sentiment === 'positive' && positiveHighlights.length < 3) {
          positiveHighlights.push({
            id: `${r.id}_${a.aspect}_pos`,
            quote: a.detail || r.englishTranslation,
            tag: `#${a.aspect.toLowerCase().replace(/\s+/g, ' ')}`,
            date: dateStr
          });
        }
        if (a.sentiment === 'negative' && negativeHighlights.length < 3) {
          negativeHighlights.push({
            id: `${r.id}_${a.aspect}_neg`,
            quote: a.detail || (r.complaints && r.complaints[0]) || r.englishTranslation,
            tag: `#${a.aspect.toLowerCase().replace(/\s+/g, ' ')}`,
            date: dateStr
          });
        }
      });
    });

    const prioritizedActions = merchantFeedback
      .filter(
        (r) =>
          r.overallSentiment === 'negative' ||
          r.overallSentiment === 'mixed' ||
          (r.emojiRating && r.emojiRating <= 2)
      )
      .sort((a, b) => {
        const rank = { high: 3, medium: 2, low: 1 };
        const sevDiff = (rank[b.complaintSeverity] || 1) - (rank[a.complaintSeverity] || 1);
        if (sevDiff !== 0) return sevDiff;
        return (a.emojiRating || 3) - (b.emojiRating || 3);
      });

    return {
      total,
      counts,
      emojiCounts,
      avgRating,
      avgEmojiObj,
      politeMismatchCount,
      positivePct,
      negativePct,
      neutralOrMixedPct,
      csatScore,
      npsScore,
      mostLovedAspect,
      topNegativeAspect,
      positiveHighlights,
      negativeHighlights,
      aspectList,
      prioritizedActions
    };
  }, [merchantFeedback]);

  const filteredTableFeedback = useMemo(() => {
    return merchantFeedback.filter((r) => {
      const matchesSentiment = sentimentFilter === 'all' || r.overallSentiment === sentimentFilter;
      const q = feedbackSearchQuery.trim().toLowerCase();
      if (!q) return matchesSentiment;
      return (
        matchesSentiment &&
        (r.id.toLowerCase().includes(q) ||
          r.englishTranslation.toLowerCase().includes(q) ||
          r.originalTranscript.toLowerCase().includes(q) ||
          r.detectedLanguage.toLowerCase().includes(q) ||
          r.sourceChannel.toLowerCase().includes(q))
      );
    });
  }, [merchantFeedback, sentimentFilter, feedbackSearchQuery]);

  const renderHighlightedTranscript = () => {
    if (!uncertainWords || uncertainWords.length === 0) {
      return (
        <p className={`text-base leading-relaxed ${isDark ? 'text-neutral-100' : 'text-slate-800'}`}>
          {transcriptText}
        </p>
      );
    }

    const tokens = transcriptText.split(/(\s+)/);
    return (
      <div className={`text-base leading-relaxed flex flex-wrap items-baseline ${isDark ? 'text-neutral-100' : 'text-slate-800'}`}>
        {tokens.map((token, idx) => {
          const cleanToken = token.replace(/[.,!?]/g, '');
          const matchedUncertain = uncertainWords.find(
            (u) => u.word.toLowerCase() === cleanToken.toLowerCase()
          );

          if (!matchedUncertain) {
            return (
              <span key={idx} className="whitespace-pre-wrap">
                {token}
              </span>
            );
          }

          return (
            <span key={idx} className="relative inline-block mx-0.5">
              <button
                type="button"
                onClick={() =>
                  setActiveWordPopup(activeWordPopup === matchedUncertain.word ? null : matchedUncertain.word)
                }
                className={`px-1.5 py-0.5 rounded-md border-b-2 font-semibold transition flex items-center gap-1 ${
                  isDark
                    ? 'bg-amber-950/80 text-amber-200 border-amber-400 hover:bg-amber-900'
                    : 'bg-amber-100 text-amber-900 border-amber-500 hover:bg-amber-200'
                }`}
              >
                {token}
                <AlertCircle className="w-3.5 h-3.5 text-amber-500 inline" />
              </button>

              {activeWordPopup === matchedUncertain.word && (
                <div
                  className={`absolute left-0 top-full mt-1.5 z-30 w-56 rounded-xl shadow-xl border p-2.5 text-xs ${
                    isDark ? 'bg-neutral-900 border-neutral-700 text-neutral-100' : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  <div className="font-semibold mb-1 flex items-center justify-between">
                    <span>Did you mean?</span>
                    <button
                      type="button"
                      onClick={() => setActiveWordPopup(null)}
                      className={isDark ? 'text-neutral-400' : 'text-slate-400'}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className={`text-[11px] mb-2 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                    {matchedUncertain.reason}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(matchedUncertain.alternatives || [matchedUncertain.word]).map((alt) => (
                      <button
                        key={alt}
                        type="button"
                        onClick={() => handleReplaceUncertainWord(matchedUncertain.word, alt)}
                        className={`px-2 py-1 rounded-lg border font-medium transition ${
                          isDark
                            ? 'bg-neutral-800 hover:bg-[#F4B87C] hover:text-neutral-950 text-amber-200 border-neutral-700'
                            : 'bg-orange-50 hover:bg-orange-600 hover:text-white text-orange-800 border-orange-200'
                        }`}
                      >
                        {alt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </span>
          );
        })}
      </div>
    );
  };

  const shareableFeedbackUrl = useMemo(() => {
    const baseOrigin =
      typeof window !== 'undefined' && window.location && window.location.origin !== 'null'
        ? `${window.location.origin}${window.location.pathname}`
        : 'https://sunao.app/';
    const params = new URLSearchParams();
    params.set('biz', selectedBusiness.id);
    params.set('src', selectedChannel);
    params.set('journey', 'customer');
    return `${baseOrigin}?${params.toString()}`;
  }, [selectedBusiness.id, selectedChannel]);

  const handleOpenGeneratedFeedbackLink = () => {
    if (typeof window !== 'undefined') {
      try {
        const urlObj = new URL(shareableFeedbackUrl);
        window.history.pushState({}, '', `${urlObj.pathname}${urlObj.search}`);
      } catch (e) {}
    }
    setActiveJourney('customer');
    setIsStandaloneCustomerMode(true);
    resetCustomerFlow();
    setShowQrModal(false);
  };

  const copyTextSafely = async (text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {}
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    } catch (e) {
      return false;
    }
  };

  const handleCopyShareLink = async () => {
    await copyTextSafely(shareableFeedbackUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-200 overflow-x-hidden ${
        isDark ? 'bg-neutral-950 text-neutral-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* ========================================== */}
      {/* HEADER: CLEAN LOGO + DEVICE + THEME TOGGLE */}
      {/* ========================================== */}
      <header
        className={`sticky top-0 z-30 backdrop-blur border-b transition-colors ${
          isDark
            ? 'bg-neutral-950/90 border-neutral-800'
            : 'bg-white/95 border-slate-200/80'
        }`}
      >
        <div
          className={`${
            isMobileView ? 'max-w-[430px] px-3 py-2' : 'max-w-6xl px-4 py-2.5'
          } mx-auto flex flex-wrap items-center justify-between gap-2.5 transition-all`}
        >
          {/* Clean Custom Sunao Brand Logo Only */}
          <SunaoLogo size={isMobileView ? 'sm' : 'md'} />

          {/* Hide Merchant Tabs completely when opened via QR / Deep Link */}
          {!isStandaloneCustomerMode && (
            <div
              className={`flex items-center p-1 rounded-xl border ${
                isMobileView ? 'order-3 w-full justify-between' : ''
              } ${
                isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveJourney('customer')}
                className={`flex items-center justify-center gap-1.5 ${
                  isMobileView ? 'flex-1 py-2 text-xs' : 'px-3.5 py-2 text-xs sm:text-sm'
                } rounded-lg font-semibold transition ${
                  activeJourney === 'customer'
                    ? isDark
                      ? 'bg-[#0A0A0A] text-[#F5EFE6] shadow-xs border border-neutral-800'
                      : 'bg-white text-neutral-900 shadow-xs'
                    : isDark
                    ? 'text-neutral-400 hover:text-neutral-100'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Mic className="w-4 h-4 text-[#F4B87C]" />
                <span>{isMobileView ? 'Customer' : '1. Customer Voice'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveJourney('merchant')}
                className={`flex items-center justify-center gap-1.5 ${
                  isMobileView ? 'flex-1 py-2 text-xs' : 'px-3.5 py-2 text-xs sm:text-sm'
                } rounded-lg font-semibold transition ${
                  activeJourney === 'merchant'
                    ? isDark
                      ? 'bg-[#0A0A0A] text-[#F4B87C] shadow-xs border border-neutral-800'
                      : 'bg-white text-teal-700 shadow-xs'
                    : isDark
                    ? 'text-neutral-400 hover:text-neutral-100'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Store className="w-4 h-4" />
                <span>{isMobileView ? 'Owner' : '2. Owner Dashboard'}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[11px] ${
                    isDark ? 'bg-neutral-800 text-[#F4B87C]' : 'bg-teal-100 text-teal-800'
                  }`}
                >
                  {merchantFeedback.length}
                </span>
              </button>
            </div>
          )}

          {/* Language Selector + Mobile/PC Toggle + Dark/Light Mode Toggle + QR Button */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* 15-Language Native Script Selector */}
            <div
              className={`flex items-center gap-1 border rounded-xl px-2 py-1.5 ${
                isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-[#F4B87C] shrink-0" />
              <select
                value={preferredUiLang}
                onChange={(e) => handleLanguageChange(e.target.value)}
                aria-label="Select Language"
                className={`bg-transparent text-xs font-bold focus:outline-none cursor-pointer ${
                  isMobileView ? 'max-w-[76px]' : ''
                } ${
                  isDark ? 'text-neutral-100' : 'text-slate-800'
                }`}
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option
                    key={lang.code}
                    value={lang.code}
                    className={isDark ? 'bg-neutral-900 text-neutral-100' : 'bg-white text-slate-900'}
                  >
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            {/* PC / Mobile View Switcher */}
            <div
              className={`flex items-center p-0.5 rounded-xl border ${
                isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-slate-100 border-slate-200'
              }`}
              role="group"
              aria-label="Switch between Mobile and PC layout"
            >
              <button
                type="button"
                onClick={() => handleSetDeviceMode('mobile')}
                title="Optimize for Mobile"
                className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${
                  isMobileView
                    ? isDark
                      ? 'bg-[#F4B87C] text-neutral-950'
                      : 'bg-[#0A0A0A] text-[#F5EFE6]'
                    : isDark
                    ? 'text-neutral-400 hover:text-neutral-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                {!isMobileView && <span className="hidden md:inline">Mobile</span>}
              </button>
              <button
                type="button"
                onClick={() => handleSetDeviceMode('pc')}
                title="Optimize for PC / Desktop"
                className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${
                  !isMobileView
                    ? isDark
                      ? 'bg-[#F4B87C] text-neutral-950'
                      : 'bg-[#0A0A0A] text-[#F5EFE6]'
                    : isDark
                    ? 'text-neutral-400 hover:text-neutral-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                {!isMobileView && <span className="hidden md:inline">PC</span>}
              </button>
            </div>

            {/* Dark / Light Mode Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`p-2 rounded-xl border transition flex items-center gap-1.5 text-xs font-bold ${
                isDark
                  ? 'bg-neutral-900 hover:bg-neutral-800 text-[#F4B87C] border-neutral-800'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {!isMobileView && (
                <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
              )}
            </button>

            {!isStandaloneCustomerMode && (
              <>
                {!isMobileView && (
                  <span
                    className={`hidden lg:flex text-[11px] font-bold px-2.5 py-1.5 rounded-full border items-center gap-1.5 ${
                      aiModeStatus === 'live_gemini'
                        ? isDark
                          ? 'bg-emerald-950/70 text-emerald-300 border-emerald-800'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : isDark
                        ? 'bg-neutral-900 text-amber-300 border-neutral-800'
                        : 'bg-amber-50 text-amber-900 border-amber-300'
                    }`}
                  >
                    {aiModeStatus === 'live_gemini' ? (
                      <>
                        <Sparkles className="w-3 h-3" />
                        <span>Live Gemini AI</span>
                      </>
                    ) : (
                      <>
                        <KeyRound className="w-3 h-3" />
                        <span>Key Not Set • Demo Mode</span>
                      </>
                    )}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setShowQrModal(true)}
                  className="p-2 rounded-xl bg-[#0A0A0A] hover:bg-neutral-800 text-[#F5EFE6] border border-neutral-800 transition flex items-center gap-1.5 text-xs font-semibold"
                >
                  <QrCode className="w-4 h-4 text-[#F4B87C]" />
                  {!isMobileView && <span className="hidden md:inline">Store QR</span>}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Demo Business Switcher (Hidden in Standalone QR Customer View) */}
        {!isStandaloneCustomerMode && (
          <div className="bg-[#0A0A0A] text-white px-4 py-2 text-xs border-t border-neutral-800">
            <div
              className={`${
                isMobileView ? 'max-w-[430px]' : 'max-w-6xl'
              } mx-auto flex flex-wrap items-center justify-between gap-2`}
            >
              <div className="flex items-center gap-2 overflow-x-auto py-0.5">
                <span className="text-neutral-400 font-medium whitespace-nowrap">Store:</span>
                {DEMO_BUSINESSES.map((biz) => (
                  <button
                    key={biz.id}
                    type="button"
                    onClick={() => {
                      setSelectedBusinessId(biz.id);
                      resetCustomerFlow();
                      setAssistantResponse(null);
                    }}
                    className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition ${
                      selectedBusinessId === biz.id
                        ? 'bg-[#F4B87C] text-neutral-950 font-bold'
                        : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800'
                    }`}
                  >
                    {biz.name}
                  </button>
                ))}
              </div>

              {activeJourney === 'customer' && (
                <div className="flex items-center gap-1.5">
                  <span className="text-neutral-400">Channel:</span>
                  <select
                    value={selectedChannel}
                    onChange={(e) => setSelectedChannel(e.target.value)}
                    className="bg-neutral-900 text-[#F4B87C] border border-neutral-700 rounded-lg px-2 py-1 text-xs font-medium focus:outline-none"
                  >
                    {SOURCE_CHANNELS.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        {ch.icon} {ch.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* ========================================== */}
      {/* JOURNEY 1: DECLUTTERED CUSTOMER EXPERIENCE */}
      {/* ========================================== */}
      {activeJourney === 'customer' && (
        <main
          className={`flex-1 w-full mx-auto flex flex-col justify-center transition-all ${
            isMobileView ? 'max-w-[410px] px-3 py-4' : 'max-w-lg px-4 py-6 sm:py-8'
          }`}
        >
          {!selectedLangObj.sttSupported && (
            <div
              className={`mb-4 p-3 rounded-2xl border text-xs flex items-start gap-2.5 ${
                isDark
                  ? 'bg-amber-950/60 border-amber-800/80 text-amber-200'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p>
                Voice recognition has limited support for <strong>{selectedLangObj.label}</strong>. You can still record audio or type/edit manually.
              </p>
            </div>
          )}

          {/* Single Unified Customer Card with Hero Banner + Overlapping Business Logo */}
          <div
            className={`rounded-[2rem] border shadow-xl overflow-hidden transition-colors ${
              isDark
                ? 'bg-neutral-900 border-neutral-800 shadow-black/50'
                : 'bg-white border-slate-200/90 shadow-slate-200/50'
            }`}
          >
            {/* Dynamic Business Hero Banner */}
            <div className={`relative h-36 sm:h-40 w-full bg-gradient-to-r ${selectedBusiness.heroGradient} overflow-hidden`}>
              {/* Relevant Real-World Banner Image */}
              {selectedBusiness.bannerImage && (
                <img
                  key={selectedBusiness.id}
                  src={selectedBusiness.bannerImage}
                  alt={`${selectedBusiness.name} banner`}
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              )}
              {/* Dark Gradient Scrim for Pill & Text Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/35" />

              {/* Channel Pill & Optional QR Button */}
              <div className="relative z-10 px-5 pt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-xs text-white text-[11px] font-semibold">
                  <span>{SOURCE_CHANNELS.find((c) => c.id === selectedChannel)?.icon}</span>
                  <span>{selectedChannel}</span>
                </span>

                {!isStandaloneCustomerMode && (
                  <button
                    type="button"
                    onClick={() => setShowQrModal(true)}
                    className="p-2 rounded-xl bg-black/50 hover:bg-black/70 backdrop-blur-xs text-white transition"
                    title="Show Store QR Code"
                  >
                    <QrCode className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Overlapping Business Logo & Centered Business Name */}
            <div className="px-6 flex flex-col items-center text-center -mt-10 relative z-20">
              <BusinessLogoBadge business={selectedBusiness} size="lg" isDark={isDark} />

              <h1
                className={`text-xl sm:text-2xl font-extrabold tracking-tight mt-3 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {selectedBusiness.name}
              </h1>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                {selectedBusiness.city}
              </p>
            </div>

            {/* Card Body */}
            <div className="p-6 sm:px-8 sm:pb-7 pt-5 flex flex-col items-center text-center">
              {(customerStep === 'idle' || customerStep === 'recording') && (
                <>
                  {/* Localized Prompt Headline + "Speak in your own language" */}
                  <h2
                    className={`text-2xl sm:text-[26px] font-extrabold tracking-tight leading-snug ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {t.promptHeadline}
                  </h2>
                  <p
                    className={`text-sm font-semibold mt-1.5 ${
                      isDark ? 'text-[#F4B87C]' : 'text-orange-700'
                    }`}
                  >
                    {t.speakOwnLang}
                  </p>

                  {/* Mandatory 5-Emoji Selection (Select 1, marked with *) */}
                  <div className="w-full max-w-sm mt-5">
                    <div className="flex items-center justify-center gap-1 text-xs font-bold mb-2.5">
                      <span className={isDark ? 'text-neutral-300' : 'text-slate-700'}>
                        {t.rateLabel.replace('*', '').trim()}
                      </span>
                      <span className="text-rose-500 font-extrabold text-sm" title="Mandatory">
                        *
                      </span>
                    </div>

                    <div className="grid grid-cols-5 gap-2">
                      {EMOJI_RATINGS.map((item) => {
                        const isSelected = selectedRating === item.value;
                        return (
                          <button
                            key={item.value}
                            type="button"
                            onClick={() => setSelectedRating(item.value)}
                            aria-label={item.label}
                            className={`py-2.5 px-1 rounded-2xl border flex flex-col items-center justify-center gap-1 transition transform active:scale-95 ${
                              isSelected
                                ? isDark
                                  ? 'bg-[#F4B87C]/20 border-[#F4B87C] ring-2 ring-[#F4B87C]/40 scale-105'
                                  : 'bg-amber-50 border-amber-500 ring-2 ring-amber-400/40 scale-105 shadow-xs'
                                : isDark
                                ? 'bg-neutral-800/60 border-neutral-800 hover:border-neutral-700 opacity-80 hover:opacity-100'
                                : 'bg-slate-50 border-slate-200/80 hover:border-slate-300 opacity-85 hover:opacity-100'
                            }`}
                          >
                            <span className="text-2xl leading-none">{item.emoji}</span>
                            <span
                              className={`text-[10px] font-bold truncate max-w-full ${
                                isSelected
                                  ? isDark
                                    ? 'text-[#F4B87C]'
                                    : 'text-amber-900'
                                  : isDark
                                  ? 'text-neutral-400'
                                  : 'text-slate-500'
                              }`}
                            >
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Consent Checkbox Placed Directly Above Speak Button */}
                  <label
                    className={`w-full max-w-sm mt-5 flex items-center justify-center gap-2.5 text-xs px-4 py-2.5 rounded-2xl border cursor-pointer select-none transition ${
                      consentGiven
                        ? isDark
                          ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800 font-medium'
                          : 'bg-emerald-50/70 text-emerald-900 border-emerald-200 font-medium'
                        : isDark
                        ? 'bg-neutral-800/70 text-neutral-300 border-neutral-700 hover:border-neutral-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={consentGiven}
                      onChange={(e) => setConsentGiven(e.target.checked)}
                      className="rounded text-neutral-900 focus:ring-neutral-800 w-4 h-4 shrink-0"
                    />
                    <span>{t.consentText}</span>
                  </label>

                  {/* Large Central Microphone Action (Requires Emoji + Consent) */}
                  <div className="my-6 relative flex flex-col items-center">
                    {customerStep === 'recording' && (
                      <>
                        <span className="absolute -inset-4 rounded-full bg-red-500/20 animate-ping" />
                        <span className="absolute -inset-8 rounded-full bg-amber-500/15 animate-pulse" />
                      </>
                    )}

                    {customerStep === 'idle' ? (
                      <button
                        type="button"
                        disabled={!consentGiven || !selectedRating}
                        onClick={startBrowserRecording}
                        className={`relative z-10 w-28 h-28 rounded-full flex flex-col items-center justify-center gap-1.5 shadow-xl transition transform active:scale-95 ${
                          consentGiven && selectedRating
                            ? isDark
                              ? 'bg-[#F4B87C] hover:bg-amber-300 text-neutral-950 shadow-[#F4B87C]/20 cursor-pointer'
                              : 'bg-[#0A0A0A] hover:bg-neutral-800 text-[#F5EFE6] shadow-neutral-900/25 cursor-pointer'
                            : isDark
                            ? 'bg-neutral-800 text-neutral-600 cursor-not-allowed'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <Mic
                          className={`w-10 h-10 ${
                            consentGiven && selectedRating
                              ? isDark
                                ? 'text-neutral-950'
                                : 'text-[#F4B87C]'
                              : isDark
                              ? 'text-neutral-600'
                              : 'text-slate-400'
                          }`}
                        />
                        <span className="text-[10px] font-extrabold tracking-wider uppercase px-1">
                          {t.tapToSpeak}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={stopBrowserRecording}
                        className="relative z-10 w-28 h-28 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-xl shadow-red-600/30 flex flex-col items-center justify-center gap-1.5 transition transform active:scale-95"
                      >
                        <Square className="w-8 h-8 fill-current" />
                        <span className="text-xs font-extrabold tracking-wider">{t.stopBtn}</span>
                      </button>
                    )}

                    {customerStep === 'recording' && (
                      <div className="mt-5 flex flex-col items-center gap-2">
                        <div className="flex items-center gap-2 text-red-500 font-bold text-sm">
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                          <span>00:{String(recordingSeconds).padStart(2, '0')} / 01:00</span>
                        </div>
                        <div className="flex items-center gap-1 h-6">
                          {[35, 75, 50, 95, 60, 85, 40, 90, 55, 70].map((h, i) => (
                            <span
                              key={i}
                              className="w-1.5 bg-[#F4B87C] rounded-full animate-pulse"
                              style={{
                                height: `${Math.max(25, (h + recordingSeconds * 19) % 100)}%`,
                                animationDelay: `${i * 75}ms`
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {micPermissionError && (
                    <div
                      className={`w-full mt-2 p-3 rounded-2xl border text-xs text-left ${
                        isDark
                          ? 'bg-amber-950/60 border-amber-800 text-amber-200'
                          : 'bg-amber-50 border-amber-200 text-amber-900'
                      }`}
                    >
                      {micPermissionError}
                    </div>
                  )}

                  {/* Test Samples Drawer */}
                  <div
                    className={`w-full mt-3 pt-4 border-t ${
                      isDark ? 'border-neutral-800' : 'border-slate-100'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setShowSampleDrawer((prev) => !prev)}
                      className={`w-full flex items-center justify-center gap-1.5 text-xs font-semibold transition py-1 ${
                        isDark
                          ? 'text-neutral-400 hover:text-neutral-200'
                          : 'text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      <Headphones className="w-3.5 h-3.5" />
                      <span>{t.testSamples}</span>
                      {showSampleDrawer ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {showSampleDrawer && (
                      <div className="mt-3 flex flex-wrap justify-center gap-2">
                        {!consentGiven && (
                          <p className="w-full text-[11px] text-amber-500 font-medium mb-1">
                            Tick the consent box above to try a sample voice
                          </p>
                        )}
                        {SAMPLE_VOICE_PRESETS.map((preset) => (
                          <button
                            key={preset.id}
                            type="button"
                            disabled={!consentGiven}
                            onClick={() => handleSelectSamplePreset(preset)}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition flex items-center gap-1.5 ${
                              !consentGiven
                                ? isDark
                                  ? 'opacity-45 cursor-not-allowed bg-neutral-800 border-neutral-800 text-neutral-500'
                                  : 'opacity-45 cursor-not-allowed bg-slate-50 border-slate-200 text-slate-400'
                                : preset.isNoisy
                                ? isDark
                                  ? 'bg-red-950/60 border-red-800 text-red-300 hover:bg-red-900/60'
                                  : 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100'
                                : isDark
                                ? 'bg-neutral-800 hover:bg-neutral-700 border-neutral-700 text-neutral-200'
                                : 'bg-slate-50 hover:bg-amber-50 border-slate-200 hover:border-amber-300 text-slate-700'
                            }`}
                          >
                            <Play className="w-3 h-3 fill-current text-[#F4B87C]" />
                            <span>{preset.title.split(' ')[0]}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* STEP: AUDIO CAPTURED -> LISTEN, RERECORD OR SUBMIT RESPONSE */}
              {customerStep === 'recorded' && (
                <div className="w-full flex flex-col items-center py-2">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 ${
                      isDark ? 'bg-emerald-950 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className={`text-lg font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Feedback Recorded ({recordingSeconds}s)
                  </h3>
                  <p className={`text-xs mt-1 mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                    Ready to send to {selectedBusiness.name}
                  </p>

                  {/* Audio Playback Pill */}
                  <button
                    type="button"
                    onClick={handleTogglePlayback}
                    className={`mb-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border font-bold text-xs shadow-2xs transition ${
                      isPlayingAudio
                        ? isDark
                          ? 'bg-[#F4B87C] text-neutral-950 border-[#F4B87C]'
                          : 'bg-[#0A0A0A] text-[#F5EFE6] border-[#0A0A0A]'
                        : isDark
                        ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-100 border-neutral-700'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                    }`}
                  >
                    {isPlayingAudio ? (
                      <>
                        <Pause className="w-4 h-4 fill-current" />
                        <span>Stop Listening</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current text-[#F4B87C]" />
                        <span>Listen to Recording</span>
                      </>
                    )}
                  </button>

                  <div className="w-full flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="button"
                      onClick={resetCustomerFlow}
                      className={`w-full sm:w-auto flex-1 py-3.5 px-5 rounded-2xl border font-bold text-xs flex items-center justify-center gap-2 transition ${
                        isDark
                          ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border-neutral-700'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                      }`}
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Rerecord Feedback</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDirectSubmitRecording}
                      className="w-full sm:w-auto flex-1 py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition"
                    >
                      <Check className="w-4 h-4" />
                      <span>Submit Response</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP: LOADING */}
              {(customerStep === 'transcribing' || customerStep === 'analyzing') && (
                <div className="py-10 flex flex-col items-center">
                  <RefreshCw className="w-9 h-9 text-[#F4B87C] animate-spin mb-4" />
                  <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {customerStep === 'transcribing'
                      ? 'Transcribing your voice...'
                      : 'Sharing with business...'}
                  </h3>
                  <p className={`text-xs mt-1 max-w-xs ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                    Preserving your exact words and local dish names
                  </p>
                </div>
              )}

              {/* STEP: NOISE / UNCLEAR GUARDRAIL */}
              {customerStep === 'noisy_error' && (
                <div className="w-full text-left">
                  <div
                    className={`p-4 rounded-2xl border flex items-start gap-3 ${
                      isDark
                        ? 'bg-red-950/60 border-red-800 text-red-200'
                        : 'bg-red-50 border-red-200 text-red-900'
                    }`}
                  >
                    <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-sm">
                        “We couldn't hear that clearly. Please try again in a quieter place.”
                      </h3>
                      <p className={`text-xs mt-1 ${isDark ? 'text-red-300' : 'text-red-700'}`}>
                        Your audio is saved below—you can replay it, rerecord, or type your feedback.
                      </p>
                    </div>
                  </div>

                  <div
                    className={`mt-3 p-3 rounded-2xl border flex items-center justify-between ${
                      isDark ? 'bg-neutral-800/70 border-neutral-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <span className={`text-xs font-semibold ${isDark ? 'text-neutral-300' : 'text-slate-600'}`}>
                      Saved Audio ({recordingSeconds}s)
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleTogglePlayback}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                          isDark
                            ? 'bg-neutral-900 border-neutral-700 text-neutral-200'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        {isPlayingAudio ? 'Stop' : 'Replay'}
                      </button>
                      <button
                        type="button"
                        onClick={resetCustomerFlow}
                        className="px-3 py-1.5 rounded-lg bg-[#0A0A0A] text-[#F5EFE6] text-xs font-semibold"
                      >
                        Rerecord
                      </button>
                    </div>
                  </div>

                  <div className="mt-4">
                    <textarea
                      rows={3}
                      value={transcriptText}
                      onChange={(e) => setTranscriptText(e.target.value)}
                      placeholder="Or type your feedback here..."
                      className={`w-full rounded-2xl border p-3 text-sm focus:outline-none ${
                        isDark
                          ? 'bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500 focus:border-[#F4B87C]'
                          : 'bg-white border-slate-300 text-slate-900 focus:ring-2 focus:ring-neutral-900'
                      }`}
                    />
                    <div className="mt-3 flex justify-end">
                      <button
                        type="button"
                        disabled={!transcriptText.trim()}
                        onClick={() => {
                          setDetectedLanguage(preferredUiLang);
                          setEnglishTranslation(offlineTranslateToEnglish(transcriptText));
                          setLastTranscriptionSource('manual_entry');
                          setCustomerStep('review');
                        }}
                        className="px-5 py-2.5 rounded-xl bg-[#0A0A0A] disabled:opacity-40 text-[#F5EFE6] text-xs font-bold"
                      >
                        Review Text
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP: TRANSCRIPT REVIEW & EDIT */}
              {customerStep === 'review' && (
                <div className="w-full text-left flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Review & Confirm
                    </h3>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        isDark ? 'bg-amber-950 text-[#F4B87C] border border-amber-800' : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {detectedLanguage}
                    </span>
                  </div>

                  <div
                    className={`p-4 rounded-2xl border ${
                      isDark ? 'bg-neutral-800/70 border-neutral-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {renderHighlightedTranscript()}
                  </div>

                  <div>
                    <label
                      className={`text-xs font-semibold flex items-center gap-1.5 mb-1 ${
                        isDark ? 'text-neutral-400' : 'text-slate-500'
                      }`}
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit words if needed:</span>
                    </label>
                    <textarea
                      rows={2}
                      value={transcriptText}
                      onChange={(e) => setTranscriptText(e.target.value)}
                      className={`w-full rounded-2xl border p-3 text-sm focus:outline-none ${
                        isDark
                          ? 'bg-neutral-800 border-neutral-700 text-white focus:border-[#F4B87C]'
                          : 'bg-white border-slate-300 text-slate-900 focus:ring-2 focus:ring-neutral-900'
                      }`}
                    />
                  </div>

                  <div className="flex items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={resetCustomerFlow}
                      className={`px-4 py-3 rounded-2xl border font-bold text-xs transition ${
                        isDark
                          ? 'border-neutral-700 text-neutral-300 hover:bg-neutral-800'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Rerecord
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmAndSubmit}
                      className="flex-1 py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition"
                    >
                      <Check className="w-4 h-4" />
                      <span>{t.submitBtn}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP: THANK YOU + GOOGLE REVIEW BOOSTER */}
              {customerStep === 'submitted' && submittedRecord && (
                <div className="w-full text-center flex flex-col items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center ${
                      isDark ? 'bg-emerald-950 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div>
                    <h3 className={`text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {(THANK_YOU_MESSAGES[baseLanguage] || THANK_YOU_MESSAGES.English).native}
                    </h3>
                    <p className={`text-xs mt-1.5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                      Your voice feedback has been shared with {selectedBusiness.name}.
                    </p>
                  </div>

                  {/* Genuine Google Business Review Sharing (All Sentiments: Praise + Criticism) */}
                  <div
                    className={`w-full p-4 rounded-2xl border text-left space-y-3 ${
                      isDark
                        ? 'bg-neutral-950/80 border-neutral-800'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-extrabold flex items-center gap-1.5 ${
                          isDark ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        <Globe className="w-3.5 h-3.5 text-[#F4B87C]" />
                        <span>Share Your Genuine Review on Google</span>
                      </span>
                    </div>

                    <textarea
                      rows={3}
                      aria-label="Google review text"
                      value={googleReviewDraft}
                      onChange={(e) => setGoogleReviewDraft(e.target.value)}
                      className={`w-full rounded-xl border p-2.5 text-xs leading-relaxed focus:outline-none ${
                        isDark
                          ? 'bg-neutral-900 border-neutral-700 text-neutral-100 focus:border-[#F4B87C]'
                          : 'bg-white border-slate-300 text-slate-800 focus:border-slate-500'
                      }`}
                    />

                    <button
                      type="button"
                      disabled={!googleReviewDraft.trim()}
                      onClick={async () => {
                        await copyTextSafely(googleReviewDraft.trim());
                        setCopiedGoogleReview(true);
                        setTimeout(() => setCopiedGoogleReview(false), 3500);
                        window.open(
                          `https://search.google.com/local/writereview?placeid=${selectedBusiness.googlePlaceId}`,
                          '_blank',
                          'noopener,noreferrer'
                        );
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold shadow-sm transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>
                        {copiedGoogleReview
                          ? 'Copied — Paste on Google'
                          : 'Copy & Paste on Google Reviews'}
                      </span>
                    </button>
                  </div>

                  {/* Actions */}
                  <div className="w-full flex items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={resetCustomerFlow}
                      className={`flex-1 py-3 px-4 rounded-2xl font-bold text-xs transition ${
                        isDark
                          ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                      }`}
                    >
                      {t.anotherBtn}
                    </button>
                    {isStandaloneCustomerMode && (
                      <button
                        type="button"
                        onClick={() => {
                          window.close();
                          resetCustomerFlow();
                        }}
                        className="px-5 py-3 rounded-2xl bg-[#0A0A0A] text-[#F5EFE6] font-bold text-xs transition"
                      >
                        {t.closeBtn}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Subtle Powered-By Sunao Logo Footer */}
            <div
              className={`px-6 py-3.5 border-t flex items-center justify-center gap-2 ${
                isDark ? 'bg-neutral-950/60 border-neutral-800' : 'bg-slate-50/80 border-slate-100'
              }`}
            >
              <span className={`text-[11px] font-medium ${isDark ? 'text-neutral-500' : 'text-slate-400'}`}>
                Powered by
              </span>
              <SunaoLogo size="sm" />
            </div>
          </div>
        </main>
      )}

      {/* ========================================== */}
      {/* JOURNEY 2: BUSINESS OWNER DASHBOARD & VOICE*/}
      {/* ========================================== */}
      {activeJourney === 'merchant' && !isStandaloneCustomerMode && (
        <main
          className={`flex-1 w-full mx-auto space-y-5 transition-all ${
            isMobileView ? 'max-w-[430px] px-3 py-4' : 'max-w-6xl px-4 py-6 space-y-6'
          }`}
        >
          {/* Top Split Panel: Voice Insights Assistant + KPI & Sentiment Bars */}
          <div className={`grid grid-cols-1 ${isMobileView ? 'gap-4' : 'lg:grid-cols-12 gap-5'}`}>
            {/* Voice Assistant Card */}
            <div
              className={`${
                isMobileView ? 'p-4' : 'lg:col-span-7 p-6'
              } bg-[#0A0A0A] text-[#F5EFE6] rounded-3xl shadow-xl border border-neutral-800 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs font-bold">
                    <Volume2 className="w-3.5 h-3.5" />
                    {t.ownerAssistantBadge}
                  </span>
                  <span className="text-xs text-neutral-400">
                    <strong className="text-white">{selectedBusiness.name}</strong>
                  </span>
                </div>

                <h2 className={`${isMobileView ? 'text-lg' : 'text-2xl'} font-extrabold tracking-tight text-white`}>
                  {t.dashboardTitle}
                </h2>
                <p className="text-xs text-neutral-400 mt-1">{t.dashboardSub}</p>

                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleMerchantVoiceMic}
                    aria-label="Ask by voice"
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition shadow-lg ${
                      assistantListening
                        ? 'bg-red-600 text-white animate-pulse'
                        : 'bg-[#F4B87C] hover:bg-amber-300 text-neutral-950'
                    }`}
                  >
                    <Mic className="w-6 h-6" />
                  </button>

                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={assistantQuery}
                      onChange={(e) => setAssistantQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAskMerchantQuestion(assistantQuery);
                      }}
                      placeholder={
                        assistantListening
                          ? 'Listening...'
                          : t.askPlaceholder
                      }
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl py-3.5 pl-4 pr-12 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-[#F4B87C]"
                    />
                    <button
                      type="button"
                      onClick={() => handleAskMerchantQuestion(assistantQuery)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white transition"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-2">
                    {t.quickPromptsLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'What are customers complaining about this week?',
                      'How is our emoji vibe score vs voice sentiment?',
                      'Show negative reviews about delivery.',
                      'Which issue should I fix first?'
                    ].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => handleAskMerchantQuestion(q)}
                        className="text-xs px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-teal-950 text-neutral-200 hover:text-white border border-neutral-800 hover:border-teal-600 transition flex items-center gap-1.5"
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-[#F4B87C] shrink-0" />
                        <span>“{q}”</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {assistantLoading && (
                <div className="mt-5 p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center gap-3 text-xs text-teal-300">
                  <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
                  <span>Analyzing feedback records...</span>
                </div>
              )}

              {assistantResponse && !assistantLoading && (
                <div className="mt-5 p-4 rounded-2xl bg-white/10 backdrop-blur border border-teal-500/40 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-base font-bold text-white">{assistantResponse.headline}</h4>
                    <button
                      type="button"
                      onClick={() => {
                        if (isSpeakingAssistant) {
                          window.speechSynthesis?.cancel();
                          setIsSpeakingAssistant(false);
                        } else {
                          setIsSpeakingAssistant(true);
                          speakText(assistantResponse.spokenAnswer, selectedLangObj.ttsLang, () =>
                            setIsSpeakingAssistant(false)
                          );
                        }
                      }}
                      className="px-3 py-1 rounded-xl bg-[#F4B87C] hover:bg-amber-300 text-neutral-950 font-bold text-xs flex items-center gap-1.5 shrink-0"
                    >
                      {isSpeakingAssistant ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isSpeakingAssistant ? 'Stop' : 'Read Aloud'}</span>
                    </button>
                  </div>

                  <p className="text-sm text-[#F4B87C] font-medium leading-relaxed">
                    “{assistantResponse.spokenAnswer}”
                  </p>

                  <ul className="space-y-1 text-xs text-neutral-200 list-disc list-inside">
                    {(assistantResponse.bulletPoints || []).map((bp, idx) => (
                      <li key={idx}>{bp}</li>
                    ))}
                  </ul>

                  {assistantResponse.priorityAction && (
                    <div className="pt-2 border-t border-white/15 text-xs text-emerald-300 font-semibold">
                      Recommended Action: {assistantResponse.priorityAction}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Card: KPI, Emoji Vibe Pulse & Sentiment Distribution Bars */}
            <div
              className={`${
                isMobileView ? 'p-4' : 'lg:col-span-5 p-6'
              } rounded-3xl border flex flex-col justify-between transition-colors ${
                isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <BusinessLogoBadge business={selectedBusiness} size="sm" isDark={isDark} />
                    <div className="min-w-0">
                      <h3 className={`text-base sm:text-lg font-extrabold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {selectedBusiness.name}
                      </h3>
                      <p className={`text-xs truncate ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                        {selectedBusiness.city}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-right shrink-0">
                    <div>
                      <div className="flex items-baseline justify-end gap-0.5">
                        <span className="text-lg mr-1">{dashboardStats.avgEmojiObj.emoji}</span>
                        <span className={`text-2xl font-extrabold ${isDark ? 'text-[#F4B87C]' : 'text-amber-600'}`}>
                          {dashboardStats.avgRating}
                        </span>
                        <span className={`text-xs font-bold ${isDark ? 'text-neutral-500' : 'text-slate-400'}`}>
                          /5
                        </span>
                      </div>
                      <span
                        className={`block text-[10px] font-semibold ${
                          isDark ? 'text-neutral-400' : 'text-slate-500'
                        }`}
                      >
                        Avg Vibe Score
                      </span>
                    </div>
                    <div
                      className={`pl-3 border-l ${
                        isDark ? 'border-neutral-800' : 'border-slate-200'
                      }`}
                    >
                      <span className={`text-2xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {dashboardStats.total}
                      </span>
                      <span
                        className={`block text-[10px] font-semibold ${
                          isDark ? 'text-neutral-400' : 'text-slate-500'
                        }`}
                      >
                        {t.totalReviewsLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Emoji Vibe Pulse Breakdown */}
                <div
                  className={`p-3 rounded-2xl border mb-4 ${
                    isDark ? 'bg-neutral-950/70 border-neutral-800' : 'bg-slate-50 border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isDark ? 'text-neutral-400' : 'text-slate-500'
                      }`}
                    >
                      Customer Emoji Vibe Pulse
                    </span>
                    {dashboardStats.politeMismatchCount > 0 && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isDark
                            ? 'bg-amber-950 text-[#F4B87C] border border-amber-800/70'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                        title="Customers who selected a happy emoji (🙂/😍) but voiced an underlying complaint"
                      >
                        ⚠️ {dashboardStats.politeMismatchCount} Hidden Voice Issue
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {EMOJI_RATINGS.map((em) => {
                      const count = dashboardStats.emojiCounts[em.value] || 0;
                      return (
                        <div
                          key={em.value}
                          className={`py-1.5 px-1 rounded-xl border text-center ${
                            isDark
                              ? 'bg-neutral-900 border-neutral-800'
                              : 'bg-white border-slate-200/70'
                          }`}
                        >
                          <div className="text-base leading-none">{em.emoji}</div>
                          <div
                            className={`text-xs font-extrabold mt-1 ${
                              isDark ? 'text-white' : 'text-slate-900'
                            }`}
                          >
                            {count}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sentiment Distribution Bars */}
                <div className="space-y-3 mt-4">
                  {[
                    {
                      key: 'positive',
                      label: t.posExpLabel,
                      color: 'bg-emerald-500',
                      textColor: isDark ? 'text-emerald-400' : 'text-emerald-700',
                      count: dashboardStats.counts.positive
                    },
                    {
                      key: 'mixed',
                      label: t.mixedExpLabel,
                      color: 'bg-amber-500',
                      textColor: isDark ? 'text-amber-400' : 'text-amber-700',
                      count: dashboardStats.counts.mixed
                    },
                    {
                      key: 'negative',
                      label: t.negExpLabel,
                      color: 'bg-rose-500',
                      textColor: isDark ? 'text-rose-400' : 'text-rose-700',
                      count: dashboardStats.counts.negative
                    }
                  ].map((item) => {
                    const pct =
                      dashboardStats.total > 0 ? Math.round((item.count / dashboardStats.total) * 100) : 0;
                    return (
                      <div key={item.key}>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span className={item.textColor}>{item.label}</span>
                          <span className={isDark ? 'text-neutral-300' : 'text-slate-700'}>
                            {item.count} ({pct}%)
                          </span>
                        </div>
                        <div
                          className={`w-full h-2.5 rounded-full overflow-hidden ${
                            isDark ? 'bg-neutral-800' : 'bg-slate-100'
                          }`}
                        >
                          <div
                            className={`h-full ${item.color} rounded-full transition-all duration-500`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Aspect Sentiment Breakdown */}
              <div
                className={`mt-6 pt-4 border-t ${
                  isDark ? 'border-neutral-800' : 'border-slate-100'
                }`}
              >
                <h4
                  className={`text-xs font-bold uppercase tracking-wider mb-2.5 ${
                    isDark ? 'text-neutral-400' : 'text-slate-500'
                  }`}
                >
                  {t.aspectBreakdownTitle}
                </h4>
                <div className="space-y-2">
                  {dashboardStats.aspectList.slice(0, 4).map((asp) => (
                    <div
                      key={asp.aspect}
                      className={`flex items-center justify-between text-xs px-3 py-2 rounded-xl border ${
                        isDark
                          ? 'bg-neutral-800/70 border-neutral-800 text-neutral-200'
                          : 'bg-slate-50 border-slate-200/80 text-slate-800'
                      }`}
                    >
                      <span className="font-bold">{asp.aspect}</span>
                      <div className="flex items-center gap-2">
                        {asp.positive > 0 && (
                          <span
                            className={`px-2 py-0.5 rounded-md font-semibold flex items-center gap-1 ${
                              isDark ? 'bg-emerald-950 text-emerald-300' : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            <ThumbsUp className="w-3 h-3" /> {asp.positive}
                          </span>
                        )}
                        {asp.negative > 0 && (
                          <span
                            className={`px-2 py-0.5 rounded-md font-semibold flex items-center gap-1 ${
                              isDark ? 'bg-rose-950 text-rose-300' : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            <ThumbsDown className="w-3 h-3" /> {asp.negative}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Prioritized Actionable Recommendations */}
          <div
            className={`rounded-3xl ${isMobileView ? 'p-4' : 'p-6'} border transition-colors ${
              isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <h3
              className={`${isMobileView ? 'text-base' : 'text-lg'} font-extrabold flex items-center gap-2 mb-4 ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              <TrendingUp className="w-5 h-5 text-orange-500" />
              <span>{t.prioritizedTitle}</span>
            </h3>
            <div className={`grid grid-cols-1 ${isMobileView ? 'gap-3' : 'md:grid-cols-3 gap-4'}`}>
              {dashboardStats.prioritizedActions.slice(0, 3).map((item, idx) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                    isDark
                      ? 'bg-neutral-950/70 border-neutral-800'
                      : 'bg-slate-50 border-slate-200/80'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                          item.complaintSeverity === 'high'
                            ? isDark
                              ? 'bg-rose-950 text-rose-300 border border-rose-800'
                              : 'bg-rose-100 text-rose-800'
                            : isDark
                            ? 'bg-amber-950 text-[#F4B87C] border border-amber-800'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        Priority #{idx + 1} • {item.complaintSeverity}
                      </span>
                      <span className={`font-mono text-[10px] ${isDark ? 'text-neutral-500' : 'text-slate-400'}`}>
                        {item.id}
                      </span>
                    </div>
                    <p className={`text-xs font-bold leading-snug ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {item.recommendedAction}
                    </p>
                    <p className={`text-[11px] mt-1.5 line-clamp-2 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                      “{item.englishTranslation}”
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedReviewDetail(item)}
                    className={`text-[11px] font-bold flex items-center gap-1 ${
                      isDark ? 'text-[#F4B87C] hover:text-amber-300' : 'text-amber-700 hover:text-amber-900'
                    }`}
                  >
                    <span>Inspect Voice Record</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              {dashboardStats.prioritizedActions.length === 0 && (
                <div
                  className={`col-span-full p-4 rounded-2xl border text-xs ${
                    isDark
                      ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}
                >
                  All customer reviews are currently positive! No urgent actions pending.
                </div>
              )}
            </div>
          </div>

          {/* Kept Recent Feedback Searchable Section (Table on PC, Touch Cards on Mobile) */}
          <div
            className={`rounded-3xl ${isMobileView ? 'p-4' : 'p-6'} border transition-colors ${
              isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className={`${isMobileView ? 'text-base' : 'text-lg'} font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {t.recentFeedbackTitle}
                </h3>
                <div
                  className={`flex items-center gap-1 p-1 rounded-xl overflow-x-auto ${
                    isDark ? 'bg-neutral-800' : 'bg-slate-100'
                  }`}
                >
                  {[
                    { id: 'all', label: t.filterAll },
                    { id: 'positive', label: t.filterPositive },
                    { id: 'mixed', label: t.filterMixed },
                    { id: 'negative', label: t.filterNegative }
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSentimentFilter(f.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                        sentimentFilter === f.id
                          ? isDark
                            ? 'bg-[#0A0A0A] text-[#F4B87C]'
                            : 'bg-white text-slate-900 shadow-2xs'
                          : isDark
                          ? 'text-neutral-400 hover:text-neutral-200'
                          : 'text-slate-600'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Feedback Input */}
              <div className={`relative ${isMobileView ? 'w-full' : 'w-full sm:w-64'}`}>
                <input
                  type="text"
                  value={feedbackSearchQuery}
                  onChange={(e) => setFeedbackSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className={`w-full rounded-xl border py-2 pl-3.5 pr-8 text-xs focus:outline-none ${
                    isDark
                      ? 'bg-neutral-950 border-neutral-800 text-neutral-100 placeholder-neutral-500 focus:border-[#F4B87C]'
                      : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-400'
                  }`}
                />
                {feedbackSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setFeedbackSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-200"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {isMobileView ? (
              /* Mobile-Optimized Touch Cards View */
              <div className="space-y-3">
                {filteredTableFeedback.map((rev) => {
                  const isHighlighted = assistantResponse?.matchingReviewIds?.includes(rev.id);
                  const starCount =
                    rev.emojiRating ||
                    (rev.overallSentiment === 'positive'
                      ? 5
                      : rev.overallSentiment === 'mixed'
                      ? 3
                      : rev.overallSentiment === 'negative'
                      ? 2
                      : 3);
                  const localizedSentimentLabel =
                    rev.overallSentiment === 'positive'
                      ? t.filterPositive
                      : rev.overallSentiment === 'negative'
                      ? t.filterNegative
                      : t.filterMixed;

                  return (
                    <div
                      key={rev.id}
                      className={`p-3.5 rounded-2xl border space-y-2.5 transition ${
                        isHighlighted
                          ? isDark
                            ? 'bg-teal-950/30 border-teal-700'
                            : 'bg-teal-50/60 border-teal-300'
                          : isDark
                          ? 'bg-neutral-950/70 border-neutral-800'
                          : 'bg-slate-50/70 border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className={`font-mono text-xs font-bold ${isDark ? 'text-[#F4B87C]' : 'text-amber-700'}`}>
                            {rev.id}
                          </div>
                          <div className={`text-[11px] flex items-center gap-1 mt-0.5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                            <Clock className="w-3 h-3 shrink-0" />
                            <span>{formatExactTimestamp(rev.timestamp)}</span>
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border capitalize shrink-0 ${
                            rev.overallSentiment === 'positive'
                              ? isDark
                                ? 'bg-emerald-950/70 text-emerald-300 border-emerald-700/60'
                                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : rev.overallSentiment === 'negative'
                              ? isDark
                                ? 'bg-red-950/70 text-red-300 border-red-700/60'
                                : 'bg-rose-50 text-rose-800 border-rose-200'
                              : isDark
                              ? 'bg-amber-950/70 text-[#F4B87C] border-amber-700/60'
                              : 'bg-amber-50 text-amber-800 border-amber-200'
                          }`}
                        >
                          <span>
                            {rev.overallSentiment === 'positive'
                              ? '😊'
                              : rev.overallSentiment === 'negative'
                              ? '😞'
                              : '😐'}
                          </span>
                          <span>{localizedSentimentLabel}</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[11px]">
                        <span className={`font-semibold ${isDark ? 'text-neutral-300' : 'text-slate-700'}`}>
                          {rev.sourceChannel} • {rev.detectedLanguage}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="text-sm">{EMOJI_RATINGS.find((e) => e.value === starCount)?.emoji || '🙂'}</span>
                          <span className="text-amber-400 font-bold">{starCount}/5</span>
                        </span>
                      </div>

                      <p className={`text-xs font-medium leading-relaxed ${isDark ? 'text-neutral-100' : 'text-slate-900'}`}>
                        {rev.englishTranslation}
                      </p>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => speakText(rev.originalTranscript, 'en-IN')}
                          className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                            isDark
                              ? 'bg-neutral-900 hover:bg-neutral-800 border-neutral-700 text-[#F4B87C]'
                              : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-800'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Play Audio</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedReviewDetail(rev)}
                          className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 transition ${
                            isDark
                              ? 'bg-[#F4B87C] text-neutral-950 border-[#F4B87C]'
                              : 'bg-[#0A0A0A] text-[#F5EFE6] border-[#0A0A0A]'
                          }`}
                        >
                          <span>AI Details</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* PC-Optimized Multi-Column Data Table */
              <div
                className={`overflow-x-auto rounded-2xl border ${
                  isDark ? 'border-neutral-800' : 'border-slate-200'
                }`}
              >
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr
                      className={`text-xs font-bold border-b ${
                        isDark
                          ? 'bg-neutral-800/80 border-neutral-800 text-neutral-300'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <th className="py-3.5 px-4">ID &amp; Exact Timestamp</th>
                      <th className="py-3.5 px-4">{t.colChannelLang}</th>
                      <th className="py-3.5 px-4">{t.colRating}</th>
                      <th className="py-3.5 px-4">{t.colSentiment}</th>
                      <th className="py-3.5 px-4">{t.colFeedback}</th>
                      <th className="py-3.5 px-4 text-right">{t.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/40 text-xs">
                    {filteredTableFeedback.map((rev) => {
                      const isHighlighted = assistantResponse?.matchingReviewIds?.includes(rev.id);
                      const starCount =
                        rev.emojiRating ||
                        (rev.overallSentiment === 'positive'
                          ? 5
                          : rev.overallSentiment === 'mixed'
                          ? 3
                          : rev.overallSentiment === 'negative'
                          ? 2
                          : 3);

                      const localizedSentimentLabel =
                        rev.overallSentiment === 'positive'
                          ? t.filterPositive
                          : rev.overallSentiment === 'negative'
                          ? t.filterNegative
                          : t.filterMixed;

                      return (
                        <tr
                          key={rev.id}
                          className={`transition ${
                            isHighlighted
                              ? isDark
                                ? 'bg-teal-950/30'
                                : 'bg-teal-50/50'
                              : isDark
                              ? 'hover:bg-neutral-800/40'
                              : 'hover:bg-slate-50'
                          }`}
                        >
                          <td className={`py-3.5 px-4 whitespace-nowrap ${isDark ? 'text-neutral-300' : 'text-slate-700'}`}>
                            <div className={`font-mono text-[11px] font-bold ${isDark ? 'text-[#F4B87C]' : 'text-amber-700'}`}>
                              {rev.id}
                            </div>
                            <div className={`text-[11px] mt-0.5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                              {formatExactTimestamp(rev.timestamp)}
                            </div>
                          </td>

                          <td className="py-3.5 px-4">
                            <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                              {rev.sourceChannel}
                            </div>
                            <div className={`text-[11px] ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                              {rev.detectedLanguage}
                            </div>
                          </td>

                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <div className="flex items-center gap-1.5">
                              <span
                                className="text-base leading-none"
                                title={
                                  EMOJI_RATINGS.find((e) => e.value === starCount)?.label || 'Customer Vibe'
                                }
                              >
                                {EMOJI_RATINGS.find((e) => e.value === starCount)?.emoji || '🙂'}
                              </span>
                              <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                                {[1, 2, 3, 4, 5].map((s) => (
                                  <span key={s}>{s <= starCount ? '★' : '☆'}</span>
                                ))}
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border capitalize ${
                                rev.overallSentiment === 'positive'
                                  ? isDark
                                    ? 'bg-emerald-950/70 text-emerald-300 border-emerald-700/60'
                                    : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                  : rev.overallSentiment === 'negative'
                                  ? isDark
                                    ? 'bg-red-950/70 text-red-300 border-red-700/60'
                                    : 'bg-rose-50 text-rose-800 border-rose-200'
                                  : isDark
                                  ? 'bg-amber-950/70 text-[#F4B87C] border-amber-700/60'
                                  : 'bg-amber-50 text-amber-800 border-amber-200'
                              }`}
                            >
                              <span>
                                {rev.overallSentiment === 'positive'
                                  ? '😊'
                                  : rev.overallSentiment === 'negative'
                                  ? '😞'
                                  : '😐'}
                              </span>
                              <span>{localizedSentimentLabel}</span>
                            </span>
                          </td>

                          <td className="py-3.5 px-4 max-w-xs">
                            <p className={`font-medium truncate ${isDark ? 'text-neutral-100' : 'text-slate-900'}`}>
                              {rev.englishTranslation}
                            </p>
                            <p className={`text-[11px] truncate ${isDark ? 'text-neutral-500' : 'text-slate-400'}`}>
                              Original: “{rev.originalTranscript}”
                            </p>
                          </td>

                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => speakText(rev.originalTranscript, 'en-IN')}
                                title="Listen to original voice transcript"
                                className={`p-1.5 rounded-lg border transition ${
                                  isDark
                                    ? 'bg-neutral-800 hover:bg-neutral-700 border-neutral-700 text-[#F4B87C]'
                                    : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                                }`}
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setSelectedReviewDetail(rev)}
                                title="Inspect full AI breakdown"
                                className={`p-1.5 rounded-lg border transition ${
                                  isDark
                                    ? 'bg-neutral-800 hover:bg-neutral-700 border-neutral-700 text-neutral-200'
                                    : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                                }`}
                              >
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      )}

      {/* ========================================== */}
      {/* REVIEW DETAIL MODAL (WHEN EYE/ARROW CLICKED)*/}
      {/* ========================================== */}
      {selectedReviewDetail && (
        <div className="fixed inset-0 z-50 bg-neutral-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className={`rounded-3xl max-w-lg w-full p-6 shadow-2xl border relative space-y-4 ${
              isDark ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <button
              type="button"
              onClick={() => setSelectedReviewDetail(null)}
              className={`absolute right-4 top-4 p-2 rounded-full transition ${
                isDark
                  ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-300'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F4B87C]">
                  AI Voice Feedback Breakdown
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md font-mono text-[11px] font-bold border ${
                    isDark
                      ? 'bg-neutral-950 text-[#F4B87C] border-neutral-800'
                      : 'bg-amber-50 text-amber-900 border-amber-200'
                  }`}
                >
                  {selectedReviewDetail.id}
                </span>
                {selectedReviewDetail.emojiRating && (
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      isDark ? 'bg-neutral-800 text-neutral-200' : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    <span>
                      {EMOJI_RATINGS.find((e) => e.value === selectedReviewDetail.emojiRating)?.emoji}
                    </span>
                    <span>
                      {EMOJI_RATINGS.find((e) => e.value === selectedReviewDetail.emojiRating)?.label} (
                      {selectedReviewDetail.emojiRating}/5)
                    </span>
                  </span>
                )}
              </div>
              <h3 className="text-lg font-extrabold mt-0.5">{selectedReviewDetail.detectedLanguage}</h3>
              <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                {selectedReviewDetail.sourceChannel} • {formatExactTimestamp(selectedReviewDetail.timestamp)}
              </p>
            </div>

            <div
              className={`p-3.5 rounded-2xl border space-y-1 ${
                isDark ? 'bg-neutral-950 border-neutral-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-neutral-500">Original Spoken Words</span>
                <button
                  type="button"
                  onClick={() => speakText(selectedReviewDetail.originalTranscript, 'en-IN')}
                  className="text-xs font-bold text-[#F4B87C] flex items-center gap-1 hover:underline"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Play Audio
                </button>
              </div>
              <p className="text-sm font-semibold">“{selectedReviewDetail.originalTranscript}”</p>
            </div>

            <div
              className={`p-3.5 rounded-2xl border space-y-1 ${
                isDark ? 'bg-neutral-950 border-neutral-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-[10px] font-bold uppercase text-teal-500 block">English Translation</span>
              <p className="text-sm">“{selectedReviewDetail.englishTranslation}”</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(selectedReviewDetail.aspects || []).map((a, i) => (
                <span
                  key={i}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                    a.sentiment === 'positive'
                      ? isDark
                        ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : isDark
                      ? 'bg-rose-950/60 text-rose-300 border-rose-800'
                      : 'bg-rose-50 text-rose-800 border-rose-200'
                  }`}
                >
                  {a.aspect}: {a.sentiment}
                </span>
              ))}
            </div>

            <div
              className={`p-3.5 rounded-2xl border text-xs ${
                isDark
                  ? 'bg-amber-950/30 border-amber-800/60 text-amber-200'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <strong className="block mb-0.5">Recommended Business Action:</strong>
              {selectedReviewDetail.recommendedAction}
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* QR CODE & DEEP-LINK MODAL                  */}
      {/* ========================================== */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-neutral-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className={`rounded-3xl max-w-md w-full p-6 shadow-2xl border relative text-center ${
              isDark ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              className={`absolute right-4 top-4 p-2 rounded-full transition ${
                isDark
                  ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-300'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex justify-center mb-3">
              <BusinessLogoBadge business={selectedBusiness} size="md" isDark={isDark} />
            </div>
            <h3 className="text-xl font-extrabold">{selectedBusiness.name}</h3>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
              {selectedBusiness.city}
            </p>

            <div className="my-5 flex flex-col items-center">
              <BusinessQRCodeSVG value={shareableFeedbackUrl} size={176} />
              <p className={`text-xs font-semibold mt-3 ${isDark ? 'text-neutral-300' : 'text-slate-700'}`}>
                Scan to share voice feedback (standalone customer view)
              </p>
            </div>

            <div
              className={`p-3 rounded-2xl border flex items-center justify-between gap-2 text-xs ${
                isDark ? 'bg-neutral-950 border-neutral-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className={`truncate font-mono ${isDark ? 'text-neutral-400' : 'text-slate-600'}`}>
                {shareableFeedbackUrl}
              </span>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="px-3 py-1.5 rounded-xl bg-[#0A0A0A] text-[#F5EFE6] border border-neutral-800 font-bold shrink-0 flex items-center gap-1"
              >
                <Copy className="w-3.5 h-3.5 text-[#F4B87C]" />
                <span>{copiedLink ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={handleOpenGeneratedFeedbackLink}
                className={`flex-1 py-3 rounded-xl font-bold text-xs transition ${
                  isDark
                    ? 'bg-[#F4B87C] hover:bg-amber-300 text-neutral-950'
                    : 'bg-[#0A0A0A] hover:bg-neutral-800 text-[#F5EFE6]'
                }`}
              >
                Open Standalone Customer Link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
