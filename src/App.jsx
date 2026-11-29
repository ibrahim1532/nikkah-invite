import React, { useState, useEffect, useRef, useMemo } from "react";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import {
  Volume2,
  VolumeX,
  MapPin,
  Copy,
  Check,
  Calendar,
  ExternalLink,
  Share2,
  MessageCircle,
  Settings,
  Download,
  QrCode,
  Lock,
  Unlock,
  X,
  Users,
  Edit3,
  RotateCcw,
  Send,
  ChevronDown,
} from "lucide-react";

/* ============================================================================
   0. SUPABASE BACKEND CONFIGURATION
   Paste your anon / publishable key from Supabase:
   Project Settings -> API Keys (anon / publishable)
   ============================================================================ */

const SUPABASE_URL = "https://juacretltcmomtaxqobh.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_IqeQd9MTZKRZMbfp5Eue1w_s86au_FW";

const hasSupabaseConfig =
  SUPABASE_URL &&
  SUPABASE_ANON_KEY &&
  !SUPABASE_URL.includes("PASTE_YOUR_") &&
  !SUPABASE_ANON_KEY.includes("PASTE_YOUR_");

const supabase = hasSupabaseConfig
  ? createClient(SUPABASE_URL.trim(), SUPABASE_ANON_KEY.trim())
  : null;

/* ============================================================================
   1. CENTRAL EDITABLE INVITATION CONFIGURATION
   ============================================================================ */

const DEFAULT_CONFIG = {
  groom: {
    en: "Muhammad Ibrahim",
    ur: "محمد ابراہیم",
  },
  bride: {
    en: "Fatima Noor",
    ur: "فاطمہ نور",
  },
 event: {
    isoDate: "2026-12-04T14:00:00+05:00",
    endIsoDate: "2026-12-04T16:00:00+05:00",
    dayEn: "Friday",
    dayUr: "جمعہ",
    dateEn: "4 December 2026",
    dateUr: "۴ دسمبر ۲۰۲۶",
    hijriEn: "23 Jumada al-Thani 1448 AH",
    hijriUr: "۲۳ جمادی الثانی ۱۴۴۸ھ",
    timeEn: "Directly After Namaz-e-Jummah",
    timeUr: "نمازِ جمعہ کے فوراً بعد",
  },
  venue: {
    cityEn: "Faisalabad, Pakistan",
    cityUr: "فیصل آباد، پاکستان",
    nameEn: "Masjid details to follow",
    nameUr: "مسجد کی تفصیل جلد بتائی جائے گی",
    addressEn: "Faisalabad, Punjab, Pakistan",
    addressUr: "فیصل آباد، پنجاب، پاکستان",
    mapsUrl: "",
  },
  dressCode: {
    en: "Traditional / Modest Formal",
    ur: "روایتی اور باوقار لباس",
  },
  audio: {
    sources: [
      "https://cdn.islamic.network/quran/audio/128/ar.alafasy/3430.mp3",
      "https://verses.quran.com/Alafasy/mp3/030021.mp3",
      "https://www.everyayah.com/data/Alafasy_128kbps/030021.mp3",
    ],
    labelEn: "Surah Ar-Rum 30:21 · Mishary Rashid Alafasy",
    labelUr: "سورۃ الروم ۳۰:۲۱ · مشاری راشد العفاسی",
  },
  privacy: {
    guestPasscodeEnabled: false,
    guestPasscode: "1448",
    adminPin: "1448",
  },
};

/* ============================================================================
   2. BILINGUAL DICTIONARY (ENGLISH LTR & URDU RTL)
   ============================================================================ */

const COPY = {
  en: {
    loading: "Preparing the Invitation",
    cvA: "The",
    cvB: "Nikkah",
    open: "Tap to Open",
    aud: "Recitation",
    guestHonour: (name) => `Honouring the presence of ${name}`,
    passcodePrompt: "This is a private family gathering. Please enter the guest passcode.",
    passcodePlaceholder: "Enter passcode",
    passcodeSubmit: "Unlock",
    passcodeError: "Incorrect passcode. Please try again.",
    intro: "With gratitude to Allah, our families invite you to the Nikkah of",
    amp: "&",
    occ: "In shā’ Allāh",
    gather: "A small, quiet gathering — just family and the people closest to us.",
    l2: "From the Qur’an",
    ref: "Surah Ar-Rum · 30:21",
    verseTr:
      "“And among His signs is that He created for you mates from among yourselves, that you may find tranquillity in them; and He placed between you love and mercy. Indeed in that are signs for people who reflect.”",
    audioError: "Open with an active internet connection to play the recitation.",
    l1sub: "The Gathering",
    l1: "When & Where",
    dateL: "Date",
    hijriL: "Hijri Date",
    timeL: "Time",
    dressL: "Dress Code",
    countdownEyebrow: "Counting Down to the Blessed Afternoon",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    eventPassed: "The blessed occasion has arrived. May Allah fill their union with barakah.",
    venueEyebrow: "Venue & Navigation",
    venueHeading: "Location & Calendar",
    getDirections: "Get Directions",
    copyAddress: "Copy Address",
    addressCopied: "Address copied to clipboard",
    calendarHeading: "Save the Date",
    calGoogle: "Google Calendar",
    calApple: "Apple Calendar (.ics)",
    calOutlook: "Outlook",
    rsvpEyebrow: "Kindly Respond",
    rsvpHeading: "Confirm Your Presence",
    rsvpSubtitle: "Your presence and heartfelt duas mean the world to our families.",
    statusYes: "Yes, attending",
    statusMaybe: "Maybe / will confirm",
    statusNo: "No, unable to attend",
    fieldName: "Full Name",
    fieldNamePlaceholder: "Enter your full name",
    fieldGuests: "Number of Guests",
    fieldMessage: "Optional Dua or Message",
    fieldMessagePlaceholder: "Leave a brief note or prayer...",
    submitRsvp: "Submit Response",
    rsvpSuccessTitle: "JazakAllah Khair",
    rsvpSuccessBody: "Your response has been recorded with gratitude.",
    editResponse: "Update Response",
    validationName: "Please enter your name.",
    wishesEyebrow: "Duas & Reflections",
    wishesHeading: "Wishes for the Couple",
    wishesSubtitle: "Leave a dua or blessing for Muhammad Ibrahim & Fatima Noor.",
    wishNamePlaceholder: "Your name or family name",
    wishTextPlaceholder: "Write your dua or blessing...",
    postWish: "Leave a Dua",
    wishPosted: "Your dua has been added to the wall",
    validationWish: "Please enter both your name and a dua.",
    l3: "Dua",
    duaTr:
      "“May Allah bless you, shower His blessings upon you, and unite you both in goodness.”",
    closing: "Come sit with us, and make dua for our new beginning.",
    endFirst: "Muhammad",
    endSecond: "Fatima",
    shareWhatsapp: "Share via WhatsApp",
    shareLink: "Share / Copy Link",
    linkCopied: "Invitation link copied to clipboard",
    hostStudio: "Host Studio",
    icsDownloaded: "Calendar file (.ics) downloaded",
  },
  ur: {
    loading: "دعوت نامہ تیار ہو رہا ہے",
    cvA: "",
    cvB: "نکاح",
    open: "کھولنے کے لیے دبائیں",
    aud: "تلاوت",
    guestHonour: (name) => `معزز مہمان، ${name} کی تشریف آوری کے منتظر`,
    passcodePrompt: "یہ ایک نجی خاندانی تقریب ہے۔ براہِ کرم پاس کوڈ درج کریں۔",
    passcodePlaceholder: "پاس کوڈ درج کریں",
    passcodeSubmit: "کھولیں",
    passcodeError: "غلط پاس کوڈ۔ براہِ کرم دوبارہ کوشش کریں۔",
    intro: "اللہ کا شکر ادا کرتے ہوئے، ہمارے اہلِ خانہ آپ کو اس نکاح میں مدعو کرتے ہیں",
    amp: "و",
    occ: "ان شاء اللہ",
    gather: "ایک چھوٹی، پُرسکون محفل — صرف گھر والے اور ہمارے قریبی لوگ۔",
    l2: "قرآنِ مجید سے",
    ref: "سورۃ الروم · ۳۰:۲۱",
    verseTr:
      "”اور اس کی نشانیوں میں سے ہے کہ اس نے تمہارے لیے تمہی میں سے جوڑے بنائے تاکہ تم ان سے سکون پاؤ، اور تمہارے درمیان محبت اور رحمت رکھ دی۔ بے شک اس میں غور کرنے والوں کے لیے نشانیاں ہیں۔“",
    audioError: "تلاوت سننے کے لیے اسے انٹرنیٹ کے ساتھ کھولیں۔",
    l1sub: "تقریبِ نکاح",
    l1: "تاریخ اور مقام",
    dateL: "تاریخ",
    hijriL: "ہجری تاریخ",
    timeL: "وقت",
    dressL: "لباس",
    countdownEyebrow: "اس بابرکت دن کی الٹی گنتی",
    days: "دن",
    hours: "گھنٹے",
    minutes: "منٹ",
    seconds: "سیکنڈ",
    eventPassed: "یہ بابرکت گھڑی آ پہنچی ہے۔ اللہ اس رشتے کو برکتوں سے بھر دے۔",
    venueEyebrow: "مقام اور رہنمائی",
    venueHeading: "مقام اور کیلنڈر",
    getDirections: "نقشے میں کھولیں",
    copyAddress: "پتہ کاپی کریں",
    addressCopied: "پتہ کاپی ہو گیا",
    calendarHeading: "کیلنڈر میں محفوظ کریں",
    calGoogle: "گوگل کیلنڈر",
    calApple: "ایپل کیلنڈر",
    calOutlook: "آؤٹ لک",
    rsvpEyebrow: "براہِ کرم مطلع فرمائیں",
    rsvpHeading: "شرکت کی تصدیق",
    rsvpSubtitle: "آپ کی تشریف آوری اور مخلصانہ دعائیں ہمارے خاندانوں کے لیے باعثِ مسرت ہیں۔",
    statusYes: "جی ہاں، شرکت کروں گا / گی",
    statusMaybe: "شاید / جلد تصدیق کروں گا",
    statusNo: "معذرت، شرکت نہیں کر سکوں گا",
    fieldName: "مکمل نام",
    fieldNamePlaceholder: "اپنا مکمل نام درج کریں",
    fieldGuests: "مہمانوں کی تعداد",
    fieldMessage: "اختیاری دعا یا پیغام",
    fieldMessagePlaceholder: "کوئی پیغام یا دعا تحریر فرمائیں...",
    submitRsvp: "جواب ارسال کریں",
    rsvpSuccessTitle: "جزاک اللہ خیر",
    rsvpSuccessBody: "آپ کی اطلاع تشکر کے ساتھ محفوظ کر لی گئی ہے۔",
    editResponse: "جواب تبدیل کریں",
    validationName: "براہِ کرم اپنا نام درج کریں۔",
    wishesEyebrow: "دعائیں اور نیک تمنائیں",
    wishesHeading: "دلہا اور دلہن کے لیے دعائیں",
    wishesSubtitle: "محمد ابراہیم اور فاطمہ نور کی نئی زندگی کے آغاز پر اپنی دعاؤں سے نوازیں۔",
    wishNamePlaceholder: "آپ کا نام یا خاندان کا نام",
    wishTextPlaceholder: "اپنی دعا یا نیک تمنا تحریر کریں...",
    postWish: "دعا شامل کریں",
    wishPosted: "آپ کی دعا شامل کر دی گئی ہے",
    validationWish: "براہِ کرم نام اور دعا دونوں تحریر کریں۔",
    l3: "دعا",
    duaTr:
      "”اللہ آپ دونوں کو برکت دے، آپ پر برکتیں نازل فرمائے اور آپ کو خیر میں جمع رکھے۔“",
    closing: "تشریف لائیے، ہمارے ساتھ بیٹھیے اور ہماری نئی زندگی کے لیے دعا کیجیے۔",
    endFirst: "محمد",
    endSecond: "فاطمہ",
    shareWhatsapp: "واٹس ایپ پر شیئر کریں",
    shareLink: "لنک شیئر / کاپی کریں",
    linkCopied: "دعوت نامے کا لنک کاپی ہو گیا",
    hostStudio: "میزبان پینل",
    icsDownloaded: "کیلنڈر فائل ڈاؤن لوڈ ہو گئی",
  },
};

const INITIAL_WISHES = [
  {
    id: "w-1",
    name: "Family & Loved Ones",
    message:
      "May Allah place endless barakah, tranquillity, and mercy between Muhammad Ibrahim and Fatima Noor.",
    date: "2026-11-27",
  },
  {
    id: "w-2",
    name: "اہلِ خانہ",
    message:
      "اللہ تعالیٰ اس بابرکت رشتے کو دنیا اور آخرت کی تمام بھلائیوں اور سکون کا ذریعہ بنائے۔ آمین۔",
    date: "2026-11-27",
  },
];

const INITIAL_RSVPS = [];

const GOLD_MOTES = [
  { x: 12, s: 3, d: 15, dl: -2, dx: 14, op: 0.28 },
  { x: 24, s: 2, d: 18, dl: -9, dx: -10, op: 0.22 },
  { x: 36, s: 4, d: 14, dl: -5, dx: 16, op: 0.3 },
  { x: 48, s: 2.5, d: 19, dl: -12, dx: -12, op: 0.24 },
  { x: 61, s: 3, d: 16, dl: -4, dx: 10, op: 0.28 },
  { x: 73, s: 2, d: 17, dl: -10, dx: -14, op: 0.22 },
  { x: 84, s: 3.5, d: 15, dl: -7, dx: 12, op: 0.28 },
  { x: 91, s: 2.5, d: 20, dl: -14, dx: -10, op: 0.2 },
  { x: 18, s: 2.5, d: 16, dl: -11, dx: 8, op: 0.24 },
  { x: 67, s: 3, d: 18, dl: -1, dx: -8, op: 0.26 },
];

/* ============================================================================
   3. HELPERS (URDU NUMERALS, CALENDAR LINKS, CSV EXPORT, CLIPBOARD)
   ============================================================================ */

const toUrduDigits = (val) =>
  String(val).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

const formatNum = (val, lang, pad = false) => {
  const str = pad ? String(val).padStart(2, "0") : String(val);
  return lang === "ur" ? toUrduDigits(str) : str;
};

const formatAudioTime = (sec, lang) => {
  if (!sec || !isFinite(sec)) return lang === "ur" ? "۰:۰۰" : "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const formatted = `${m}:${String(s).padStart(2, "0")}`;
  return lang === "ur" ? toUrduDigits(formatted) : formatted;
};

function toIcsUtc(isoString) {
  const d = new Date(isoString);
  return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function buildCalendarLinks(cfg) {
  const title = `Nikkah · ${cfg.groom.en} & ${cfg.bride.en}`;
  const details = `Nikkah of ${cfg.groom.en} & ${cfg.bride.en} — ${cfg.event.dayEn}, ${cfg.event.dateEn}, ${cfg.event.timeEn}. ${cfg.venue.nameEn}.`;
  const location = `${cfg.venue.nameEn}, ${cfg.venue.addressEn}`;
  const startUtc = toIcsUtc(cfg.event.isoDate);
  const endUtc = toIcsUtc(cfg.event.endIsoDate);

  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    title
  )}&dates=${startUtc}/${endUtc}&details=${encodeURIComponent(
    details
  )}&location=${encodeURIComponent(location)}`;

  const outlook = `https://outlook.live.com/calendar/0/deeplink/compose?subject=${encodeURIComponent(
    title
  )}&startdt=${encodeURIComponent(cfg.event.isoDate)}&enddt=${encodeURIComponent(
    cfg.event.endIsoDate
  )}&body=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nikkah Invitation//EN",
    "BEGIN:VEVENT",
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${details.replace(/\n/g, "\\n")}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return { google, outlook, icsContent };
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fallback below
    }
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

function mergeConfigWithSettings(prevCfg, row) {
  if (!row) return prevCfg;
  return {
    ...prevCfg,
    venue: {
      ...prevCfg.venue,
      nameEn: row.venue_en ?? prevCfg.venue.nameEn,
      nameUr: row.venue_ur ?? prevCfg.venue.nameUr,
      mapsUrl: row.maps_url ?? prevCfg.venue.mapsUrl,
    },
    privacy: {
      ...prevCfg.privacy,
      guestPasscodeEnabled:
        typeof row.passcode_enabled === "boolean"
          ? row.passcode_enabled
          : prevCfg.privacy.guestPasscodeEnabled,
      guestPasscode: row.passcode ?? prevCfg.privacy.guestPasscode,
    },
  };
}

/* ============================================================================
   4. INLINE SVG ICONS & ORNAMENTS
   ============================================================================ */

function PlayIcon({ className = "w-3 h-3" }) {
  return (
    <svg viewBox="0 0 12 12" fill="currentColor" className={className} aria-hidden="true">
      <path d="M2.5 1.4L10.5 6L2.5 10.6Z" />
    </svg>
  );
}

function PauseIcon({ className = "w-3 h-3" }) {
  return (
    <svg viewBox="0 0 12 12" fill="currentColor" className={className} aria-hidden="true">
      <rect x="2.2" y="1.6" width="2.6" height="8.8" rx="0.4" />
      <rect x="7.2" y="1.6" width="2.6" height="8.8" rx="0.4" />
    </svg>
  );
}

function ArchStarCrest({ className = "w-9 h-4 text-[#C59B76]" }) {
  return (
    <svg viewBox="0 0 60 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M30 2L34 10L42 12L34 14L30 22L26 14L18 12L26 10L30 2Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <line x1="2" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="0.8" />
      <line x1="46" y1="12" x2="58" y2="12" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

function DiamondOrnament({ className = "w-14 h-4 text-[#C59B76]" }) {
  return (
    <svg viewBox="0 0 60 16" fill="none" className={className} aria-hidden="true">
      <line x1="0" y1="8" x2="22" y2="8" stroke="currentColor" strokeWidth="0.8" />
      <path d="M30 2L35 8L30 14L25 8L30 2Z" stroke="currentColor" strokeWidth="1" />
      <line x1="38" y1="8" x2="60" y2="8" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

function MeltedWaxSeal() {
  return (
    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id="waxBody" cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#982D2A" />
          <stop offset="52%" stopColor="#621615" />
          <stop offset="88%" stopColor="#3D0B0B" />
          <stop offset="100%" stopColor="#2B0707" />
        </radialGradient>
        <linearGradient id="waxWell" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2E0707" />
          <stop offset="48%" stopColor="#531211" />
          <stop offset="100%" stopColor="#7F2421" />
        </linearGradient>
        <linearGradient id="waxRim" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="rgba(255,236,216,0.42)" />
          <stop offset="45%" stopColor="rgba(197,155,118,0.18)" />
          <stop offset="100%" stopColor="rgba(42,7,7,0.58)" />
        </linearGradient>
        <linearGradient id="foilSheen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,238,215,0)" />
          <stop offset="50%" stopColor="rgba(255,238,215,0.28)" />
          <stop offset="100%" stopColor="rgba(255,238,215,0)" />
        </linearGradient>
        <clipPath id="waxClip">
          <path d="M51 5 C63 4, 72 9, 80 15 C88 22, 94 31, 95 44 C96 56, 92 67, 86 76 C79 86, 68 93, 55 95 C42 97, 30 93, 21 86 C12 79, 6 68, 5 55 C4 42, 8 30, 15 21 C22 11, 37 6, 51 5 Z" />
        </clipPath>
      </defs>
      <path
        d="M51 5 C63 4, 72 9, 80 15 C88 22, 94 31, 95 44 C96 56, 92 67, 86 76 C79 86, 68 93, 55 95 C42 97, 30 93, 21 86 C12 79, 6 68, 5 55 C4 42, 8 30, 15 21 C22 11, 37 6, 51 5 Z"
        fill="url(#waxBody)"
        stroke="url(#waxRim)"
        strokeWidth="1.5"
      />
      <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(255,232,208,0.2)" strokeWidth="2.2" />
      <circle cx="50" cy="50" r="31.5" fill="url(#waxWell)" stroke="rgba(42,6,6,0.6)" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="28" fill="none" stroke="rgba(226,188,162,0.3)" strokeWidth="0.75" />
      <g transform="translate(50 50)">
        <path
          d="M0 -15 L3.6 -3.6 L15 0 L3.6 3.6 L0 15 L-3.6 3.6 L-15 0 L-3.6 -3.6 Z"
          fill="rgba(242,237,224,0.1)"
          stroke="rgba(42,6,6,0.65)"
          strokeWidth="1.8"
          transform="translate(-0.6 -0.7)"
        />
        <path
          d="M0 -15 L3.6 -3.6 L15 0 L3.6 3.6 L0 15 L-3.6 3.6 L-15 0 L-3.6 -3.6 Z"
          fill="rgba(242,237,224,0.08)"
          stroke="rgba(242,226,204,0.85)"
          strokeWidth="1.15"
        />
        <circle cx="0" cy="0" r="2.2" fill="rgba(242,226,204,0.9)" />
      </g>
      <g clipPath="url(#waxClip)">
        <rect
          className="wax-sheen"
          x="-20"
          y="-20"
          width="44"
          height="140"
          fill="url(#foilSheen)"
          transform="rotate(18 50 50)"
        />
      </g>
    </svg>
  );
}

/* ============================================================================
   5. MAIN APPLICATION COMPONENT
   ============================================================================ */

export default function App() {
  const urlParams = useMemo(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      return {
        guest: p.get("guest")?.trim() || "",
        admin: p.get("admin") === "1",
      };
    } catch {
      return { guest: "", admin: false };
    }
  }, []);

  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem("ibrahim_fatima_nikkah_config_v2");
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_CONFIG,
          ...parsed,
          groom: { ...DEFAULT_CONFIG.groom, ...parsed.groom },
          bride: { ...DEFAULT_CONFIG.bride, ...parsed.bride },
          event: { ...DEFAULT_CONFIG.event, ...parsed.event },
          venue: { ...DEFAULT_CONFIG.venue, ...parsed.venue },
          dressCode: { ...DEFAULT_CONFIG.dressCode, ...parsed.dressCode },
          privacy: { ...DEFAULT_CONFIG.privacy, ...parsed.privacy },
        };
      }
    } catch {
      // ignore
    }
    return DEFAULT_CONFIG;
  });

  const [rsvps, setRsvps] = useState(() => {
    try {
      const saved = localStorage.getItem("ibrahim_fatima_nikkah_rsvps_v1");
      return saved ? JSON.parse(saved) : INITIAL_RSVPS;
    } catch {
      return INITIAL_RSVPS;
    }
  });

  const [wishes, setWishes] = useState(() => {
    try {
      const saved = localStorage.getItem("ibrahim_fatima_nikkah_wishes_v1");
      return saved ? JSON.parse(saved) : INITIAL_WISHES;
    } catch {
      return INITIAL_WISHES;
    }
  });

  const [lang, setLang] = useState("en");
  const [isLoading, setIsLoading] = useState(true);
  const [doorState, setDoorState] = useState("closed");
  const [guestUnlocked, setGuestUnlocked] = useState(!config.privacy.guestPasscodeEnabled);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [passcodeErr, setPasscodeErr] = useState(false);

  const [toastMsg, setToastMsg] = useState("");
  const toastTimer = useRef(null);

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioCurrent, setAudioCurrent] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioError, setAudioError] = useState(false);

  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    passed: false,
  });

  const [rsvpName, setRsvpName] = useState(urlParams.guest || "");
  const [rsvpStatus, setRsvpStatus] = useState("yes");
  const [rsvpGuests, setRsvpGuests] = useState(2);
  const [rsvpMessage, setRsvpMessage] = useState("");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(null);
  const [rsvpFormErr, setRsvpFormErr] = useState("");

  const [wishName, setWishName] = useState(urlParams.guest || "");
  const [wishText, setWishText] = useState("");
  const [wishErr, setWishErr] = useState("");

  const [studioOpen, setStudioOpen] = useState(urlParams.admin);
  const [studioAuth, setStudioAuth] = useState(false);
  const [studioPin, setStudioPin] = useState("");
  const [studioPinErr, setStudioPinErr] = useState(false);
  const [studioTab, setStudioTab] = useState("rsvps");
  const [qrGuestName, setQrGuestName] = useState("");
  const [qrError, setQrError] = useState(false);

  const t = COPY[lang];
  const isUrdu = lang === "ur";

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2800);
  };

  // Load live data from Supabase when configured
  const refreshBackendData = async () => {
    if (!supabase) return;
    try {
      const [rsvpRes, wishRes, settingsRes] = await Promise.all([
        supabase.from("rsvps").select("*").order("created_at", { ascending: false }),
        supabase.from("wishes").select("*").order("created_at", { ascending: false }),
        supabase.from("settings").select("*").eq("id", 1).maybeSingle(),
      ]);

      if (!rsvpRes.error && Array.isArray(rsvpRes.data)) {
        const mappedRsvps = rsvpRes.data.map((row) => ({
          id: String(row.id),
          name: row.guest_name || "",
          status: row.status || "yes",
          guests: Number(row.guest_count ?? 1),
          message: row.message || "",
          submittedAt: row.created_at || new Date().toISOString(),
        }));
        setRsvps(mappedRsvps);
      }

      if (!wishRes.error && Array.isArray(wishRes.data)) {
        const mappedWishes = wishRes.data.map((row) => ({
          id: String(row.id),
          name: row.author_name || "",
          message: row.message || "",
          date: row.created_at
            ? String(row.created_at).split("T")[0]
            : new Date().toISOString().split("T")[0],
        }));
        setWishes(mappedWishes.length > 0 ? mappedWishes : INITIAL_WISHES);
      }

      if (!settingsRes.error && settingsRes.data) {
        setConfig((prev) => mergeConfigWithSettings(prev, settingsRes.data));
      }
    } catch {
      // fallback to local state if offline
    }
  };

  useEffect(() => {
    refreshBackendData();
  }, []);

  // Local fallback persistence
  useEffect(() => {
    try {
      localStorage.setItem("ibrahim_fatima_nikkah_config_v2", JSON.stringify(config));
    } catch {
      // ignore
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem("ibrahim_fatima_nikkah_rsvps_v1", JSON.stringify(rsvps));
    } catch {
      // ignore
    }
  }, [rsvps]);

  useEffect(() => {
    try {
      localStorage.setItem("ibrahim_fatima_nikkah_wishes_v1", JSON.stringify(wishes));
    } catch {
      // ignore
    }
  }, [wishes]);

  useEffect(() => {
    if (!config.privacy.guestPasscodeEnabled) {
      setGuestUnlocked(true);
    }
  }, [config.privacy.guestPasscodeEnabled]);

  useEffect(() => {
    const id = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (doorState !== "open" || studioOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [doorState, studioOpen]);

  useEffect(() => {
    const compute = () => {
      const target = new Date(config.event.isoDate).getTime();
      const diff = target - Date.now();
      if (isNaN(target) || diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0, passed: true });
        return;
      }
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        passed: false,
      });
    };
    compute();
    const interval = setInterval(compute, 1000);
    return () => clearInterval(interval);
  }, [config.event.isoDate]);

  const saveSettingsToBackend = async (nextCfg) => {
    if (!supabase) return;
    const { error } = await supabase.from("settings").upsert(
      {
        id: 1,
        venue_en: nextCfg.venue.nameEn,
        venue_ur: nextCfg.venue.nameUr,
        maps_url: nextCfg.venue.mapsUrl || "",
        passcode_enabled: Boolean(nextCfg.privacy.guestPasscodeEnabled),
        passcode: nextCfg.privacy.guestPasscode || "1448",
      },
      { onConflict: "id" }
    );
    if (error) {
      showToast("Saved locally (check Supabase settings policy)");
    }
  };

  const updateConfig = (updater) => {
    setConfig((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      saveSettingsToBackend(next);
      return next;
    });
  };

  const handleEnterInvitation = () => {
    if (doorState !== "closed") return;
    setDoorState("opening");
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => {
      setDoorState("open");
    }, 1150);
  };

  const handleUnlockGuest = (e) => {
    e.preventDefault();
    if (passcodeInput.trim() === config.privacy.guestPasscode) {
      setGuestUnlocked(true);
      setPasscodeErr(false);
    } else {
      setPasscodeErr(true);
    }
  };

  const togglePlayAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError(false);
    if (audio.paused) {
      try {
        if (audio.readyState === 0) audio.load();
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        setAudioError(true);
        showToast(t.audioError);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = isUrdu
      ? Math.max(0, Math.min(1, 1 - clickX / rect.width))
      : Math.max(0, Math.min(1, clickX / rect.width));
    audio.currentTime = ratio * audio.duration;
  };

  const calLinks = useMemo(() => buildCalendarLinks(config), [config]);

  const resolvedMapsUrl = useMemo(() => {
    if (config.venue.mapsUrl && config.venue.mapsUrl.trim()) {
      return config.venue.mapsUrl.trim();
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      config.venue.addressEn || "Faisalabad, Pakistan"
    )}`;
  }, [config.venue.mapsUrl, config.venue.addressEn]);

  const handleDownloadIcs = () => {
    downloadFile(
      calLinks.icsContent,
      "Nikkah-Muhammad-Ibrahim-Fatima-Noor.ics",
      "text/calendar;charset=utf-8"
    );
    showToast(t.icsDownloaded);
  };

  const handleCopyAddress = async () => {
    const addr = isUrdu
      ? `${config.venue.nameUr}، ${config.venue.addressUr}`
      : `${config.venue.nameEn}, ${config.venue.addressEn}`;
    const ok = await copyText(addr);
    if (ok) showToast(t.addressCopied);
  };

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    if (!rsvpName.trim()) {
      setRsvpFormErr(t.validationName);
      return;
    }
    setRsvpFormErr("");
    const guestCount = rsvpStatus === "no" ? 0 : Number(rsvpGuests);
    const record = {
      id: `r-${Date.now()}`,
      name: rsvpName.trim(),
      status: rsvpStatus,
      guests: guestCount,
      message: rsvpMessage.trim(),
      submittedAt: new Date().toISOString(),
    };

    if (supabase) {
      const { data, error } = await supabase
        .from("rsvps")
        .insert({
          guest_name: record.name,
          status: record.status,
          guest_count: record.guests,
          message: record.message || null,
        })
        .select()
        .single();

      if (error) {
        showToast("Could not save RSVP to database. Saved locally.");
      } else if (data) {
        record.id = String(data.id);
        record.submittedAt = data.created_at || record.submittedAt;
      }
    }

    setRsvps((prev) => [record, ...prev]);
    setRsvpSubmitted(record);
    showToast(t.rsvpSuccessBody);
  };

  const handleWishSubmit = async (e) => {
    e.preventDefault();
    if (!wishName.trim() || !wishText.trim()) {
      setWishErr(t.validationWish);
      return;
    }
    setWishErr("");
    const entry = {
      id: `w-${Date.now()}`,
      name: wishName.trim(),
      message: wishText.trim(),
      date: new Date().toISOString().split("T")[0],
    };

    if (supabase) {
      const { data, error } = await supabase
        .from("wishes")
        .insert({
          author_name: entry.name,
          message: entry.message,
        })
        .select()
        .single();

      if (error) {
        showToast("Could not save dua to database. Added locally.");
      } else if (data) {
        entry.id = String(data.id);
        if (data.created_at) entry.date = String(data.created_at).split("T")[0];
      }
    }

    setWishes((prev) => [entry, ...prev]);
    setWishText("");
    showToast(t.wishPosted);
  };

  const getShareMessage = () => {
    const isWeb = window.location.protocol.startsWith("http");
    const base = isWeb ? `\n${window.location.href.split("?")[0]}` : "";
    return isUrdu
      ? `آپ کو ${config.groom.ur} اور ${config.bride.ur} کے نکاح میں شرکت کی پُرخلوص دعوت دی جاتی ہے — ${config.event.dayUr}، ${config.event.dateUr}، ${config.event.timeUr}، ${config.venue.cityUr}۔${base}`
      : `You are warmly invited to the Nikkah of ${config.groom.en} & ${config.bride.en} — ${config.event.dayEn}, ${config.event.dateEn}, ${config.event.timeEn}, ${config.venue.cityEn}.${base}`;
  };

  const handleNativeShare = async () => {
    const msg = getShareMessage();
    const isWeb = window.location.protocol.startsWith("http");
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Nikkah · ${config.groom.en} & ${config.bride.en}`,
          text: msg,
          url: isWeb ? window.location.href.split("?")[0] : undefined,
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    const ok = await copyText(msg);
    if (ok) showToast(t.linkCopied);
  };

  const handleWhatsappShare = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(getShareMessage())}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const rsvpStats = useMemo(() => {
    const attending = rsvps.filter((r) => r.status === "yes");
    const maybe = rsvps.filter((r) => r.status === "maybe");
    const declined = rsvps.filter((r) => r.status === "no");
    const headcount = attending.reduce((sum, r) => sum + (Number(r.guests) || 0), 0);
    return {
      total: rsvps.length,
      attending: attending.length,
      maybe: maybe.length,
      declined: declined.length,
      headcount,
    };
  }, [rsvps]);

  const handleExportCsv = () => {
    const headers = ["Name", "Status", "Guests", "Message", "Submitted At"];
    const rows = rsvps.map((r) => [
      `"${(r.name || "").replace(/"/g, '""')}"`,
      r.status,
      r.guests,
      `"${(r.message || "").replace(/"/g, '""')}"`,
      r.submittedAt,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    downloadFile(csv, "nikkah-rsvp-responses.csv", "text/csv;charset=utf-8");
    showToast("CSV exported");
  };

  const personalisedUrl = useMemo(() => {
    const base = window.location.href.split("?")[0];
    return qrGuestName.trim()
      ? `${base}?guest=${encodeURIComponent(qrGuestName.trim())}`
      : base;
  }, [qrGuestName]);

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&color=350C0C&bgcolor=F6F2E6&data=${encodeURIComponent(
    personalisedUrl
  )}`;

  const progressPercent = audioDuration ? (audioCurrent / audioDuration) * 100 : 0;

  return (
    <div
      dir={isUrdu ? "rtl" : "ltr"}
      lang={lang}
      className={`min-h-screen cotton-paper text-[#350C0C] selection:bg-[#C59B76]/25 ${
        isUrdu ? "font-urdu" : "font-body"
      }`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Amiri+Quran&family=Ballet:opsz@16..72&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Instrument+Serif:ital@0;1&family=Noto+Nastaliq+Urdu:wght@400;500;700&display=swap');

        :root {
          --font-disp: 'Instrument Serif', Didot, Georgia, serif;
          --font-body: 'EB Garamond', Georgia, serif;
          --font-script: 'Ballet', 'Snell Roundhand', cursive;
          --font-ar: 'Amiri Quran', 'Amiri', 'Traditional Arabic', serif;
          --font-ur: 'Noto Nastaliq Urdu', serif;
        }

        .font-disp { font-family: var(--font-disp); }
        .font-body { font-family: var(--font-body); }
        .font-script { font-family: var(--font-script); }
        .font-ar {
          font-family: var(--font-ar);
          direction: rtl;
          line-height: 2.35;
        }
        .font-urdu {
          font-family: var(--font-ur);
          line-height: 2.25;
          letter-spacing: 0 !important;
          text-transform: none !important;
        }
        .font-urdu * {
          letter-spacing: 0 !important;
          text-transform: none !important;
        }

        .cotton-paper {
          background-color: #EFEAD8;
          background-image:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.085'/%3E%3C/svg%3E"),
            repeating-linear-gradient(0deg, rgba(74,16,16,0.018) 0px, rgba(74,16,16,0.018) 1px, transparent 1px, transparent 4px);
        }

        .cotton-card {
          background-color: #F6F2E6;
          background-image:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.08'/%3E%3C/svg%3E"),
            repeating-linear-gradient(0deg, rgba(74,16,16,0.016) 0px, rgba(74,16,16,0.016) 1px, transparent 1px, transparent 4px),
            linear-gradient(180deg, rgba(255,253,247,0.55) 0%, rgba(230,223,202,0.4) 100%);
        }

        .wine-velvet {
          background-color: #4A1010;
          background-image:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.92' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.065'/%3E%3C/svg%3E"),
            radial-gradient(circle at 50% 0%, #5B1514 0%, #4A1010 58%, #320909 100%);
        }

        .door-velvet-l {
          background-color: #4A1010;
          background-image:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.92' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.065'/%3E%3C/svg%3E"),
            radial-gradient(circle at 100% 34%, #5B1514 0%, #4A1010 54%, #320909 100%);
        }

        .door-velvet-r {
          background-color: #4A1010;
          background-image:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.92' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.065'/%3E%3C/svg%3E"),
            radial-gradient(circle at 0% 34%, #5B1514 0%, #4A1010 54%, #320909 100%);
        }

        .lbl-en {
          font-family: var(--font-body);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.26em;
          text-indent: 0.26em;
          text-transform: uppercase;
        }
        .lbl-ur {
          font-family: var(--font-ur);
          font-size: 13.5px;
          font-weight: 500;
          line-height: 2.1;
          letter-spacing: 0;
          text-indent: 0;
          text-transform: none;
        }

        .door-panel {
          transition: transform 1.15s cubic-bezier(0.72, 0, 0.22, 1);
          will-change: transform;
        }
        .door-left-open { transform: translateX(-102%); }
        .door-right-open { transform: translateX(102%); }

        @keyframes driftMote {
          0% { transform: translate3d(0, 0, 0); opacity: 0; }
          18% { opacity: var(--op, 0.28); }
          82% { opacity: var(--op, 0.24); }
          100% { transform: translate3d(var(--dx, 14px), -105vh, 0); opacity: 0; }
        }
        .gold-mote {
          position: absolute;
          bottom: -12px;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(242,216,184,0.92) 0%, rgba(197,155,118,0) 70%);
          opacity: 0;
          animation: driftMote var(--d, 15s) linear infinite;
          animation-delay: var(--dl, 0s);
        }

        @keyframes waxSheenSweep {
          0%, 64% { transform: translateX(-110px); }
          84%, 100% { transform: translateX(110px); }
        }
        .wax-sheen {
          animation: waxSheenSweep 6s ease-in-out infinite;
        }

        @keyframes cardSheenSweep {
          0%, 68% { transform: translateX(-100%); }
          92%, 100% { transform: translateX(100%); }
        }
        .wine-card-sheen {
          animation: cardSheenSweep 9s ease-in-out infinite;
        }

        .tabular-serif {
          font-variant-numeric: tabular-nums;
        }

        @media (prefers-reduced-motion: reduce) {
          .gold-mote, .wax-sheen, .wine-card-sheen { animation: none !important; }
        }
      `}</style>

      <audio
        ref={audioRef}
        preload="metadata"
        playsInline
        onTimeUpdate={(e) => setAudioCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration)}
        onEnded={() => {
          setIsPlaying(false);
          setAudioCurrent(0);
        }}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      >
        {config.audio.sources.map((src) => (
          <source key={src} src={src} type="audio/mpeg" />
        ))}
      </audio>

      {/* 0. LOADING CURTAIN */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center wine-velvet text-[#F2EDE0] transition-opacity duration-500 ${
          isLoading ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!isLoading}
      >
        <ArchStarCrest className="w-10 h-5 text-[#C59B76]" />
        <p className={`mt-4 text-[#F2EDE0]/75 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
          {t.loading}
        </p>
      </div>

      {/* 1. OPENING SCREEN */}
      {doorState !== "open" && (
        <div
          className={`fixed inset-0 z-40 flex items-center justify-center overflow-y-auto ${
            doorState === "opening" ? "pointer-events-none" : ""
          }`}
        >
          <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <div
              className={`door-panel door-velvet-l absolute top-0 bottom-0 left-0 w-[50.4%] border-r border-[#C59B76]/25 shadow-[inset_-18px_0_36px_rgba(50,9,9,0.45)] ${
                doorState === "opening" ? "door-left-open" : ""
              }`}
            />
            <div
              className={`door-panel door-velvet-r absolute top-0 bottom-0 right-0 w-[50.4%] border-l border-[#C59B76]/25 shadow-[inset_18px_0_36px_rgba(50,9,9,0.45)] ${
                doorState === "opening" ? "door-right-open" : ""
              }`}
            />
          </div>

          <div
            className={`fixed inset-0 pointer-events-none overflow-hidden transition-opacity duration-500 ${
              doorState === "opening" ? "opacity-0" : "opacity-100"
            }`}
            aria-hidden="true"
          >
            {GOLD_MOTES.map((m, idx) => (
              <i
                key={idx}
                className="gold-mote"
                style={{
                  left: `${m.x}%`,
                  width: `${m.s}px`,
                  height: `${m.s}px`,
                  "--d": `${m.d}s`,
                  "--dl": `${m.dl}s`,
                  "--dx": `${m.dx}px`,
                  "--op": m.op,
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setLang(isUrdu ? "en" : "ur")}
            className={`fixed top-5 end-5 z-50 border-b border-[rgba(226,188,162,0.35)] pb-1 text-[#F2EDE0]/80 hover:text-[#F2EDE0] hover:border-[#C59B76] transition-colors cursor-pointer ${
              doorState === "opening" ? "opacity-0" : "opacity-100"
            } ${isUrdu ? "font-body text-xs tracking-[0.2em] uppercase" : "font-urdu text-sm"}`}
          >
            {isUrdu ? "English" : "اردو"}
          </button>

          <div
            className="pointer-events-none fixed top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(500px,90vw)] h-[min(600px,76vh)] blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(197,155,118,0.22) 0%, rgba(197,155,118,0.06) 45%, transparent 72%)",
            }}
            aria-hidden="true"
          />

          <div
            className={`relative z-10 w-full max-w-[420px] mx-4 my-10 px-6 sm:px-10 pt-14 pb-10 text-center text-[#F2EDE0] border border-[rgba(226,188,162,0.32)] border-t-[rgba(242,220,196,0.55)] rounded-t-[205px] rounded-b-[1px] shadow-[0_28px_64px_rgba(50,9,9,0.55),inset_0_1px_0_rgba(255,238,220,0.2),inset_0_0_0_7px_rgba(197,155,118,0.14)] transition-all duration-500 ${
              doorState === "opening" ? "opacity-0 scale-95" : "opacity-100 scale-100"
            }`}
            style={{
              background:
                "linear-gradient(180deg, rgba(91,21,20,0.58) 0%, rgba(50,9,9,0.48) 100%)",
            }}
          >
            <div className="flex justify-center mb-3">
              <ArchStarCrest />
            </div>

            <p lang="ar" className="font-ar text-xl sm:text-2xl text-[#F2EDE0]/95 max-w-[86%] mx-auto">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <span className="block w-10 h-px bg-[#C59B76]/55 mx-auto my-3.5" />

            {!isUrdu && (
              <div className="font-script text-5xl sm:text-6xl leading-none text-[#F2EDE0] -mb-3 relative z-10">
                {t.cvA}
              </div>
            )}
            <h1
              className={
                isUrdu
                  ? "font-urdu text-5xl sm:text-6xl font-bold text-[#F2EDE0] my-1"
                  : "font-disp text-6xl sm:text-[96px] leading-[0.92] uppercase tracking-[-0.01em] text-[#F2EDE0]"
              }
            >
              {t.cvB}
            </h1>

            <div className="my-5 space-y-1">
              <p
                className={
                  isUrdu
                    ? "font-urdu text-xl text-[#F2EDE0]"
                    : "font-disp italic text-2xl sm:text-[26px] text-[#F2EDE0]"
                }
              >
                {isUrdu ? config.groom.ur : config.groom.en}
              </p>
              <p
                className={
                  isUrdu
                    ? "font-ar text-2xl text-[#C59B76] leading-none"
                    : "font-script text-4xl text-[#C59B76] leading-none"
                }
              >
                {t.amp}
              </p>
              <p
                className={
                  isUrdu
                    ? "font-urdu text-xl text-[#F2EDE0]"
                    : "font-disp italic text-2xl sm:text-[26px] text-[#F2EDE0]"
                }
              >
                {isUrdu ? config.bride.ur : config.bride.en}
              </p>
            </div>

            {urlParams.guest && (
              <div className="mb-5 py-2 px-4 border-y border-[rgba(226,188,162,0.28)]">
                <p
                  className={
                    isUrdu
                      ? "font-urdu text-sm text-[#F2EDE0]/90"
                      : "font-body italic text-base text-[#F2EDE0]/90"
                  }
                >
                  {t.guestHonour(urlParams.guest)}
                </p>
              </div>
            )}

            {!guestUnlocked ? (
              <form onSubmit={handleUnlockGuest} className="mt-4 space-y-3 max-w-[260px] mx-auto">
                <p className="text-xs text-[#F2EDE0]/80 leading-relaxed">{t.passcodePrompt}</p>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={passcodeInput}
                    onChange={(e) => {
                      setPasscodeInput(e.target.value);
                      setPasscodeErr(false);
                    }}
                    placeholder={t.passcodePlaceholder}
                    className="w-full bg-[#320909]/60 border border-[rgba(226,188,162,0.42)] px-3 py-2 text-sm text-[#F2EDE0] placeholder:text-[#F2EDE0]/45 focus:outline-none focus:border-[#C59B76]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 border border-[#F2EDE0] bg-[#F2EDE0] text-[#4A1010] text-xs uppercase tracking-[0.18em] hover:bg-transparent hover:text-[#F2EDE0] transition-colors cursor-pointer"
                  >
                    {t.passcodeSubmit}
                  </button>
                </div>
                {passcodeErr && <p className="text-xs text-[#E8B4A6]">{t.passcodeError}</p>}
              </form>
            ) : (
              <button
                type="button"
                onClick={handleEnterInvitation}
                aria-label={t.open}
                className="group inline-flex flex-col items-center gap-2.5 mt-1 cursor-pointer focus:outline-none"
              >
                <span className="w-[84px] h-[84px] block drop-shadow-[0_12px_18px_rgba(50,9,9,0.65)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-active:translate-y-0.5 group-active:scale-95">
                  <MeltedWaxSeal />
                </span>
                <span className={`text-[#C59B76] ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
                  {t.open}
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* 2. STICKY TOP BAR */}
      <header
        className={`fixed top-0 inset-x-0 z-30 border-b border-[rgba(226,188,162,0.28)] bg-[#4A1010]/95 backdrop-blur-md text-[#F2EDE0] transition-all duration-500 ${
          doorState === "open"
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={togglePlayAudio}
            aria-pressed={isPlaying}
            className="inline-flex items-center gap-2 text-[#F2EDE0] hover:text-[#C59B76] transition-colors cursor-pointer py-2"
          >
            <span className="inline-flex items-center justify-center w-3.5 h-3.5 text-current">
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </span>
            <span className={isUrdu ? "font-urdu text-sm" : "lbl-en"}>{t.aud}</span>
          </button>

          <button
            type="button"
            onClick={() => setLang(isUrdu ? "en" : "ur")}
            className={`text-[#F2EDE0] hover:text-[#C59B76] transition-colors cursor-pointer py-2 ${
              isUrdu ? "font-body text-xs tracking-[0.2em] uppercase" : "font-urdu text-sm"
            }`}
          >
            {isUrdu ? "English" : "اردو"}
          </button>
        </div>
      </header>

      <main className="pt-14">
{/* 4. MAIN INVITATION */}
        <section id="invitation" className="py-14 sm:py-20 px-4 sm:px-8">
          <div className="max-w-[560px] mx-auto">
            <div className="relative cotton-card border border-[rgba(74,16,16,0.22)] border-t-[rgba(255,253,246,0.92)] rounded-t-[200px] sm:rounded-t-[240px] rounded-b-[1px] px-6 sm:px-12 pt-16 sm:pt-20 pb-12 sm:pb-14 text-center shadow-[0_24px_52px_rgba(53,12,12,0.12),0_6px_14px_rgba(53,12,12,0.07),inset_0_0_42px_rgba(135,98,64,0.09),inset_0_1px_0_rgba(255,255,255,0.85)]">
              <div
                className="pointer-events-none absolute inset-2 border border-[rgba(74,16,16,0.14)] rounded-t-[192px] sm:rounded-t-[232px] rounded-b-[1px]"
                aria-hidden="true"
              />

              <div className="flex justify-center mb-4">
                <ArchStarCrest />
              </div>

              <p
                lang="ar"
                className="font-ar text-[18px] sm:text-2xl text-[#4A1010] max-w-[84%] mx-auto mb-4"
              >
                الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ
              </p>

              {urlParams.guest && (
                <div className="mb-5 inline-block border-y border-[#C59B76]/55 py-1.5 px-5">
                  <p
                    className={
                      isUrdu
                        ? "font-urdu text-sm text-[#4A1010]"
                        : "font-body italic text-base text-[#4A1010]"
                    }
                  >
                    {t.guestHonour(urlParams.guest)}
                  </p>
                </div>
              )}

              <p className={`text-[#6F4E49] max-w-[40ch] mx-auto ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
                {t.intro}
              </p>

              <div className="my-7 space-y-2">
                <div className="flex flex-col items-center">
                  <h2
                    className={
                      isUrdu
                        ? "font-urdu text-4xl sm:text-5xl font-bold text-[#350C0C]"
                        : "font-disp text-[34px] sm:text-[52px] leading-[1.06] tracking-[-0.01em] text-[#350C0C] sm:whitespace-nowrap"
                    }
                  >
                    {isUrdu ? config.groom.ur : config.groom.en}
                  </h2>
                  <p
                    className={
                      isUrdu
                        ? "font-body text-xs tracking-[0.2em] uppercase text-[#6F4E49] mt-1"
                        : "font-urdu text-lg sm:text-xl text-[#6F4E49] mt-0.5"
                    }
                  >
                    {isUrdu ? config.groom.en : config.groom.ur}
                  </p>
                </div>

                <div
                  className={
                    isUrdu
                      ? "font-ar text-3xl text-[#4A1010] py-1 leading-none"
                      : "font-script text-4xl sm:text-5xl text-[#4A1010] py-1 leading-none"
                  }
                >
                  {t.amp}
                </div>

                <div className="flex flex-col items-center">
                  <h2
                    className={
                      isUrdu
                        ? "font-urdu text-4xl sm:text-5xl font-bold text-[#350C0C]"
                        : "font-disp text-[34px] sm:text-[52px] leading-[1.06] tracking-[-0.01em] text-[#350C0C] sm:whitespace-nowrap"
                    }
                  >
                    {isUrdu ? config.bride.ur : config.bride.en}
                  </h2>
                  <p
                    className={
                      isUrdu
                        ? "font-body text-xs tracking-[0.2em] uppercase text-[#6F4E49] mt-1"
                        : "font-urdu text-lg sm:text-xl text-[#6F4E49] mt-0.5"
                    }
                  >
                    {isUrdu ? config.bride.en : config.bride.ur}
                  </p>
                </div>
              </div>

              <p
                className={
                  isUrdu
                    ? "font-urdu text-xl font-bold text-[#4A1010] mb-2"
                    : "font-disp italic text-2xl text-[#4A1010] mb-2"
                }
              >
                {t.occ}
              </p>

              <p
                className={`max-w-[32ch] mx-auto text-[#6F4E49] ${
                  isUrdu
                    ? "font-urdu text-base"
                    : "font-body italic text-lg sm:text-[19px] leading-relaxed"
                }`}
              >
                {t.gather}
              </p>
            </div>
          </div>
        </section>
   {/* 5. EVENT DETAILS & COUNTDOWN */}
        <section id="details" className="wine-velvet text-[#F2EDE0] py-16 sm:py-22 px-4 sm:px-8">
          <div className="max-w-[580px] mx-auto">
            <div
              className="relative overflow-hidden border border-[rgba(226,188,162,0.3)] border-t-[rgba(242,220,196,0.5)] px-5 sm:px-10 py-10 sm:py-14 text-center shadow-[0_24px_52px_rgba(50,9,9,0.55),inset_0_1px_0_rgba(255,238,220,0.18)]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(91,21,20,0.52) 0%, rgba(50,9,9,0.42) 100%)",
              }}
            >
              <div
                className="pointer-events-none absolute inset-2 border border-[rgba(197,155,118,0.18)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -inset-1/2 wine-card-sheen"
                style={{
                  background:
                    "linear-gradient(115deg, transparent 42%, rgba(242,220,196,0.05) 50%, transparent 58%)",
                }}
                aria-hidden="true"
              />

              <p className={`text-[#C59B76] ${isUrdu ? "lbl-ur" : "lbl-en"}`}>{t.l1sub}</p>
              <h2
                className={
                  isUrdu
                    ? "font-urdu text-3xl sm:text-4xl font-bold text-[#F2EDE0] mt-2 mb-8"
                    : "font-disp italic text-4xl sm:text-[44px] leading-tight text-[#F2EDE0] mt-1 mb-8"
                }
              >
                {t.l1}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-b border-[rgba(226,188,162,0.28)]">
                <div className="py-5 px-3 border-b sm:border-e border-[rgba(226,188,162,0.28)]">
                  <p className={`text-[#C59B76] mb-1.5 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
                    {t.dateL}
                  </p>
                  <p
                    className={
                      isUrdu
                        ? "font-urdu text-lg text-[#F2EDE0]"
                        : "font-disp italic text-2xl text-[#F2EDE0]"
                    }
                  >
                    {isUrdu
                      ? `${config.event.dayUr}، ${config.event.dateUr}`
                      : `${config.event.dayEn}, ${config.event.dateEn}`}
                  </p>
                </div>

                <div className="py-5 px-3 border-b border-[rgba(226,188,162,0.28)]">
                  <p className={`text-[#C59B76] mb-1.5 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
                    {t.hijriL}
                  </p>
                  <p
                    className={
                      isUrdu
                        ? "font-urdu text-lg text-[#F2EDE0]"
                        : "font-disp italic text-2xl text-[#F2EDE0]"
                    }
                  >
                    {isUrdu ? config.event.hijriUr : config.event.hijriEn}
                  </p>
                </div>

                <div className="py-5 px-3 border-b sm:border-b-0 sm:border-e border-[rgba(226,188,162,0.28)]">
                  <p className={`text-[#C59B76] mb-1.5 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
                    {t.timeL}
                  </p>
                  <p
                    className={
                      isUrdu
                        ? "font-urdu text-lg text-[#F2EDE0]"
                        : "font-disp italic text-2xl text-[#F2EDE0]"
                    }
                  >
                    {isUrdu ? config.event.timeUr : config.event.timeEn}
                  </p>
                </div>

                <div className="py-5 px-3">
                  <p className={`text-[#C59B76] mb-1.5 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
                    {t.dressL}
                  </p>
                  <p
                    className={
                      isUrdu
                        ? "font-urdu text-base text-[#F2EDE0]"
                        : "font-body italic text-lg text-[#F2EDE0]"
                    }
                  >
                    {isUrdu ? config.dressCode.ur : config.dressCode.en}
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <p className={`text-[#C59B76] mb-5 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
                  {t.countdownEyebrow}
                </p>

                {countdown.passed ? (
                  <p
                    className={
                      isUrdu
                        ? "font-urdu text-base text-[#F2EDE0]/90"
                        : "font-body italic text-lg text-[#F2EDE0]/90"
                    }
                  >
                    {t.eventPassed}
                  </p>
                ) : (
                  <div className="grid grid-cols-4 max-w-sm mx-auto divide-x rtl:divide-x-reverse divide-[rgba(226,188,162,0.28)]">
                    {[
                      { val: countdown.days, label: t.days, pad: false },
                      { val: countdown.hours, label: t.hours, pad: true },
                      { val: countdown.minutes, label: t.minutes, pad: true },
                      { val: countdown.seconds, label: t.seconds, pad: true },
                    ].map((unit) => (
                      <div key={unit.label} className="px-2 py-1">
                        <div className="font-disp tabular-serif text-3xl sm:text-5xl leading-none text-[#F2EDE0]">
                          {formatNum(unit.val, lang, unit.pad)}
                        </div>
                        <div
                          className={`mt-2 text-[#F2EDE0]/75 ${
                            isUrdu ? "font-urdu text-xs" : "lbl-en text-[10px]"
                          }`}
                        >
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>


        {/* 3. QURANIC RECITATION SECTION */}
        <section id="quran" className="py-14 sm:py-20 px-5 sm:px-8 border-b border-[rgba(74,16,16,0.16)]">
          <div className="max-w-[600px] mx-auto text-center">
            <div className="flex justify-center mb-3">
              <DiamondOrnament />
            </div>

            <p className={`text-[#6F4E49] mb-5 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>{t.l2}</p>

            <p lang="ar" className="font-ar text-2xl sm:text-[29px] text-[#350C0C] mb-3">
              وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا
              وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ
              يَتَفَكَّرُونَ
            </p>

            <p className={`text-[#6F4E49] mb-4 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>{t.ref}</p>

            <p
              className={`max-w-[42ch] mx-auto text-[#6F4E49] ${
                isUrdu
                  ? "font-urdu text-base sm:text-lg"
                  : "font-body italic text-lg sm:text-[20px] leading-relaxed"
              }`}
            >
              {t.verseTr}
            </p>

            <div className="mt-8 max-w-[400px] mx-auto cotton-card border border-[rgba(74,16,16,0.22)] shadow-[0_12px_26px_rgba(53,12,12,0.09),inset_0_1px_0_rgba(255,255,255,0.8)] px-3.5 py-3">
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={togglePlayAudio}
                  aria-label={isPlaying ? "Pause recitation" : "Play recitation"}
                  className="w-10 h-10 flex-none rounded-full bg-[#4A1010] text-[#F2EDE0] border border-[#4A1010] shadow-[0_4px_10px_rgba(53,12,12,0.24)] flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {isPlaying ? (
                    <PauseIcon className="w-3.5 h-3.5" />
                  ) : (
                    <PlayIcon className="w-3.5 h-3.5 ms-0.5" />
                  )}
                </button>

                <div className="flex-1 min-w-0 text-start">
                  <div
                    role="slider"
                    aria-label="Audio progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progressPercent)}
                    tabIndex={0}
                    onClick={handleSeek}
                    className="h-4 flex items-center cursor-pointer"
                  >
                    <div className="w-full h-[1.5px] bg-[rgba(74,16,16,0.2)] overflow-hidden">
                      <div
                        className="h-full bg-[#4A1010] transition-all duration-150"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <span
                      className={`truncate text-[#6F4E49] ${
                        isUrdu ? "font-urdu text-xs" : "font-body text-[10.5px] uppercase tracking-[0.14em]"
                      }`}
                    >
                      {isUrdu ? config.audio.labelUr : config.audio.labelEn}
                    </span>
                    <span className="text-[11px] text-[#6F4E49] tabular-serif flex-none">
                      {formatAudioTime(audioCurrent, lang)} / {formatAudioTime(audioDuration, lang)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  className="p-1.5 text-[#6F4E49] hover:text-[#4A1010] transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
              {audioError && (
                <p className="mt-2 text-xs text-[#4A1010] text-center">{t.audioError}</p>
              )}
            </div>
          </div>
        </section>

       

     
        {/* 6. VENUE & CALENDAR */}
        <section id="venue" className="py-16 sm:py-20 px-5 sm:px-8 border-b border-[rgba(74,16,16,0.16)]">
          <div className="max-w-[580px] mx-auto text-center">
            <p className={`text-[#6F4E49] mb-2 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
              {t.venueEyebrow}
            </p>
            <h2
              className={
                isUrdu
                  ? "font-urdu text-3xl sm:text-4xl font-bold text-[#350C0C] mb-6"
                  : "font-disp italic text-4xl sm:text-5xl text-[#350C0C] mb-6"
              }
            >
              {t.venueHeading}
            </h2>

            <div className="cotton-card border border-[rgba(74,16,16,0.2)] px-6 sm:px-10 py-8 shadow-[0_14px_34px_rgba(53,12,12,0.08)]">
              <h3
                className={
                  isUrdu
                    ? "font-urdu text-2xl sm:text-3xl font-bold text-[#350C0C]"
                    : "font-disp text-3xl sm:text-4xl uppercase tracking-[0.04em] text-[#350C0C]"
                }
              >
                {isUrdu ? config.venue.cityUr : config.venue.cityEn}
              </h3>

              <p
                className={`mt-2 text-[#4A1010] ${
                  isUrdu ? "font-urdu text-lg" : "font-body italic text-xl"
                }`}
              >
                {isUrdu ? config.venue.nameUr : config.venue.nameEn}
              </p>

              <p
                className={`mt-1 text-[#6F4E49] ${
                  isUrdu ? "font-urdu text-sm" : "font-body text-base"
                }`}
              >
                {isUrdu ? config.venue.addressUr : config.venue.addressEn}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={resolvedMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-6 py-3 bg-[#4A1010] text-[#F2EDE0] border border-[#4A1010] hover:bg-transparent hover:text-[#4A1010] transition-colors ${
                    isUrdu ? "font-urdu text-sm" : "lbl-en"
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t.getDirections}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className={`inline-flex items-center gap-2 px-6 py-3 bg-transparent text-[#4A1010] border border-[rgba(74,16,16,0.38)] hover:border-[#4A1010] transition-colors cursor-pointer ${
                    isUrdu ? "font-urdu text-sm" : "lbl-en"
                  }`}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{t.copyAddress}</span>
                </button>
              </div>

              <div className="mt-8 pt-7 border-t border-[rgba(74,16,16,0.16)]">
                <p className={`text-[#6F4E49] mb-4 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
                  {t.calendarHeading}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
                  <a
                    href={calLinks.google}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 border-b border-[rgba(74,16,16,0.35)] pb-1 text-[#4A1010] hover:opacity-75 transition-opacity ${
                      isUrdu ? "font-urdu text-sm" : "lbl-en"
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{t.calGoogle}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleDownloadIcs}
                    className={`inline-flex items-center gap-1.5 border-b border-[rgba(74,16,16,0.35)] pb-1 text-[#4A1010] hover:opacity-75 transition-opacity cursor-pointer ${
                      isUrdu ? "font-urdu text-sm" : "lbl-en"
                    }`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.calApple}</span>
                  </button>

                  <a
                    href={calLinks.outlook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 border-b border-[rgba(74,16,16,0.35)] pb-1 text-[#4A1010] hover:opacity-75 transition-opacity ${
                      isUrdu ? "font-urdu text-sm" : "lbl-en"
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{t.calOutlook}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

       {/* 7. RSVP SECTION */}
        <section
          id="rsvp"
          className="wine-velvet text-[#F2EDE0] py-16 sm:py-22 px-4 sm:px-8 border-b border-[rgba(226,188,162,0.22)]"
        >
          <div className="max-w-[520px] mx-auto text-center">
            <p className={`text-[#C59B76] mb-2 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
              {t.rsvpEyebrow}
            </p>
            <h2
              className={
                isUrdu
                  ? "font-urdu text-3xl sm:text-4xl font-bold text-[#F2EDE0] mb-3"
                  : "font-disp italic text-4xl sm:text-5xl text-[#F2EDE0] mb-3"
              }
            >
              {t.rsvpHeading}
            </h2>
            <p
              className={`max-w-md mx-auto text-[#F2EDE0]/80 mb-8 ${
                isUrdu ? "font-urdu text-sm sm:text-base" : "font-body italic text-lg"
              }`}
            >
              {t.rsvpSubtitle}
            </p>

            {rsvpSubmitted ? (
              <div
                className="border border-[rgba(226,188,162,0.3)] border-t-[rgba(242,220,196,0.5)] p-8 space-y-3 shadow-[0_24px_52px_rgba(50,9,9,0.55),inset_0_1px_0_rgba(255,238,220,0.18)]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(91,21,20,0.52) 0%, rgba(50,9,9,0.42) 100%)",
                }}
              >
                <div className="flex justify-center text-[#C59B76]">
                  <Check className="w-6 h-6" />
                </div>
                <h3
                  className={
                    isUrdu
                      ? "font-urdu text-2xl font-bold text-[#F2EDE0]"
                      : "font-disp text-3xl text-[#F2EDE0]"
                  }
                >
                  {t.rsvpSuccessTitle}
                </h3>
                <p className={isUrdu ? "font-urdu text-sm text-[#F2EDE0]/80" : "text-[#F2EDE0]/80"}>
                  {t.rsvpSuccessBody}
                </p>
                <div className="pt-3 border-t border-[rgba(226,188,162,0.24)] text-sm text-[#F2EDE0]">
                  <p className="font-medium">{rsvpSubmitted.name}</p>
                  <p className="text-[#C59B76]">
                    {rsvpSubmitted.status === "yes"
                      ? `${t.statusYes} (${formatNum(rsvpSubmitted.guests, lang)})`
                      : rsvpSubmitted.status === "maybe"
                      ? t.statusMaybe
                      : t.statusNo}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setRsvpSubmitted(null)}
                  className={`mt-3 inline-block border-b border-[#C59B76]/60 pb-0.5 text-[#C59B76] hover:text-[#F2EDE0] transition-colors cursor-pointer ${
                    isUrdu ? "font-urdu text-xs" : "lbl-en text-[10px]"
                  }`}
                >
                  {t.editResponse}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleRsvpSubmit}
                className="border border-[rgba(226,188,162,0.3)] border-t-[rgba(242,220,196,0.5)] p-6 sm:p-8 text-start space-y-5 shadow-[0_24px_52px_rgba(50,9,9,0.55),inset_0_1px_0_rgba(255,238,220,0.18)]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(91,21,20,0.52) 0%, rgba(50,9,9,0.42) 100%)",
                }}
              >
                <div className="grid grid-cols-1 gap-2.5">
                  {[
                    { value: "yes", label: t.statusYes },
                    { value: "maybe", label: t.statusMaybe },
                    { value: "no", label: t.statusNo },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setRsvpStatus(opt.value)}
                      className={`w-full px-4 py-3 border text-start flex items-center justify-between transition-colors cursor-pointer ${
                        rsvpStatus === opt.value
                          ? "border-[#F2EDE0] bg-[#F2EDE0] text-[#4A1010]"
                          : "border-[rgba(226,188,162,0.32)] bg-[#320909]/40 text-[#F2EDE0] hover:border-[#C59B76]"
                      }`}
                    >
                      <span className={isUrdu ? "font-urdu text-sm" : "font-body text-base"}>
                        {opt.label}
                      </span>
                      <span
                        className={`w-2 h-2 rotate-45 border ${
                          rsvpStatus === opt.value
                            ? "border-[#4A1010] bg-[#4A1010]"
                            : "border-[rgba(226,188,162,0.45)]"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div>
                  <label
                    htmlFor="rsvp-name"
                    className={`block text-[#C59B76] mb-1.5 ${isUrdu ? "lbl-ur" : "lbl-en"}`}
                  >
                    {t.fieldName}
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={rsvpName}
                    onChange={(e) => {
                      setRsvpName(e.target.value);
                      setRsvpFormErr("");
                    }}
                    placeholder={t.fieldNamePlaceholder}
                    className="w-full bg-[#320909]/60 border border-[rgba(226,188,162,0.35)] px-3.5 py-2.5 text-[#F2EDE0] placeholder:text-[#F2EDE0]/45 focus:outline-none focus:border-[#C59B76]"
                  />
                </div>

                {rsvpStatus !== "no" && (
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className={`block text-[#C59B76] mb-1.5 ${isUrdu ? "lbl-ur" : "lbl-en"}`}
                    >
                      {t.fieldGuests}
                    </label>
                    <div className="relative">
                      <select
                        id="rsvp-guests"
                        value={rsvpGuests}
                        onChange={(e) => setRsvpGuests(Number(e.target.value))}
                        className="w-full appearance-none bg-[#320909]/60 border border-[rgba(226,188,162,0.35)] px-3.5 py-2.5 text-[#F2EDE0] focus:outline-none focus:border-[#C59B76]"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                          <option key={n} value={n} className="bg-[#4A1010] text-[#F2EDE0]">
                            {formatNum(n, lang)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#C59B76] pointer-events-none absolute top-1/2 -translate-y-1/2 end-3" />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="rsvp-msg"
                    className={`block text-[#C59B76] mb-1.5 ${isUrdu ? "lbl-ur" : "lbl-en"}`}
                  >
                    {t.fieldMessage}
                  </label>
                  <textarea
                    id="rsvp-msg"
                    rows={3}
                    value={rsvpMessage}
                    onChange={(e) => setRsvpMessage(e.target.value)}
                    placeholder={t.fieldMessagePlaceholder}
                    className="w-full bg-[#320909]/60 border border-[rgba(226,188,162,0.35)] px-3.5 py-2.5 text-[#F2EDE0] placeholder:text-[#F2EDE0]/45 focus:outline-none focus:border-[#C59B76] resize-none"
                  />
                </div>

                {rsvpFormErr && <p className="text-xs text-[#E8B4A6]">{rsvpFormErr}</p>}

                <button
                  type="submit"
                  className={`w-full py-3.5 bg-[#F2EDE0] text-[#4A1010] border border-[#F2EDE0] hover:bg-transparent hover:text-[#F2EDE0] transition-colors cursor-pointer ${
                    isUrdu ? "font-urdu text-sm" : "lbl-en"
                  }`}
                >
                  {t.submitRsvp}
                </button>
              </form>
            )}
          </div>
        </section>

        {/* 8. DUAS & WISHES WALL */}
        <section id="wishes" className="py-16 sm:py-20 px-5 sm:px-8">
          <div className="max-w-[560px] mx-auto text-center">
            <p className={`text-[#6F4E49] mb-2 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>
              {t.wishesEyebrow}
            </p>
            <h2
              className={
                isUrdu
                  ? "font-urdu text-3xl sm:text-4xl font-bold text-[#350C0C] mb-3"
                  : "font-disp italic text-4xl sm:text-5xl text-[#350C0C] mb-3"
              }
            >
              {t.wishesHeading}
            </h2>
            <p
              className={`max-w-md mx-auto text-[#6F4E49] mb-8 ${
                isUrdu ? "font-urdu text-sm sm:text-base" : "font-body italic text-lg"
              }`}
            >
              {t.wishesSubtitle}
            </p>

            <form
              onSubmit={handleWishSubmit}
              className="max-w-md mx-auto text-start space-y-3 mb-12"
            >
              <input
                type="text"
                value={wishName}
                onChange={(e) => {
                  setWishName(e.target.value);
                  setWishErr("");
                }}
                placeholder={t.wishNamePlaceholder}
                className="w-full bg-[#F6F2E6] border border-[rgba(74,16,16,0.22)] px-3.5 py-2.5 text-[#350C0C] placeholder:text-[#6F4E49]/55 focus:outline-none focus:border-[#4A1010]"
              />
              <textarea
                rows={3}
                value={wishText}
                onChange={(e) => {
                  setWishText(e.target.value);
                  setWishErr("");
                }}
                placeholder={t.wishTextPlaceholder}
                className="w-full bg-[#F6F2E6] border border-[rgba(74,16,16,0.22)] px-3.5 py-2.5 text-[#350C0C] placeholder:text-[#6F4E49]/55 focus:outline-none focus:border-[#4A1010] resize-none"
              />
              {wishErr && <p className="text-xs text-[#4A1010]">{wishErr}</p>}
              <button
                type="submit"
                className={`inline-flex items-center justify-center gap-2 w-full py-3 border border-[#4A1010] text-[#4A1010] hover:bg-[#4A1010] hover:text-[#F2EDE0] transition-colors cursor-pointer ${
                  isUrdu ? "font-urdu text-sm" : "lbl-en"
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>{t.postWish}</span>
              </button>
            </form>

            <div className="divide-y divide-[rgba(74,16,16,0.16)] border-t border-b border-[rgba(74,16,16,0.16)]">
              {wishes.map((w) => {
                const isEntryUrdu = /[\u0600-\u06FF]/.test(w.message);
                return (
                  <div key={w.id} className="py-6 px-2 text-center">
                    <p
                      dir={isEntryUrdu ? "rtl" : "ltr"}
                      className={`text-[#350C0C] mb-2 ${
                        isEntryUrdu
                          ? "font-urdu text-base"
                          : "font-body italic text-lg leading-relaxed"
                      }`}
                    >
                      “{w.message}”
                    </p>
                    <p
                      className={
                        /[\u0600-\u06FF]/.test(w.name)
                          ? "font-urdu text-xs text-[#6F4E49]"
                          : "lbl-en text-[#6F4E49]"
                      }
                    >
                      — {w.name}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. CLOSING */}
        <footer className="wine-velvet text-[#F2EDE0] pt-16 sm:pt-20 pb-12 px-5 sm:px-8 text-center">
          <div className="max-w-[580px] mx-auto">
            <p className={`text-[#C59B76] mb-4 ${isUrdu ? "lbl-ur" : "lbl-en"}`}>{t.l3}</p>

            <p lang="ar" className="font-ar text-2xl sm:text-[27px] text-[#F2EDE0] mb-4">
              بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
            </p>

            <p
              className={`max-w-[40ch] mx-auto text-[#F2EDE0]/80 ${
                isUrdu
                  ? "font-urdu text-sm sm:text-base"
                  : "font-body italic text-lg leading-relaxed"
              }`}
            >
              {t.duaTr}
            </p>

            <span className="block w-11 h-px bg-[#C59B76]/55 mx-auto my-7" />

            <p
              className={`text-[#F2EDE0]/80 mb-5 ${
                isUrdu ? "font-urdu text-sm sm:text-base" : "font-body italic text-lg"
              }`}
            >
              {t.closing}
            </p>

            <h2
              className={
                isUrdu
                  ? "font-urdu text-3xl sm:text-4xl font-bold text-[#F2EDE0] mb-8"
                  : "font-disp text-4xl sm:text-5xl text-[#F2EDE0] mb-8"
              }
            >
              {t.endFirst}{" "}
              <span
                className={
                  isUrdu
                    ? "font-ar text-[#C59B76] mx-1"
                    : "font-script text-[#C59B76] text-[1.1em] mx-1"
                }
              >
                {t.amp}
              </span>{" "}
              {t.endSecond}
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
              <button
                type="button"
                onClick={handleWhatsappShare}
                className={`inline-flex items-center gap-2 px-6 py-3 bg-[#F2EDE0] text-[#4A1010] border border-[#F2EDE0] hover:bg-transparent hover:text-[#F2EDE0] transition-colors cursor-pointer ${
                  isUrdu ? "font-urdu text-sm" : "lbl-en"
                }`}
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t.shareWhatsapp}</span>
              </button>

              <button
                type="button"
                onClick={handleNativeShare}
                className={`inline-flex items-center gap-2 px-6 py-3 border border-[rgba(197,155,118,0.45)] text-[#F2EDE0] hover:bg-[#F2EDE0] hover:text-[#4A1010] hover:border-[#F2EDE0] transition-colors cursor-pointer ${
                  isUrdu ? "font-urdu text-sm" : "lbl-en"
                }`}
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{t.shareLink}</span>
              </button>
            </div>

            <div className="pt-6 border-t border-[rgba(226,188,162,0.2)] flex items-center justify-center">
              <button
                type="button"
                onClick={() => setStudioOpen(true)}
                className="inline-flex items-center gap-1.5 text-[11px] font-body uppercase tracking-[0.2em] text-[#F2EDE0]/55 hover:text-[#C59B76] transition-colors cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>{t.hostStudio}</span>
              </button>
            </div>
          </div>
        </footer>
      </main>

      {/* 10. HOST STUDIO MODAL */}
      {studioOpen && (
        <div
          dir="ltr"
          className="fixed inset-0 z-50 bg-[#320909]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div className="w-full max-w-2xl max-h-[90vh] bg-[#F6F2E6] text-[#350C0C] border border-[rgba(74,16,16,0.3)] shadow-[0_24px_64px_rgba(50,9,9,0.5)] flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-[rgba(74,16,16,0.16)] flex items-center justify-between bg-[#EFEAD8]">
              <div className="flex items-center gap-2.5">
                <Settings className="w-4 h-4 text-[#4A1010]" />
                <h3 className="font-disp text-2xl text-[#350C0C]">Host Studio</h3>
              </div>
              <button
                type="button"
                onClick={() => setStudioOpen(false)}
                aria-label="Close Host Studio"
                className="p-1.5 text-[#6F4E49] hover:text-[#4A1010] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!studioAuth ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (studioPin.trim() === config.privacy.adminPin) {
                    setStudioAuth(true);
                    setStudioPinErr(false);
                    refreshBackendData();
                  } else {
                    setStudioPinErr(true);
                  }
                }}
                className="p-8 text-center max-w-sm mx-auto space-y-4"
              >
                <Lock className="w-6 h-6 text-[#4A1010] mx-auto" />
                <p className="font-body text-lg text-[#350C0C]">
                  Enter Host PIN to view RSVPs, generate personalised guest links &amp; QR codes, or
                  update venue details.
                </p>
                <p className="text-xs text-[#6F4E49]">Demo PIN: 1448</p>
                <input
                  type="password"
                  value={studioPin}
                  onChange={(e) => {
                    setStudioPin(e.target.value);
                    setStudioPinErr(false);
                  }}
                  placeholder="Enter PIN (1448)"
                  className="w-full border border-[rgba(74,16,16,0.28)] bg-[#EFEAD8]/50 px-3.5 py-2.5 text-center tracking-[0.3em] focus:outline-none focus:border-[#4A1010]"
                />
                {studioPinErr && <p className="text-xs text-[#4A1010]">Incorrect PIN.</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#4A1010] text-[#F2EDE0] lbl-en hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Unlock Studio
                </button>
              </form>
            ) : (
              <>
                <div className="flex border-b border-[rgba(74,16,16,0.16)] bg-[#EFEAD8]/65 px-4 gap-5 overflow-x-auto">
                  {[
                    { id: "rsvps", label: "RSVP Dashboard", icon: Users },
                    { id: "links", label: "Guest Links & QR", icon: QrCode },
                    { id: "editor", label: "Live Event Settings", icon: Edit3 },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setStudioTab(tab.id)}
                        className={`py-3 inline-flex items-center gap-1.5 text-xs font-body uppercase tracking-[0.16em] border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                          studioTab === tab.id
                            ? "border-[#4A1010] text-[#4A1010]"
                            : "border-transparent text-[#6F4E49] hover:text-[#4A1010]"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-5 overflow-y-auto flex-1 space-y-6">
                  {studioTab === "rsvps" && (
                    <div className="space-y-5">
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
                        {[
                          { label: "Total", val: rsvpStats.total },
                          { label: "Attending", val: rsvpStats.attending },
                          { label: "Maybe", val: rsvpStats.maybe },
                          { label: "Declined", val: rsvpStats.declined },
                          { label: "Headcount", val: rsvpStats.headcount },
                        ].map((s) => (
                          <div
                            key={s.label}
                            className="border border-[rgba(74,16,16,0.18)] bg-[#EFEAD8]/55 py-3 px-2"
                          >
                            <div className="font-disp text-2xl text-[#350C0C]">{s.val}</div>
                            <div className="text-[10px] font-body uppercase tracking-[0.18em] text-[#6F4E49]">
                              {s.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs text-[#6F4E49]">
                          {hasSupabaseConfig
                            ? "Synced with Supabase database."
                            : "Local browser mode (add Supabase keys in App.jsx for cloud sync)."}
                        </p>
                        <button
                          type="button"
                          onClick={handleExportCsv}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#4A1010] text-[#F2EDE0] text-[11px] font-body uppercase tracking-[0.16em] hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Export CSV</span>
                        </button>
                      </div>

                      <div className="border border-[rgba(74,16,16,0.18)] overflow-x-auto">
                        {rsvps.length === 0 ? (
                          <p className="p-6 text-center text-sm text-[#6F4E49]">
                            No RSVPs submitted yet.
                          </p>
                        ) : (
                          <table className="w-full text-left text-sm">
                            <thead className="bg-[#EFEAD8]/80 text-[10px] font-body uppercase tracking-[0.16em] text-[#6F4E49]">
                              <tr>
                                <th className="py-2.5 px-3">Guest</th>
                                <th className="py-2.5 px-3">Status</th>
                                <th className="py-2.5 px-3">Count</th>
                                <th className="py-2.5 px-3">Note</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[rgba(74,16,16,0.12)]">
                              {rsvps.map((r) => (
                                <tr key={r.id}>
                                  <td className="py-2.5 px-3 font-medium">{r.name}</td>
                                  <td className="py-2.5 px-3 capitalize">{r.status}</td>
                                  <td className="py-2.5 px-3">{r.guests}</td>
                                  <td className="py-2.5 px-3 text-[#6F4E49] text-xs max-w-[200px] truncate">
                                    {r.message || "—"}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                      </div>
                    </div>
                  )}

                  {studioTab === "links" && (
                    <div className="space-y-5">
                      <div>
                        <label className="block text-[11px] font-body uppercase tracking-[0.18em] text-[#6F4E49] mb-1.5">
                          Guest or Family Name
                        </label>
                        <input
                          type="text"
                          value={qrGuestName}
                          onChange={(e) => {
                            setQrGuestName(e.target.value);
                            setQrError(false);
                          }}
                          placeholder="e.g., Mr. & Mrs. Tariq"
                          className="w-full border border-[rgba(74,16,16,0.25)] bg-[#EFEAD8]/45 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A1010]"
                        />
                      </div>

                      <div className="p-3 border border-[rgba(74,16,16,0.18)] bg-[#EFEAD8]/50 text-xs break-all text-[#6F4E49]">
                        {personalisedUrl}
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={async () => {
                            const ok = await copyText(personalisedUrl);
                            if (ok) showToast("Personalised link copied");
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#4A1010] text-[#F2EDE0] text-[11px] font-body uppercase tracking-[0.16em] cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Link</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const msg = `Assalamu Alaikum${
                              qrGuestName.trim() ? ` ${qrGuestName.trim()}` : ""
                            }, you are warmly invited to the Nikkah of ${config.groom.en} & ${
                              config.bride.en
                            } on Friday, 4 December 2026:\n${personalisedUrl}`;
                            window.open(
                              `https://wa.me/?text=${encodeURIComponent(msg)}`,
                              "_blank",
                              "noopener,noreferrer"
                            );
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 border border-[rgba(74,16,16,0.38)] text-[#4A1010] text-[11px] font-body uppercase tracking-[0.16em] hover:border-[#4A1010] cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Send via WhatsApp</span>
                        </button>
                      </div>

                      <div className="pt-4 border-t border-[rgba(74,16,16,0.14)] flex flex-col items-center text-center space-y-3">
                        <p className="text-[11px] font-body uppercase tracking-[0.18em] text-[#6F4E49]">
                          Scannable Invitation QR Code
                        </p>
                        <div className="p-3 border border-[#C59B76] bg-[#F6F2E6]">
                          {!qrError ? (
                            <img
                              src={qrImageUrl}
                              alt="Personalised Invitation QR Code"
                              width={180}
                              height={180}
                              onError={() => setQrError(true)}
                              className="block"
                            />
                          ) : (
                            <div className="w-[180px] h-[180px] flex items-center justify-center text-xs text-[#6F4E49] p-4">
                              QR preview requires an active internet connection.
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {studioTab === "editor" && (
                    <div className="space-y-5">
                      <div className="p-4 border border-[rgba(74,16,16,0.18)] bg-[#EFEAD8]/55 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-sm flex items-center gap-1.5 text-[#350C0C]">
                            {config.privacy.guestPasscodeEnabled ? (
                              <Lock className="w-3.5 h-3.5 text-[#4A1010]" />
                            ) : (
                              <Unlock className="w-3.5 h-3.5 text-[#6F4E49]" />
                            )}
                            Private Guest Passcode Gate
                          </p>
                          <p className="text-xs text-[#6F4E49]">
                            Require a passcode on the cover before guests can open the doors.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            updateConfig((c) => ({
                              ...c,
                              privacy: {
                                ...c.privacy,
                                guestPasscodeEnabled: !c.privacy.guestPasscodeEnabled,
                              },
                            }))
                          }
                          className={`px-4 py-2 text-[11px] font-body uppercase tracking-[0.16em] border cursor-pointer ${
                            config.privacy.guestPasscodeEnabled
                              ? "bg-[#4A1010] text-[#F2EDE0] border-[#4A1010]"
                              : "bg-transparent text-[#4A1010] border-[rgba(74,16,16,0.38)]"
                          }`}
                        >
                          {config.privacy.guestPasscodeEnabled ? "Enabled" : "Disabled"}
                        </button>
                      </div>

                      {config.privacy.guestPasscodeEnabled && (
                        <div>
                          <label className="block text-[11px] font-body uppercase tracking-[0.16em] text-[#6F4E49] mb-1">
                            Guest Passcode
                          </label>
                          <input
                            type="text"
                            value={config.privacy.guestPasscode}
                            onChange={(e) =>
                              updateConfig((c) => ({
                                ...c,
                                privacy: { ...c.privacy, guestPasscode: e.target.value },
                              }))
                            }
                            className="w-full border border-[rgba(74,16,16,0.25)] bg-[#EFEAD8]/45 px-3 py-2 text-sm"
                          />
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-[11px] font-body uppercase tracking-[0.16em] text-[#6F4E49] mb-1">
                            Venue Name (English)
                          </label>
                          <input
                            type="text"
                            value={config.venue.nameEn}
                            onChange={(e) =>
                              updateConfig((c) => ({
                                ...c,
                                venue: { ...c.venue, nameEn: e.target.value },
                              }))
                            }
                            className="w-full border border-[rgba(74,16,16,0.25)] bg-[#EFEAD8]/45 px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-body uppercase tracking-[0.16em] text-[#6F4E49] mb-1">
                            Venue Name (Urdu)
                          </label>
                          <input
                            type="text"
                            dir="rtl"
                            value={config.venue.nameUr}
                            onChange={(e) =>
                              updateConfig((c) => ({
                                ...c,
                                venue: { ...c.venue, nameUr: e.target.value },
                              }))
                            }
                            className="w-full border border-[rgba(74,16,16,0.25)] bg-[#EFEAD8]/45 px-3 py-2 text-sm font-urdu"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-body uppercase tracking-[0.16em] text-[#6F4E49] mb-1">
                            Full Address (English)
                          </label>
                          <input
                            type="text"
                            value={config.venue.addressEn}
                            onChange={(e) =>
                              updateConfig((c) => ({
                                ...c,
                                venue: { ...c.venue, addressEn: e.target.value },
                              }))
                            }
                            className="w-full border border-[rgba(74,16,16,0.25)] bg-[#EFEAD8]/45 px-3 py-2 text-sm"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-body uppercase tracking-[0.16em] text-[#6F4E49] mb-1">
                            Google Maps URL
                          </label>
                          <input
                            type="url"
                            value={config.venue.mapsUrl}
                            onChange={(e) =>
                              updateConfig((c) => ({
                                ...c,
                                venue: { ...c.venue, mapsUrl: e.target.value },
                              }))
                            }
                            placeholder="https://maps.app.goo.gl/..."
                            className="w-full border border-[rgba(74,16,16,0.25)] bg-[#EFEAD8]/45 px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-body uppercase tracking-[0.16em] text-[#6F4E49] mb-1">
                            Dress Code (English)
                          </label>
                          <input
                            type="text"
                            value={config.dressCode.en}
                            onChange={(e) =>
                              updateConfig((c) => ({
                                ...c,
                                dressCode: { ...c.dressCode, en: e.target.value },
                              }))
                            }
                            className="w-full border border-[rgba(74,16,16,0.25)] bg-[#EFEAD8]/45 px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-body uppercase tracking-[0.16em] text-[#6F4E49] mb-1">
                            Dress Code (Urdu)
                          </label>
                          <input
                            type="text"
                            dir="rtl"
                            value={config.dressCode.ur}
                            onChange={(e) =>
                              updateConfig((c) => ({
                                ...c,
                                dressCode: { ...c.dressCode, ur: e.target.value },
                              }))
                            }
                            className="w-full border border-[rgba(74,16,16,0.25)] bg-[#EFEAD8]/45 px-3 py-2 text-sm font-urdu"
                          />
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            updateConfig(DEFAULT_CONFIG);
                            showToast("Restored default details");
                          }}
                          className="inline-flex items-center gap-1.5 text-xs text-[#6F4E49] hover:text-[#4A1010] cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset to Defaults</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* TOAST */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 bg-[#4A1010] text-[#F2EDE0] border border-[#C59B76]/50 shadow-[0_10px_28px_rgba(50,9,9,0.4)] text-sm transition-all duration-300 pointer-events-none ${
          toastMsg ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        {toastMsg}
      </div>
    </div>
  );
}