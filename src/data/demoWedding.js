import { script } from "framer-motion/client";


const createDetails = ({
  backgroundImage,
  theme,
  imageShape,
  envelopeTopImage,
  envelopeBottomImage,
  envelopeBack,
envelopeFront,
  welcomeText,
    cardBackground,
  date,
  dateISO,
  gatheringTime,
  ceremonyTime,
  churchTime,
  venue,
  churchVenue,
  dinnerTime,
  showDressCode = false,
  dressCodeTitle = "",
  dressCodeWomenPalette = [],
dressCodeMenPalette = [],
  dressCodePalette = [],
  dressCodeNote = "",
  dressCodeWomen,
  dressCodeMen,
  mapLink,
  note,
    fixedBackgroundImage,
  foreverSvg,
  editorialImage1,
  editorialImage2,
  editorialImage3,
  showLocationButton = false,
  locationButtonText = "",
  locationButtonLink = "",
  events = [],
  rsvpOptions = {},
  rsvpSignature,
  locationName,
locationAddress,
 ticketNumber,
 introCardImage,
 cloudLeft,
cloudRight,
rsvpImage,
rsvpPhotoTitle,
rsvpPhotoText,
heroText,
rsvpText,
italianVariant,
 namesSvg,
  videoSrc,
  heroSvg,
  introSvg,
  monogramSvg,
  envelopeLeft,
  envelopeRight,
  swanLeft,
  swanRight,
scheduleBackground,
introBabyCircleSvg,
introOrnamentTopSvg,
introOrnamentBottomSvg,
heroScriptText,
heroSubText,
birthdayIntro,
birthdayGalleryCard,
birthdayGalleryRSVP,
birthdayGalleryCountdown,
age,
hideRsvpPhotoBlock = false,
sliderImages = [],
  showCalendarButton = false,
  calendarDurationHours,
 showLanguageSwitcher = false,
 rsvpClosed = false,
defaultLanguage = "sr",
languages = ["sr", "en"],
languageLabels = { sr: "SR", en: "EN" },
translations = {},
}) => ({
  backgroundImage,
  theme,
  imageShape,
  envelopeTopImage,
  envelopeBottomImage,
  envelopeBack,
envelopeFront,
  welcomeText,
    cardBackground,
  date,
  dateISO,
  gatheringTime,
  ceremonyTime,
  churchTime,
  venue,
  churchVenue,
  dinnerTime,
  showDressCode,
  dressCodeTitle,
  dressCodeWomenPalette,
dressCodeMenPalette,
  dressCodePalette,
  dressCodeNote,
  dressCodeWomen,
  dressCodeMen,
  mapLink,
  note,
    fixedBackgroundImage,
  foreverSvg,
  editorialImage1,
  editorialImage2,
  editorialImage3,
  showLocationButton,
  locationButtonText,
  locationButtonLink,
  events,
  rsvpOptions,
  rsvpSignature,
  locationName,
locationAddress,
 ticketNumber,
 introCardImage,
 cloudLeft,
cloudRight,
rsvpImage,
rsvpPhotoTitle,
rsvpPhotoText,
heroText,
rsvpText,
italianVariant,
 namesSvg,
  videoSrc,
  heroSvg,
  introSvg,
  monogramSvg,
  envelopeLeft,
  envelopeRight,
  swanLeft,
  swanRight,
scheduleBackground,
introBabyCircleSvg,
introOrnamentTopSvg,
introOrnamentBottomSvg,
heroScriptText,
heroSubText,
birthdayIntro,
birthdayGalleryCard,
birthdayGalleryRSVP,
birthdayGalleryCountdown,
age,
hideRsvpPhotoBlock,
  sliderImages,
  showCalendarButton,
  calendarDurationHours,
showLanguageSwitcher,
rsvpClosed,
defaultLanguage,
languages,
languageLabels,
translations,
});
const demoWedding = [
  {
    slug: "ana-marko",
    type: "wedding",
    template: "envelope",
    brideName: "Ana",
    groomName: "Marko",
    weddingDate: "24 AVG 2026",
    weddingTime: "16:00",
    venue: "Hotel Moskva, Beograd",
    details: createDetails({
  welcomeText:
    "Sa velikom radošću vas pozivamo da svojim prisustvom ulepšate naš poseban dan.",
  date: "24 AVG 2026",
  dateISO: "2026-08-24T16:00:00",

  events: [
    {
      label: "Okupljanje gostiju",
      time: "15:30",
      location: "Hotel Moskva, Beograd",
      mapLink: "https://maps.google.com/?q=Hotel+Moskva+Beograd",
    },
    {
      label: "Crkveno venčanje",
      time: "14:30",
      location: "Crkva Svetog Marka, Beograd",
      mapLink: "https://maps.google.com/?q=Crkva+Svetog+Marka+Beograd",
    },
    {
      label: "Početak venčanja",
      time: "16:00",
      location: "Hotel Moskva, Beograd",
      mapLink: "https://maps.google.com/?q=Hotel+Moskva+Beograd",
    },
    {
      label: "Proslava",
      time: "18:00",
      location: "Hotel Moskva, Beograd",
      mapLink: "https://maps.google.com/?q=Hotel+Moskva+Beograd",
    },
  ],

  dressCodeTitle: "Dress code",
  dressCodePalette: ["#d8c8b4", "#c2a98f", "#8d7057", "#f3e7da"],
  dressCodeNote:
    "Elegantne, tople i klasične nijanse savršeno će se uklopiti.",
  mapLink: "https://maps.google.com/?q=Hotel+Moskva+Beograd",
  note: "Molimo vas da svoj dolazak potvrdite do 1. avgusta.",
}),
  },
// =========================
// 🌸 FLORAL MODAL TEMPLATE
// =========================
  {
  slug: "jovana-luka",
  type: "wedding",
  template: "floral",
  brideName: "Jovana",
  groomName: "Luka",
  backgroundImage: "/images/floral-jovana-luka.png",
  weddingDate: "12 SEP 2026",
  weddingTime: "17:00",
  venue: "Topčider, Beograd",
  details: createDetails({
    welcomeText:
      "Radujemo se što ćemo najlepše trenutke našeg dana podeliti sa vama.",

    dateISO: "2026-09-12T17:00:00+02:00",

  events: [
  {
    label: "Okupljanje gostiju",
    time: "16:30",
    icon: "gathering",
    location: "Topčider, Beograd",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Topcider+Beograd",
  },
  {
    label: "Crkveno venčanje",
    time: "15:30",
    icon: "church",
    location: "Crkva Svetog Marka",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Marka+Beograd",
  },
  {
    label: "Građansko venčanje",
    time: "17:00",
    icon: "civil",
    location: "Topčider",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Topcider+Beograd",
  },
  {
    label: "Svečani ručak",
    time: "18:30",
    icon: "restaurant",
    location: "Restoran Topčiderac",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Restoran+Topciderac+Beograd",
  },
],

    dressCodeTitle: "Dress code",
    dressCodePalette: ["#b8b1a4", "#d8d0c2", "#7f8173", "#cab7a4", "#e7d9cf"],
    dressCodeNote:
      "Molimo vas da birate nežne, zemljane i puderaste tonove.",

    mapLink: "https://maps.google.com/?q=Topcider+Beograd",
    note: "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
  }),
},

{
  slug: "jasna-luka",
  type: "wedding",
  template: "floral",
  brideName: "Jasna",
  groomName: "Luka",
  backgroundImage: "/images/floral-jasna-luka.png",
  weddingDate: "12 SEP 2026",
  weddingTime: "17:00",
  venue: "Topčider, Beograd",
  details: createDetails({
    welcomeText:
      "Radujemo se što ćemo najlepše trenutke našeg dana podeliti sa vama.",

    dateISO: "2026-09-12T17:00:00+02:00",

events: [
  {
    label: "Okupljanje gostiju",
    time: "16:30",
    icon: "gathering",
    location: "Topčider, Beograd",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Topcider+Beograd",
  },
  {
    label: "Crkveno venčanje",
    time: "15:30",
    icon: "church",
    location: "Crkva Svetog Marka",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Marka+Beograd",
  },
  {
    label: "Građansko venčanje",
    time: "17:00",
    icon: "civil",
    location: "Topčider, Beograd",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Topcider+Beograd",
  },
  {
    label: "Svečani ručak",
    time: "18:30",
    icon: "restaurant",
    location: "Restoran Topčiderac",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Restoran+Topciderac+Beograd",
  },
],

    dressCodeTitle: "Dress code",
    dressCodePalette: ["#b8b1a4", "#d8d0c2", "#7f8173", "#cab7a4", "#e7d9cf"],
    dressCodeNote:
      "Molimo vas da birate nežne, zemljane i puderaste tonove.",

    mapLink: "https://maps.google.com/?q=Topcider+Beograd",
    note: "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
  }),
},

{
  slug: "jasna-ivan",
  type: "wedding",
  template: "floral",
  brideName: "Jasna",
  groomName: "Ivan",
  backgroundImage: "/images/floral-jasna-ivan1.png",
  weddingDate: "01 SEP 2026",
  weddingTime: "17:00",
  venue: "Topčider, Beograd",
  details: createDetails({
    welcomeText:
      "Radujemo se što ćemo najlepše trenutke našeg dana podeliti sa vama.",

    dateISO: "2026-09-01T17:00:00+02:00",

   events: [
  {
    label: "Okupljanje gostiju",
    time: "16:30",
    icon: "gathering",
    location: "Topčider, Beograd",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Topcider+Beograd",
  },
  {
    label: "Crkveno venčanje",
    time: "15:30",
    icon: "church",
    location: "Crkva Svetog Marka",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Marka+Beograd",
  },
  {
    label: "Građansko venčanje",
    time: "17:00",
    icon: "civil",
    location: "Topčider, Beograd",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Topcider+Beograd",
  },
  {
    label: "Svečani ručak",
    time: "18:30",
    icon: "restaurant",
    location: "Restoran Topčiderac",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Restoran+Topciderac+Beograd",
  },
],

    dressCodeTitle: "Dress code",
    dressCodePalette: ["#b8b1a4", "#d8d0c2", "#7f8173", "#cab7a4", "#e7d9cf"],
    dressCodeNote:
      "Molimo vas da birate nežne, zemljane i puderaste tonove.",

    mapLink: "https://maps.google.com/?q=Topcider+Beograd",
    note: "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
  }),
},
// =========================
// ANGEL TEMPLATES
// =========================
{
  slug: "ivana-pedja",
  type: "wedding",
  template: "angel",
  brideName: "Ivana",
  groomName: "Pedja",

  backgroundImage: "/images/angel-bg.jpg",
  image: "/images/ivana-pedja/couple.jpg",

  weddingDate: "25 JUN 2026",
  weddingTime: "13:00",

  details: createDetails({
   
    date: "25 JUN 2026",
    dateISO: "2026-06-25T13:00:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "12:30",
        note: "Dolazak i okupljanje gostiju",
        iconType: "gathering",
      },
      {
        label: "Crkveno venčanje",
        time: "13:00",
        note: "Početak ceremonije",
        iconType: "church",
      },
      {
        label: "Proslava",
        time: "15:00",
        note: "Ručak, muzika i slavlje",
        iconType: "dinner",
      },
    ],

    dressCodeNote: "Molimo vas da svojim outfitom ispratite nežne i elegantne tonove.",

    dressCodeWomen: [
      "#E7D7D1",
      "#D8B7AE",
      "#C79A92",
      "#F3EAE5",
    ],

    dressCodeMen: [
      "#2F3136",
      "#5C4A4A",
      "#8B7A74",
      "#CBBDB6",
    ],

    note: "Radujemo se da ovaj poseban dan podelimo sa vama.",
  }),
},
// =========================
// MINIMAL TEMPLATES
// =========================

{
  slug: "milica-ognjen",
  type: "wedding",
  template: "minimal",
  brideName: "Milica",
  groomName: "Ognjen",

  weddingDate: "05 OKT 2026",
  weddingTime: "15:30",
  venue: "Beli dvor, Beograd",

  backgroundImage: "/images/milica-ognjen-minimal1.jpg",

  introText:
    "Pozivamo vas da zajedno sa nama proslavite ljubav, radost i početak novog poglavlja.",

  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",

    date: "05 OKT 2026",
    dateISO: "2026-10-05T15:30:00+02:00",

    events: [
      {
        label: "Crkveno venčanje",
        time: "14:30",
        icon: "church",
        location: "Crkva Svetog Save, Beograd",
      },
      {
        label: "Ceremonija",
        time: "15:30",
        icon: "civil",
        location: "Beli dvor, Beograd",
      },
      {
        label: "Banket",
        time: "18:00",
        icon: "restaurant",
        location: "Beli dvor, Beograd",
      },
      {
        label: "Završetak večeri",
        time: "23:00",
        icon: "party",
        location: "Beli dvor, Beograd",
      },
    ],

    dressCodeWomen: "večernje ili koktel haljine",
    dressCodeMen: "klasično odelo i košulja",
    dressCodeNote:
      "Nam bude prijatno, ako svojim outfitom podržite stilsku notu našeg venčanja.",
    dressCodePalette: ["#f0c9d2", "#dfb6ca", "#eed8df", "#f2e5ea"],

    mapLink: "https://maps.google.com/?q=Beli+dvor+Beograd",
    note: "Biće nam čast da budete deo našeg dana.",
  }),
},

{
  slug: "kaca-nebojsa",
  type: "wedding",
  template: "minimal",
  brideName: "Kaca",
  groomName: "Nebojsa",

  weddingDate: "05 OKT 2026",
  weddingTime: "15:30",
  venue: "Beli dvor, Beograd",

  backgroundImage: "/images/kaca-nebojsa-minimal.jpg",

  introText:
    "Pozivamo vas da zajedno sa nama proslavite ljubav, radost i početak novog poglavlja.",

  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",

    date: "05 OKT 2026",
    dateISO: "2026-10-05T15:30:00+02:00",

    events: [
      {
        label: "Crkveno venčanje",
        time: "14:30",
        icon: "church",
        location: "Crkva Svetog Save, Beograd",
      },
      {
        label: "Ceremonija",
        time: "15:30",
        icon: "civil",
        location: "Beli dvor, Beograd",
      },
      {
        label: "Banket",
        time: "18:00",
        icon: "restaurant",
        location: "Beli dvor, Beograd",
      },
      {
        label: "Završetak večeri",
        time: "23:00",
        icon: "party",
        location: "Beli dvor, Beograd",
      },
    ],

    dressCodeWomen: "večernje ili koktel haljine",
    dressCodeMen: "klasično odelo i košulja",
    dressCodeNote:
      "Nam bude prijatno, ako svojim outfitom podržite stilsku notu našeg venčanja.",
    dressCodePalette: ["#f0c9d2", "#dfb6ca", "#eed8df", "#f2e5ea"],

    mapLink: "https://maps.google.com/?q=Beli+dvor+Beograd",
    note: "Biće nam čast da budete deo našeg dana.",
  }),
},

{
  slug: "sanja-milos",
  type: "wedding",
  template: "minimal",
  brideName: "Sanja",
  groomName: "Milos",

  weddingDate: "05 OKT 2026",
  weddingTime: "15:30",
  venue: "Beli dvor, Beograd",
uploadCoverImage: "/images/upload/sanja-milos-upload.jpg",
  backgroundImage: "/images/sanja-milos-minimal.jpg",

  introText:
    "Pozivamo vas da zajedno sa nama proslavite ljubav, radost i početak novog poglavlja.",

  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",

    date: "05 OKT 2026",
    dateISO: "2026-10-05T15:30:00+02:00",

    events: [
      {
        label: "Crkveno venčanje",
        time: "14:30",
        icon: "church",
        location: "Crkva Svetog Save, Beograd",
      },
      {
        label: "Ceremonija",
        time: "15:30",
        icon: "civil",
        location: "Beli dvor, Beograd",
      },
      {
        label: "Banket",
        time: "18:00",
        icon: "restaurant",
        location: "Beli dvor, Beograd",
      },
      {
        label: "Završetak večeri",
        time: "23:00",
        icon: "party",
        location: "Beli dvor, Beograd",
      },
    ],

    dressCodeWomen: "večernje ili koktel haljine",
    dressCodeMen: "klasično odelo i košulja",
    dressCodeNote:
      "Nam bude prijatno, ako svojim outfitom podržite stilsku notu našeg venčanja.",
    dressCodePalette: ["#f0c9d2", "#dfb6ca", "#eed8df", "#f2e5ea"],

    mapLink: "https://maps.google.com/?q=Beli+dvor+Beograd",
    note: "Biće nam čast da budete deo našeg dana.",
  }),
},
// =========================
// PHOTO CARD TEMPLATES
// =========================

{
  slug: "anja-marko",
  type: "wedding",
  template: "photo-card",
  brideName: "Anja",
  groomName: "Marko",
  image: "/images/anja-marko-photocard.jpg",
  backgroundImage: "/images/anja-marko-photocard-bg.jpg",
  
  weddingDate: "12 MAY 2026",
  weddingTime: "17:00",
  venue: "ul. Novosadska, Novi Sad",
  uploadCoverImage: "/images/upload/anja-marko-upload.jpg",
  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    date: "12 MAY 2026",
    dateISO: "2026-05-12T17:00:00+02:00",

    events: [
      {
        label: "Skup gostiju",
        time: "15:00",
        icon: "gathering",
        location: "Dvorište vile",
        mapLink: "https://maps.google.com/?q=Dvoriste+vile",
      },
      {
        label: "Venčanje",
        time: "17:30",
        icon: "civil",
        location: "Beli dvor",
        mapLink: "https://maps.google.com/?q=Beli+dvor",
      },
      {
        label: "Svadbena ceremonija",
        time: "18:00",
        icon: "church",
        location: "Crkva Svetog Save",
        mapLink: "https://maps.google.com/?q=Crkva+Svetog+Save",
      },
      {
        label: "Početak banketa",
        time: "19:00",
        icon: "restaurant",
        location: "Sala za proslave",
        mapLink: "https://maps.google.com/?q=Sala+za+proslave",
      },
      {
        label: "Završetak proslave",
        time: "23:00",
        icon: "party",
        location: "Beli dvor",
        mapLink: "https://maps.google.com/?q=Beli+dvor",
      },
    ],

    

    dressCodeTitle: "Dress code",
    dressCodePalette: ["#111111", "#6d4b12", "#9b1637", "#6a7a1f", "#7d8530", "#efeee9"],
    dressCodeNote:
      "Biće nam drago ako svojim odevnim kombinacijama ispratite stilsku notu našeg venčanja.",

    mapLink: "https://maps.google.com/?q=ulica+Novosadska+Novi+Sad",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},

{
  slug: "natasa-marko",
  type: "wedding",
  template: "photo-card",
  brideName: "Nataša",
  groomName: "Marko",
  image: "/images/natasa-marko-photocard.jpg",
  backgroundImage: "/images/natasa-marko-photocard-bg.jpg",
  weddingDate: "12 MAY 2026",
  weddingTime: "17:00",
  venue: "ul. Novosadska, Novi Sad",
  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    date: "12 MAY 2026",
    dateISO: "2026-05-12T17:00:00+02:00",

    events: [
      {
        label: "Skup gostiju",
        time: "15:00",
        icon: "gathering",
        location: "Dvorište vile",
        mapLink: "https://maps.google.com/?q=Dvoriste+vile",
      },
      {
        label: "Venčanje",
        time: "17:30",
        icon: "civil",
        location: "Beli dvor",
        mapLink: "https://maps.google.com/?q=Beli+dvor",
      },
      {
        label: "Svadbena ceremonija",
        time: "18:00",
        icon: "church",
        location: "Crkva Svetog Save",
        mapLink: "https://maps.google.com/?q=Crkva+Svetog+Save",
      },
      {
        label: "Početak banketa",
        time: "19:00",
        icon: "restaurant",
        location: "Sala za proslave",
        mapLink: "https://maps.google.com/?q=Sala+za+proslave",
      },
      {
        label: "Završetak proslave",
        time: "23:00",
        icon: "party",
        location: "Beli dvor",
        mapLink: "https://maps.google.com/?q=Beli+dvor",
      },
    ],

   

    dressCodeTitle: "Dress code",
    dressCodePalette: [
      "#111111",
      "#6d4b12",
      "#9b1637",
      "#6a7a1f",
      "#7d8530",
      "#efeee9",
    ],
    dressCodeNote:
      "Biće nam drago ako svojim odevnim kombinacijama ispratite stilsku notu našeg venčanja.",

    mapLink: "https://maps.google.com/?q=ulica+Novosadska+Novi+Sad",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
{
  slug: "ivona-marko",
  type: "wedding",
  template: "photo-card",
  brideName: "Ivona",
  groomName: "Marko",
  image: "/images/ivona-marko-photocard.jpg",
  backgroundImage: "/images/ivona-marko-photocard-bg.jpg",
  weddingDate: "12 MAY 2026",
  weddingTime: "17:00",
  venue: "ul. Novosadska, Novi Sad",
  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",
 imageShape: "vertical", 
    date: "12 MAY 2026",
    dateISO: "2026-05-12T17:00:00+02:00",

    events: [
      {
        label: "Skup gostiju",
        time: "15:00",
        icon: "gathering",
        location: "Dvorište vile",
        mapLink: "https://maps.google.com/?q=Dvoriste+vile",
      },
      {
        label: "Venčanje",
        time: "17:30",
        icon: "civil",
        location: "Beli dvor",
        mapLink: "https://maps.google.com/?q=Beli+dvor",
      },
      {
        label: "Svadbena ceremonija",
        time: "18:00",
        icon: "church",
        location: "Crkva Svetog Save",
        mapLink: "https://maps.google.com/?q=Crkva+Svetog+Save",
      },
      {
        label: "Početak banketa",
        time: "19:00",
        icon: "restaurant",
        location: "Sala za proslave",
        mapLink: "https://maps.google.com/?q=Sala+za+proslave",
      },
      {
        label: "Završetak proslave",
        time: "23:00",
        icon: "party",
        location: "Beli dvor",
        mapLink: "https://maps.google.com/?q=Beli+dvor",
      },
    ],

   

    dressCodeTitle: "Dress code",
    dressCodePalette: [
      "#111111",
      "#6d4b12",
      "#9b1637",
      "#6a7a1f",
      "#7d8530",
      "#efeee9",
    ],
    dressCodeNote:
      "Biće nam drago ako svojim odevnim kombinacijama ispratite stilsku notu našeg venčanja.",

    mapLink: "https://maps.google.com/?q=ulica+Novosadska+Novi+Sad",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
// =========================
// PHOTO SCRIPT TEMPLATES
// =========================
{
  slug: "ivana-filip",
  type: "wedding",
  template: "photo-script",
  brideName: "Ivana",
  groomName: "Filip",
  videoSrc: "/videos/wedding-if4.mp4",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
  details: createDetails({
    welcomeText: "Radujemo se da ovaj dan podelimo sa vama.",
    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:00",
        icon: "gathering",
        location: "Hotel Hyatt, Beograd",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
      {
        label: "Crkveno venčanje",
        time: "16:30",
        icon: "church",
        location: "Crkva Svetog Marka, Beograd",
        mapLink: "https://maps.google.com/?q=Crkva+Svetog+Marka+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Hotel Hyatt, Beograd",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
      {
        label: "Početak banketa",
        time: "17:30",
        icon: "restaurant",
        location: "Svečana sala, Hyatt",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
      {
        label: "After party",
        time: "22:00",
        icon: "party",
        location: "Lounge bar, Hyatt",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
    ],

    editorialImage1: "/images/couple-blackwhite.jpg",

    dressCodeTitle: "Dress code",
    dressCodePalette: ["#2a2a2a", "#6e6461", "#b9a39b", "#d6c4bb"],
    dressCodeNote: "Elegantni, zagasiti i neutralni tonovi.",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},

{
  slug: "lena-aleksa",
  type: "wedding",
  template: "photo-script",
  brideName: "Lena",
  groomName: "Aleksa",
  videoSrc: "/videos/wedding-Lena-Aleksa.mp4",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
  details: createDetails({
    welcomeText: "Radujemo se da ovaj dan podelimo sa vama.",
    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:00",
        icon: "gathering",
        location: "Hotel Hyatt, Beograd",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
      {
        label: "Crkveno venčanje",
        time: "16:30",
        icon: "church",
        location: "Crkva Svetog Marka, Beograd",
        mapLink: "https://maps.google.com/?q=Crkva+Svetog+Marka+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Hotel Hyatt, Beograd",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
      {
        label: "Početak banketa",
        time: "17:30",
        icon: "restaurant",
        location: "Svečana sala, Hyatt",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
      {
        label: "After party",
        time: "22:00",
        icon: "party",
        location: "Lounge bar, Hyatt",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
    ],

    editorialImage1: "/images/couple-blackwhite1.jpg",

    dressCodeTitle: "Dress code",
    dressCodePalette: ["#2a2a2a", "#6e6461", "#b9a39b", "#d6c4bb"],
    dressCodeNote: "Elegantni, zagasiti i neutralni tonovi.",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
{
  slug: "ena-aleksa",
  type: "wedding",
  template: "photo-script",
  script: "latin",

  brideName: "Ena",
  groomName: "Aleksa",

  videoSrc: "/videos/wedding-Ena-Aleksa-4.mp4",

  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",

  details: createDetails({
    theme: {
namesGradient: `linear-gradient(
  115deg,
  #5f3a0f 0%,
  #9a6a22 16%,
  #d6ad52 34%,
  #fff3bd 48%,
  #f7dc8d 56%,
  #c89532 70%,
  #8a5b18 86%,
  #4f300b 100%
)`,

    

      introAccent: "#d6b46a",
      introMainText: "#f3df9f",
      introButtonText: "#d6ad52",
      introButtonBorder: "rgba(255, 232, 160, 0.55)",

      cardAccent: "#d6b46a",
      cardTitle: "#d6b46a",
      cardKicker: "#d6b46a",
      cardDivider: "rgba(214, 180, 106, 0.75)",

      cardEventTitle: "#f3df9f",
      cardDotRing: "rgba(214, 180, 106, 0.18)",
      cardLineTop: "rgba(214, 180, 106, 0.55)",
      cardLineBottom: "rgba(214, 180, 106, 0.12)",

      locationButtonBg: `linear-gradient(
        135deg,
        rgba(120, 82, 28, 0.42) 0%,
        rgba(214, 180, 106, 0.24) 45%,
        rgba(255, 232, 160, 0.18) 100%
      )`,
      locationButtonBorder: "rgba(214, 180, 106, 0.42)",
      locationButtonTextColor: "#f7e7b2",

      rsvpButtonBg: `linear-gradient(
        135deg,
        #7a541c 0%,
        #d6b46a 48%,
        #fff1b8 100%
      )`,
      rsvpButtonBorder: "rgba(255, 232, 160, 0.55)",
      rsvpButtonText: "#1f1609",

      rsvpDividerAccent: "rgba(214, 180, 106, 0.55)",
      rsvpInputBorderFocus: "rgba(214, 180, 106, 0.55)",
      rsvpChoiceHoverBorder: "rgba(214, 180, 106, 0.35)",
      rsvpChoiceActiveBorder: "rgba(214, 180, 106, 0.55)",

      countdownDividerTop: "rgba(214, 180, 106, 0.55)",
      countdownNumber: "#f3df9f",
    },

    welcomeText: "Radujemo se da ovaj dan podelimo sa vama.",
    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:00",
        icon: "gathering",
        location: "Hotel Hyatt, Beograd",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
      {
        label: "Crkveno venčanje",
        time: "16:30",
        icon: "church",
        location: "Crkva Svetog Marka, Beograd",
        mapLink: "https://maps.google.com/?q=Crkva+Svetog+Marka+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Hotel Hyatt, Beograd",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
      {
        label: "Početak banketa",
        time: "17:30",
        icon: "restaurant",
        location: "Svečana sala, Hyatt",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
      {
        label: "After party",
        time: "22:00",
        icon: "party",
        location: "Lounge bar, Hyatt",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      },
    ],

    editorialImage1: "/images/couple-blackwhite1.jpg",

    dressCodeTitle: "Dress code",
    dressCodePalette: ["#2a2a2a", "#6e6461", "#b9a39b", "#d6c4bb"],
    dressCodeNote: "Elegantni, zagasiti i neutralni tonovi.",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
// =========================
// SPLIT VIDEO TEMPLATE
// =========================
  {
  slug: "nevena-ognjen",
  type: "wedding",
  template: "split-video",
  brideName: "Nevena",
  groomName: "Ognjen",
  videoSrc: "/videos/wedding345.mp4",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
  introText: "Radujemo se da ovaj dan podelimo sa vama.",
  details: createDetails({
   
  backgroundImage: "/images/nevena-ognjen-split.jpg",
 
    welcomeText:
      "Biće nam veliko zadovoljstvo da svojim prisustvom ulepšate naš poseban dan.",
    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        location: "Bašta hotela, Beograd",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Početak okupljanja i dragi susreti pre ceremonije.",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        location: "Svečana sala",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Trenutak kada počinje naše novo poglavlje.",
      },
      {
        label: "Večera",
        time: "18:30",
        location: "Restoranski salon",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Veče uz muziku, nazdravljanje i slavlje.",
      },
      {
        label: "Torta",
        time: "21:30",
        location: "Glavna sala",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Slatki trenutak koji ćemo podeliti sa svima vama.",
      },
    ],

   showDressCode: true,
  venue: "Beograd",
  dressCodeTitle: "Dress code",
  dressCodePalette: ["#c9c3bb", "#a89e94", "#e8ddd4", "#f3ece6", "#8f8a64"],
  dressCodeNote:
    "Nježni, elegantni i prirodni tonovi lepo će se uklopiti u atmosferu našeg dana.",
  mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
  note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},

{
  slug: "nina-janko",
  type: "wedding",
  template: "split-video",
  brideName: "Nina",
  groomName: "Janko",
  videoSrc: "/videos/nina-janko1.mp4",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
  introText: "Radujemo se da ovaj dan podelimo sa vama.",
  details: createDetails({
      backgroundImage: "/images/nina-janko-split.jpg",
    welcomeText:
      "Biće nam veliko zadovoljstvo da svojim prisustvom ulepšate naš poseban dan.",
    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        location: "Bašta hotela, Beograd",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Početak okupljanja i dragi susreti pre ceremonije.",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        location: "Svečana sala",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Trenutak kada počinje naše novo poglavlje.",
      },
      {
        label: "Večera",
        time: "18:30",
        location: "Restoranski salon",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Veče uz muziku, nazdravljanje i slavlje.",
      },
      {
        label: "Torta",
        time: "21:30",
        location: "Glavna sala",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Slatki trenutak koji ćemo podeliti sa svima vama.",
      },
    ],

  showDressCode: true,
  venue: "Beograd",
  dressCodeTitle: "Dress code",
  dressCodePalette: [],
  dressCodeNote:
    "Nježni, elegantni i prirodni tonovi lepo će se uklopiti u atmosferu našeg dana.",
  mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
  note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
{
  slug: "vanja-aleksa",
  type: "wedding",
  template: "split-video",
  brideName: "Vanja",
  groomName: "Aleksa",
  videoSrc: "/videos/vanja-aleksa345.mp4",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
  introText: "Radujemo se da ovaj dan podelimo sa vama.",
  details: createDetails({
     backgroundImage: "/images/vanja-aleksa-split-2.jpg",
    welcomeText:
      "Biće nam veliko zadovoljstvo da svojim prisustvom ulepšate naš poseban dan.",
    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        location: "Bašta hotela, Beograd",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Početak okupljanja i dragi susreti pre ceremonije.",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        location: "Svečana sala",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Trenutak kada počinje naše novo poglavlje.",
      },
      {
        label: "Večera",
        time: "18:30",
        location: "Restoranski salon",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Veče uz muziku, nazdravljanje i slavlje.",
      },
      {
        label: "Torta",
        time: "21:30",
        location: "Glavna sala",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Slatki trenutak koji ćemo podeliti sa svima vama.",
      },
    ],

showDressCode: false,
  venue: "Beograd",
  dressCodeTitle: "Dress code",
  dressCodePalette: ["#c9c3bb", "#a89e94", "#e8ddd4", "#f3ece6", "#8f8a64"],
  dressCodeNote:
    "Nježni, elegantni i prirodni tonovi lepo će se uklopiti u atmosferu našeg dana.",
  mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
  note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
  {
  slug: "ANA-OGNJEN",
  type: "wedding",
  template: "split-video",
  brideName: "Ana",
  groomName: "Ognjen",
  videoSrc: "/videos/ana-ognjen-2.mp4",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
  introText: "Radujemo se da ovaj dan podelimo sa vama.",
  details: createDetails({
    backgroundImage: "/images/ANA-OGNJEN-split-2.jpg",
    welcomeText:
      "Biće nam veliko zadovoljstvo da svojim prisustvom ulepšate naš poseban dan.",
    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00+02:00",
  showCalendarButton: true,
    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        location: "Bašta hotela, Beograd",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Početak okupljanja i dragi susreti pre ceremonije.",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        location: "Svečana sala",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Trenutak kada počinje naše novo poglavlje.",
      },
      {
        label: "Večera",
        time: "18:30",
        location: "Restoranski salon",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Veče uz muziku, nazdravljanje i slavlje.",
      },
      {
        label: "Torta",
        time: "21:30",
        location: "Glavna sala",
        mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
        note: "Slatki trenutak koji ćemo podeliti sa svima vama.",
      },
    ],
theme: {
  mainText: "#FFFDF7",
  softText: "#F7F2E8",
  scriptText: "#FFFDF7",
  mutedText: "#EEE7D8",

  accent: "#F4E8C8",
  accentStrong: "#E2D0A2",
  buttonText: "#2F352A",

  cardBg: "rgba(32, 38, 29, 0.42)",
  cardBorder: "rgba(255,255,255,0.16)",
  frameBorder: "rgba(244,232,200,0.32)",

  paperOverlayTop: "rgba(25, 31, 24, 0.58)",
  paperOverlayBottom: "rgba(25, 31, 24, 0.32)",
  vignetteColor: "rgba(20, 25, 19, 0.34)",

  flowLine: "#FFF8E8",
  dividerLine: "rgba(255,248,232,0.42)",
  nodeRing: "rgba(255,248,232,0.30)",

  backgroundColor: "#343A2E",

  /* INTRO */
  introMainText: "#FFFDF7",
  introAccent: "#F4E8C8",
  introButtonBg: "rgba(35, 42, 31, 0.42)",
  introButtonBorder: "rgba(255,248,232,0.55)",
  introButtonText: "#FFFDF7",
  introButtonHoverBg: "rgba(35, 42, 31, 0.58)",

  /* RSVP */
  rsvpButtonBg: "#596047",
  rsvpButtonText: "#FFFDF7",
},
 showDressCode: true,
  venue: "Beograd",
  dressCodeTitle: "Dress code",
  dressCodePalette: ["#c9c3bb", "#a89e94", "#e8ddd4", "#f3ece6", "#8f8a64"],
  dressCodeNote:
    "Nježni, elegantni i prirodni tonovi lepo će se uklopiti u atmosferu našeg dana.",
  mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
  note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
 {
  slug: "lana-milan",
  type: "wedding",
  template: "split-video",
  brideName: "Lana",
  groomName: "Milan",
  videoSrc: "/videos/lana-milan-2.mp4",
  weddingDate: "10 OKT 2026",
  weddingTime: "17:00",
 venue: "Beograd",
 
  introText: "Radujemo se da ovaj dan podelimo sa vama.",
  details: createDetails({
    backgroundImage: "/images/lana-milan-split-1.jpg",
    welcomeText:
      "Biće nam veliko zadovoljstvo da svojim prisustvom ulepšate naš poseban dan.",
    date: "10 OKT 2026",
    dateISO: "2026-10-10T17:00:00+02:00",

    events: [
      {
        label: "Crkveno venčanje",
        time: "13:30",
        location: "Hram Svetog Save, Beograd",
        
        note: "Svečani čin crkvenog venčanja.",
      },
      {
        label: "Skup svatova",
        time: "16:00",
        location: "Hotel Moskva, Beograd",
        
        note: "Početak okupljanja i dragi susreti pre ceremonije."
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
       location: "Hotel Moskva, Beograd",
        
        note: "Trenutak kada počinje naše novo poglavlje",
      },
    
    ],
theme: {
  mainText:"#584c4c",
  softText: "#584c4c",
  scriptText: "#7b1234",
  mutedText: "#7b1234",

  accent: "  #7b1234",
  accentStrong:" #7b1234",
  buttonText: "#ffffff",

  cardBg: "rgba(255,255,255,0.28)",
  cardBorder: "transparent",
  frameBorder: "rgba(123,18,52,0.20)",

  paperOverlayTop: "rgba(255,255,255,0.03)",
paperOverlayBottom: "rgba(36,59,107,0.06)",
  vignetteColor: "rgba(123,18,52,0.08)",

  flowLine: "#7b1234",
  dividerLine: "rgba(123,18,52,0.25)",
  nodeRing: "rgba(181,144,59,0.16)",
backgroundColor: "#f3ece6",
  /* INTRO */
  introMainText:"#ffffff",
  introAccent: "#ffffff",
  introButtonBg: "rgba(255,255,255,0.18)",
  introButtonBorder: "rgba(255,255,255,0.35)",
  introButtonText: "#ffffff",
  introButtonHoverBg: "rgba(255,255,255,0.28)",

  /* RSVP */
  rsvpButtonBg: "#7b1234",
  rsvpButtonText: "#ffffff",
},
 showDressCode: true,
  venue: "Beograd",
  dressCodeTitle: "Dress code",
  dressCodePalette: [],
  dressCodeNote:
    "Slobodno birajte boje po želji, uz molbu da izbegnete belu.",
  mapLink: "https://www.google.com/maps/place/%D0%A2%D0%B8%D1%81%D0%BA%D0%B8+%D1%86%D0%B2%D0%B5%D1%82/@45.5942253,20.132972,17z/data=!3m1!4b1!4m9!3m8!1s0x475b2d9034f0ae43:0xea48bcb4e8be3019!5m2!4m1!1i2!8m2!3d45.5942253!4d20.132972!16s%2Fg%2F1tqpy0mn?entry=ttu&g_ep=EgoyMDI2MDQwNi4wIKXMDSoASAFQAw%3D%3D",
  note: "Molimo vas da svoj dolazak potvrdite do 26. septembra.",
  }),
},
// =========================
// SILK TEMPLATE
// =========================
{
  slug: "nina-nikola",
  type: "wedding",
  template: "silk",
  brideName: "Nina",
  groomName: "Nikola",
  videoSrc: "/videos/nina-nikola.mp4",
  fontMode: "dark",
  weddingDate: "06 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
  backgroundImage: "/images/nina-nikola-minimal.jpg",
  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",
    date: "06 SEP 2026",
    dateISO: "2026-09-06T17:00:00+02:00",
    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        icon: "gathering",
        location: "Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        icon: "civil",
        location: "Beograd",
      },
      {
        label: "Večera i proslava",
        time: "18:30",
        icon: "restaurant",
        location: "Beograd",
      },
    ],
    dressCodeTitle: "Dress code",
    dressCodePalette: ["#d8c8b4", "#c2a98f", "#8d7057", "#f3e7da"],
    dressCodeNote:
      "Elegantne i nežne nijanse savršeno će se uklopiti u atmosferu našeg dana.",
    mapLink: "https://maps.google.com/?q=Beograd",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
{
  slug: "ivona-aleksa",
  type: "wedding",
  template: "silk",
  brideName: "Ivona",
  groomName: "Aleksa",
  videoSrc: "/videos/ivona-aleksa-3.mp4",
  fontMode: "light",
  weddingDate: "06 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
  backgroundImage: "/images/ivona-aleksa-minimal-3.jpg",
  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",
    date: "06 SEP 2026",
    dateISO: "2026-09-06T17:00:00+02:00",
    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        icon: "gathering",
        location: "Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        icon: "civil",
        location: "Beograd",
      },
      {
        label: "Večera i proslava",
        time: "18:30",
        icon: "restaurant",
        location: "Beograd",
      },
    ],
    dressCodeTitle: "Dress code",
    dressCodePalette: ["#d8c8b4", "#c2a98f", "#8d7057", "#f3e7da"],
    dressCodeNote:
      "Elegantne i nežne nijanse savršeno će se uklopiti u atmosferu našeg dana.",
    mapLink: "https://maps.google.com/?q=Beograd",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
{
  slug: "nika-ivan",
  type: "wedding",
  template: "silk",
  brideName: "Nina",
  groomName: "Ivan",
  videoSrc: "/videos/nika-ivan.mp4",
  fontMode: "light",
  weddingDate: "06 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
  backgroundImage: "/images/nika-ivan-minimal.jpg",
  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",
    date: "06 SEP 2026",
    dateISO: "2026-09-06T17:00:00+02:00",
    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        icon: "gathering",
        location: "Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        icon: "civil",
        location: "Beograd",
      },
      {
        label: "Večera i proslava",
        time: "18:30",
        icon: "restaurant",
        location: "Beograd",
      },
    ],
    dressCodeTitle: "Dress code",
    dressCodePalette: ["#d8c8b4", "#c2a98f", "#8d7057", "#f3e7da"],
    dressCodeNote:
      "Elegantne i nežne nijanse savršeno će se uklopiti u atmosferu našeg dana.",
    mapLink: "https://maps.google.com/?q=Beograd",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
{
  slug: "anđela-jovan",
  type: "wedding",
  template: "silk",
  brideName: "Anđela",
  groomName: "Jovan",
  videoSrc: "/videos/anđela-jovan.mp4",
  fontMode: "light",
  weddingDate: "06 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
  backgroundImage: "/images/anđela-jovan-minimal.jpg",
  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",
    date: "06 SEP 2026",
    dateISO: "2026-09-06T17:00:00+02:00",
    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        icon: "gathering",
        location: "Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        icon: "civil",
        location: "Beograd",
      },
      {
        label: "Večera i proslava",
        time: "18:30",
        icon: "restaurant",
        location: "Beograd",
      },
    ],
    dressCodeTitle: "Dress code",
    dressCodePalette: ["#d8c8b4", "#c2a98f", "#8d7057", "#f3e7da"],
    dressCodeNote:
      "Elegantne i nežne nijanse savršeno će se uklopiti u atmosferu našeg dana.",
    mapLink: "https://maps.google.com/?q=Beograd",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
{
  slug: "jovana-nikola-1",
  type: "wedding",
  template: "silk",
  brideName: "Jovana",
  groomName: "Nikola",
  videoSrc: "/videos/jovana-nikola-3.mp4",
  fontMode: "light",
  weddingDate: "06 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
  backgroundImage: "/images/jovana-nikola-minimal-1.jpg",
  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",
    date: "06 SEP 2026",
    dateISO: "2026-09-06T17:00:00+02:00",
    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        icon: "gathering",
        location: "Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        icon: "civil",
        location: "Beograd",
      },
      {
        label: "Večera i proslava",
        time: "18:30",
        icon: "restaurant",
        location: "Beograd",
      },
    ],
    dressCodeTitle: "Dress code",
    dressCodePalette: ["#d8c8b4", "#c2a98f", "#8d7057", "#f3e7da"],
    dressCodeNote:
      "Elegantne i nežne nijanse savršeno će se uklopiti u atmosferu našeg dana.",
    mapLink: "https://maps.google.com/?q=Beograd",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
// =========================
// SPLIT IMAGE TEMPLATE
// =========================
{
  slug: "draga-stefan",
  type: "wedding",
  template: "split-image",
  brideName: "Draga",
  groomName: "Stefan",
  image: "/images/wedding4.jpg",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
 details: createDetails({
  welcomeText:
    "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",
  date: "18 SEP 2026",
  dateISO: "2026-09-18T17:00:00",

  events: [
    {
      label: "Okupljanje gostiju",
      time: "16:00",
      location: "Hotel Hyatt, Beograd",
      mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      note: "Doček i prvi zajednički trenuci.",
    },
    {
      label: "Crkveno venčanje",
      time: "17:00",
      location: "Crkva Svetog Marka, Beograd",
      mapLink: "https://maps.google.com/?q=Crkva+Svetog+Marka+Beograd",
      note: "Svečani obred u krugu najbližih.",
    },
    {
      label: "Svečani ručak",
      time: "18:30",
      location: "Svečana sala, Hyatt",
      mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      note: "Proslava, muzika i nezaboravno veče.",
    },
    {
      label: "After party",
      time: "22:30",
      location: "Lounge bar Hyatt",
      mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      note: "Nastavljamo slavlje uz opušteniju atmosferu.",
    },
  ],

  editorialImage1: "/images/wedding4.jpg",
  editorialImage2: "/images/wedding4.jpg",
  editorialImage3: "/images/wedding4.jpg",

  dressCodeTitle: "Dress code",
  dressCodePalette: ["#2f2c2c", "#726767", "#b1a19d", "#e2d8d2"],
  dressCodeNote:
    "Elegantni tonovi i zagasite nijanse savršeno će se uklopiti.",
  note: "Molimo vas da svoj dolazak potvrdite na vreme.",
}),
},

  {
  slug: "vesna-mitar",
  type: "wedding",
  template: "split-image",
  brideName: "Vesna",
  groomName: "Mitar",
  image: "/images/vesna-mitar.jpg",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
 details: createDetails({
  welcomeText:
    "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",
  date: "18 SEP 2026",
  dateISO: "2026-09-18T17:00:00",

  events: [
    {
      label: "Okupljanje gostiju",
      time: "16:00",
      location: "Hotel Hyatt, Beograd",
      mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      note: "Doček i prvi zajednički trenuci.",
    },
    {
      label: "Crkveno venčanje",
      time: "17:00",
      location: "Crkva Svetog Marka, Beograd",
      mapLink: "https://maps.google.com/?q=Crkva+Svetog+Marka+Beograd",
      note: "Svečani obred u krugu najbližih.",
    },
    {
      label: "Svečani ručak",
      time: "18:30",
      location: "Svečana sala, Hyatt",
      mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      note: "Proslava, muzika i nezaboravno veče.",
    },
    {
      label: "After party",
      time: "22:30",
      location: "Lounge bar Hyatt",
      mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      note: "Nastavljamo slavlje uz opušteniju atmosferu.",
    },
  ],

  editorialImage1: "/images/wedding4.jpg",
  editorialImage2: "/images/wedding4.jpg",
  editorialImage3: "/images/wedding4.jpg",

  dressCodeTitle: "Dress code",
  dressCodePalette: ["#2f2c2c", "#726767", "#b1a19d", "#e2d8d2"],
  dressCodeNote:
    "Elegantni tonovi i zagasite nijanse savršeno će se uklopiti.",
  note: "Molimo vas da svoj dolazak potvrdite na vreme.",
}),
},


  {
  slug: "iva-vuk",
  type: "wedding",
  template: "split-image",
  brideName: "Iva",
  groomName: "Vuk",
  image: "/images/iva-vuk.jpg",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",
 details: createDetails({
  welcomeText:
    "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",
  date: "18 SEP 2026",
  dateISO: "2026-09-18T17:00:00",

  events: [
    {
      label: "Okupljanje gostiju",
      time: "16:00",
      location: "Hotel Hyatt, Beograd",
      mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      note: "Doček i prvi zajednički trenuci.",
    },
    {
      label: "Crkveno venčanje",
      time: "17:00",
      location: "Crkva Svetog Marka, Beograd",
      mapLink: "https://maps.google.com/?q=Crkva+Svetog+Marka+Beograd",
      note: "Svečani obred u krugu najbližih.",
    },
    {
      label: "Svečani ručak",
      time: "18:30",
      location: "Svečana sala, Hyatt",
      mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      note: "Proslava, muzika i nezaboravno veče.",
    },
    {
      label: "After party",
      time: "22:30",
      location: "Lounge bar Hyatt",
      mapLink: "https://maps.google.com/?q=Hotel+Hyatt+Beograd",
      note: "Nastavljamo slavlje uz opušteniju atmosferu.",
    },
  ],

  editorialImage1: "/images/wedding4.jpg",
  editorialImage2: "/images/wedding4.jpg",
  editorialImage3: "/images/wedding4.jpg",

  dressCodeTitle: "Dress code",
  dressCodePalette: ["#2f2c2c", "#726767", "#b1a19d", "#e2d8d2"],
  dressCodeNote:
    "Elegantni tonovi i zagasite nijanse savršeno će se uklopiti.",
  note: "Molimo vas da svoj dolazak potvrdite na vreme.",
}),
},
// =========================
// VIDEO BAND TEMPLATE
// =========================
{
  slug: "iva-pedja",
  type: "wedding",
  template: "video-band",
  brideName: "Iva",
  groomName: "Pedja",
  videoSrc: "/videos/iva-pedja5.mp4",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",

  details: createDetails({
    welcomeText:
      "Biće nam veliko zadovoljstvo da ovaj poseban dan podelimo sa vama.",

    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00",

    events: [
      {
        label: "Skup gostiju",
        time: "14:30",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Crkveno venčanje",
        time: "15:00",
        location: "Crkva Svetog Marka, Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Svečani ručak",
        time: "18:30",
        location: "Topčiderac, Beograd",
      },
    ],

    venue: "Topčiderac, Beograd",
    churchVenue: "Crkva Svetog Marka, Beograd",

    dressCodeTitle: "Dress code",
    dressCodePalette: ["#d8c7c2", "#e9ddd6", "#bfa8a0", "#cbb7ae", "#f2ebe6"],
    dressCodeNote:
      "Molimo vas da birate elegantne, nežne i puderaste tonove.",

    mapLink: "https://maps.google.com/?q=Beograd",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
{
  slug: "katarina-milos",
  type: "wedding",
  template: "video-band",
  brideName: "Katarina",
  groomName: "Milos",
  videoSrc: "/videos/katarina-milos.mp4",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",

  details: createDetails({
    welcomeText:
      "Radujemo se da zajedno sa vama proslavimo ljubav i početak našeg novog poglavlja.",

    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00",

    events: [
      {
        label: "Skup gostiju",
        time: "14:30",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Crkveno venčanje",
        time: "15:00",
        location: "Crkva Svetog Marka, Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Svečani ručak",
        time: "18:30",
        location: "Topčiderac, Beograd",
      },
    ],

    venue: "Topčiderac, Beograd",
    churchVenue: "Crkva Svetog Marka, Beograd",

    dressCodeTitle: "Dress code",
    dressCodePalette: ["#d8c7c2", "#e9ddd6", "#bfa8a0", "#cbb7ae", "#f2ebe6"],
    dressCodeNote:
      "Molimo vas da birate elegantne, nežne i puderaste tonove.",

    mapLink: "https://maps.google.com/?q=Beograd",
    note: "Molimo vas da svoj dolazak potvrdite do 20. Septembra.",
  }),
},

{
  slug: "katarina-aleksa",
  type: "wedding",
  template: "video-band",
  brideName: "Katarina",
  groomName: "Aleksa",
  videoSrc: "/videos/katarina-aleksa5.mp4",
  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",

  details: createDetails({
    welcomeText:
      "Radujemo se da zajedno sa vama proslavimo ljubav i početak našeg novog poglavlja.",

    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00",

    events: [
      {
        label: "Skup gostiju",
        time: "14:30",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Crkveno venčanje",
        time: "15:00",
        location: "Crkva Svetog Marka, Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Svečani ručak",
        time: "18:30",
        location: "Topčiderac, Beograd",
      },
    ],

    venue: "Topčiderac, Beograd",
    churchVenue: "Crkva Svetog Marka, Beograd",

    dressCodeTitle: "Dress code",
    dressCodePalette: ["#d8c7c2", "#e9ddd6", "#bfa8a0", "#cbb7ae", "#f2ebe6"],
    dressCodeNote:
      "Molimo vas da birate elegantne, nežne i puderaste tonove.",

    mapLink: "https://maps.google.com/?q=Beograd",
    note: "Molimo vas da svoj dolazak potvrdite do 20. Septembra.",
  }),
},
// =========================
// PASSPORT TEMPLATE
// =========================
{
  slug: "anja-jovan",
  type: "wedding",
  template: "passport",

  brideName: "Anja",
  groomName: "Jovan",

  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Hotel Hyatt, Beograd",

  details: createDetails({
    cardBackground: "/images/passport/anja-jovan-card-bg.jpg",
    welcomeText: "Radujemo se da ovaj dan podelimo sa vama.",
    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00+02:00",
    venue: "Hotel Hyatt, Beograd",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        location: "Hotel Hyatt, Beograd",
        icon: "gathering",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        location: "Hotel Hyatt, Beograd",
        icon: "civil",
      },
      {
        label: "Zdravica i koktel",
        time: "17:45",
        location: "Hotel Hyatt, Beograd",
        icon: "toast",
      },
      {
        label: "Večera",
        time: "19:00",
        location: "Hotel Hyatt, Beograd",
        icon: "restaurant",
      },
      {
        label: "After party",
        time: "23:30",
        location: "Hotel Hyatt, Beograd",
        icon: "party",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodeNote: "Elegantne i svetle nijanse savršeno će se uklopiti.",
    dressCodePalette: ["#e8ddd4", "#c9b8a8", "#a38f7b"],

    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
    rsvpDeadline: "Molimo vas da odgovorite do 1. septembra 2026.",
  }),
},
{
  slug: "anja-dejan",
  type: "wedding",
  template: "elegant-white",

  brideName: "Anja",
  groomName: "Dejan",

  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
    backgroundImage: "/images/elegant-white/background.jpg",
  details: createDetails({
    backgroundImage: "/images/elegant-white/background.jpg",

    welcomeText: "Radujemo se da ovaj dan podelimo sa vama.",

    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00+02:00",

    venue: "Vila Miloš",
    locationText: "Karađorđeva 72, Topola",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        location: "Hotel Hyatt, Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        location: "Hotel Hyatt, Beograd",
      },
      {
        label: "Koktel",
        time: "18:00",
        location: "Bašta hotela",
      },
      {
        label: "Večera",
        time: "19:30",
        location: "Svečana sala",
      },
      {
        label: "Proslava",
        time: "21:00",
        location: "DJ & ples",
      },
    ],
  }),
},
// =========================
// ELEGANT BLACK TEMPLATE
// =========================
{
  slug: "marija-nikola-2",
  type: "wedding",
  template: "elegant-black",

  brideName: "Marija",
  groomName: "Nikola",

  weddingDate: "12 SEP 2026",
  weddingTime: "17:00",

  backgroundImage: "/images/elegant-black/marija-nikola-bg.jpg",

  details: createDetails({
    backgroundImage: "/images/elegant-black/marija-nikola-bg.jpg",

    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    date: "12 SEP 2026",
    dateISO: "2026-09-12T17:00:00+02:00",

    venue: "Restoran Topčiderac, Beograd",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Večera",
        time: "19:00",
        location: "Svečana sala",
      },
      {
        label: "Proslava",
        time: "21:00",
        location: "DJ & ples",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodePalette: ["#000000", "#2b2b2b", "#8c6f3f", "#d4c2a8"],
    dressCodeNote:
      "Elegantne i tamnije nijanse uz zlatne detalje savršeno će se uklopiti.",

    mapLink:
      "https://maps.google.com/?q=Topciderac+Beograd",

    note:
      "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
  }),
},
{
  slug: "anika-stefan",
  type: "wedding",
  template: "envelope-split",
  brideName: "Anika",
  groomName: "Stefan",
  weddingDate: "24 AVG 2026",
  weddingTime: "16:00",
  venue: "Hotel Moskva, Beograd",
  backgroundImage: "/images/milica-ognjen-minimal.jpg",
  musicSrc: "/music/milica-aleksandar.mp3",
  details: createDetails({
  
    welcomeText:
      "Sa velikom radošću vas pozivamo da svojim prisustvom ulepšate naš poseban dan.",
    date: "24 AVG 2026",
    dateISO: "2026-08-24T16:00:00+02:00",
    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        icon: "gathering",
        location: "Hotel Moskva, Beograd",
      },
      {
        label: "Ceremonija",
        time: "16:00",
        icon: "civil",
        location: "Hotel Moskva, Beograd",
      },
      {
        label: "Večera",
        time: "18:00",
        icon: "restaurant",
        location: "Hotel Moskva, Beograd",
      },
    ],
    showDressCode: false,
    note: "Molimo vas da svoj dolazak potvrdite do 1. avgusta.",
  }),
},
{
  slug: "anika-ivan",
  type: "wedding",
  template: "envelope-split",
  brideName: "Anika",
  groomName: "Ivan",
  weddingDate: "24 AVG 2026",
  weddingTime: "16:00",
  venue: "Hotel Moskva, Beograd",
  backgroundImage: "/images/milica-ognjen-minimal-1.jpg",
  musicSrc: "/music/milica-aleksandar.mp3",
  details: createDetails({
 
    welcomeText:
      "Sa velikom radošću vas pozivamo da svojim prisustvom ulepšate naš poseban dan.",
    date: "24 AVG 2026",
    dateISO: "2026-08-24T16:00:00+02:00",
    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        icon: "gathering",
        location: "Hotel Moskva, Beograd",
      },
      {
        label: "Ceremonija",
        time: "16:00",
        icon: "civil",
        location: "Hotel Moskva, Beograd",
      },
      {
        label: "Večera",
        time: "18:00",
        icon: "restaurant",
        location: "Hotel Moskva, Beograd",
      },
    ],
    showDressCode: false,
    note: "Molimo vas da svoj dolazak potvrdite do 1. avgusta.",
  }),
},
{
  slug: "anika-jovan",
  type: "wedding",
  template: "envelope-split",
  brideName: "Anika",
  groomName: "Jovan",
  weddingDate: "24 AVG 2026",
  weddingTime: "16:00",
  venue: "Hotel Moskva, Beograd",
  backgroundImage: "/images/milica-ognjen-minimal.jpg",
  musicSrc: "/music/milica-aleksandar.mp3",
  details: createDetails({
 
    welcomeText:
      "Sa velikom radošću vas pozivamo da svojim prisustvom ulepšate naš poseban dan.",
    date: "24 AVG 2026",
    dateISO: "2026-08-24T16:00:00+02:00",
    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        icon: "gathering",
        location: "Hotel Moskva, Beograd",
      },
      {
        label: "Ceremonija",
        time: "16:00",
        icon: "civil",
        location: "Hotel Moskva, Beograd",
      },
      {
        label: "Večera",
        time: "18:00",
        icon: "restaurant",
        location: "Hotel Moskva, Beograd",
      },
    ],
    showDressCode: false,
    note: "Molimo vas da svoj dolazak potvrdite do 1. avgusta.",
  }),
},
{
  slug: "milena-stefan",
  type: "wedding",
  template: "envelope-side-split", // 👈 BITNO

  brideName: "Milena",
  groomName: "Stefan",

  weddingDate: "20 SEP 2026",
  weddingTime: "17:00",
  venue: "Restoran Topčiderac, Beograd",

  backgroundImage: "/images/floral-milena-stefan.jpg", // floral background
  musicSrc: "/music/olja-milos.mp3",

  details: createDetails({
    welcomeText:
      "Radujemo se što ćemo naš poseban dan podeliti sa vama.",

    date: "20 SEP 2026",
    dateISO: "2026-09-20T17:00:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:30",
        icon: "gathering",
        location: "Topčiderac, Beograd",
        mapLink:
          "https://maps.google.com/?q=Topciderac+Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        icon: "civil",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Večera i slavlje",
        time: "18:30",
        icon: "restaurant",
        location: "Topčiderac, Beograd",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodePalette: [
      "#e8ddd4",
      "#c9b8a8",
      "#a38f7b",
      "#f3ece6",
    ],
    dressCodeNote:
      "Elegantni i nežni tonovi savršeno će se uklopiti.",

    mapLink:
      "https://maps.google.com/?q=Topciderac+Beograd",

    note:
      "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
  }),
},
{
  slug: "milena-ivan",
  type: "wedding",
  template: "envelope-side-split", // 👈 BITNO

  brideName: "Milena",
  groomName: "Ivan",

  weddingDate: "20 SEP 2026",
  weddingTime: "17:00",
  venue: "Restoran Topčiderac, Beograd",

  backgroundImage: "/images/floral-milena-ivan.jpg", // floral background
  musicSrc: "/music/olja-milos.mp3",

  details: createDetails({
    welcomeText:
      "Radujemo se što ćemo naš poseban dan podeliti sa vama.",

    date: "20 SEP 2026",
    dateISO: "2026-09-20T17:00:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:30",
        icon: "gathering",
        location: "Topčiderac, Beograd",
        mapLink:
          "https://maps.google.com/?q=Topciderac+Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        icon: "civil",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Večera i slavlje",
        time: "18:30",
        icon: "restaurant",
        location: "Topčiderac, Beograd",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodePalette: [
      "#e8ddd4",
      "#c9b8a8",
      "#a38f7b",
      "#f3ece6",
    ],
    dressCodeNote:
      "Elegantni i nežni tonovi savršeno će se uklopiti.",

    mapLink:
      "https://maps.google.com/?q=Topciderac+Beograd",

    note:
      "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
  }),
},
{
  slug: "milena-jovan",
  type: "wedding",
  template: "envelope-side-split", // 👈 BITNO

  brideName: "Milena",
  groomName: "Jovan",

  weddingDate: "20 SEP 2026",
  weddingTime: "17:00",
  venue: "Restoran Topčiderac, Beograd",

  backgroundImage: "/images/floral-milena-jovan.jpg", // floral background
  musicSrc: "/music/olja-milos.mp3",

  details: createDetails({
    welcomeText:
      "Radujemo se što ćemo naš poseban dan podeliti sa vama.",

    date: "20 SEP 2026",
    dateISO: "2026-09-20T17:00:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:30",
        icon: "gathering",
        location: "Topčiderac, Beograd",
        mapLink:
          "https://maps.google.com/?q=Topciderac+Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        icon: "civil",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Večera i slavlje",
        time: "18:30",
        icon: "restaurant",
        location: "Topčiderac, Beograd",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodePalette: [
      "#e8ddd4",
      "#c9b8a8",
      "#a38f7b",
      "#f3ece6",
    ],
    dressCodeNote:
      "Elegantni i nežni tonovi savršeno će se uklopiti.",

    mapLink:
      "https://maps.google.com/?q=Topciderac+Beograd",

    note:
      "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
  }),
},
{
  slug: "milena-aleksa",
  type: "wedding",
  template: "envelope-side-split", // 👈 BITNO

  brideName: "Milena",
  groomName: "Aleksa",

  weddingDate: "20 SEP 2026",
  weddingTime: "17:00",
  venue: "Restoran Topčiderac, Beograd",

  backgroundImage: "/images/floral-milena-aleksa.jpg", // floral background
  musicSrc: "/music/olja-milos.mp3",

  details: createDetails({
    welcomeText:
      "Radujemo se što ćemo naš poseban dan podeliti sa vama.",

    date: "20 SEP 2026",
    dateISO: "2026-09-20T17:00:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:30",
        icon: "gathering",
        location: "Topčiderac, Beograd",
        mapLink:
          "https://maps.google.com/?q=Topciderac+Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        icon: "civil",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Večera i slavlje",
        time: "18:30",
        icon: "restaurant",
        location: "Topčiderac, Beograd",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodePalette: [
      "#e8ddd4",
      "#c9b8a8",
      "#a38f7b",
      "#f3ece6",
    ],
    dressCodeNote:
      "Elegantni i nežni tonovi savršeno će se uklopiti.",

    mapLink:
      "https://maps.google.com/?q=Topciderac+Beograd",

    note:
      "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
  }),
},
{
  slug: "milena-nenad",
  type: "wedding",
  template: "envelope-side-split", // 👈 BITNO

  brideName: "Milena",
  groomName: "Nenad",

  weddingDate: "20 SEP 2026",
  weddingTime: "17:00",
  venue: "Restoran Topčiderac, Beograd",

  backgroundImage: "/images/floral-milena-nenad.jpg", // floral background
  musicSrc: "/music/olja-milos.mp3",

  details: createDetails({
    welcomeText:
      "Radujemo se što ćemo naš poseban dan podeliti sa vama.",

    date: "20 SEP 2026",
    dateISO: "2026-09-20T17:00:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:30",
        icon: "gathering",
        location: "Topčiderac, Beograd",
        mapLink:
          "https://maps.google.com/?q=Topciderac+Beograd",
      },
      {
        label: "Ceremonija",
        time: "17:00",
        icon: "civil",
        location: "Topčiderac, Beograd",
      },
      {
        label: "Večera i slavlje",
        time: "18:30",
        icon: "restaurant",
        location: "Topčiderac, Beograd",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodePalette: [
      "#e8ddd4",
      "#c9b8a8",
      "#a38f7b",
      "#f3ece6",
    ],
    dressCodeNote:
      "Elegantni i nežni tonovi savršeno će se uklopiti.",

    mapLink:
      "https://maps.google.com/?q=Topciderac+Beograd",

    note:
      "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
  }),
},
{
  slug: "dark-floral-demo",
  type: "wedding",
  template: "dark-floral",

  brideName: "Katarina",
  groomName: "Miloš",

  weddingDate: "18 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",

  backgroundImage: "/images/dark-floral-intro.jpg",

  details: createDetails({
    backgroundImage: "/images/dark-floral-intro.jpg",
    cardBackground: "/images/dark-floral-card.jpg",

    welcomeText: "Radujemo se da ovaj poseban dan podelimo sa vama.",

    date: "18 SEP 2026",
    dateISO: "2026-09-18T17:00:00+02:00",
    venue: "Beograd",

    showCalendarButton: true,
    showDressCode: false,

    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        icon: "gathering",
        location: "Beograd",
        mapLink: "https://maps.google.com/?q=Beograd",
      },
      {
        label: "Crkveno venčanje",
        time: "16:00",
        icon: "church",
        location: "Crkva Svetog Marka, Beograd",
        mapLink: "https://maps.google.com/?q=Crkva+Svetog+Marka+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Beograd",
        mapLink: "https://maps.google.com/?q=Beograd",
      },
      {
        label: "Svečani ručak",
        time: "18:30",
        icon: "restaurant",
        location: "Restoran, Beograd",
        mapLink: "https://maps.google.com/?q=Restoran+Beograd",
      },
    ],

    mapLink: "https://maps.google.com/?q=Beograd",

    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
{
  slug: "heart-floral-demo",
  type: "wedding",
  template: "heart-floral",

  brideName: "Lena",
  groomName: "Vuk",

  backgroundImage: "/images/floral-jovana-luka.png",
  musicSrc: "/music/olja-milos.mp3",

  weddingDate: "12 SEP 2026",
  weddingTime: "17:00",
  venue: "Topčider, Beograd",

  details: createDetails({
    welcomeText:
      "Radujemo se što ćemo najlepše trenutke našeg dana podeliti sa vama.",

    date: "12 SEP 2026",
    dateISO: "2026-09-12T17:00:00+02:00",

    rsvpOptions: {
      foodPreferences: true,
      musicWish: true,
    },

    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:30",
        icon: "gathering",
        location: "Topčider, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Topcider+Beograd",
      },
      {
        label: "Crkveno venčanje",
        time: "15:30",
        icon: "church",
        location: "Crkva Svetog Marka, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Marka+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Topčider, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Topcider+Beograd",
      },
      {
        label: "Svečani ručak",
        time: "18:30",
        icon: "restaurant",
        location: "Restoran Topčiderac",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Restoran+Topciderac+Beograd",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodePalette: [
      "#b8b1a4",
      "#d8d0c2",
      "#7f8173",
      "#cab7a4",
      "#e7d9cf",
    ],
    dressCodeNote:
      "Molimo vas da birate nežne, zemljane i puderaste tonove.",

    mapLink: "https://maps.google.com/?q=Topcider+Beograd",
    note: "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
  }),
},
{
  slug: "lara-mateja-magazine",
  type: "wedding",
  template: "magazine-editorial",

  brideName: "Lara",
  groomName: "Mateja",

  weddingDate: "06 SEP 2026",
  weddingTime: "13:00",
  venue: "EKOPARK Event & catering center, Beograd",

  backgroundImage: "/images/magazine-intro-bg.png",
  image1: "/images/nevena-pedja/location.jpg",
  details: createDetails({
    backgroundImage: "/images/magazine-intro-bg.png",


    ticketNumber: "060926LM",

    welcomeText:
      "Radujemo se da ovaj poseban dan podelimo sa vama.",

    date: "06 SEP 2026",
    dateISO: "2026-09-06T13:00:00+02:00",

    venue: "EKOPARK Event & catering center, Beograd",

    showCalendarButton: true,

    events: [
      {
        label: "Crkveno venčanje",
        time: "13:00",
        icon: "church",
        location: "Crkva Svetog Vasilija Ostroškog, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Vasilija+Ostroskog+Crnotravska+2+Vozdovac+Beograd",
      },
      {
        label: "Skup gostiju",
        time: "15:00",
        icon: "gathering",
        location: "EKOPARK Event & catering center, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=EKOPARK+Event+catering+center+Staska+Sondermajera+18v+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "16:00",
        icon: "civil",
        location: "EKOPARK Event & catering center",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=EKOPARK+Event+catering+center+Staska+Sondermajera+18v+Beograd",
      },
    ],

    showDressCode: true,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=EKOPARK+Event+catering+center+Staska+Sondermajera+18v+Beograd",

    note: "Molimo vas da svoj dolazak potvrdite do 20.08.2026.",
    rsvpDeadline: "20.08.2026.",
  }),
},
{
  slug: "lara-mateja",
  type: "wedding",
  template: "magazine-editorial",

  brideName: "Lara",
  groomName: "Mateja",

  weddingDate: "12 SEP 2026",
  weddingTime: "11:00",
  venue: "Restoran Glamour",

  backgroundImage: "/images/lara-mateja-intro-bg.png",
  image1: "/images/nevena-pedja/location.jpg",
  musicSrc: "/music/lara-mateja.mp3",

  details: createDetails({
    backgroundImage: "/images/magazine-intro-bg.png",

    ticketNumber: "120926LM",

    welcomeText:
      "Radujemo se da ovaj poseban dan podelimo sa vama.",

    date: "12 SEP 2026",
    dateISO: "2026-09-12T11:00:00+02:00",

    venue: "Restoran Glamour",

    showCalendarButton: false,
    showDressCode: false,

    events: [
      {
        label: "Skup svatova kod mladoženje",
        time: "11:00",
        icon: "gathering",
        location: "Porodična kuća mladoženje",
      },
      {
        label: "Crkveno venčanje",
        time: "13:30",
        icon: "church",
        location: "Hram Svetog Save",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hram+Svetog+Save+Beograd",
      },
      {
        label: "Skup gostiju",
        time: "15:30",
        icon: "gathering",
        location: "Restoran Glamour",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Restoran+Glamour",
      },
      {
        label: "Građansko venčanje",
        time: "16:00",
        icon: "civil",
        location: "Restoran Glamour",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Restoran+Glamour",
      },
    ],

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Restoran+Glamour",

    note: "Molimo vas da svoj dolazak potvrdite do 01.09.2026.",
    rsvpDeadline: "01.09.2026.",
    rsvpDeadlineISO: "2026-09-01",
  }),
},
{
  slug: "milena-luka",
  type: "wedding",
  template: "playing-card",

  brideName: "Milena",
  groomName: "Luka",

  weddingDate: "14 SEP 2026",
  weddingTime: "17:00",
  venue: "Beograd",

  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    date: "14 SEP 2026",
    dateISO: "2026-09-14T17:00:00+02:00",

    venue: "Beograd",

    showCalendarButton: true,
    showDressCode: false,

    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:30",
        icon: "gathering",
        location: "Beograd",
        address: "Beograd",
        mapLink: "https://maps.google.com/?q=Beograd",
        buttonText: "Pogledaj lokaciju",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Beograd",
        address: "Beograd",
        mapLink: "https://maps.google.com/?q=Beograd",
        buttonText: "Pogledaj lokaciju",
      },
      {
        label: "Večera i proslava",
        time: "18:30",
        icon: "restaurant",
        location: "Beograd",
        address: "Beograd",
        mapLink: "https://maps.google.com/?q=Beograd",
        buttonText: "Pogledaj lokaciju",
      },
    ],

    mapLink: "https://maps.google.com/?q=Beograd",

    note: "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
  }),
},
{
  slug: "tamara-viktor-calla",
  type: "wedding",
  template: "calla-lace",

  brideName: "Tamara",
  groomName: "Viktor",

  weddingDate: "14.06.2026.",
  weddingTime: "16:00",
  venue: "Restoran Elegance, Beograd",

  backgroundImage: "/images/calla-lace-bg.jpg",
  videoSrc: "/videos/tamara-viktor-calla.mp4",
  musicSrc: "/music/olja-milos.mp3",

  details: createDetails({
    backgroundImage: "/images/calla-lace-bg.jpg",
    heroText: "sa radošću vas pozivaju da budete deo njihovog dana",

    date: "14.06.2026.",
    dateISO: "2026-06-14T16:00:00+02:00",
rsvpImage: "/images/italian-rsvp/tamara-viktor-calla-rsvp.jpg",
 events: [
  {
    label: "Okupljanje gostiju",
    time: "15:30",
    icon: "gathering",
    location: "Restoran Elegance, Beograd",
    mapLink: "https://maps.google.com/?q=Restoran+Elegance+Beograd",
  },
  {
    label: "Svečana ceremonija",
    time: "16:00",
    icon: "civil",
    location: "Restoran Elegance, Beograd",
    mapLink: "https://maps.google.com/?q=Restoran+Elegance+Beograd",
  },
  {
    label: "Čestitanje i fotografisanje",
    time: "16:30",
    icon: "toast",
    location: "Restoran Elegance, Beograd",
    mapLink: "https://maps.google.com/?q=Restoran+Elegance+Beograd",
  },
  {
    label: "Svečani ručak / večera",
    time: "17:30",
    icon: "restaurant",
    location: "Restoran Elegance, Beograd",
    mapLink: "https://maps.google.com/?q=Restoran+Elegance+Beograd",
  },
  {
    label: "Prvi ples",
    time: "20:00",
    icon: "party",
    location: "Restoran Elegance, Beograd",
    mapLink: "https://maps.google.com/?q=Restoran+Elegance+Beograd",
  },
  {
    label: "Torta",
    time: "22:00",
    icon: "cake",
    location: "Restoran Elegance, Beograd",
    mapLink: "https://maps.google.com/?q=Restoran+Elegance+Beograd",
  },
],

    showDressCode: false,
    mapLink: "https://maps.google.com/?q=Restoran+Elegance+Beograd",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
{
  slug: "nina-nemanja",
  type: "wedding",
  template: "italian-envelope-video",

  brideName: "Nina",
  groomName: "Nemanja",

  weddingDate: "12.06.2027.",
  weddingTime: "15:30",
  venue: "Villa Jelena, Beograd",

  videoSrc: "/videos/nina-nemanja.mp4",


  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    rsvpImage: "/images/italian-rsvp/nina-nemanja-rsvp.jpg",
    rsvpPhotoTitle: "Vidimo se!",

    heroText: "Naš poseban dan",
    showCalendarButton: true,

    date: "12.06.2027.",
    dateISO: "2027-06-12T15:30:00+02:00",

    cloudLeft: "/images/italian-clouds/nina-nemanja-cloud-left.svg",
    cloudRight: "/images/italian-clouds/nina-nemanja-cloud-right.svg",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        icon: "gathering",
        location: "Villa Jelena, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Villa+Jelena+Beograd",
      },
      {
        label: "Ceremonija venčanja",
        time: "16:30",
        icon: "civil",
        location: "Bašta restorana Villa Jelena",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Villa+Jelena+Beograd",
      },
      {
        label: "Svečana večera",
        time: "18:00",
        icon: "restaurant",
        location: "Villa Jelena, svečana sala",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Villa+Jelena+Beograd",
      },
      {
        label: "Žurka",
        time: "20:30",
        icon: "party",
        location: "Villa Jelena, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Villa+Jelena+Beograd",
      },
    ],

    mapLink: "https://www.google.com/maps/search/?api=1&query=Villa+Jelena+Beograd",

    note: "Molimo vas da svoj dolazak potvrdite do 25. maja.",
  }),
},
{
  slug: "test-silk-date-flow",
  type: "wedding",
  template: "silk-date-flow",

  brideName: "Ivana",
  groomName: "Aleksa",

  videoSrc: "/videos/test-silk-date-flow4.mp4",
  fontMode: "dark",

  weddingDate: "11 AVG 2026",
  weddingTime: "14:30",
  venue: "Restoran Primer, Beograd",



  details: createDetails({
    // fallback / opšta slika
    backgroundImage: "/images/silk-date-flow-bg.jpg",

    // Slika za prvi deo invitation card-a: imena + datum + kalendar
    cardBackground: "/images/date-flow-bg.jpg",

    // Slika za drugi deo: Raspored događaja
    scheduleBackground: "/images/date-flow-schedule-bg.jpg",

    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    date: "11 AVG 2026",
    dateISO: "2026-08-11T14:30:00+02:00",

    showCalendarButton: true,

    events: [
      {
        label: "Skup gostiju",
        time: "12:00",
        location: "Restoran Primer, Beograd",
        note: "Vreme prijatnog čekanja uz osveženje i upoznavanje sa drugim gostima.",
        icon: "gathering",
      },
      {
        label: "Ceremonija",
        time: "14:30",
        location: "Restoran Primer, Beograd",
        note: "Vi ćete prisustvovati sklapanju naše veze i naše sreće.",
        icon: "civil",
      },
      {
        label: "Večera",
        time: "17:00",
        location: "Restoran Primer, Beograd",
        note: "Nastavljamo slavlje uz večeru, muziku i lepe trenutke.",
        icon: "restaurant",
      },
    ],

    mapLink: "https://maps.google.com/?q=Beograd",
    note: "Molimo vas da svoj dolazak potvrdite na vreme.",
  }),
},
{
  slug: "nadja-ivan",
  type: "wedding",
  template: "silk",
  script: "cyrillic",

  brideName: "Нађа",
  groomName: "Иван",

  videoSrc: "/videos/nadja-ivan.mp4",


  fontMode: "light",

  weddingDate: "1 АВГ 2026",
  weddingTime: "14:00",
  venue: "Вила Лаванда",

  backgroundImage: "/images/nadja-ivan-minimal.jpg",

  details: createDetails({
    welcomeText:
      "Са радошћу вас позивамо да будете део нашег најлепшег дана и да заједно прославимо почетак нашег новог поглавља.",

    date: "01.08.2026.",
    dateISO: "2026-08-01T14:00:00+02:00",

    venue: "Вила Лаванда",

    showCalendarButton: true,
    calendarDurationHours: 9,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Vila+Lavanda",

    showLanguageSwitcher: true,
    defaultLanguage: "sr",
    languages: ["sr", "en"],
    languageLabels: {
      sr: "SR",
      en: "EN",
    },

    translations: {
      en: {
        script: "latin",

        brideName: "Nadja",
        groomName: "Ivan",

        weddingDate: "1 AUG 2026",
        weddingTime: "2:00 PM",
        venue: "Villa Lavanda",

        details: {
          welcomeText:
            "With great joy, we invite you to be part of our most beautiful day and celebrate the beginning of our new chapter together.",

          date: "1 AUG 2026",
          venue: "Villa Lavanda",

          events: [
            {
              label: "Gathering at the bride's family home",
              time: "2:00 PM",
              icon: "gathering",
              location: "Bride's family home",
            },
            {
              label: "Church wedding ceremony",
              time: "4:00 PM",
              icon: "church",
              location: "Church of Saint Nicholas",
              mapLink:
                "https://www.google.com/maps/search/?api=1&query=Church+of+Saint+Nicholas",
            },
            {
              label: "Guest gathering",
              time: "5:30 PM",
              icon: "restaurant",
              location: "Villa Lavanda",
              mapLink:
                "https://www.google.com/maps/search/?api=1&query=Villa+Lavanda",
            },
            {
              label: "Civil wedding ceremony",
              time: "6:30 PM",
              icon: "civil",
              location: "Villa Lavanda",
              mapLink:
                "https://www.google.com/maps/search/?api=1&query=Villa+Lavanda",
            },
            {
              label: "Dinner and celebration",
              time: "7:30 PM",
              icon: "restaurant",
              location: "Villa Lavanda",
              mapLink:
                "https://www.google.com/maps/search/?api=1&query=Villa+Lavanda",
            },
          ],

          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Villa+Lavanda",

          note: "Please confirm your attendance by July 15, 2026.",
          rsvpText: "Please confirm your attendance by July 15, 2026.",
          rsvpDeadline: "15 JUL 2026",
          rsvpDeadlineISO: "2026-07-15",
        },
      },
    },

    events: [
      {
        label: "Скуп код младе",
        time: "14:00",
        icon: "gathering",
        location: "Породична кућа младе",
      },
      {
        label: "Црквено венчање",
        time: "16:00",
        icon: "church",
        location: "Црква Светог Николе",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Nikole",
      },
      {
        label: "Окупљање гостију",
        time: "17:30",
        icon: "gathering",
        location: "Вила Лаванда",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Vila+Lavanda",
      },
      {
        label: "Грађанско венчање",
        time: "18:30",
        icon: "civil",
        location: "Вила Лаванда",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Vila+Lavanda",
      },
      {
        label: "Вечера и прослава",
        time: "19:30",
        icon: "restaurant",
        location: "Вила Лаванда",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Vila+Lavanda",
      },
    ],

    showDressCode: false,
    dressCodeTitle: "",
    dressCodePalette: [],
    dressCodeNote: "",

    note: "Молимо вас да свој долазак потврдите до 15.07.2026. године.",
    rsvpText: "Молимо вас да свој долазак потврдите до 15.07.2026. године.",
    rsvpDeadline: "15.07.2026.",
    rsvpDeadlineISO: "2026-07-15",
  }),
},

{
  slug: "milica-nemanja-photo",
  type: "wedding",
  template: "silk-photo-script",
  script: "latin",

  brideName: "Milica",
  groomName: "Nemanja",

  // Silk intro
  backgroundImage: "/images/silk-intro.jpg",
  videoSrc: "/videos/milica-nemanja-2.mp4",

  // Muzika — izbriši ako je nećeš
  musicSrc: "/music/wedding-song.mp3",

  weddingDate: "12. septembar 2026.",
  weddingTime: "16:00",
  venue: "Vila Jelena",

  introText:
    "Sa radošću vas pozivamo da budete deo našeg dana.",

  details: {
    script: "latin",

    dateISO: "2026-09-12T16:00:00+02:00",
    dateDisplay: "12.09.2026.",

    // Fotografija u pozadini invitation card-a
    cardBackgroundImage: "/images/invitation-background-1.jpg",

    // Možeš potpuno da izbrišeš ovu stavku.
    // Tada će automatski biti center.
    cardBackgroundPosition: "center",

    // Fotografija u pozadini RSVP-a i countdown-a
    sectionBackgroundImage: "/images/invitation-background-1.jpg",
    sectionBackgroundPosition: "center",

    // Srce između imena
    nameConnector: "heart",

    invitationKicker: "Pozivnica za venčanje",

    welcomeText:
      "Sa velikom radošću vas pozivamo da svojim prisustvom ulepšate početak našeg zajedničkog života.",

    events: [
      {
        time: "14:30",
        label: "Crkveno venčanje",
        location: "Hram Svetog Save",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hram+Svetog+Save",
        icon: "church",
      },
      {
        time: "16:00",
        label: "Okupljanje gostiju",
        location: "Vila Jelena",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Vila+Jelena",
        icon: "gathering",
      },
      {
        time: "17:00",
        label: "Građansko venčanje",
        location: "Vila Jelena",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Vila+Jelena",
        icon: "civil",
      },
      {
        time: "18:00",
        label: "Večera i proslava",
        location: "Vila Jelena",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Vila+Jelena",
        icon: "party",
      },
    ],

    // Donji blok sa glavnom lokacijom
    locationTitle: "Čekamo vas",
    locationPrefix: "na adresi",

    venue: "Vila Jelena",
    venueAddress: "Bulevar venčanja 12, Beograd",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Vila+Jelena",

    mapButtonText: "Pogledaj lokaciju",

    // Dress code
    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodeNote: "Svečano i elegantno",

    dressCodePalette: [
      "#e8dfd2",
      "#c5ad91",
      "#826d5f",
      "#4f463f",
    ],

    note:
      "Molimo vas da dolazak potvrdite najkasnije do 20. avgusta 2026.",

    // RSVP
    rsvpKicker: "Potvrda dolaska",
    rsvpTitle: "Radujemo se vašem odgovoru",

    rsvpSubtitle:
      "Molimo vas da potvrdite dolazak najkasnije do 20. avgusta.",

    rsvpButtonText: "Pošalji potvrdu",
    rsvpMaxGuests: 10,

    // Postim / ne postim
    showFastingOption: true,

    // Countdown
    countdownKicker: "Odbrojavamo zajedno",
    countdownTitle: "Do našeg dana je ostalo",

    countdownNote:
      "Jedva čekamo da ovaj poseban trenutak podelimo sa vama.",

    countdownFinishedTitle: "Naš dan je stigao",
    countdownFinishedNote: "Vidimo se na proslavi!",

    // Dodavanje događaja u kalendar
    showCalendarButton: true,
    calendarButtonText: "Dodaj u kalendar",

    calendarHint:
      "Sačuvajte datum venčanja u svom telefonu.",

theme: {
  backgroundColor: "#dedbd6",

  // Osnovni tekst
  mainText: "#554f4b",
  softText: "#706965",
  mutedText: "#908985",

  // Imena, srce, vremena i detalji
  accent: "#a18d7d",
  accentStrong: "#806e61",
  onAccent: "#f8f5f1",

  locationSoftText: "#8b796c",

  // Providna kartica
  cardPaper: "rgba(245, 243, 240, 0.65)",
  cardBorder: "rgba(90, 82, 76, 0.20)",
  cardInnerBorder: "rgba(90, 82, 76, 0.12)",
  cardShadow: "rgba(45, 42, 40, 0.14)",

  // Filter preko fotografije
  cardPhotoOverlay: "rgba(220, 217, 213, 0.06)",
  cardPhotoOverlayBottom: "rgba(218, 214, 210, 0.25)",

  // RSVP i countdown
  sectionOverlay: "rgba(225, 222, 218, 0.30)",
  cardBg: "rgba(244, 242, 239, 0.42)",
  inputBg: "rgba(248, 246, 243, 0.58)",

  rsvpButtonText: "#f8f5f1",
},
  },
},
{
  slug: "marko-rodjendan",
  type: "birthday",
  template: "birthday-glass-luxury",

  brideName: "Marko",

  weddingDate: "12.09.2026.",
  weddingTime: "19:00",
  venue: "Lumière Event Center",

  backgroundImage: "/images/birthday-glass-bg.jpg",
  introBackgroundImage: "/images/birthday-glass-intro.jpg",
  musicSrc: "/music/marko-18.mp3",
  uploadCoverImage: "/images/upload/birthday-glass-upload.jpg",

  details: createDetails({
    age: 18,

    welcomeText:
      "Pozivamo vas da zajedno proslavimo Markov 18. rođendan.",

    date: "12.09.2026.",
    dateISO: "2026-09-12T19:00:00+02:00",

    rsvpSignature: "Marko",

    venue: "Lumière Event Center",
    locationName: "Lumière Event Center",
    locationAddress: "Beograd",

    mapLink:
      "https://maps.google.com/?q=Lumiere+Event+Center+Beograd",

    note: "Molimo vas da potvrdite dolazak do 01.09.",
    rsvpDeadline: "01.09.2026.",

    showCalendarButton: true,

    showDressCode: false,
    dressCodeTitle: "Dress code",
    dressCodePalette: ["#050403", "#d8aa68", "#f6ead4", "#17311f"],
    dressCodeNote:
      "Elegantne kombinacije u tamnim i zlatnim tonovima su dobrodošle.",
  }),
},

{
  slug: "masa-1",
  type: "birthday",
  template: "birthday-eva",
  script: "latin",

  brideName: "Maša",
  title: "Prvi rođendan",

  videoSrc: "/videos/eva-1.mp4",

  weddingDate: "6. septembar 2026.",
  weddingTime: "16:00",
  venue: "Vila Jelena",

  musicSrc: "/music/eva-1.mp3",

  introPreviewImage: "/images/masa/masa-intro-bg.png",
  babyImage: "/images/masa/masa-bear.svg",
  introText: "slavi svoj prvi rođendan",

  backgroundImage: "/images/eva/eva-bg.png",

  details: createDetails({
    welcomeText: "Radujemo se vašem dolasku!",

    date: "6. septembar 2026.",
    dateISO: "2026-09-06T16:00:00+02:00",

    venue: "Vila Jelena",

    note: "Molimo vas da dolazak potvrdite do 25. avgusta.",
    rsvpText: "Molimo vas da dolazak potvrdite do 25. avgusta.",

    showCalendarButton: false,
    calendarDurationHours: 4,
  }),
},
{
  slug: "jovan-1",
  type: "birthday",
  template: "birthday-eva",
  script: "latin",

  brideName: "Jovan",
  title: "Prvi rođendan",

  videoSrc: "/videos/vuk-1.mp4",

  weddingDate: "20. septembar 2026.",
  weddingTime: "17:00",
  venue: "Sala Garden",

  musicSrc: "/music/eva-1.mp3",

  introPreviewImage: "/images/jovan/jovan-intro-bg.png",
  babyImage: "/images/jovan/jovan-bear.svg",
  introText: "slavi svoj prvi rođendan",

    backgroundImage: "/images/eva/eva-bg.png",

  details: createDetails({
    welcomeText: "Radujemo se vašem dolasku!",

    date: "20. septembar 2026.",
    dateISO: "2026-09-20T17:00:00+02:00",

    venue: "Sala Garden",

    note: "Molimo vas da dolazak potvrdite do 10. septembra.",
    rsvpText:
      "Molimo vas da dolazak potvrdite do 10. septembra.",

    showCalendarButton: false,
    calendarDurationHours: 4,
  }),
},

{
  slug: "sofija-nikola",
  type: "wedding",
  template: "silk-photo-script",
  script: "latin",

  brideName: "Sofija",
  groomName: "Nikola",

  // Silk intro
  backgroundImage: "/images/silk-intro.jpg",
  videoSrc: "/videos/sofija-andrej.mp4",

  // Muzika
  musicSrc: "/music/sofija-andrej.mp3",

  weddingDate: "10. oktobar 2026.",
  weddingTime: "16:30",
  venue: "Vila Aleksandar, Beograd",

  introText:
    "Sa radošću vas pozivamo da zajedno sa nama proslavite početak našeg zajedničkog života.",

  details: {
    script: "latin",

    dateISO: "2026-10-10T16:30:00+02:00",
    dateDisplay: "10.10.2026.",

    // Fotografija u pozadini invitation card-a
    cardBackgroundImage:
      "/images/sofija-andrej-invitation.jpg",
    cardBackgroundPosition: "center",

    // Fotografija u pozadini RSVP-a i countdown-a
    sectionBackgroundImage:
      "/images/sofija-andrej-invitation.jpg",
    sectionBackgroundPosition: "center",

    // Srce između imena
    nameConnector: "heart",

    invitationKicker: "Pozivnica za venčanje",

    welcomeText:
      "Sa velikom radošću vas pozivamo da svojim prisustvom uveličate naš poseban dan i budete deo uspomena koje ćemo zauvek čuvati.",

    events: [
      {
        time: "15:00",
        label: "Crkveno venčanje",
        location: "Hram Svetog Aleksandra Nevskog, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hram+Svetog+Aleksandra+Nevskog+Beograd",
        icon: "church",
      },
      {
        time: "16:30",
        label: "Okupljanje gostiju",
        location: "Vila Aleksandar, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Vila+Aleksandar+Beograd",
        icon: "gathering",
      },
      {
        time: "17:30",
        label: "Građansko venčanje",
        location: "Vila Aleksandar, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Vila+Aleksandar+Beograd",
        icon: "civil",
      },
      {
        time: "18:00",
        label: "Večera i proslava",
        location: "Vila Aleksandar, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Vila+Aleksandar+Beograd",
        icon: "party",
      },
    ],

    // Donji blok sa glavnom lokacijom
    locationTitle: "Čekamo vas",
    locationPrefix: "na adresi",

    venue: "Vila Aleksandar",
    venueAddress: "Beograd",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Vila+Aleksandar+Beograd",

    mapButtonText: "Pogledaj lokaciju",

    // Bez dress code-a
    showDressCode: false,

    note:
      "Molimo vas da dolazak potvrdite najkasnije do 20. septembra 2026.",

    // RSVP
    rsvpKicker: "Potvrda dolaska",
    rsvpTitle: "Radujemo se vašem odgovoru",

    rsvpSubtitle:
      "Molimo vas da potvrdite dolazak najkasnije do 20. septembra.",

    rsvpButtonText: "Pošalji potvrdu",
    rsvpMaxGuests: 10,

    showFastingOption: true,

    // Countdown
    countdownKicker: "Odbrojavamo zajedno",
    countdownTitle: "Do našeg dana je ostalo",

    countdownNote:
      "Jedva čekamo da ovaj poseban dan podelimo sa vama.",

    countdownFinishedTitle: "Naš dan je stigao",
    countdownFinishedNote: "Vidimo se na proslavi!",

    showCalendarButton: false,

    theme: {
      // Topla ivory pozadina
      backgroundColor: "#f3eeea",

      // Tekst — gotovo sve u istoj toploj tamnoj nijansi
      mainText: "#443839",
      softText: "#69595b",
      mutedText: "#8a797b",

      // Glavna bordo boja
      accent: "#741f35",
      accentStrong: "#541525",

      onAccent: "#fffaf7",

      locationSoftText: "#741f35",

      // Kartica
      cardPaper: "rgba(255, 252, 249, 0.3)",
      cardBorder: "rgba(84, 21, 37, 0.20)",
      cardInnerBorder: "rgba(84, 21, 37, 0.12)",
      cardShadow: "rgba(48, 31, 35, 0.16)",

      // Fotografija — vrlo blag bordo/ivory filter
      cardPhotoOverlay:
        "rgba(255, 249, 246, 0.03)",

      cardPhotoOverlayBottom:
        "rgba(92, 34, 48, 0.16)",

      // RSVP + countdown
      sectionOverlay:
        "rgba(248, 242, 239, 0.34)",

      cardBg:
        "rgba(255, 252, 250, 0.54)",

      inputBg:
        "rgba(255, 253, 251, 0.2)",

      // Dugme
      rsvpButtonText: "#fffaf7",
    },
  },
},

{
  slug: "andrea-david",
  type: "wedding",
  template: "monogram-video",
  script: "latin",

  brideName: "Andrea",
  groomName: "David",

  weddingDate: "10.08.2028.",
  weddingTime: "17:00",

  venue: "Restoran Elegance, Beograd",

  // VIDEO NA POČETNOM EKRANU
  videoSrc: "/videos/andrea-david.mp4",

  // POZADINA GLAVNE POZIVNICE
  backgroundImage: "/images/andrea-david-minimal.jpg",

  // opciono
  musicSrc: "/music/andrea-david.mp3",

  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    date: "10.08.2028.",
    dateISO: "2028-08-10T17:00:00+02:00",

    venue: "Restoran Elegance, Beograd",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        icon: "gathering",
        location: "Restoran Elegance, Beograd",
        mapLink:
          "https://maps.google.com/?q=Restoran+Elegance+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Restoran Elegance, Beograd",
        mapLink:
          "https://maps.google.com/?q=Restoran+Elegance+Beograd",
      },
      {
        label: "Večera i proslava",
        time: "18:30",
        icon: "restaurant",
        location: "Restoran Elegance, Beograd",
        mapLink:
          "https://maps.google.com/?q=Restoran+Elegance+Beograd",
      },
    ],

    showDressCode: false,

    showCalendarButton: true,

    note:
      "Molimo vas da svoj dolazak potvrdite do 25. jula 2028.",
  }),
},
{
  slug: "vuk-hearts-demo",
  type: "birthday",
  template: "birthday-hearts",
  script: "latin",

  brideName: "Vuk",

  weddingDate: "10.10.2026.",
  weddingTime: "15:00",
  venue: "Mesto proslave",

  backgroundImage: "/images/vuk-bg.jpg",

  // Fotografije u srcima
  image1: "/images/vuk-1-1.jpg",
  image2: "/images/vuk-1-2.jpg",
  image3: "/images/vuk-1-3.jpg",

  details: {
    age: 1,

    date: "10.10.2026.",
    dateISO: "2026-10-10T15:00:00+02:00",
  introBackgroundImage: "/images/vuk-bg.jpg",
    venue: "Mesto proslave",
    backgroundImage: "/images/vuk-bg.jpg",

    welcomeText:
      "Pozivamo vas da zajedno proslavimo Vukov prvi rođendan.",

    rsvpText:
      "Najlepše uspomene stvaramo zajedno.",

    note:
      "Radujemo se vašem dolasku!",

    rsvpDeadline: "01.10.2026.",
    rsvpDeadlineISO: "2026-10-01",

    showCalendarButton: false,
    showDressCode: false,

    // Fotografije za BirthdaySplitInvitationCard
    sliderImages: [
      "/images/vuk-1.jpg",
      "/images/vuk-2.jpg",
      "/images/vuk-3.jpg",
    ],

    events: [
      {
        label: "Proslava rođendana",
        time: "15:00",
        icon: "cake",
        location: "Mesto proslave",
      },
    ],
  },
},
{
  slug: "vuk-scratch-demo",
  type: "birthday",
  template: "birthday-scratch",
  script: "latin",

  brideName: "Vuk",
  childName: "Vuk",

  weddingDate: "10.10.2026.",
  weddingTime: "15:00",
  venue: "Mesto proslave",

  /*
   * Fallback pozadina.
   * Koriste je i invitation card / RSVP / countdown
   * ako nema posebne slike u details.
   */
  backgroundImage: "/images/vuk-bg-1.jpg",

  details: {
    age: 1,

    date: "10.10.2026.",
    dateISO: "2026-10-10T15:00:00+02:00",

    /* =========================================
       SCRATCH INTRO
    ========================================= */

    // pozadina celog introa
    scratchIntroBackgroundImage: "/images/vuk-bg-1.jpg",

    // slika u ovalnom okviru koju gost grebe
    scratchImage: "/images/viktor-1-3.jpg",

    /* =========================================
       INVITATION CARD
    ========================================= */

    cardBackgroundImage: "/images/vuk-bg-1.jpg",

    cardKicker: "Malo srce, velika ljubav",

    cardSubtitle:
      "slavi svoj prvi rođendan",

    welcomeText:
      "Pozivamo vas da zajedno proslavimo Vukov prvi rođendan.",

    /* =========================================
       DOGAĐAJ
    ========================================= */

    venue: "Mesto proslave",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Mesto+proslave",

    events: [
      {
        label: "Proslava rođendana",
        time: "15:00",
        icon: "cake",
        location: "Mesto proslave",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Mesto+proslave",
      },
    ],

    /* =========================================
       RSVP
    ========================================= */

    rsvpSubtitle:
      "Radovaćemo se da zajedno proslavimo Vukov prvi rođendan.",

    rsvpNote:
      "Molimo vas da dolazak potvrdite do 01.10.2026.",

    rsvpDeadline: "01.10.2026.",
    rsvpDeadlineISO: "2026-10-01",

    /* =========================================
       COUNTDOWN
    ========================================= */

    countdownKicker: "ODBROJAVAMO",

    countdownTitle:
      "Još malo do slavlja",

    countdownSubtitle:
      "Svakim danom smo sve bliže jednoj posebnoj uspomeni.",

    /* =========================================
       KALENDAR
    ========================================= */

    showCalendarButton: true,
    calendarDurationHours: 4,

    showDressCode: false,

    note:
      "Jedva čekamo da ovaj poseban dan podelimo sa vama.",
  },
},


{
  slug: "mila-teddy-demo",
  type: "birthday",
  template: "birthday-teddy-elegant",
  script: "latin",

  brideName: "Mila",
  childName: "Mila",

  weddingDate: "25.10.2026.",
  weddingTime: "16:00",
  venue: "Sala Bellissima, Beograd",

  // OVO JE ONA SLIKA SA MEDOM KOJU SI POSLALA
  backgroundImage: "/images/teddy-heart-intro.png",

  // slike koje može da koristi BirthdayHeartsInvitationCard
  image1: "/images/mila-1.jpg",
  image2: "/images/mila-2.jpg",
  image3: "/images/mila-3.jpg",

  details: createDetails({
    age: 1,

    date: "25.10.2026.",
    dateISO: "2026-10-25T16:00:00+01:00",

    venue: "Sala Bellissima, Beograd",

    welcomeText:
      "Jedna godina osmeha, zagrljaja i najlepših trenutaka. Pozivamo vas da zajedno sa nama proslavite Milin prvi rođendan.",

    rsvpText:
      "Najlepši dani postaju još lepši kada ih delimo sa dragim ljudima.",

    events: [
      {
        label: "Proslava rođendana",
        time: "16:00",
        icon: "cake",
        location: "Sala Bellissima, Beograd",
        mapLink:
          "https://maps.google.com/?q=Beograd",
      },
    ],

    sliderImages: [
      "/images/mila-1.jpg",
      "/images/mila-2.jpg",
      "/images/mila-3.jpg",
    ],

    showCalendarButton: false,
    showDressCode: false,

    note:
      "Molimo vas da svoj dolazak potvrdite do 18. oktobra.",
  }),
},

{
  slug: "save-ana-nikola",

  type: "save-the-date",
  template: "save-the-date-petals",

  /* ===============================
     PISMO
  ================================ */

  script: "cyrillic",

  brideName: "Ана",
  groomName: "Никола",

  weddingDate: "19.06.2027.",
  venue: "Београд",

  details: {
    ...createDetails({
      date: "19.06.2027.",
      dateISO: "2027-06-19",
      venue: "Београд",
    }),

    saveTheDate: {
      /* ===============================
         PISMO
      ================================ */

      script: "cyrillic",

      /* ===============================
         LATICE
      ================================ */

      petalImageSrc:
        "/images/save-the-date/white-rose-petals.webp",

      /* ===============================
         SCRATCH SRCE
      ================================ */

      heartImageSrc:
        "/images/save-the-date/mint-glass-heart.webp",

      /*
        Koliko srca treba da se ogrebe
        pre automatskog otkrivanja.
      */
      revealThreshold:
        0.46,

      /* ===============================
         HEART THEME
      ================================ */

      /*
        Koliko će srce ostati vidljivo
        nakon otkrivanja.
      */
      heartRevealOpacity:
        0.33,

      /*
        Podešavanje izgleda srca.
        Ovo su vrednosti za mint varijantu.
      */
      heartSaturation:
        0.72,

      heartBrightness:
        1.08,

      heartContrast:
        1.01,

      /* ===============================
         AKCENT
      ================================ */

      /*
        Koristi se za:
        &
        malo srce iznad countdown-a
        i druge sitne akcente.
      */
      accentColor:
        "#b79a72",

      /* ===============================
         BACKGROUND
      ================================ */

      backgroundImage:
        "/images/save-the-date/ana-nikola-bg-1.jpg",

      backgroundPosition:
        "center center",

      /*
        Manji broj =
        fotografija se jače vidi.

        0.30 = dosta vidljiva,
        ali tekst i dalje ostaje čitljiv.
      */
      backgroundOverlay:
        0.3,

      /*
        Osnovna boja iza slike.
      */
      pageBackground:
        "#f8f6f1",

      /* ===============================
         COUNTDOWN
      ================================ */

      showCountdown:
        true,

      /* ===============================
         KALENDAR
      ================================ */

      showCalendarButton:
        true,

      /*
        Save the Date nema tačno vreme.
        Dodaje se kao ALL-DAY događaj.
      */
      dateISO:
        "2027-06-19",

      calendarTitle:
        "Сачувајте датум - Ана & Никола",

      calendarDescription:
        "Сачувајте датум за наш посебан дан.",
    },
  },
},


{
  slug: "save-marija-luka",

  type: "save-the-date",
  template: "save-the-date-petals",

  brideName: "Marija",
  groomName: "Luka",

  weddingDate: "12.09.2027.",
  venue: "Beograd",

  script: "latin",

  details: {
    ...createDetails({
      date: "12.09.2027.",
      dateISO: "2027-09-12",
      venue: "Beograd",
    }),

    saveTheDate: {
      petalImageSrc:
        "/images/save-the-date/bordo-petals.webp",

      heartImageSrc:
        "/images/save-the-date/bordo-heart.webp",

      backgroundImage:
        "/images/save-the-date/marija-luka-bg.jpg",

      backgroundPosition:
        "center center",

      backgroundOverlay:
        0.1,

      revealThreshold:
        0.46,

      showCountdown:
        true,

      showCalendarButton:
        true,

      dateISO:
        "2027-09-12",

      calendarTitle:
        "Sačuvajte datum - Marija & Luka",

      calendarDescription:
        "Sačuvajte datum za naš poseban dan.",

      /* BORDO THEME */

      accentColor:
        "#8f4a5a",

      pageBackground:
        "#fbf7f8",

      heartRevealOpacity:
        0.01,

      heartSaturation:
        1,

      heartBrightness:
        1,

      heartContrast:
        1.02,

      /* TEKST U SRCU */

      nameColor:
        "#4a3037",

      dateColor:
        "#50383e",

      ampColor:
        "#8f3f52",

      nameTextShadow:
        "0 1px 1px rgba(255,255,255,0.30)",
    },
  },
},

{
  slug: "save-jovana-stefan",

  type: "save-the-date",
  template: "save-the-date-petals",

  /* ===============================
     PISMO
  ================================ */

  script: "latin",

  brideName: "Jovana",
  groomName: "Stefan",

  weddingDate: "25.07.2027.",
  venue: "Beograd",

  details: {
    ...createDetails({
      date: "25.07.2027.",
      dateISO: "2027-07-25",
      venue: "Beograd",
    }),

    saveTheDate: {
      /* ===============================
         PISMO
      ================================ */

      script: "latin",

      /* ===============================
         LATICE
      ================================ */

      petalImageSrc:
        "/images/save-the-date/pink-petals.webp",

      /* ===============================
         SRCE
      ================================ */

      heartImageSrc:
        "/images/save-the-date/rose-heart.webp",

      revealThreshold:
        0.46,

      /* ===============================
         BACKGROUND
      ================================ */

      backgroundImage:
        "/images/save-the-date/jovana-stefan-bg.jpg",

      backgroundPosition:
        "center center",

      backgroundOverlay:
        0.34,

      pageBackground:
        "#fdf8fa",

      /* ===============================
         COUNTDOWN
      ================================ */

      showCountdown:
        true,

      /* ===============================
         KALENDAR
      ================================ */

      showCalendarButton:
        true,

      dateISO:
        "2027-07-25",

      calendarTitle:
        "Sačuvajte datum - Jovana & Stefan",

      calendarDescription:
        "Sačuvajte datum za naš poseban dan.",

      /* ===============================
         THEME
      ================================ */

      accentColor:
        "#c88aa0",

      heartRevealOpacity:
        0.30,

      heartSaturation:
        0.95,

      heartBrightness:
        1.02,

      heartContrast:
        1.02,

      /* ===============================
         TEKST U SRCU
      ================================ */

      nameColor:
        "#5a4047",

      dateColor:
        "#6b4e56",

      ampColor:
        "#c88aa0",

      nameTextShadow:
        "0 1px 1px rgba(255,255,255,0.28)",
    },
  },
},

{
  slug: "save-iva-marko",

  type: "save-the-date",
  template: "save-the-date-envelope",

  brideName: "Iva",
  groomName: "Marko",

  weddingDate: "20.06.2027.",
  venue: "Beograd",

  details: {
    ...createDetails({
      date: "20.06.2027.",
      dateISO: "2027-06-20",
      venue: "Beograd",
    }),

    saveTheDate: {
      /* ===============================
         KOVERTA
      ================================ */

      envelopeTopImage:
        "/images/save-the-date/envelope/iva-marko-top.png",

      envelopeBottomImage:
        "/images/save-the-date/envelope/iva-marko-bottom.png",

      /* ===============================
         FINALNA POZADINA — PO SLUGU
         Ovo je velika slika preko celog ekrana
      ================================ */

      cardArtImage:
        "/images/save-the-date/iva-marko.png",

      backgroundPosition:
        "center top",

      backgroundOverlay: 0,

      /* ===============================
         BOJE
      ================================ */

      pageBackground:
        "#f1ece3",

      inkColor:
        "#6d5b4e",

      mutedColor:
        "#8c7462",

      accentColor:
        "#b79a72",

      /* ===============================
         COUNTDOWN / CALENDAR
      ================================ */

      showCountdown: true,

      countdownTitle:
        "Do našeg dana",

      showCalendarButton: true,

      dateISO:
        "2027-06-20",

      calendarTitle:
        "Sačuvajte datum - Iva & Marko",

      calendarDescription:
        "Sačuvajte datum za naš poseban dan.",

      /* ===============================
         TEKST
      ================================ */

      eyebrow:
        "ZAJEDNO SA SVOJIM PORODICAMA",

      message:
        "MOLIMO VAS DA SAČUVATE DATUM NAŠEG VENČANJA",

      signature:
        "Svečana pozivnica uskoro",

      connector:
        "I",

      /* ===============================
         INTRO
      ================================ */

      envelopeHint:
        "Dodirnite da otvorite pismo",
    },
  },
},

{
  slug: "save-tara-marko",
  type: "save-the-date",
  template: "save-the-date-film",
  script: "latin",
  brideName: "Tara",
  groomName: "Marko",
  weddingDate: "14.08.2027.",
  venue: "Beograd",
  details: {
    ...createDetails({
      date: "14.08.2027.",
      dateISO: "2027-08-14",
      venue: "Beograd",
    }),
    saveTheDate: {
      photo: "/images/save-the-date/film-demo.png",
      photoAlt: "Par u večernjem filmskom kadru",
      photoPosition: "center 43%",
      accentColor: "#d7b99d",
      filmLabel: "NAŠA PRIČA U KADROVIMA",
      closingText: "Pozivnica sa detaljima uskoro stiže.",
      showCountdown: false,
      showCalendarButton: true,
    },
  },
},
{
  slug: "save-sara-luka",

  type: "save-the-date",
  template: "save-the-date-envelope",

  brideName: "Sara",
  groomName: "Luka",

  weddingDate: "12.09.2027.",
  venue: "Beograd",
musicSrc: "/music/mina-dragan.mp3",
  details: {
    ...createDetails({
      date: "12.09.2027.",
      dateISO: "2027-09-12",
      venue: "Beograd",
    }),

    saveTheDate: {
      /* ===============================
         KOVERTA
      ================================ */

      envelopeTopImage:
        "/images/save-the-date/envelope/sara-luka-top.png",

      envelopeBottomImage:
        "/images/save-the-date/envelope/sara-luka-bottom.png",

      /* ===============================
         FULL SCREEN SLIKA
         Posebna za ovaj slug
      ================================ */

      cardArtImage:
        "/images/save-the-date/sara-luka.png",

      /* ===============================
         KARTICA U KOVERTI
      ================================ */

      paperColor:
        "#ffffff",

      /* ogromni inicijali */
      inkColor:
        "#766b63",

      /* datum */
      mutedColor:
        "#9b9189",

      /* ram / akcenti */
      accentColor:
        "#c9bdb2",

      /* ===============================
         COUNTDOWN + KALENDAR
      ================================ */

      showCountdown: true,

      countdownTitle:
        "Do našeg dana",

      showCalendarButton: true,

      dateISO:
        "2027-09-12",

      calendarTitle:
        "Sačuvajte datum - Sara & Luka",

      calendarDescription:
        "Sačuvajte datum za naš poseban dan.",

      /* ===============================
         TEKST
      ================================ */

      eyebrow:
        "ZAJEDNO SA SVOJIM PORODICAMA",

      message:
        "MOLIMO VAS DA SAČUVATE DATUM NAŠEG VENČANJA",

      signature:
        "Svečana pozivnica uskoro",

      connector:
        "I",

      /* ===============================
         INTRO
      ================================ */

      envelopeHint:
        "Dodirnite da otvorite pismo",
    },
  },
},

{
  slug: "save-ana-nikola-slot",

  type: "save-the-date",
  template: "save-the-date-photo-slot",

  script: "latin",

  brideName: "Ana",
  groomName: "Nikola",

  weddingDate: "19.06.2027.",
  venue: "Beograd",

  details: {
    ...createDetails({
      date: "19.06.2027.",
      dateISO: "2027-06-19",
      venue: "Beograd",
    }),

    saveTheDate: {
      /* =========================
         TEXT
      ========================== */

      heading: "SAČUVAJ DATUM!",
      openText: "OTVORI NAJAVU",
      replayText: "POGLEDAJ PONOVO",

      closingText:
        "Pozivnica sa detaljima uskoro stiže.",

      /* =========================
         FRAME
      ========================== */

      frameImage:
        "/images/save-the-date/photo-slot-frame.png",

      frameRatio: "4 / 5",

      /* =========================
         PHOTOS
      ========================== */

      photos: [
        "/images/save-the-date/ana-nikola-1.jpg",
        "/images/save-the-date/ana-nikola-2.jpg",
        "/images/save-the-date/ana-nikola-3.jpg",
      ],

      imageShape: "rect",

      /* =========================
         PHOTO STRIP POSITION
      ========================== */

      slotTop: "32%",

      slotWidth: "41%",

      stripWidth: "32%",

      slotAngle: "0deg",
      stripAngle: "0deg",

      /*
        Završna pozicija trake.
        Negativna vrednost je malo podiže.
      */
      stripRestTop: "-15px",

      stripFinalY: "9%",
      stripOvershootY: "11%",

      /* =========================
         PHOTO STRIP COLORS
      ========================== */

      stripBackground: "#fefdf9",
      stripTextColor: "#5b4a42",

      /* =========================
         BACKGROUND
      ========================== */

      backgroundColor: "#590b25",

      backgroundImage: null,

      backgroundPosition: "center",
      backgroundSize: "cover",

      backgroundOverlay:
        "radial-gradient(ellipse 95% 72% at 50% 46%, #771935 0%, rgba(89,11,37,0.65) 56%, #350617 100%)",

      /* =========================
         TEXT COLOR
      ========================== */

      textColor: "#f9f0e8",

      /* =========================
         SLOT
      ========================== */

      showSlotOverlay: true,

      /* =========================
         CALENDAR
      ========================== */

      showCalendarButton: true,

      dateISO: "2027-06-19",

      calendarTitle:
        "Ana & Nikola — Sačuvajte datum",

      calendarDescription:
        "Pozivnica sa detaljima uskoro stiže.",
    },
  },
},

{
  slug: "save-ana-nikola-video",
  type: "save-the-date",
  template: "save-the-date-oval-video",
  script: "latin",

  brideName: "Ana",
  groomName: "Nikola",
  weddingDate: "19.06.2027.",
  venue: "Beograd",

  details: {
    ...createDetails({
      date: "19.06.2027.",
      dateISO: "2027-06-19",
      venue: "Beograd",
    }),

    saveTheDate: {
      videoSrc: "/videos/sofija-andrej.mp4",
      revealThreshold: 0.46,
      showVideoSound: true,
      showCalendarButton: false,
    },
  },
},
{
  slug: "save-julia-charles-slot",

  type: "save-the-date",
  template: "save-the-date-photo-slot",

  script: "latin",

  brideName: "Julia",
  groomName: "Charles",

  weddingDate: "27.07.2028.",
  venue: "Beograd",

  details: {
    ...createDetails({
      date: "27.07.2028.",
      dateISO: "2028-07-27",
      venue: "Beograd",
    }),

    saveTheDate: {
      /* =========================
         TEKST
      ========================== */

      heading: "VENČAVAMO SE!",
      openText: "OTVORI NAJAVU",
      replayText: "POGLEDAJ PONOVO",

      closingText:
        "Pozivnica sa svim detaljima uskoro stiže.",

      /* =========================
         OKVIR
      ========================== */

      frameImage:
        "/images/save-the-date/photo-slot-black-frame.png",

      frameRatio: "4 / 7",

      sceneScale: "1.09",

      frameWidth:
        "min(74vw, 390px)",

      mobileFrameWidth:
        "min(calc(100vw - 20px), 420px)",

      /* =========================
         FOTOGRAFIJE
      ========================== */

      photos: [
        "/images/save-the-date/julia-charles-1.jpg",
        "/images/save-the-date/julia-charles-2.jpg",
        "/images/save-the-date/julia-charles-3.jpg",
      ],

      imageShape: "rect",

      /* =========================
         POZICIJA TRAKE / PROREZA
      ========================== */

      slotTop: "22.5%",

      slotWidth: "40%",

      stripWidth: "39%",

      stripRestTop: "0px",
      stripFinalY: "0%",
      stripOvershootY: "2%",

      stripAngle: "0deg",
      slotAngle: "0deg",

      /* =========================
         BOJE TRAKE
      ========================== */

      stripBackground:
        "#f8f8f5",

      stripTextColor:
        "#352f2d",

      /* =========================
         POZADINA
      ========================== */

      backgroundImage:
        "/images/save-the-date/red-background.jpg",

      backgroundColor:
        "#720000",

      backgroundPosition:
        "center center",

      backgroundSize:
        "cover",

      backgroundOverlay:
        "linear-gradient(rgba(60,0,0,0.02), rgba(60,0,0,0.02))",

      /* =========================
         BOJA TEKSTA
      ========================== */

      textColor:
        "#ffffff",

      /* =========================
         PROREZ
      ========================== */

      /*
        Okvir već ima nacrtan otvor,
        pa dodatni CSS prorez ne prikazujemo.
      */
      showSlotOverlay: false,

      /* =========================
         KALENDAR
      ========================== */

      showCalendarButton: true,

      dateISO:
        "2028-07-27",

      calendarTitle:
        "Julia & Charles — Sačuvajte datum",

      calendarDescription:
        "Pozivnica sa svim detaljima uskoro stiže.",
    },
  },
},

{
  slug: "save-kala-cipka-demo",
  type: "save-the-date",
  template: "save-the-date-calla-lace",
  script: "latin",

  brideName: "Ana",
  groomName: "Nikola",
  weddingDate: "19.06.2027.",
  venue: "Beograd",

  details: {
    ...createDetails({
      date: "19.06.2027.",
      dateISO: "2027-06-19",
      venue: "Beograd",
    }),

    saveTheDate: {
      language: "sr",
      dateISO: "2027-06-19",
      monogram: "AN",

      assets: {
        background: "/images/save-the-date/calla-lace/calla-background.png",
        envelope: "/images/save-the-date/calla-lace/ivory-envelope.png",
        envelopeOpen: "/images/save-the-date/calla-lace/ivory-envelope-open.png",
        lace: "/images/save-the-date/calla-lace/sheer-white-lace.png",
        paper: "",
      },

      colors: {
        paper: "#ffffff",
        ink: "#2f2c27",
        muted: "#6a675e",
        light: "#ffffff",
        accent: "#ededeb",
        laceText: "#ffffff",
        lacePanel: "rgba(255, 255, 255, .06)",
        envelopeMonogram: "#ffffff",
      },

      laceOpacity: 0.72,
      backgroundPosition: "center center",
      backgroundOverlay: 0.05,
      showCountdown: true,
      showCalendarButton: true,
    },
  },
},

{
  slug: "save-ana-nikola-envelope-video",

  type: "save-the-date",
  template: "save-the-date-envelope-video",
  script: "latin",

  brideName: "Ana",
  groomName: "Nikola",

  weddingDate: "19.06.2027.",
  venue: "Beograd",

  details: {
    ...createDetails({
      date: "19.06.2027.",
      dateISO: "2027-06-19",
      venue: "Beograd",
    }),

    saveTheDate: {
      /* ===============================
         KOVERTA
      ================================ */

      envelopeTopImage:
        "/images/save-the-date/envelope/ana-nikola-video-top.png",

      envelopeBottomImage:
        "/images/save-the-date/envelope/ana-nikola-video-bottom.png",

      /* ===============================
         VIDEO POSLE OTVARANJA PISMA
      ================================ */

      videoSrc:
        "/videos/save-the-date/ana-nikola.mp4",

      // opciono — slika dok se video ne učita
      videoPoster:
        "/images/save-the-date/ana-nikola-video-poster.jpg",

      videoPosition:
        "center center",

      // preporuka za telefon
      videoMuted: true,

      /* ===============================
         POSLE VIDEA — INICIJALI
      ================================ */

      monogram: "AN",

      // koliko dugo inicijali ostaju pre finalnog ekrana
      monogramDurationMs: 2300,

      monogramColor:
        "#ffffff",

      monogramBackground:
        "rgba(11, 10, 9, 0.78)",

      /* ===============================
         FINALNI SAVE THE DATE
      ================================ */

      cardArtImage:
        "/images/save-the-date/sara-luka.png",

      pageBackground:
        "#f1ece3",

      paperColor:
        "#fbf6ef",

      inkColor:
        "#6d5b4e",

      mutedColor:
        "#8c7462",

      accentColor:
        "#b79a72",

      /* ===============================
         COUNTDOWN
      ================================ */

      showCountdown: true,

      countdownTitle:
        "Do našeg dana",

      /* ===============================
         KALENDAR
      ================================ */

      showCalendarButton: true,

      dateISO:
        "2027-06-19",

      calendarTitle:
        "Sačuvajte datum - Ana & Nikola",

      calendarDescription:
        "Sačuvajte datum za naš poseban dan.",

      /* ===============================
         TEKST
      ================================ */

      eyebrow:
        "ZAJEDNO SA SVOJIM PORODICAMA",

      message:
        "MOLIMO VAS DA SAČUVATE DATUM NAŠEG VENČANJA",

      signature:
        "Svečana pozivnica uskoro stiže",

      connector:
        "I",

      /* ===============================
         INTRO
      ================================ */

      envelopeHint:
        "Dodirnite da otvorite pismo",
    },
  },
},

{
  slug: "ana-nikola-video",
  type: "wedding",
  template: "envelope-flap-video-minimal",
  script: "latin",

  brideName: "Ana",
  groomName: "Nikola",

  weddingDate: "21.11.2026.",
  weddingTime: "17:00",
  venue: "Hotel Vojvodina, Zrenjanin",

  /* VIDEO POSLE OTVARANJA KOVERTE */
  videoSrc: "/videos/ana-nikola.mp4",

  /* POZADINA MINIMAL INVITATION CARD-A */
  backgroundImage: "/images/ana-nemanja-minimal.jpg",

  /* MUZIKA KREĆE KADA SE ZAVRŠE VIDEO + INICIJALI */
  musicSrc: "/music/mina-dragan.mp3",

  details: {
    ...createDetails({
      backgroundImage: "/images/ana-nemanja-minimal.jpg",

      welcomeText:
        "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

      date: "21.11.2026.",
      dateISO: "2026-11-21T17:00:00+01:00",

      venue: "Hotel Sany",

      showCalendarButton: false,
      showDressCode: false,

      events: [
        {
          label: "Skup gostiju",
          time: "16:00",
          icon: "gathering",
          location: "Hotel Sany",
          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Hotel+Vojvodina+Trg+Slobode+3-5+Zrenjanin",
        },
        {
          label: "Venčanje",
          time: "17:00",
          icon: "civil",
          location: "Hotel Sany",
          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Hotel+Vojvodina+Trg+Slobode+3-5+Zrenjanin",
        },
      ],

      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Hotel+Vojvodina+Trg+Slobode+3-5+Zrenjanin",

      note:
        "Molimo vas da svoj dolazak potvrdite do 01.11.2026.",

      rsvpText:
        "Molimo vas da svoj dolazak potvrdite do 01.11.2026.",
    }),

    /* ========================================
       KOVERTA
       ======================================== */
    envelopeFlap: {
      hingePercent: 0,
    },

    /* ========================================
       KOVERTA → VIDEO → INICIJALI → POZIVNICA
       ======================================== */
    envelopeVideoFlow: {
      /* video */
      videoMuted: true,
      videoFit: "cover",
      videoPosition: "center center",

      /* koliko pre kraja videa počinje fade */
      videoFadeBeforeEnd: 0.8,

      /* koliko dugo stoje inicijali */
      initialsDuration: 2200,

      /* ekran sa inicijalima */
      initialsBackground: "#f4f0e9",
      initialsColor: "#514943",
      slashColor: "#8b7768",

      /* opciono — ako želiš ručno inicijale */
      brideInitial: "A",
      groomInitial: "N",
    },
  },
},

{
  slug: "sofija-luka-photo-zoom",
  type: "wedding",
  template: "photo-zoom-minimal",
  script: "latin",

  brideName: "Sofija",
  groomName: "Luka",

  weddingDate: "17.09.2027.",
  weddingTime: "17:00",
  venue: "Beograd",

  // Pozadina MinimalInvitationCard-a
  backgroundImage: "/images/photo-zoom-card-bg.jpg",

  // Ako želiš muziku:
  // musicSrc: "/music/tvoja-pesma.mp3",

  details: {
    ...createDetails({
      backgroundImage: "/images/photo-zoom-card-bg.jpg",

      welcomeText:
        "S ljubavlju vas pozivamo da budete deo početka naše zajedničke priče.",

      date: "17.09.2027.",
      dateISO: "2027-09-17T17:00:00+02:00",
      venue: "Beograd",

      showCalendarButton: true,
      calendarDurationHours: 8,
      showDressCode: false,

      events: [
        {
          label: "Crkveno venčanje",
          time: "16:00",
          icon: "church",
          location: "Crkva u Beogradu",
        },
        {
          label: "Građansko venčanje",
          time: "17:00",
          icon: "civil",
          location: "Restoran u Beogradu",
        },
        {
          label: "Proslava",
          time: "18:00",
          icon: "restaurant",
          location: "Restoran u Beogradu",
        },
      ],

      note: "Molimo vas da potvrdite dolazak do 01.09.2027.",
      rsvpText: "Molimo vas da potvrdite dolazak do 01.09.2027.",
    }),

    // Fotografija za intro i podešavanje zuma
    photoZoomIntro: {
      imageSrc: "/images/photo-zoom-demo.png",
      photoPosition: "50% 43%",
      initialZoom: 2.1,
      blackAndWhite: true,
      eyebrow: "Pozivnica za venčanje",
      buttonText: "Pogledaj pozivnicu",
    },
  },
},

{
  slug: "legenda-demo",
  type: "wedding",
  template: "legend-fantasy",
  script: "latin",

  brideName: "Jovana",
  groomName: "Marko",
  weddingDate: "12. jun 2027.",
  weddingTime: "17:00",
  venue: "Takovski vrt",

  details: {
    ...createDetails({
      date: "12. jun 2027.",
      dateISO: "2027-06-12T17:00:00+02:00",
      events: [],
      showDressCode: false,
    }),
    dateISO: "2027-06-12T17:00:00+02:00",
    timeZone: "Europe/Belgrade",
    showDressCode: false,
    welcomeText:
      "Pozivamo vas da zajedno sa nama proslavimo ljubav, prijateljstvo i početak našeg zajedničkog puta!",
    shireText:
      "Posle mnogih puteva, skretanja i avantura, naša priča je pronašla svoj Dom. Vreme je da zajedno stvaramo uspomene koje ćemo pamtiti zauvek i tako postati legenda.",
    events: [
      {
        time: "17:00",
        title: "Dugo očekivana zabava",
        place: "Takovski vrt",
        note: "Proslavimo ljubav, prijateljstvo i početak našeg zajedničkog puta.",
      },
    ],
    legendPlaces: [
      { title: "Proslava", name: "Takovski vrt", time: "17:00" },
    ],
    legendGuestInfo: [
      "Za sve drage goste koji dolaze iz inostranstva, obezbeđen je transfer od i do aerodroma.",
      "Za vaš komfor, obezbeđen je smeštaj na posebnim mestima, dostojnim svakog putnika.",
      "A da bi snaga bila uz nas tokom cele avanture, pobrinućemo se za obilje hrane i pića, kao u najboljim gozbama Hobita i Ljudi!",
    ],
    legendFamilyText: "S poštovanjem, porodice Milosavljević i Bašarić.",
    legendClosingText: "Radujemo se što ćete biti deo naše priče!",
    finalMessage: "Radujemo se što ćete biti deo naše priče!",
    legendMotto:
      "Nikada ne sumnjaj u male stvari u životu, jer upravo one mogu u potpunosti promeniti tok budućnosti.",
  },
},

{
  slug: "lumiere-demo",
  type: "wedding",
  template: "lumiere-editorial",
  script: "latin", // ili "cyrillic"; tada i imena/tekstove unesi ćirilicom

  brideName: "Ana",
  groomName: "Luka",
  weddingDate: "17. jul 2027.",
  weddingTime: "17:00",
  venue: "Vila Jelena, Beograd",
  musicSrc: "", // Ovde upiši putanju svoje postojeće muzike, npr. /music/ime.mp3.

  details: {
    ...createDetails({
      date: "17. jul 2027.",
      dateISO: "2027-07-17T17:00:00+02:00",
      venue: "Vila Jelena, Beograd",
      locationName: "Vila Jelena",
      locationAddress: "Beograd, Srbija",
      welcomeText:
        "Neke priče počnu sasvim tiho, a onda postanu ceo naš svet. Pozivamo vas da budete deo dana u kome našoj priči dodajemo jedno veliko — zauvek.",
      events: [
        { time: "15:30", label: "Okupljanje gostiju", location: "Vila Jelena, Beograd", icon: "gathering" },
        { time: "17:00", label: "Naše „da”", location: "Vila Jelena, Beograd", icon: "civil" },
        { time: "18:00", label: "Večera i zdravice", icon: "dinner" },
        { time: "19:30", label: "Prvi ples", icon: "party" },
        { time: "21:00", label: "Nešto slatko", icon: "cake" },
      ],
      showLocationButton: true,
      locationButtonText: "Pogledaj lokaciju",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Vila+Jelena+Beograd",
      showDressCode: true,
      dressCodeTitle: "Elegantno, u svom stilu.",
      dressCodeNote: "Obucite ono u čemu se osećate posebno. Crno-beli tonovi i bordo detalji lepo će se uklopiti u atmosferu našeg dana.",
      dressCodePalette: ["#ffffff", "#d6d6d6", "#171717", "#76172d"],
      dressCodeWomen: "Svečane haljine u crnim, sivim ili bordo tonovima. Belu prepuštamo mladi.",
      dressCodeMen: "Odelo ili elegantna kombinacija po vašem izboru.",
      rsvpOptions: {
        fasting: true,
        individualGuests: false, // true: svako ime se unosi i čuva kao poseban gost
      },
      showCalendarButton: true,
      calendarDurationHours: 8,
      rsvpClosed: false,
    }),

    // NOVA PODEŠAVANJA IDU POSLE createDetails(), kao ovde.
    // Ne treba da menjaš createDetails funkciju niti stare slugove.
    lumiere: {
      introMonogram: "A/N", // Inicijali u centralnom amblemu. Bez ove stavke uzimaju se iz imena.
      // introKicker: "", // Opciono uklanja i rečenicu iznad amblema.
      // introImage: "/images/lumiere/lumiere-arch.webp", // Zasebna fotografija samo za početak.
      heroImage: "/images/lumiere/lumiere-arch.webp",
      heroPosition: "50% 45%",
      heroAlt: "Bela svilena zavesa u praznom kamenom luku",
      storyImage: "/images/lumiere/lumiere-staircase.webp",
      storyPosition: "50% 42%",
      storyAlt: "Prazno elegantno stepenište u crno-beloj fotografiji",
      detailImage: "/images/lumiere/lumiere-rings.webp",
      detailPosition: "50% 50%",
      detailAlt: "Dve burme na beloj svili, bez ruku",
      venueImage: "/images/lumiere/lumiere-reception.webp",
      // Generisana slika je ambijent za demo. Za klijenta ubaci fotografiju lokacije.
      venueAlt: "Crno-beli ambijent proslave bez ljudi",
      // rsvpImage: "/images/lumiere/lumiere-reception.webp", // opciona slika iza RSVP kartice
      closingImage: "/images/lumiere/lumiere-arch.webp",
      closingPosition: "50% 35%",
      rsvpDeadline: "1. jula 2027.",
      welcomeTitle: "Najlepše je zajedno.",
      planTitle: "Dan za pamćenje.",
      photoQuote: "Jedan dan. Naša zauvek.",
      closingText: "Hvala što ste deo naše priče. Najlepše uspomene tek dolaze.",
      information: [
        { icon: "camera", title: "Uspomene", text: "Ponesite osmeh. Sve ostalo ćemo pamtiti zajedno." },
        { icon: "party", title: "Ples do kasno", text: "Sačuvajte malo energije i za poslednju pesmu." },
      ],
      // Po želji ukloni komentare i dodaj stvarne telefone mladenaca:
      // contacts: [
      //   { name: "Ana", phone: "+381XXXXXXXXX" },
      //   { name: "Luka", phone: "+381XXXXXXXXX" },
      // ],
    },
  },
},



{
  slug: "dentelle-demo",
  type: "wedding",
  template: "dentelle-lace",
  script: "latin",

  brideName: "Ana",
  groomName: "Nikola",

  weddingDate: "17. jul 2027.",
  weddingTime: "17:00",
  venue: "Vila Jelena, Beograd",

  musicSrc: "",

  details: {
    ...createDetails({
      date: "17. jul 2027.",
      dateISO: "2027-07-17T17:00:00+02:00",

      venue: "Vila Jelena, Beograd",
      locationName: "Vila Jelena",
      locationAddress: "Beograd, Srbija",

      welcomeText:
        "Neke priče počnu jednim pogledom, a postanu sve. Sa radošću vas pozivamo da budete deo dana u kojem našoj priči dodajemo jedno veliko — zauvek.",

      // PROGRAM VENČANJA
      events: [
        {
          time: "16:00",
          label: "Okupljanje gostiju",
          location: "Vila Jelena",
          description:
            "Zagrljaji, osmesi i prva čaša u čast ljubavi.",
          icon: "gathering",
        },
        {
          time: "17:00",
          label: "Naše „da”",
          location: "Vila Jelena",
          description:
            "Trenutak u kojem zauvek dobija naše ime.",
          icon: "rings",
        },
        {
          time: "18:00",
          label: "Zdravice i večera",
          description:
            "Za jednim stolom, sa svim ljudima koje volimo.",
          icon: "dinner",
        },
        {
          time: "20:00",
          label: "Prvi ples",
          description:
            "Naša pesma, a onda plesni podijum pripada svima.",
          icon: "party",
        },
        {
          time: "22:00",
          label: "Nešto slatko",
          description:
            "Torta, želje i još mnogo lepih uspomena.",
          icon: "cake",
        },
      ],

      // LOKACIJA
      showLocationButton: true,
      locationButtonText: "Pogledaj lokaciju",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Vila+Jelena+Beograd",

      // KALENDAR
      showCalendarButton: true,
      calendarDurationHours: 8,

      // DRESS CODE
      showDressCode: true,
      dressCodeTitle: "Svečano, u svom stilu.",
      dressCodeNote:
        "Elegantne kombinacije, nežne nijanse i poneki bordo detalj lepo će se uklopiti u naš dan. Belu prepuštamo mladi.",

      dressCodePalette: [
        "#f7f1e8",
        "#d9c5bc",
        "#967681",
        "#471327",
      ],

      // RSVP - FUNKCIONALNOSTI KAO MINIMAL
      rsvpOptions: {
        // Pitanje o postu
        fasting: false,

        // Broj dece
        children: false,

        // Alergije i posebna ishrana
        dietary: false,

        // Svaki gost kao poseban Firebase dokument
        individualGuests: false,

        // Maksimalan broj prijavljenih osoba
        maxGuests: 10,
      },

      // Da li je prijava zatvorena?
      rsvpClosed: false,

      // Tekst ispod imena mladenaca
      rsvpSignature: "Ana & Nikola",
    }),

    // DENTELLE PODEŠAVANJA
    dentelle: {
      monogram: "AN",

      // INTRO - 4 ČIPKANA KRILA
      coverImage:
        "/images/dentelle/lace-envelope.webp",

      // POČETNA KARTICA
      frameImage:
        "/images/dentelle/lace-frame.webp",

      // GORNJE I DONJE ČIPKANE TRAKE
      edgeImage:
        "/images/dentelle/lace-edge.webp",

      // DRESS CODE POZADINA
      dressFrameImage:
        "/images/dentelle-dress-bg.png",

      // ILUSTRACIJA LOKACIJE
      venueImage:
        "/images/dentelle/villa-illustration.webp",

      venueAlt:
        "Dekorativna ilustracija romantične vile",

      venueText:
        "Mesto za dugo pamćenje, za nežne zdravice i veliko slavlje. Dođite malo ranije, da najlepše trenutke započnemo zajedno.",

      // RSVP
      rsvpDeadline: "1. jula 2027.",

      rsvpKicker: "Radujemo se vašem dolasku",
      rsvpTitle: "Potvrdite dolazak",

      // TEKSTOVI
      familyText:
        "Sa ljubavlju vas pozivamo da budete deo našeg najlepšeg dana.",

      welcomeTitle: "Najlepše je zajedno.",
      countdownTitle: "Do našeg zauvek",
      scheduleTitle: "Naš dan",

      // POKLON
      showGift: true,
      giftText:
        "Vaše prisustvo je naš najlepši poklon.",
      giftNote:
        "Najviše nam znači da ovaj dan podelimo sa vama.",

      // ZAVRŠNA SEKCIJA
      closingText:
        "Jedva čekamo da slavimo ljubav, zajedno sa vama.",
    },
  },
},

{
  slug: "lena-edition",
  type: "birthday",
  template: "birthday-edition",
  script: "latin",

  brideName: "Lena",

  weddingDate: "20.06.2027.",
  weddingTime: "19:00",
  venue: "Restoran Primer",

  musicSrc: "/music/eva-1.mp3",

  introPreviewImage:
    "/images/birthday-edition/edition-cover.webp",

  details: {
    ...createDetails({
      age: 18,

      date: "20.06.2027.",
      dateISO: "2027-06-20T19:00:00+02:00",

      welcomeText:
        "Novo poglavlje zaslužuje posebno veče. Pozivam vas da zajedno proslavimo moj 18. rođendan — uz muziku, smeh i uspomene koje ostaju.",

      locationName: "Restoran Primer",
      locationAddress: "Adresa restorana, Beograd",

      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Beograd",

      rsvpText:
        "Molim te da svoj dolazak potvrdiš do 10.06.2027.",

      showCalendarButton: true,
      calendarDurationHours: 8,

      showDressCode: true,
      dressCodeTitle: "Elegant & effortless",
      dressCodeNote:
        "Elegantno, ali sasvim u svom stilu.",
      dressCodePalette: [],

      events: [],

      rsvpClosed: false,
    }),

    rsvpMaxGuests: 8,

    edition: {
      // INTRO
      coverImage:
        "/images/birthday-edition/edition-cover.webp",

      coverPosition: "50% 55%",
      coverCity: "BEOGRAD",

      coverKicker: "POSEBNO IZDANJE",
      introLine: "POZIVAM TE NA SVOJ",

      // POZIVNICA
      storyImage:
        "/images/birthday-edition/edition-cake.webp",

      storyPosition: "50% 63%",

      heroTitle: "Noć za",
      heroScript: "uspomene",

      photoCaption:
        "DOBRE PRIČE POČINJU OVDE.",

      letterTitle: "Dragi moji,",

      // FOTO SEKCIJA
      interludeImage:
        "/images/birthday-edition/edition-cover.webp",

      interludePosition: "50% 72%",

      interludeText:
        "NAŠE POSEBNO VEČE.",

      interludeScript:
        "Slavimo zajedno.",
    },
  },
},


{
  slug: "lena-noir",
  type: "birthday",
  template: "birthday-noir",
  script: "latin",

  brideName: "Lena",

  weddingDate: "20.06.2027.",
  weddingTime: "19:00",
  venue: "Restoran Primer",

  musicSrc: "/music/eva-1.mp3",

  introPreviewImage:
    "/images/birthday-noir/noir-glasses.webp",

  details: {
    ...createDetails({
      age: 18,

      date: "20.06.2027.",
      dateISO: "2027-06-20T19:00:00+02:00",

      welcomeText:
        "Pozivam vas da zajedno proslavimo moj 18. rođendan. Dođite da plešemo, smejemo se i uživamo u večeri koju ćemo dugo pamtiti.",

      locationName: "Restoran Primer",
      locationAddress: "Adresa restorana, Beograd",

      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Beograd",

      rsvpText:
        "Molim te da svoj dolazak potvrdiš do 10.06.2027.",

      showCalendarButton: true,
      calendarDurationHours: 8,

      showDressCode: true,
      dressCodeTitle: "Black & Silver",
      dressCodeNote:
        "Crna, srebrna i tvoj omiljeni detalj.",

      dressCodePalette: [
        "#151717",
        "#c9cecf",
      ],

      events: [],
      rsvpClosed: false,
    }),

    rsvpMaxGuests: 8,

    noir: {
      coverImage:
        "/images/birthday-noir/noir-glasses.webp",

      coverPosition: "58% 55%",
      coverCity: "BEOGRAD",
      introLine: "POZIVAM TE NA SVOJ",

      discoImage:
        "/images/birthday-noir/noir-disco.webp",

      heroTitle: "Slavimo",
      heroScript: "zajedno.",

      heroText:
        "Jedno posebno veče. Ljudi koje volim. Uspomene koje ostaju.",

      heroPosition: "35% 40%",

      toastTitle: "Za trenutke",
      toastScript: "koji ostaju.",

      toastImage:
        "/images/birthday-noir/noir-glasses.webp",

      toastPosition: "50% 78%",
    },
  },
},

{
  slug: "mila-cherry",
  type: "birthday",
  template: "birthday-cherry",
  script: "latin",
  brideName: "Mila",
  weddingDate: "20.06.2027.",
  weddingTime: "19:00",
  venue: "Restoran Primer",
  musicSrc: "/music/eva-1.mp3",
  introPreviewImage: "/images/birthday-cherry/cherry-evening.webp",

  details: {
    ...createDetails({
      age: 18,
      date: "20.06.2027.",
      dateISO: "2027-06-20T19:00:00+02:00",
      welcomeText:
        "Pozivam vas da zajedno proslavimo moj 18. rođendan. Čekaju nas muzika, smeh, nešto slatko i mnogo lepih uspomena!",
      locationName: "Restoran Primer",
      locationAddress: "Adresa restorana, Beograd",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Beograd",
      rsvpText: "Molim te da svoj dolazak potvrdiš do 10.06.2027.",
      showCalendarButton: true,
      calendarDurationHours: 8,

      showDressCode: true,
      dressCodeTitle: "Dress code",
      dressCodeNote: "Crveni ili roze detalj, uz tvoj omiljeni osmeh.",
      dressCodePalette: ["#b21e32", "#efbec9", "#fff9ed"],

      events: [],
      rsvpClosed: false,
    }),

    rsvpMaxGuests: 8,

    cherry: {
      cakeImage: "/images/birthday-cherry/cherry-cake.webp",
      eveningImage: "/images/birthday-cherry/cherry-evening.webp",
      eveningPosition: "50% 55%",
      coverCity: "BEOGRAD",
      introLine: "POZIVAM TE NA SVOJ",

      dressImage: "",
      dressPosition: "50% 50%",
    },
  },
},

// ŽENSKA VERZIJA — VELVET ROSE
{
  slug: "nina-velvet",
  type: "birthday",
  template: "birthday-velvet-rose",
  script: "latin",

  brideName: "Nina",
  weddingDate: "20.06.2027.",
  weddingTime: "19:00",
  venue: "Restoran Primer",

  musicSrc: "/music/eva-1.mp3",
  introPreviewImage: "/images/birthday-velvet/rose-silk.webp",

  details: {
    ...createDetails({
      age: 18,
      date: "20.06.2027.",
      dateISO: "2027-06-20T19:00:00+02:00",

      welcomeText:
        "Pozivam vas da zajedno proslavimo moj 18. rođendan. Neka ovo veče bude puno muzike, smeha i uspomena koje ćemo dugo pamtiti.",

      locationName: "Restoran Primer",
      locationAddress: "Adresa restorana, Beograd",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Beograd",

      rsvpText:
        "Molim te da svoj dolazak potvrdiš do 10.06.2027.",
      rsvpClosed: false,

      showCalendarButton: true,
      calendarDurationHours: 8,

      showDressCode: true,
      dressCodeTitle: "Dress code",
      dressCodeNote:
        "Bilo bi mi drago da odabereš neki od ovih tonova — puder roze, nežnu krem ili bordo.",
      dressCodePalette: [
        "#f2e7da",
        "#d3a3af",
        "#78444e",
      ],

      events: [
        { time: "19:00", title: "Okupljanje gostiju" },
        { time: "20:00", title: "Večera i muzika" },
        { time: "00:00", title: "Rođendanska torta" },
      ],
    }),

    rsvpMaxGuests: 8,

    velvet: {
      variant: "rose",
      coverCity: "BEOGRAD",
      introLine: "VEČE ZA NAŠE USPOMENE",
      dateLine: "20. jun 2027.",

      silkImage: "/images/birthday-velvet/rose-silk.webp",
      laceImage: "/images/birthday-velvet/lace-oval.webp",
      eveningImage: "/images/birthday-velvet/rose-evening.webp",
      eveningPosition: "50% 55%",

      locationImage: "/images/birthday-velvet/rose-evening.webp",
      locationPosition: "50% 58%",

      dressImage: "",
      dressPosition: "50% 50%",

      detailsText:
        "Najlepši deo ove proslave biće ljudi koji su uz mene. Hvala što si deo mog dana.",
      signoff: "S LJUBAVLJU,",
    },
  },
},

// MUŠKA VERZIJA — VELVET ONYX
{
  slug: "luka-velvet",
  type: "birthday",
  template: "birthday-velvet-onyx",
  script: "latin",

  brideName: "Luka",
  weddingDate: "27.06.2027.",
  weddingTime: "20:00",
  venue: "Restoran Primer",

  musicSrc: "/music/eva-1.mp3",
  introPreviewImage: "/images/birthday-velvet/onyx-silk.webp",

  details: {
    ...createDetails({
      age: 18,
      date: "27.06.2027.",
      dateISO: "2027-06-27T20:00:00+02:00",

      welcomeText:
        "Pozivam vas da zajedno proslavimo moj 18. rođendan. Spremite se za dobro društvo, muziku i veče koje ćemo dugo pamtiti.",

      locationName: "Restoran Primer",
      locationAddress: "Adresa restorana, Beograd",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Beograd",

      rsvpText:
        "Molim te da svoj dolazak potvrdiš do 17.06.2027.",
      rsvpClosed: false,

      showCalendarButton: true,
      calendarDurationHours: 8,

      showDressCode: true,
      dressCodeTitle: "Dress code",
      dressCodeNote:
        "Elegantno i opušteno — crna, topla siva ili šampanj detalj, po tvom izboru.",
      dressCodePalette: [
        "#1d1c1b",
        "#8d8174",
        "#d5bea0",
      ],

      events: [
        { time: "20:00", title: "Okupljanje gostiju" },
        { time: "21:00", title: "Večera i muzika" },
        { time: "00:00", title: "Rođendanska torta" },
      ],
    }),

    rsvpMaxGuests: 8,

    velvet: {
      variant: "onyx",
      coverCity: "BEOGRAD",
      introLine: "VEČE ZA NAŠE USPOMENE",
      dateLine: "27. jun 2027.",

      silkImage: "/images/birthday-velvet/onyx-silk.webp",
      eveningImage: "/images/birthday-velvet/onyx-evening.webp",
      eveningPosition: "50% 55%",

      locationImage: "/images/birthday-velvet/onyx-evening.webp",
      locationPosition: "50% 58%",

      dressImage: "",
      dressPosition: "50% 50%",

      detailsText:
        "Najvažnije je da smo na okupu. Ponesi dobro raspoloženje — vidimo se na proslavi!",
      signoff: "VIDIMO SE,",
    },
  },
},

{
  slug: "amore-demo",
  type: "wedding",
  template: "amore-editorial",
  script: "latin",

  brideName: "Ana",
  groomName: "Nikola",
  weddingDate: "10. jul 2027.",
  weddingTime: "15:00",
  venue: "Hotel Izvor, Aranđelovac",

  musicSrc: "/music/mina-dragan.mp3",

  details: {
    ...createDetails({
      welcomeText:
        "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana i zajedno sa nama proslavite početak naše zajedničke priče.",

      date: "10. jul 2027.",
      dateISO: "2027-07-10T15:00:00+02:00",

      locationName: "Hotel Izvor",
      locationAddress: "Aranđelovac",
      showLocationButton: true,
      locationButtonText: "Pogledaj lokaciju",
      locationButtonLink:
        "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",

      events: [
        {
          label: "Okupljanje gostiju",
          time: "15:00",
          icon: "gathering",
          location: "Hotel Izvor, Aranđelovac",
          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
        },
        {
          label: "Koktel dobrodošlice",
          time: "15:00–16:30",
          icon: "buffet",
          location: "Hotel Izvor, Aranđelovac",
          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
        },
        {
          label: "Građansko venčanje",
          time: "16:30",
          icon: "civil",
          location: "Hotel Izvor, Aranđelovac",
          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
        },
        {
          label: "Svečana večera",
          time: "17:00",
          icon: "dinner",
          location: "Hotel Izvor, Aranđelovac",
          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
        },
      ],

      showDressCode: true,
      dressCodeTitle: "DRESS CODE",
      dressCodePalette: [
        "#e9e6d9",
        "#f0d85b",
        "#7b6540",
        "#333536",
      ],
      dressCodeNote:
        "Biće nam drago da svojim izborom garderobe upotpunite paletu našeg dana.",

      showCalendarButton: true,
      calendarDurationHours: 10,

      rsvpText:
        "Javite nam da li ćete biti deo naše proslave.",

      rsvpOptions: {
        maxGuests: 6,
        fasting: false,
        individualGuests: false,
        children: false,
        dietary: false,
        message: false,
      },

      rsvpClosed: false,
    }),

    // Ovi objekti ostaju VAN createDetails(...).
    envelopeFlap: {
      hingePercent: 0,
    },

    amore: {
      // Koristi postojeću kovertu ana-nemanja.
      envelopeAssetSlug: "ana-nemanja",
      openHint: "Dodirnite da otvorite pismo",

      heroImage: "/images/amore/hero.webp",
      toastImage: "/images/amore/toast.webp",
      detailsImage: "/images/amore/details.webp",

      heroPosition: "50% 43%",
      toastPosition: "50% 50%",
      detailsPosition: "50% 50%",

      heroNote: "s tobom, do kraja života",
      welcomeTitle: "Dragi gosti!",
      locationTitle: "Lokacija",
      timingTitle: "Satnica",

      detailsText:
        "Najlepši poklon biće nam vaše prisustvo i osmesi koje ćemo pamtiti.",
      additionalNote:
        "Ponesite dobro raspoloženje. Sve ostalo smo pripremili za vas.",

      closingTitle: "Jedva čekamo!",
      signature: "Vaši Ana & Nikola",

      rsvpTitle: "Potvrdite dolazak",
      rsvpDeadline: "20. juna 2027",
    },
  },
},
{
  slug: "anastasija-starlight",
  type: "birthday",
  template: "birthday-starlight",
  script: "latin",

  brideName: "Anastasija",
  groomName: "",
  weddingDate: "21.11.2026.",
  weddingTime: "17:00",
  venue: "Restoran Primer",

  // Ako želiš muziku, ovde stavi putanju do postojećeg MP3 fajla.
  musicSrc: "",
  introPreviewImage: "/images/birthday-starlight/champagne-toast.webp",

  details: {
    ...createDetails({
      age: 25,
      date: "21.11.2026.",
      dateISO: "2026-11-21T17:00:00+01:00",
      gatheringTime: "17:00",
      welcomeText:
        "Sa velikim zadovoljstvom vas pozivam da zajedno proslavimo moj jubilarni 25. rođendan!",
      locationName: "Restoran Primer",
      locationAddress: "Adresa restorana, Beograd",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Beograd",
      locationButtonText: "Pogledaj lokaciju",
      showDressCode: true,
      dressCodeTitle: "All Black",
      dressCodeNote:
        "Volim eleganciju crne boje i biće mi drago da budete deo ove večeri u crnim odevnim kombinacijama.",
      rsvpText:
        "Molim te da potvrdiš svoje prisustvo do 10. novembra 2026. Radujem se što ćemo slaviti zajedno!",
      rsvpClosed: false,
      rsvpOptions: { maxGuests: 8, message: false },
      showCalendarButton: false,
      calendarDurationHours: 6,
      events: [],
      birthdayIntro: { buttonText: "Pogledaj pozivnicu" },
    }),

    rsvpMaxGuests: 8,

    starlight: {
      heroTitle: "Birthday",
      heroSubtitle: "party",
      introKicker: "JEDNO VEČE ZA PAMĆENJE",
      welcomeTitle: "Dragi prijatelji!",
      locationTitle: "Mesto proslave",
      gatheringTitle: "Okupljanje gostiju",
      rsvpTitle: "Potvrda",
      rsvpSubtitle: "prisustva",
      closingTitle: "Vidimo se!",
      countdownKicker: "JEDVA ČEKAM DA SLAVIMO",
      countdownTitle: "Još samo...",
      finaleText: "ZA VEČE KOJE ĆEMO PAMTITI.",
      pourImage: "/images/birthday-starlight/champagne-pour.webp",
      toastImage: "/images/birthday-starlight/champagne-toast.webp",
      dressImage: "/images/birthday-starlight/black-tie-looks.webp",

      // Opciono: tri sopstvene slike umesto generisanog triptiha.
      // dressPhotos: ["/images/look-1.jpg", "/images/look-2.jpg", "/images/look-3.jpg"],
    },
  },
},

{
  slug: "darija-satin",
  type: "birthday",
  template: "birthday-satin",
  script: "latin",
  brideName: "Darija",
  weddingDate: "26.09.2027.",
  weddingTime: "17:00",
  venue: "Restoran Primer",
  // Ako želiš muziku, ovde dodaj putanju do svog postojećeg MP3 fajla:
  // musicSrc: "/music/tvoja-pesma.mp3",

  details: {
    ...createDetails({
      age: 30,
      date: "26.09.2027.",
      dateISO: "2027-09-26T17:00:00+02:00",
      welcomeText:
        "Uskoro slavim svojih 30 i želim da ovaj poseban dan podelim sa vama! Biće mi veliko zadovoljstvo da okupim najdraže ljude, nazdravimo lepim trenucima i zajedno stvorimo nove uspomene.",
      locationName: "Restoran Primer",
      locationAddress: "Adresa restorana, Beograd",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Beograd",
      showLocationButton: true,
      locationButtonText: "Pogledaj na mapi",
      showCalendarButton: true,
      calendarDurationHours: 7,
      showDressCode: true,
      dressCodeTitle: "Dress code",
      dressCodeNote:
        "Biće mi posebno drago ako svojim odevnim kombinacijama u crnoj ili beloj boji ulepšate atmosferu naše večeri.",
      dressCodePalette: ["#f4f4f1", "#171717"],
      rsvpText: "Molim te da potvrdiš svoj dolazak do 20. septembra 2027.",
      rsvpClosed: false,
      events: [],
    }),
    rsvpMaxGuests: 8,
    satin: {
      introKicker: "JEDNO POSEBNO VEČE",
      introLine: "Pozivnica za moj 30. rođendan",
      welcomeTitle: "Dragi gosti!",
      welcomeEnding: "Sa nestrpljenjem vas očekujem",
      locationTitle: "Mesto proslave",
      gatheringTitle: "Okupljanje gostiju",
      countdownTitle: "Još samo…",
      countdownText: "Do večeri koju ćemo pamtiti.",
      footerText: "Jedva čekam da slavimo zajedno!",
      timeZone: "Europe/Belgrade",
    },
  },
},

{
  slug: "ivory-lace-demo",
  type: "wedding",
  template: "ivory-lace",
  script: "latin",
  brideName: "Ana",
  groomName: "Nikola",
  weddingDate: "20. septembar 2027.",
  weddingTime: "15:00",
  venue: "Hotel Izvor, Aranđelovac",
  musicSrc: "/music/mina-dragan.mp3",

  details: {
    ...createDetails({
      welcomeText:
        "Pozivamo vas da budete deo našeg posebnog dana i da zajedno sa nama proslavite početak naše zajedničke priče.",
      date: "20. septembar 2027.",
      dateISO: "2027-09-20T15:00:00+02:00",

      locationName: "Hotel Izvor",
      locationAddress: "Aranđelovac",
      venue: "Hotel Izvor, Aranđelovac",
      showLocationButton: true,
      locationButtonText: "Pogledaj lokaciju",
      locationButtonLink: "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",

      events: [
        { time: "15:00", label: "Okupljanje gostiju", location: "Hotel Izvor" },
        { time: "16:00", label: "Građansko venčanje", location: "Zajedno izgovaramo naše da" },
        { time: "17:00", label: "Svečana večera", location: "Zdravica za ljubav i nove početke" },
      ],

      showDressCode: true,
      // Prazan naslov koristi pisani natpis „Dres kod“.
      dressCodeTitle: "",
      dressCodeNote: "Voleli bismo da naš dan obojimo nežnim, prirodnim nijansama.",
      dressCodeWomen: "Elegantni krojevi i detalji u kojima se osećate lepo.",
      dressCodeMen: "Odelo ili elegantna kombinacija po vašem izboru.",
      dressCodePalette: [
        { color: "#f0f2ee", label: "Biserna" },
        { color: "#c4ccc6", label: "Srebrna" },
        { color: "#858e88", label: "Grafitna" },
      ],

      rsvpText: "Da bismo se pripremili za ovaj poseban dan, molimo vas da popunite kratku potvrdu dolaska.",
      rsvpOptions: {
        fasting: false,
        maxGuests: 10,
        individualGuests: false,
      },
      rsvpClosed: false,
      showCalendarButton: true,
      calendarDurationHours: 9,
      note: "Radujemo se što ćemo ovaj dan podeliti sa vama.",
    }),

    rsvpDeadline: "1. septembra 2027.",
    rsvpDeadlineISO: "2027-09-01",

    ivoryLace: {
      // Uključene generisane demo fotografije; za klijenta ih zameni svojim slikama.
      photo: "/images/ivory-lace-portrait.png",
      footerPhoto: "/images/ivory-lace-walk.png",
      laceFrame: "/images/ivory-lace-couture-frame.png",
      envelopeOpen: "/images/ivory-lace-lace-envelope-open.png",
      envelopeClosed: "/images/ivory-lace-lace-envelope-closed.png",
      introBackground: "/images/ivory-lace-chiffon.png",
      dressBackground: "/images/ivory-lace-chiffon.png",
      showPhotoBackgrounds: true,
      locationBackground: "/images/ivory-lace-estate.png",
      rsvpBackground: "/images/ivory-lace-chiffon.png",
      locationBackgroundPosition: "52% 50%",
      rsvpBackgroundPosition: "50% 50%",
      locationImageCaption: "Ilustracija ambijenta za demo prikaz",
      photoPosition: "50% 47%",
      footerPhotoPosition: "50% 58%",
      numericDate: "20.09.2027.",
      welcomeTitle: "Draga porodico i prijatelji",
      timelineTitle: "Raspored",
      timelineSubtitle: "našeg dana",
      rsvpTitle: "Vaš odgovor",
      rsvpSubtitle: "Potvrdite dolazak",
      detailsTitle: "Mali",
      detailsSubtitle: "detalji",
      giftsTitle: "pokloni",
      giftsText:
        "Vaše prisustvo nam je najlepši poklon. Ukoliko želite da nas dodatno obradujete, bićemo zahvalni na doprinosu za naše zajedničke snove.",
      flowersTitle: "cveće",
      flowersText:
        "Najviše će nam značiti vaši osmesi i zagrljaji. Umesto buketa, možete poneti bocu omiljenog vina koju ćemo otvoriti u nekoj novoj zajedničkoj prilici.",
      closingTitle: "s ljubavlju",
      showCountdown: true,
      showRSVP: true,
    },
  },
},


{
  slug: "bordeaux-bloom-demo",
  type: "wedding",
  template: "bordeaux-bloom",
  script: "latin",
  brideName: "Ana",
  groomName: "Nikola",
  weddingDate: "12. avgust 2027.",
  weddingTime: "16:00",
  venue: "Hotel Izvor, Aranđelovac",
  musicSrc: "/music/mina-dragan.mp3",
  details: {
    ...createDetails({
      welcomeText: "Postoje trenuci koji zauvek ostaju u srcu. Voleli bismo da naš najlepši dan podelimo sa vama — ljudima koji naš život čine posebnim.",
      note: "Dođite da zajedno ispišemo jednu novu, ljubavnu priču.",
      date: "12. avgust 2027.",
      dateISO: "2027-08-12T16:00:00+02:00",
      locationName: "Hotel Izvor",
      locationAddress: "Aranđelovac",
      venue: "Hotel Izvor, Aranđelovac",
      showLocationButton: true,
      locationButtonText: "Pogledaj lokaciju",
      locationButtonLink: "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
      events: [
        { time: "16:00", label: "Okupljanje gostiju", location: "Dobrodošlica i prva zdravica" },
        { time: "17:00", label: "Građansko venčanje", location: "Trenutak u kome izgovaramo naše da" },
        { time: "18:00", label: "Svečana večera", location: "Ljubav, muzika i ples do kasno u noć" },
      ],
      showDressCode: true,
      dressCodeTitle: "Dres kod",
      dressCodeNote: "Voleli bismo da naš dan obojimo elegantnim, prirodnim nijansama.",
      dressCodeWomen: "Haljine i detalji u kojima se osećate lepo.",
      dressCodeMen: "Odelo ili elegantna kombinacija po vašem izboru.",
      dressCodePalette: [{ color: "#f3efe7", label: "Biserna" }, { color: "#d5b5a3", label: "Puder" }, { color: "#663039", label: "Bordo" }, { color: "#737b65", label: "Maslina" }],
      rsvpText: "Molimo vas da potvrdite dolazak i pomognete nam da ovaj dan pripremimo baš za vas.",
      rsvpOptions: { fasting: false, maxGuests: 10, individualGuests: false },
      rsvpClosed: false,
      showCalendarButton: true,
      calendarDurationHours: 9,
    }),
    rsvpDeadline: "1. avgusta 2027.",
    rsvpDeadlineISO: "2027-08-01",
    envelopeFlap: { hingePercent: 0 },
    bordeauxBloom: {
      envelopeAssetSlug: "bordeaux-bloom-demo",
      introTitle: "Pozivnica",
      introSubtitle: "za naše venčanje",
      introOpenText: "Pogledaj pozivnicu",
      cornerImage: "/images/bordeaux-bloom-relief-cascade.webp",
      flowersImage: "/images/bordeaux-bloom-relief-crown.webp",
      roseImage: "/images/bordeaux-bloom-relief-rose.webp",
      reliefPaper: "/images/bordeaux-bloom-relief-paper.webp",
      ambientMotion: true,
      welcomeTitle: "Dragi gosti!",
      timelineTitle: "Naš dan",
      timelineSubtitle: "Od prve zdravice do poslednjeg plesa",
      dateNote: "Datum koji čuvamo",
      detailsTitle: "Detalji",
      contactsTitle: "Kontakti",
      contactText: "Za sva pitanja i dogovore, slobodno se javite mladencima.",
      // Po želji dodaj stvarne telefone: [{ name: "Ana", phone: "+381..." }].
      contacts: [],
      rsvpTitle: "Vaš dolazak",
      rsvpSubtitle: "Potvrdite nam dolazak",
      giftsText: "Vaše prisustvo je naš najlepši poklon. Najviše će nam značiti da ovaj dan provedemo zajedno.",
      closingTitle: "S ljubavlju",
      showCalendar: true,
      showCountdown: true,
      showContacts: true,
      showRSVP: true,
    },
  },
},

{
  slug: "newlywed-times-demo",
  type: "wedding",
  template: "newlywed-times",
  script: "latin",
  brideName: "Ana",
  groomName: "Nikola",
  weddingDate: "12. avgust 2027.",
  weddingTime: "16:00",
  venue: "Hotel Izvor, Aranđelovac",
  musicSrc: "/music/mina-dragan.mp3",
  details: {
    ...createDetails({
      date: "12. avgust 2027.",
      dateISO: "2027-08-12T16:00:00+02:00",
      welcomeText: "Sa najlepšim vestima otvaramo ovo posebno izdanje: venčavamo se! Pozivamo vas da naš veliki dan pretvorimo u uspomenu koju ćemo zajedno čuvati.",
      note: "Sačuvajte ovaj datum i ponesite dobro raspoloženje. Mi ćemo se pobrinuti za ljubav, muziku i sve ostalo.",
      venue: "Hotel Izvor, Aranđelovac",
      locationName: "Hotel Izvor",
      locationAddress: "Aranđelovac",
      showLocationButton: true,
      locationButtonText: "Pogledaj lokaciju",
      locationButtonLink: "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
      events: [
        { time: "16:00", label: "Okupljanje gostiju", location: "Dobrodošlica i prva zdravica" },
        { time: "17:00", label: "Građansko venčanje", location: "Naš trenutak za jedno veliko da" },
        { time: "18:00", label: "Svečana večera", location: "Slavlje, muzika i ples" },
      ],
      showDressCode: true,
      dressCodeTitle: "Svečana elegancija",
      dressCodeNote: "Izaberite svoju omiljenu elegantnu kombinaciju i osećajte se lepo.",
      dressCodeWomen: "Haljina ili svečana kombinacija po vašem izboru.",
      dressCodeMen: "Odelo ili elegantna košulja i pantalone.",
      dressCodePalette: ["#eee9df", "#c3bcb0", "#73726c", "#292721"],
      rsvpText: "Da bismo naše izdanje pripremili baš za vas, molimo vas da potvrdite dolazak.",
      rsvpOptions: { fasting: false, individualGuests: false, maxGuests: 10 },
      rsvpClosed: false,
      showCalendarButton: true,
      calendarDurationHours: 9,
    }),
    rsvpDeadline: "1. avgusta 2027.",
    rsvpDeadlineISO: "2027-08-01",
    newlywedTimes: {
      masthead: "NEWLYWED TIMES",
      city: "Aranđelovac",
      issueLabel: "Broj 01 · Posebno izdanje",
      editionLine: "Jedna ljubav, vredna naslovne strane",
      coverImage: "/images/newlywed-times-cover.webp",
      storyImage: "/images/newlywed-times-story.webp",
      portraitImage: "/images/newlywed-times-portrait.webp",
      coverPosition: "50% 0%",
      storyPosition: "50% 40%",
      portraitPosition: "50% 15%",
      introOpenText: "Pogledaj pozivnicu",
      storyHeadline: "JEDNA LJUBAVNA PRIČA",
      storyAccent: "zauvek",
      storyTitle: "Naš najlepši nastavak",
      storyText: "Verujemo da najlepše priče ne čine samo veliki trenuci. Čine ih svakodnevne sitnice, bliskost i ljudi koje volimo. Zato želimo da novo poglavlje našeg života počne uz vas, osmehe i jednu dobru zdravicu.",
      quote: "Najlepši deo naše priče je što je delimo sa ljudima koje volimo.",
      rsvpTitle: "R.S.V.P.",
      rsvpSubtitle: "Molimo za vaš odgovor",
      giftsText: "Vaše prisustvo je naš najlepši poklon. Hvala što ćete biti deo naše priče.",
      closingTitle: "S ljubavlju",
      // Dodaj samo stvarne telefone, ako ih želiš na pozivnici.
      contacts: [],
      showCalendar: true,
      showCountdown: true,
      showRSVP: true,
    },
  },
},

  {
    slug: "crveni-saten-demo",
    type: "birthday",
    template: "birthday-red-satin",
    script: "latin",

    brideName: "Isidora",
    childName: "Isidora",
    weddingDate: "19.12.2026.",
    weddingTime: "19:00",
    venue: "Kalemegdanska terasa",
    musicSrc: "/music/birthday-red-satin-demo.mp3",

    details: {
      age: 18,
      date: "19.12.2026.",
      dateISO: "2026-12-19T19:00:00+01:00",
      welcomeText:
        "Da zajedno nazdravimo mom punoletstvu\ni proslavimo ga uz muziku i ples.",

      locationName: "Kalemegdanska terasa",
      locationAddress: "Kalemegdan, Beograd",
      showLocationButton: true,
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Kalemegdanska+terasa%2C+Beograd",

      events: [
        {
          label: "Okupljanje gostiju",
          time: "19:00",
          description: "Doček i piće dobrodošlice",
          location: "Kalemegdanska terasa",
        },
        {
          label: "Torta i svećice",
          time: "20:30",
          description: "Vreme za rođendansku želju",
          location: "Kalemegdanska terasa",
        },
        {
          label: "Muzika i ples",
          time: "21:00",
          description: "Otvaramo podijum",
          location: "Kalemegdanska terasa",
        },
      ],

      showDressCode: true,
      dressCodeTitle: "Dress code",
      dressCodeNote: "Ako želiš, dodaj bordo ili zlatni detalj.",
      dressCodePalette: ["#181014", "#801e34", "#dfc099"],

      rsvpDeadline: "12. decembra 2026.",
      rsvpDeadlineISO: "2026-12-12",
      rsvpClosed: false,

      showCalendarButton: true,
      calendarDurationHours: 5,

      note: "S ljubavlju, Isidora",
    },
  },


// Dodaj ovaj objekat kao novu stavku NIZА demoWedding, pre završnog ];
// Ako prethodni objekat nema zarez, dodaj zarez posle njegovog završnog }.
// Ne dodavati keepsake UNUTAR createDetails(): ta funkcija odbacuje nepoznata polja.
{
  slug: "keepsake-demo",
  type: "wedding",
  template: "keepsake",
  script: "latin",
  brideName: "Ana",
  groomName: "Marko",
  weddingDate: "28.07.2027.",
  weddingTime: "16:00",
  venue: "Beograd",
  // Upiši putanju do postojeće pesme kada je izabereš.
  musicSrc: "",

  details: {
    ...createDetails({
      welcomeText:
        "Pozivamo vas da podelite radost ovog posebnog dana sa nama i postanete deo naših najlepših uspomena.",
      date: "28. jul 2027.",
      dateISO: "2027-07-28T16:00:00+02:00",
      venue: "Beograd",
      locationName: "Naše mesto za slavlje",
      locationAddress: "Beograd, Srbija",
      showLocationButton: true,
      locationButtonText: "Pogledaj lokaciju",
      // Demo pretraga grada; za klijenta uneti link stvarnog prostora.
      locationButtonLink: "https://www.google.com/maps/search/?api=1&query=Beograd+Srbija",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Beograd+Srbija",
      showCalendarButton: true,
      calendarDurationHours: 8,
      events: [
        { label: "Okupljanje gostiju", time: "16:00", icon: "gathering", location: "Mesto proslave, Beograd" },
        { label: "Građansko venčanje", time: "16:30", icon: "rings", location: "U bašti prostora za slavlje" },
        { label: "Svečana večera", time: "18:00", icon: "dinner" },
        { label: "Vreme za slavlje", time: "20:00", icon: "/icons/keepsake-car.svg" },
      ],
      showDressCode: true,
      dressCodeTitle: "DRES KOD",
      dressCodeNote:
        "Budite svoji, osećajte se lepo i ponesite osmeh. Za one koji vole malo inspiracije, ovo su naše boje.",
      dressCodeWomen: "Elegantne haljine u toplim, prigušenim nijansama.",
      dressCodeWomenPalette: ["#b85e43", "#d8987c", "#a7a58f", "#67705b"],
      dressCodeMen: "Odela ili košulje u neutralnim i tamnim tonovima.",
      dressCodeMenPalette: ["#b7ab92", "#646755", "#3d4545"],
      // Post se uključuje postojećom opcijom: fasting: true.
      rsvpOptions: { fasting: false },
      rsvpText: "Da bismo pripremili sve male detalje, molimo vas da nam javite da li dolazite.",
      rsvpClosed: false,
    }),

    // Nova polja pripadaju SAMO ovom šablonu. Ne menjati createDetails().
    keepsake: {
      introTitle: ["Wedding", "Day"],
      childhoodPhotos: [
        { src: "/images/keepsake/childhood-groom.png", name: "Marko", alt: "Demo fotografija dečaka iz detinjstva", position: "center" },
        { src: "/images/keepsake/childhood-bride.png", name: "Ana", alt: "Demo fotografija devojčice iz detinjstva", position: "center" },
      ],
      venueImage: "/images/keepsake/venue-demo.png",
      venueImageAlt: "Generisana ilustrativna fotografija prostora za demo",
      wishes: [
        { title: "Najlepši poklon je vaše prisustvo.", text: "Ponesite dobro raspoloženje i udobne cipele za ples. Sve ostalo ćemo pretvoriti u uspomene zajedno." },
        { text: "Ako razmišljate o cveću, radije nam poklonite zagrljaj. Naše najlepše bukete čuvaćemo na fotografijama." },
      ],
      petImage: "/images/keepsake/pomeranian.png",
      petName: "Luna",
      petNote: "Naša mala čupava sreća ostaje da čuva kuću. Za nas sačuvajte jedan ples!",
      rsvpDeadline: "10.07.2027.",
      showRSVP: true,
      closingText: "Od malih nogu, do velikog dana.",
      // Opcioni prevodi pojedinačnih UI tekstova:
      // copy: { dear: "DRAGI NAŠI!", plan: "NAŠ PLAN DANA" },
      // Za ćirilicu: script: "cyrillic" na korenu i introTitle: ["Наше", "венчање"].
      // Slike iz demo paketa su generisane; za klijenta ih zameniti ličnim.
    },
  },
},

{
  slug: "save-andjela-andrija-album",
  type: "save-the-date",
  template: "save-the-date-photo-album",
  script: "latin",

  brideName: "Andjela",
  groomName: "Andrija",
  weddingDate: "12.09.2027.",
  venue: "Hotel Izvor, Aranđelovac",
  musicSrc: "/music/andjela-andrija.mp3",

  details: {
    ...createDetails({
      date: "12.09.2027.",
      dateISO: "2027-09-12",
      venue: "Hotel Izvor, Aranđelovac",
      defaultLanguage: "sr",
    }),

    saveTheDate: {
      showCountdown: true,
      showCalendarButton: true,
      photoAlbum: {
        bridePhoto: "/images/save-the-date/andjela-andrija-album/andjela.webp",
        groomPhoto: "/images/save-the-date/andjela-andrija-album/andrija.webp",
        brideSnapshot: "/images/save-the-date/andjela-andrija-album/andjela-snapshot.webp",
        togetherPhoto: "/images/save-the-date/andjela-andrija-album/together.webp",
      },
    },
  },
},

{
  slug: "save-andjela-andrija-cinema",
  type: "save-the-date",
  template: "save-the-date-cinema",
  script: "latin",

  brideName: "Andjela",
  groomName: "Andrija",
  weddingDate: "12.09.2027.",
  venue: "Hotel Izvor, Aranđelovac",
  musicSrc: "/music/andjela-andrija.mp3",

  details: {
    ...createDetails({
      date: "12.09.2027.",
      dateISO: "2027-09-12",
      venue: "Hotel Izvor, Aranđelovac",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
      defaultLanguage: "sr",
      showLanguageSwitcher: true,
      languages: ["sr", "de"],
    }),

    saveTheDate: {
      videoSrc: "/videos/save-the-date/andjela-andrija-cinema.mp4",
      videoPoster: "/images/save-the-date/andjela-andrija-cinema.webp",
      videoPosition: "center center",
      posterPosition: "50% 40%",
      showCountdown: true,
      showCalendarButton: true,
    },
  },
},



{
  slug: "aurea-demo",
  type: "wedding",
  template: "aurea-glitter",
  script: "latin",

  brideName: "Gordana",
  groomName: "Milan",

  weddingDate: "18. septembar 2027.",
  weddingTime: "16:00",
  venue: "Hotel Izvor, Aranđelovac",

  musicSrc: "/music/mina-dragan.mp3",

  details: {
    date: "18. septembar 2027.",
    dateISO: "2027-09-18T16:00:00+02:00",

    venue: "Hotel Izvor, Aranđelovac",
    locationName: "Hotel Izvor",
    locationAddress: "Aranđelovac, Srbija",

    showLocationButton: true,
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",

    welcomeText:
      "Venčavamo se i voleli bismo da taj dan provedemo sa vama. Čekamo vas da zajedno nazdravimo i zaigramo.",

    /* ==========================
       PROGRAM DANA
    ========================== */

    events: [
      {
        time: "16:00",
        label: "Doček gostiju",
        location: "Hotel Izvor, Aranđelovac",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
      },
      {
        time: "17:00",
        label: "Građansko venčanje",
        description:
          "U bašti hotela izgovaramo naše „da”.",
      },
      {
        time: "18:30",
        label: "Večera i slavlje",
        description:
          "Zdravica i prvi ples u sali hotela.",
      },
    ],

    /* ==========================
       DRESS CODE
    ========================== */

    showDressCode: true,

    dressCodeNote:
      "Svečano i elegantno. Ako želite, detalje možete uskladiti sa paletom proslave.",

    dressCodePalette: [
      { color: "#581c2b", label: "Duboki bordo" },
      { color: "#514442", label: "Tamna moka" },
      { color: "#88917c", label: "Zagasita maslina" },
    ],

    /* ==========================
       RSVP - STANDARDNI
    ========================== */

    rsvpClosed: false,

    rsvpOptions: {
      maxGuests: 8,

      individualGuests: false,
      individualMenus: false,
      showGuestAllergies: false,

      fasting: false,

      deadlineLabel: "5. septembra 2027.",
      closesAt: "2027-09-06T00:00:00+02:00",
    },

    /* ==========================
       KALENDAR
    ========================== */

    showCalendarButton: true,
    calendarDurationHours: 8,

    /* ==========================
       AUREA - PERSONALIZACIJA
    ========================== */

    aurea: {
      // Fotografija u intro sekciji
      introImage:
        "/images/aurea/aurea-couple-bw.webp",

      // Guste bele latice
      petalImageSrc:
        "/images/save-the-date/white-rose-petals.webp",

      // Ornament sa inicijalima G i M
      ornamentImage:
        "/images/aurea/ornaments/gordana-milan.png",

      // Fotografija iza prve kartice
      coverBackgroundImage:
        "/images/aurea/aurea-landscape.webp",

      // Reljefni okvir prve kartice
      coverFrameImage:
        "/images/aurea/okvir-jezik.png",

      // Pozadinska slika programa dana
      programBackgroundImage:
        "/images/aurea/aurea-program-botanical.webp",

      // Ilustracija lokacije
      locationImage:
        "/images/aurea/aurea-venue.webp",

      locationAlt:
        "Ilustracija ulaza u vilu",

      locationCaption:
        "Ilustracija ambijenta",

      // Mala napomena
      notes: [
        "Najlepši poklon biće da ovaj dan provedemo zajedno.",
      ],
    },

    /* ==========================
       JEZICI
    ========================== */

    showLanguageSwitcher: true,
    defaultLanguage: "sr",

    languages: ["sr", "en"],

    languageLabels: {
      sr: "SR",
      en: "EN",
    },

    translations: {
      en: {
        weddingDate: "September 18, 2027",

        details: {
          date: "September 18, 2027",
          locationAddress: "Aranđelovac, Serbia",

          welcomeText:
            "We’re getting married and would love to spend the day with you. Join us for a toast and a dance.",

          events: [
            {
              label: "Welcome drinks",
            },
            {
              label: "Wedding ceremony",
              description:
                "Join us in the hotel garden as we say “I do”.",
            },
            {
              label: "Dinner and celebration",
              description:
                "A toast and our first dance in the ballroom.",
            },
          ],

          dressCodeNote:
            "Formal attire. If you like, choose an accent from our wedding palette.",

          dressCodePalette: [
            { label: "Deep burgundy" },
            { label: "Dark mocha" },
            { label: "Muted olive" },
          ],

          rsvpOptions: {
            deadlineLabel: "September 5, 2027",
          },

          aurea: {
            locationAlt:
              "Illustration of the venue entrance",

            locationCaption:
              "Venue illustration",

            notes: [
              "The best gift is spending this day together.",
            ],
          },
        },
      },
    },
  },
},



// Dodaj ovaj objekat unutar niza demoWedding i odvoji ga zarezom od prethodnog elementa.
{
  slug: "arijel-demo",
  type: "birthday",
  template: "birthday-ariel",
  script: "latin",
  childName: "Mila",
  brideName: "Mila",
  groomName: "",
  weddingDate: "19. jun 2027.",
  weddingTime: "16:00",
  venue: "Restoran Primer",
  introPreviewImage: "/images/birthday-ariel/shell-closed.webp",
  details: {
    ...createDetails({
      date: "19. jun 2027.",
      dateISO: "2027-06-19T16:00:00+02:00",
      welcomeText: "Na kraju koralne staze čeka nas Milina prva svećica. Dođite da je zajedno ugasimo.",
      locationName: "Restoran Primer",
      locationAddress: "Beograd",
      showLocationButton: true,
      locationButtonText: "Otvori lokaciju",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Beograd",
      events: [
        { time: "16:00", title: "Okupljanje u laguni" },
        { time: "17:00", title: "Igra i druženje" },
        { time: "18:00", title: "Torta i prva svećica" },
      ],
    }),
    age: 1,
    rsvpText: "Molimo vas da potvrdite dolazak do 10. juna 2027.",
    rsvpClosed: false,
    rsvpMaxGuests: 8,
    showCalendarButton: true,
    calendarTitle: "Mila — prvi rođendan",
    calendarDurationHours: 4,
    ariel: {},
  },
},

{
  slug: "luka-prvi-rodjendan",
  type: "birthday",
  template: "birthday-little-universe",
  script: "latin", // "cyrillic" za ćirilicu

  childName: "Luka",
  brideName: "Luka", // zadržano zbog kompatibilnosti sa postojećim projektom
  groomName: "",
  weddingDate: "12. jun 2027.",
  weddingTime: "13:00",
  venue: "Restoran Primer",
  musicSrc: "/music/eva-1.mp3", // postojeća putanja iz dostavljenog demoWedding
  introPreviewImage: "/images/birthday-little-universe/little-world.webp",

  details: {
    ...createDetails({
      age: 1,
      date: "12. jun 2027.",
      dateISO: "2027-06-12T13:00:00+02:00",
      welcomeText:
        "Pre godinu dana u naš život stigao je jedan mali dečak i doneo čitav svemir ljubavi. Pozivamo vas da zajedno proslavimo njegov prvi rođendan i stvorimo uspomene koje će rasti s njim.",
      locationName: "Restoran Primer",
      locationAddress: "Beograd",
      showLocationButton: true,
      locationButtonText: "Pokaži mi put",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Beograd",
      showDressCode: true,
      dressCodeTitle: "Najlepši osmeh",
      dressCodeNote: "Sve ostalo prepuštamo vama. Važno nam je samo da ste tu.",
      dressCodePalette: ["#29465c", "#c5a56a", "#f9f4e8"],
      events: [
        { time: "13:00", title: "Prvi zagrljaji", description: "Okupljamo se i počinjemo naše malo slavlje." },
        { time: "14:00", title: "Veliki mali ručak", description: "Za stolom sa ljudima koje najviše volimo." },
        { time: "16:00", title: "Moja prva svećica", description: "Torta, jedna velika želja i uspomena za zauvek." },
      ],
    }),

    // Ova podešavanja ostaju POSLE createDetails, da ih helper ne izostavi.
    age: 1,
    rsvpText: "Potvrdite dolazak do 1. juna 2027.",
    rsvpClosed: false,
    rsvpMaxGuests: 8, // ukupan broj osoba u jednoj prijavi, uključujući potpisnika
    showCalendarButton: true,
    calendarDurationHours: 5,
    calendarTitle: "Luka — prvi rođendan",
    calendarDescription: "Jedna godina. Čitav svemir ljubavi. Vidimo se na proslavi!",

    littleUniverse: {
      name: "Luka",
      parents: "Mama i tata",
      heroKicker: "POZIVNICA ZA PRVI ROĐENDAN",
      showMilestones: true,
      showCandle: true,
      showQuickRSVP: true,
      showMessageField: false,
      wishIntro: "Zamisli mu jednu lepu želju. Pa dodirni svećicu.",
      wishThanks: "Neka raste srećno, voljeno i radoznalo.",

      milestones: [
        {
          label: "Moj dolazak",
          date: "12. JUN 2026.",
          title: "Kad je sve počelo.",
          text: "Jednog dana stigao je neko sasvim mali i naš svet je postao beskrajno veliki.",
          // image: "/images/luka/rodjenje.webp",
          // imageAlt: "Lukina prva fotografija",
        },
        {
          label: "Prvi osmeh",
          date: "JEDNO MALO ČUDO",
          title: "Najsjajnija zvezdica.",
          text: "Jedan osmeh bio je dovoljan da nam i najobičniji dan zasija kao čitavo nebo.",
        },
        {
          label: "Mala otkrića",
          date: "MOJE AVANTURE",
          title: "Svet na dohvat ruke.",
          text: "Male ruke, velika radoznalost. Svaki novi dan doneo nam je još jedan razlog za radost.",
        },
        {
          label: "Prva svećica",
          date: "12. JUN 2027.",
          title: "Sada slavimo zajedno.",
          text: "Prva godina je proletela. Za sledeću avanturu nedostajete nam samo vi.",
        },
      ],
    },
  },
},

// Dodaj ovaj objekat unutar niza demoWedding. Odvoji ga zarezom od prethodnog elementa.
{
  slug: "knjiga-o-dzungli-demo",
  type: "birthday",
  template: "birthday-jungle-book",
  script: "latin",
  childName: "Leo",
  brideName: "Leo",
  groomName: "",
  weddingDate: "12. jun 2027.",
  weddingTime: "13:00",
  venue: "Restoran Primer",
  introPreviewImage: "/images/birthday-jungle-book/book-closed.webp",
  details: {
    ...createDetails({
      date: "12. jun 2027.",
      dateISO: "2027-06-12T13:00:00+02:00",
      welcomeText: "Pridružite nam se da proslavimo prvu godinu našeg malog istraživača.",
      locationName: "Restoran Primer",
      locationAddress: "Beograd",
      showLocationButton: true,
      locationButtonText: "Otvori lokaciju",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Beograd",
      events: [
        { time: "13:00", title: "Okupljanje istraživača" },
        { time: "14:00", title: "Zajednički ručak" },
        { time: "16:00", title: "Prva svećica" },
      ],
    }),
    age: 1,
    rsvpText: "Potvrdite dolazak do 1. juna 2027.",
    rsvpClosed: false,
    rsvpMaxGuests: 8,
    showCalendarButton: true,
    calendarTitle: "Leo — prvi rođendan",
    calendarDurationHours: 5,
    jungleBook: {},
  },
},


// Dodaj ovaj objekat u postojeći niz u demoWedding.js.
// Ako slug već postoji, zameni samo njegov objekat.
{
  slug: "kralj-lavova-demo",
  type: "birthday",
  template: "birthday-lion-king",
  script: "latin",
  childName: "Lav",
  brideName: "Lav",
  groomName: "",
  weddingDate: "26. jun 2027.",
  weddingTime: "17:00",
  venue: "Restoran Primer",
  musicSrc: "", // unesi putanju do odabrane muzike ako je imaš
  introPreviewImage: "/images/birthday-lion-king/preview.webp",
  details: {
    ...createDetails({
      date: "26. jun 2027.",
      dateISO: "2027-06-26T17:00:00+02:00",
      venue: "Restoran Primer",
    }),
    age: 1,
    date: "26. jun 2027.",
    dateISO: "2027-06-26T17:00:00+02:00",
    time: "17:00",
    locationName: "Restoran Primer",
    locationAddress: "Beograd",
    showLocationButton: true,
    locationButtonText: "Otvori lokaciju",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Beograd",
    events: [
      { time: "17:00", title: "Okupljanje pod akacijom" },
      { time: "18:00", title: "Igra i druženje" },
      { time: "19:00", title: "Torta i prva svećica" },
    ],
    rsvpText: "Molimo vas da potvrdite dolazak do 19. juna 2027.",
    rsvpMaxGuests: 8,
    rsvpClosed: false,
    showCalendarButton: true,
    calendarDurationHours: 5,
    calendarTitle: "Lav — prvi rođendan",
    lionKing: {
      // Opcioni override-i slika:
      // introImage: "/images/birthday-lion-king/dusk.webp",
      // heroImage: "/images/birthday-lion-king/dawn.webp",
      // journeyImage: "/images/birthday-lion-king/river.webp",
      // wishImage: "/images/birthday-lion-king/stars.webp",
      // celebrationImage: "/images/birthday-lion-king/acacia.webp",
      // portraitImage: "/images/ime-deteta.webp",
      showCountdown: true,
      showQuickRSVP: true,
    },
  },
},

// U demoWedding.js zameni postojeći objekat sa slugom perla-demo. Pri prvom dodavanju ubaci ga u niz demoWedding.
{
  slug: "perla-demo",
  type: "wedding",
  template: "perla-reljef",
  script: "latin",
  brideName: "Teodora",
  groomName: "Luka",
  weddingDate: "03.08.2027",
  weddingTime: "19:00",
  venue: "Hotel Premier Aqua, Vrdnik",
  musicSrc: "/music/mina-dragan.mp3",
  details: {
    ...createDetails({
      welcomeText: "Sa posebnim zadovoljstvom pozivamo vas i vašu cenjenu porodicu da zajedno podelimo radost i veselje povodom ženidbe našeg sina",
      dateISO: "2027-08-03T19:00:00+02:00",
      venue: "Hotel Premier Aqua, Vrdnik",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Hotel+Premier+Aqua%2C+Martina+Klasi%C4%87a+16%2C+Vrdnik",
      events: [
        {
          icon: "gathering", label: "Okupljanje svatova", time: "12:00 h",
          location: "Hotel Leopold I",
          address: "Petrovaradinska tvrđava, Novi Sad",
        },
        {
          icon: "departure", label: "Polazak svatova", time: "13:30 h",
          location: "Hotel Leopold I",
          address: "Petrovaradinska tvrđava, Novi Sad",
        },
        {
          icon: "celebration", label: "Svadbeno veselje", time: "19:00 h",
          location: "Hotel Premier Aqua",
          address: "Martina Klasića 16, Vrdnik",
        },
      ],
      rsvpSignature: "Sa poštovanjem, porodica Jovanović",
      rsvpClosed: false,
      rsvpOptions: { fasting: false },
      showCalendarButton: true,
      calendarDurationHours: 6,
    }),
    perla: {
      groomFirst: true,
      nameLines: ["Luke sa", "Teodorom"],
      closing: "Radujemo se vašem dolasku!",
    },
  },
},

/**
 * Zapis za niz demoWedding u src/data/demoWedding.js.
 * Ceo zapis je već umetnut u isporučenu verziju demoWedding.js.
 */
/**
 * Zapis za niz demoWedding u src/data/demoWedding.js.
 * Ceo zapis je već umetnut u isporučenu verziju demoWedding.js.
 */
{
  slug: "fleur-de-soie-demo",
  type: "wedding",
  template: "fleur-de-soie",
  script: "latin",
  brideName: "Lana",
  groomName: "Viktor",
  weddingDate: "4. septembar 2027.",
  weddingTime: "15:30",
  venue: "Restoran Izlet, Topola",
  rsvpDeadline: "22. avgusta 2027.",
  rsvpDeadlineISO: "2027-08-22",
  musicSrc: "/fleur-de-soie/audio/soie-nocturne.mp3",
  details: {
    ...createDetails({
      date: "4. septembar 2027.",
      dateISO: "2027-09-04T15:30:00+02:00",
      venue: "Restoran Izlet, Topola",
      locationName: "Restoran Izlet",
      locationAddress: "Bulevar Vožda Karađorđa 137, Topola",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Restoran+Izlet%2C+Bulevar+Vo%C5%BEda+Kara%C4%91or%C4%91a+137%2C+Topola",
      showLocationButton: true,
      showCalendarButton: true,
      calendarDurationHours: 6,
      welcomeText: "Neke dane poželimo da pamtimo zauvek. Ovaj želimo da provedemo sa vama. Pridružite nam se da zajedno proslavimo naše venčanje.",
      events: [
        { time: "15:30", icon: "crkva", label: "Crkveno venčanje", location: "Oplenac, Topola" },
        { time: "17:00", icon: "gathering", label: "Piće dobrodošlice", location: "Restoran Izlet, Topola" },
        { time: "17:45", icon: "civil", label: "Građansko venčanje" },
        { time: "19:00", icon: "dinner", label: "Svečana večera" },
        { time: "20:30", icon: "party", label: "Prvi ples i slavlje" },
      ],
      showDressCode: true,
      dressCodeTitle: "Dres kod",
      dressCodeNote: "Večernja elegancija u toplim i prigušenim tonovima. Ove nijanse mogu da vam posluže kao inspiracija.",
      dressCodePalette: [
        { color: "#dac5a5", label: "Šampanj" },
        { color: "#9b6571", label: "Puder" },
        { color: "#747a5b", label: "Maslina" },
        { color: "#582537", label: "Bordo" },
      ],
      dressCodeWomen: "Večernja haljina ili elegantan komplet.",
      dressCodeMen: "Odelo u tamnom ili toplom neutralnom tonu.",
      rsvpText: "Recite nam da li ćete nam se pridružiti.",
      rsvpOptions: { individualGuests: true, maxGuests: 5, menu: false, allergies: true, guestGroup: false, fasting: false },
      rsvpClosed: false,
      showLanguageSwitcher: false,
      defaultLanguage: "sr",
      languages: ["sr"],
    }),
    weddingVenues: {
      church: {
        label: "Crkveno venčanje",
        name: "Crkva Svetog Đorđa na Oplencu",
        address: "Topola",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Djordja+Oplenac+Topola",
      },
      reception: {
        label: "Svadbeno slavlje",
        name: "Restoran Izlet",
        address: "Bulevar Vožda Karađorđa 137, Topola",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Restoran+Izlet%2C+Bulevar+Vo%C5%BEda+Kara%C4%91or%C4%91a+137%2C+Topola",
      },
    },
    fleurDeSoie: {
      palette: "burgundy",
      // Primer: palette: "dusty-rose",
      // assets: { bloom: "/fleur-de-soie/images/petal-blush.webp", bloomFilter: "none" },
      // assetsByPalette: { "dusty-blue": { silk: "/fleur-de-soie/images/ivory-white-satin.webp" } },
      welcomeTitle: "Draga porodico i prijatelji",
      showGallery: false,
      guestInfo: [
        { icon: "pin", title: "Dolazak automobilom", text: "Za dolazak na proslavu koristite mapu uz lokaciju restorana." },
        { icon: "travel", title: "Smeštaj", text: "Ako dolazite iz drugog grada i treba vam pomoć oko smeštaja, pišite nam." },
      ],
      contacts: [{ name: "Lana i Viktor", role: "Pitanja o venčanju", email: "060123456" }],
      closingText: "S ljubavlju",
    },
  },
},


{
  slug: "portrait-blanc-demo",
  type: "wedding",
  template: "portrait-blanc",
  script: "latin",

  brideName: "Aleksandra",
  groomName: "Stefan",
  weddingDate: "18. septembar 2027.",
  weddingTime: "15:30",
  venue: "Hotel Izvor",

  // Za svoj snimak upiši njegovu putanju iz public/videos.
  videoSrc: "/videos/portrait-blanc.mp4",
  introPreviewImage: "/images/portrait-blanc/demo-portret.webp",
  image: "/images/portrait-blanc/demo-portret.webp",
  musicSrc: "",

  details: {
    date: "18. septembar 2027.",
    dateISO: "2027-09-18T15:30:00+02:00",
    welcomeText:
      "Pozivamo vas da sa nama proslavite venčanje. Radujemo se što ćemo ovaj dan podeliti sa ljudima koji su nam najbliži.",

    locationName: "Hotel Izvor",
    locationAddress: "Aranđelovac",
    showLocationButton: true,
    showCalendarButton: true,
    calendarDurationHours: 6,

    events: [
      { time: "15:30", label: "Dolazak gostiju", icon: "clock" },
      { time: "16:00", label: "Piće dobrodošlice", icon: "toast" },
      { time: "16:30", label: "Građansko venčanje", icon: "rings" },
      { time: "18:00", label: "Svečana večera", icon: "dinner" },
      { time: "21:00", label: "Sečenje torte", icon: "cake" },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodeNote:
      "Predlažemo svečanu odeću u prigušenim tonovima. Ispod su nijanse koje smo odabrali za proslavu.",
    dressCodePalette: [
      { color: "#444340", label: "Ugljenosiva" },
      { color: "#85827e", label: "Siva" },
      { color: "#a89d90", label: "Sivobež" },
      { color: "#a6aca3", label: "Sivozelena" },
      { color: "#c5b4b9", label: "Puder roze" },
    ],

    rsvpOptions: {
      deadlineLabel: "1. septembra 2027.",
      closesAt: "2027-09-02T00:00:00+02:00",
      fasting: false,
    },

    portraitBlanc: {
      variant: "silver", // "silver" ili "gold"
      salutation: "Dragi naši,",
      photoPosition: "50% 47%",
      videoPosition: "50% 50%",
      showCountdown: true,
      closing: "Vidimo se!",
    },
  },
},

{
  slug: "portrait-blanc-demo-gold",
  type: "wedding",
  template: "portrait-blanc",
  script: "latin",

  brideName: "Aleksandra",
  groomName: "Stefan",
  weddingDate: "18. septembar 2027.",
  weddingTime: "15:30",
  venue: "Hotel Izvor",

  // Za svoj snimak upiši njegovu putanju iz public/videos.
  videoSrc: "/videos/andrijana-marko.mp4",
  introPreviewImage: "/images/portrait-blanc/demo-portret.webp",
  image: "/images/portrait-blanc/demo-portret.webp",
  musicSrc: "",

  details: {
    date: "18. septembar 2027.",
    dateISO: "2027-09-18T15:30:00+02:00",
    welcomeText:
      "Pozivamo vas da sa nama proslavite venčanje. Radujemo se što ćemo ovaj dan podeliti sa ljudima koji su nam najbliži.",

    locationName: "Hotel Izvor",
    locationAddress: "Aranđelovac",
    showLocationButton: true,
    showCalendarButton: true,
    calendarDurationHours: 6,

    events: [
      { time: "15:30", label: "Dolazak gostiju", icon: "clock" },
      { time: "16:00", label: "Piće dobrodošlice", icon: "toast" },
      { time: "16:30", label: "Građansko venčanje", icon: "rings" },
      { time: "18:00", label: "Svečana večera", icon: "dinner" },
      { time: "21:00", label: "Sečenje torte", icon: "cake" },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodeNote:
      "Predlažemo svečanu odeću u prigušenim tonovima. Ispod su nijanse koje smo odabrali za proslavu.",
    dressCodePalette: [
      { color: "#444340", label: "Ugljenosiva" },
      { color: "#85827e", label: "Siva" },
      { color: "#a89d90", label: "Sivobež" },
      { color: "#a6aca3", label: "Sivozelena" },
      { color: "#c5b4b9", label: "Puder roze" },
    ],

    rsvpOptions: {
      deadlineLabel: "1. septembra 2027.",
      closesAt: "2027-09-02T00:00:00+02:00",
      fasting: false,
    },

    portraitBlanc: {
      variant: "gold", // "silver" ili "gold"
      salutation: "Dragi naši,",
      photoPosition: "50% 47%",
      videoPosition: "50% 50%",
      showCountdown: true,
      closing: "Vidimo se!",
    },
  },
},


{
  slug: "labudovi-demo",
  type: "wedding",
  template: "labudovi",
  script: "latin",

  groomName: "Danilo",
  brideName: "Sofija",
  weddingDate: "19. jun 2027.",
  weddingTime: "16:30",
  venue: "Mala gostiona, Palić",
  musicSrc: "",

  details: {
    dateISO: "2027-06-19T16:30:00+02:00",
    welcomeText:
      "Sa radošću vas pozivamo da budete uz nas kada jedno drugom kažemo „da“.",
    locationName: "Mala gostiona",
    locationAddress: "Palić",
    showLocationButton: true,
    locationButtonText: "Otvori mapu",
    locationButtonLink:
      "https://www.google.com/maps/search/?api=1&query=Mala+gostiona%2C+Park+heroja+15%2C+Pali%C4%87%2C+Srbija",
    showCalendarButton: true,
    calendarDurationHours: 6,
    calendarLocation: "Velika terasa, Palić",

    events: [
      {
        time: "16:30",
        label: "Građansko venčanje",
        location: "Velika terasa",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Velika+terasa%2C+Park+heroja+bb%2C+Pali%C4%87",
        icon: "rings",
      },
      {
        time: "17:30",
        label: "Koktel kraj jezera",
        location: "Riblja čarda",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Riblja+%C4%8Darda%2C+Obala+Lajo%C5%A1a+Verme%C5%A1a+bb%2C+Pali%C4%87",
        icon: "toast",
      },
      {
        time: "19:00",
        label: "Večera i slavlje",
        location: "Mala gostiona",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Mala+gostiona%2C+Park+heroja+15%2C+Pali%C4%87%2C+Srbija",
        icon: "dinner",
      },
    ],

    rsvpOptions: {
      demoMode: true,
      deadlineLabel: "5. juna 2027.",
      deadlineDate: "2027-06-05",
      closesAt: "2027-06-06T00:00:00+02:00",
      maxGuests: 4,
    },

    labudovi: {
      timeZone: "Europe/Belgrade",
      salutation: "Dragi naši,",
      closing: "Jedva čekamo da se vidimo na Paliću i zajedno nazdravimo kraj jezera.",
    },
  },
},


{
  slug: "pismo-demo",
  type: "wedding",
  template: "pismo",
  script: "latin",

  groomName: "Danilo",
  brideName: "Sofija",
  weddingDate: "19. jun 2027.",
  weddingTime: "16:30",
  venue: "Mala gostiona, Palić",
  musicSrc: "",

  details: {
    dateISO: "2027-06-19T16:30:00+02:00",
    welcomeText: "Sa radošću vas pozivamo da budete uz nas kada jedno drugom kažemo „da“.",
    locationName: "Mala gostiona",
    locationAddress: "Palić",
    locationButtonLink: "https://www.google.com/maps/search/?api=1&query=Mala+gostiona%2C+Park+heroja+15%2C+Pali%C4%87%2C+Srbija",
    showRSVP: true,
    showCalendarButton: true,
    calendarDurationHours: 6,
    calendarLocation: "Velika terasa, Palić",

    events: [
      {
        time: "16:30",
        label: "Građansko venčanje",
        location: "Velika terasa",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Velika+terasa%2C+Park+heroja+bb%2C+Pali%C4%87",
        icon: "rings",
      },
      {
        time: "17:30",
        label: "Koktel kraj jezera",
        location: "Riblja čarda",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Riblja+%C4%8Darda%2C+Obala+Lajo%C5%A1a+Verme%C5%A1a+bb%2C+Pali%C4%87",
        icon: "toast",
      },
      {
        time: "19:00",
        label: "Večera i slavlje",
        location: "Mala gostiona",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Mala+gostiona%2C+Park+heroja+15%2C+Pali%C4%87%2C+Srbija",
        icon: "dinner",
      },
    ],

    rsvpOptions: {
      demoMode: true,
      deadlineLabel: "5. juna 2027.",
      deadlineDate: "2027-06-05",
      closesAt: "2027-06-06T00:00:00+02:00",
      maxGuests: 4,
    },

    pismo: {
      timeZone: "Europe/Belgrade",
      salutation: "Dragi naši,",
      letterSecond: "Voleli bismo da zajedno proslavimo taj dan kraj Palićkog jezera, uz ljude koje najviše volimo.",
      storyParagraphs: [
        "Od prvog zagrljaja do poslednje pesme, želimo da naš dan pamtimo sa vama.",
        "Okupićemo se na Velikoj terasi. Posle ceremonije nazdravićemo kraj jezera, a veče nastaviti uz muziku i ples u Maloj gostioni.",
      ],
      handwrittenLines: [
        "Dragi naši, sa radošću vas",
        "pozivamo da budete uz nas",
        "kada jedno drugom kažemo „da“.",
        "Od prvog zagrljaja do",
        "poslednje pesme, želimo da",
        "naš dan pamtimo sa vama.",
        "Voleli bismo da zajedno",
        "proslavimo ovaj dan kraj",
        "Palićkog jezera, uz ljude",
        "koje najviše volimo.",
        "Nazdravićemo kraj jezera,",
        "pa nastaviti veče uz muziku",
        "i ples u Maloj gostioni.",
        "Jedva čekamo da se vidimo.",
      ],
      countdownPlace: "Palić",
      closing: "Jedva čekamo da zajedno nazdravimo kraj jezera.",
    },
  },
},


// Ubaci ovaj objekat u postojeći niz demoWedding.
{
  slug: "biserna-demo",
  type: "wedding",
  template: "biserna",
  script: "latin",

  groomName: "Oskar",
  brideName: "Marija",
  weddingDate: "25. decembar 2027.",
  weddingTime: "16:00",
  venue: "Metropol Palace, Beograd",
  image: "/images/biserna/portrait.webp",
  musicSrc: "/music/biserna.mp3",

  details: {
    dateISO: "2027-12-25T16:00:00+01:00",
    welcomeText:
      "Ima dana koje želimo zauvek da pamtimo. Ovo je jedan od njih. Podelite sa nama radost našeg venčanja!",
    locationName: "Metropol Palace",
    locationAddress: "Beograd",
    showLocationButton: true,
    locationButtonText: "Na mapi",
    locationButtonLink: "https://www.google.com/maps/search/?api=1&query=Metropol+Palace+Beograd",

    events: [
      { time: "15:00", label: "Okupljanje gostiju" },
      { time: "16:00", label: "Ceremonija" },
      { time: "17:30", label: "Svečana večera" },
    ],

    showDressCode: true,
    dressCodeTitle: "Stil odevanja",
    dressCodeNote: "Biće nam drago da boje naše večeri ponesete i u svojim odevnim kombinacijama.",
    dressCodePalette: ["#5b1934", "#6d2543", "#987b64", "#b3a098", "#d9c8c8"],

    biserna: {
      venueTitle: "METROPOL",
      venueLabel: "Restoran",
      contactName: "Anastasija",
      contactText:
        "Za pitanja o organizaciji ili detaljima na dan venčanja, obratite se našoj organizatorki. Rado će vam pomoći.",
      contactEmail: "organizacija@example.com",
      paletteLabels: ["Duboka bordo", "Šljiva", "Topla bronza", "Svetla sivosmeđa", "Biserno roze"],
    },

    rsvpOptions: {
      demoMode: true,
      deadlineLabel: "28. 11. 2027.",
      deadlineDate: "2027-11-28",
      closesAt: "2027-11-29T00:00:00+01:00",
      maxGuests: 4,
    },
  },
},



// =========================
// Klijenti
// =========================
{
  slug: "dijana-stefan",
  type: "wedding",
  template: "video-band",
  brideName: "Dijana",
  groomName: "Stefan",
  videoSrc: "/videos/dijana-stefan1.mp4",
  musicSrc: "/music/dijana-stefan.mp3",
  weddingDate: "16 OKT 2026",
  weddingTime: "16:00",

  details: createDetails({
    welcomeText:
      "Biće nam veliko zadovoljstvo da ovaj poseban dan podelimo sa vama.",

    date: "16 OKT 2026",
    dateISO: "2026-10-16T16:00:00",
    rsvpDeadline: "20 SEP 2026",

    events: [
      {
        label: "Skup svatova kod mladoženje",
        time: "10:00",
        location: "Dom porodice Vukša, Borča",
      },
      {
        label: "Skup svatova kod mlade",
        time: "11:00",
        location: "Dom porodice Zarić, Krnjača",
      },
      {
        label: "Crkveno venčanje",
        time: "15:00",
        location: "Crkva Sveta Petka, put za Ovču",
        mapLink: "https://maps.google.com/?q=Crkva+Sveta+Petka,+put+za+Ovču",
      },
      {
        label: "Skup gostiju",
        time: "16:00",
        location: "Sala Anđelina, put za Ovču",
        mapLink: "https://www.google.com/maps/place/Sve%C4%8Dana+sala+%22An%C4%91elina%22/@44.882065,20.4690897,17z/data=!3m1!4b1!4m6!3m5!1s0x475a6300269fa3d3:0xab5b9f3580141e95!8m2!3d44.882065!4d20.4716646!16s%2Fg%2F11lmdpxcmw?entry=ttu&g_ep=EgoyMDI2MDMzMS4wIKXMDSoASAFQAw%3D%3D",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        location: "Sala Anđelina, put za Ovču",
      },
    ],

    venue: "Sala Anđelina, put za Ovču",
    churchVenue: "Crkva Sveta Petka, put za Ovču",
     mapLink: "https://maps.google.com/?q=Sala+Anđelina,+Put+za+Ovču+43",
    note: "Molimo vas da svoj dolazak potvrdite do 20. Septembra",
  }),
},
{
  slug: "olja-milos",
  type: "wedding",
  template: "floral",
  brideName: "Olja",
  groomName: "Miloš",
  backgroundImage: "/images/floral-olja-milos.jpg",
   musicSrc: "/music/olja-milos.mp3",
  weddingDate: "20 JUN 2026",
  weddingTime: "17:00",
  venue: "Restoran Rajska Oaza, Kikinda",
  details: createDetails({
    welcomeText:
      "Radujemo se što ćemo najlepše trenutke našeg dana podeliti sa vama.",

    dateISO: "2026-06-20T17:00:00+02:00",

    rsvpOptions: {
      foodPreferences: true,
      musicWish: true,
    },

    events: [
      {
        label: "Skup svatova",
        time: "16:00",
        icon: "gathering",
        location: "Restoran Rajska Oaza, Kikinda",
        mapLink:
          "https://www.google.com/maps/place/Restoran+Rajska+Oaza/@45.8275364,20.4657951,17z/data=!4m6!3m5!1s0x4744df37a886741d:0xf966c38263c7e815!8m2!3d45.8274211!4d20.4659445!16s%2Fg%2F11pf38k3lq?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Restoran Rajska Oaza, Kikinda",
        mapLink:
          "https://www.google.com/maps/place/Restoran+Rajska+Oaza/@45.8275364,20.4657951,17z/data=!4m6!3m5!1s0x4744df37a886741d:0xf966c38263c7e815!8m2!3d45.8274211!4d20.4659445!16s%2Fg%2F11pf38k3lq?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D",
      },
      {
     label: "Večera i slavlje",
   
    icon: "party",
    note: "Nakon ceremonije nastavljamo sa večerom, muzikom i proslavom.",
    location: "Restoran Rajska Oaza, Kikinda",
        mapLink:
          "https://www.google.com/maps/place/Restoran+Rajska+Oaza/@45.8275364,20.4657951,17z/data=!4m6!3m5!1s0x4744df37a886741d:0xf966c38263c7e815!8m2!3d45.8274211!4d20.4659445!16s%2Fg%2F11pf38k3lq?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D",
      },
    ],

 showDressCode: true,
dressCodeTitle: "Dress code",
dressCodeNote:
  "Slobodno birajte boje po želji, uz molbu da izbegnete belu i potpuno crne kombinacije.",
dressCodePalette: [],
    mapLink:
      "https://www.google.com/maps/place/Restoran+Rajska+Oaza/@45.8275364,20.4657951,17z/data=!4m6!3m5!1s0x4744df37a886741d:0xf966c38263c7e815!8m2!3d45.8274211!4d20.4659445!16s%2Fg%2F11pf38k3lq?entry=ttu&g_ep=EgoyMDI2MDQwMS4wIKXMDSoASAFQAw%3D%3D",
    note: "Molimo vas da svoj dolazak potvrdite do 30. maja.",
  }),
},


  {
  slug: "aleksandra-aleksej",
  type: "wedding",
  template: "split-video",
  brideName: "Aleksandra",
  groomName: "Aleksej",
  videoSrc: "/videos/aleksandra-aleksej5.mp4",
   musicSrc: "/music/aleksandra-aleksej.mp3",
     uploadCoverImage: "/images/upload/aleksandra-aleksej-upload.jpg",
  weddingDate: "17 OKT 2026",
  weddingTime: "17:00",
 venue: "Bečej",
 
  introText: "Radujemo se da ovaj dan podelimo sa vama.",
  details: createDetails({
    backgroundImage: "/images/aleksandra-aleksej-split.jpg",
    welcomeText:
      "Biće nam veliko zadovoljstvo da svojim prisustvom ulepšate naš poseban dan.",
    date: "17 OKT 2026",
    dateISO: "2026-10-17T17:00:00+02:00",

    events: [
      {
        label: "Crkveno venčanje",
        time: "14:30",
        location: "Srpska pravoslavna crkva Svetog Đorđa, Bečej",
        mapLink: "https://www.google.com/maps/place/%D0%A6%D1%80%D0%BA%D0%B2%D0%B0+%D0%A1%D0%B2%D0%B5%D1%82%D0%BE%D0%B3+%D0%92%D0%B5%D0%BB%D0%B8%D0%BA%D0%BE%D0%BC%D1%83%D1%87%D0%B5%D0%BD%D0%B8%D0%BA%D0%B0+%D0%93%D0%B5%D0%BE%D1%80%D0%B3%D0%B8%D1%98%D0%B0+%D0%91%D0%B5%D1%87%D0%B5%D1%98/@45.6149232,20.047257,17z/data=!3m1!4b1!4m6!3m5!1s0x475b33006a2a744b:0xe5a4d8f6bbc9e249!8m2!3d45.6149232!4d20.0498319!16s%2Fg%2F155qnvzp?entry=ttu&g_ep=EgoyMDI2MDQwNi4wIKXMDSoASAFQAw%3D%3D",
        note: "Svečani čin crkvenog venčanja.",
      },
      {
        label: "Skup svatova",
        time: "16:00",
        location: "Hotel Tiski Cvet, Novi Bečej",
        mapLink: "https://www.google.com/maps/place/%D0%A2%D0%B8%D1%81%D0%BA%D0%B8+%D1%86%D0%B2%D0%B5%D1%82/@45.5942253,20.132972,17z/data=!3m1!4b1!4m9!3m8!1s0x475b2d9034f0ae43:0xea48bcb4e8be3019!5m2!4m1!1i2!8m2!3d45.5942253!4d20.132972!16s%2Fg%2F1tqpy0mn?entry=ttu&g_ep=EgoyMDI2MDQwNi4wIKXMDSoASAFQAw%3D%3D",
        note: "Početak okupljanja i dragi susreti pre ceremonije."
      },
    
    
    ],
theme: {
  mainText: "#7b1234",
  softText: "#243b6b",
  scriptText: "#7b1234",
  mutedText: "#7b1234",

  accent: "#7b1234",
  accentStrong: "#243b6b",
  buttonText: "#ffffff",

  cardBg: "rgba(255,255,255,0.28)",
  cardBorder: "transparent",
  frameBorder: "rgba(123,18,52,0.20)",

  paperOverlayTop: "rgba(255,255,255,0.03)",
paperOverlayBottom: "rgba(36,59,107,0.06)",
  vignetteColor: "rgba(123,18,52,0.08)",

  flowLine: "#7b1234",
  dividerLine: "rgba(123,18,52,0.25)",
  nodeRing: "rgba(181,144,59,0.16)",
backgroundColor: "#f3ece6",
  /* INTRO */
  introMainText:"#7b1234",
  introAccent: "#7b1234",
  introButtonBg: "rgba(255,255,255,0.18)",
  introButtonBorder: "rgba(255,255,255,0.35)",
  introButtonText: "#7b1234",
  introButtonHoverBg: "rgba(255,255,255,0.28)",

  /* RSVP */
  rsvpButtonBg: "#7b1234",
  rsvpButtonText: "#ffffff",
},
 showDressCode: true,
  venue: "Novi Bečej",
  dressCodeTitle: "Dress code",
  dressCodePalette: [],
  dressCodeNote:
    "Slobodno birajte boje po želji, uz molbu da izbegnete belu.",
  mapLink: "https://www.google.com/maps/place/%D0%A2%D0%B8%D1%81%D0%BA%D0%B8+%D1%86%D0%B2%D0%B5%D1%82/@45.5942253,20.132972,17z/data=!3m1!4b1!4m9!3m8!1s0x475b2d9034f0ae43:0xea48bcb4e8be3019!5m2!4m1!1i2!8m2!3d45.5942253!4d20.132972!16s%2Fg%2F1tqpy0mn?entry=ttu&g_ep=EgoyMDI2MDQwNi4wIKXMDSoASAFQAw%3D%3D",
  note: "Molimo vas da svoj dolazak potvrdite do 26. septembra.",
  }),
},
{
  slug: "adrijana-aleksandar",
  type: "wedding",
  template: "photo-script",

  brideName: "Adrijana",
  groomName: "Aleksandar",
  videoSrc: "/videos/wedding-fixed.mp4",
  musicSrc: "/music/adrijana-aleksandar.mp3",
  weddingDate: "11 JUL 2026",
  weddingTime: "16:00",
  venue: "Niš",

  details: createDetails({
    welcomeText: "Radujemo se da ovaj dan podelimo sa vama.",

    date: "11 JUL 2026",
    dateISO: "2026-07-11T19:00:00+02:00",

    editorialImage1: "/images/adrijana-aleksandar.jpg",

    events: [
        {
        label: "Građansko venčanje",
        time: "16:00",
        icon: "civil",
        location: "Crystal Light, Niš",
        mapLink: "https://www.google.com/maps/place/Hotel+Crystal+Light/data=!4m2!3m1!1s0x0:0x1d9ede331e21ad6f?sa=X&ved=1t:2428&ictx=111",
      },
      {
        label: "Početak proslave",
        time: "16:30",
        icon: "gathering",
        location: "Crystal Light, Niš",
        mapLink: "https://www.google.com/maps/place/Hotel+Crystal+Light/data=!4m2!3m1!1s0x0:0x1d9ede331e21ad6f?sa=X&ved=1t:2428&ictx=111",
      },
    
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodeNote:
      "Svečano i elegantno, u stilu koji vam najviše prija.",
    dressCodePalette: [],

    note: "",
  }),
},
{
  slug: "masa-nikola",
  type: "wedding",
  template: "photo-card",
  brideName: "Maša",
  groomName: "Nikola",
  image: "/images/masa-nikola-photocard.jpg",
  backgroundImage: "/images/masa-nikola-photocard-bg.jpg",
   uploadCoverImage: "/images/upload/masa-nikola-photocard.jpg",
   
  weddingDate: "06 SEP 2026",
  weddingTime: "16:30",
  details: createDetails({
     imageShape: "vertical", // 👈 OVO
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",
venue: "Restoran Srpski dvor otvorena sala, Rušanj",
    date: "06 SEP 2026",
    dateISO: "2026-09-06T16:30:00+02:00",

    events: [
         {
        label: "Crkveno venčanje",
        time: "14:00",
        icon: "church",
        location: "Crkva Svetog Luke",
        mapLink: "https://www.google.com/maps?q=Orthodox+Church+of+St.+Luke+the+Apostle,+Kneza+Vi%C5%A1eslava+100,+Beograd&ftid=0x475a71ea9fb4c97f:0xeec28c0c6bbe6268&entry=gps&shh=CAE&lucs=,94297699,100795625,94284454,94231188,94280568,47071704,94218641,94282134,94286869&g_ep=CAISEjI2LjE0LjAuODkxOTAzMTgwMBgAINeCAypSLDk0Mjk3Njk5LDEwMDc5NTYyNSw5NDI4NDQ1NCw5NDIzMTE4OCw5NDI4MDU2OCw0NzA3MTcwNCw5NDIxODY0MSw5NDI4MjEzNCw5NDI4Njg2OUICUlM%3D&skid=02ce878b-ce2e-4e16-b2c4-ed151262d881&g_st=iw",
      },
      {
        label: "Skup gostiju",
        time: "15:30",
        icon: "gathering",
        location: "Restoran Srpski dvor otvorena sala, Rušanj",
        mapLink: "https://www.google.com/maps/place/%D0%A0%D0%B5%D1%81%D1%82%D0%BE%D1%80%D0%B0%D0%BD+%D0%A1%D1%80%D0%BF%D1%81%D0%BA%D0%B8+%D0%B4%D0%B2%D0%BE%D1%80/@44.6838824,20.4254496,17z/data=!4m14!1m7!3m6!1s0x475a731a9eef208d:0x82bd697a69e9962c!2z0KDQtdGB0YLQvtGA0LDQvSDQodGA0L_RgdC60Lgg0LTQstC-0YA!8m2!3d44.6838824!4d20.4280245!16s%2Fg%2F1q5bmp24z!3m5!1s0x475a731a9eef208d:0x82bd697a69e9962c!8m2!3d44.6838824!4d20.4280245!16s%2Fg%2F1q5bmp24z!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDQwNi4wIKXMDSoASAFQAw%3D%3D",
      },
     
    
      {
        label: "Građansko venčanje",
        time: "16:30",
        icon: "restaurant",
        location: "Restoran Srpski dvor otvorena sala, Rušanj",
        mapLink: "https://www.google.com/maps/place/%D0%A0%D0%B5%D1%81%D1%82%D0%BE%D1%80%D0%B0%D0%BD+%D0%A1%D1%80%D0%BF%D1%81%D0%BA%D0%B8+%D0%B4%D0%B2%D0%BE%D1%80/@44.6838824,20.4254496,17z/data=!4m14!1m7!3m6!1s0x475a731a9eef208d:0x82bd697a69e9962c!2z0KDQtdGB0YLQvtGA0LDQvSDQodGA0L_RgdC60Lgg0LTQstC-0YA!8m2!3d44.6838824!4d20.4280245!16s%2Fg%2F1q5bmp24z!3m5!1s0x475a731a9eef208d:0x82bd697a69e9962c!8m2!3d44.6838824!4d20.4280245!16s%2Fg%2F1q5bmp24z!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDQwNi4wIKXMDSoASAFQAw%3D%3D",
      },
     
    ],

    
showDressCode: false,
dressCodeTitle: "Dress code",
dressCodeNote:
  "Elegantne kombinacije u tonovima iz palete (crna, bordo, maslinasta i zemljani tonovi) su dobrodošle.",

    mapLink:  "https://www.google.com/maps/place/%D0%A0%D0%B5%D1%81%D1%82%D0%BE%D1%80%D0%B0%D0%BD+%D0%A1%D1%80%D0%BF%D1%81%D0%BA%D0%B8+%D0%B4%D0%B2%D0%BE%D1%80/@44.6838824,20.4254496,17z/data=!4m14!1m7!3m6!1s0x475a731a9eef208d:0x82bd697a69e9962c!2z0KDQtdGB0YLQvtGA0LDQvSDQodGA0L_RgdC60Lgg0LTQstC-0YA!8m2!3d44.6838824!4d20.4280245!16s%2Fg%2F1q5bmp24z!3m5!1s0x475a731a9eef208d:0x82bd697a69e9962c!8m2!3d44.6838824!4d20.4280245!16s%2Fg%2F1q5bmp24z!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDQwNi4wIKXMDSoASAFQAw%3D%3D",
    note: "Molimo vas da svoj dolazak potvrdite do 23. avgusta.",
  }),
},
{
  slug: "milica-aleksandar",
  type: "wedding",
  template: "photo-script",

  brideName: "Milica",
  groomName: "Aleksandar",
  videoSrc: "/videos/milica-aleksandar1.mp4",
  musicSrc: "/music/milica-aleksandar.mp3",
  weddingDate: "30 MAJ 2026",
  weddingTime: "16:30",
  

  details: createDetails({
  welcomeText: "Radujemo se da ovaj dan podelimo sa vama.",

  date: "30 MAJ 2026",
  dateISO: "2026-05-30T16:30:00+02:00",

  editorialImage1: "/images/milica-aleksandar.jpg",

  showLocationButton: true,
  locationButtonText: "Pogledaj lokaciju",
  locationButtonLink: "https://www.google.com/maps/place/Hotel+Euforija,+Obilazni+put+BB,+Majur/data=!4m2!3m1!1s0x475bcbb440cbc269:0x844f650670df7b7d?sa=X&ved=1t:242&ictx=111",

  events: [
    {
      label: "Skup svatova",
      time: "10:00",
      icon: "gathering",
      location: "Porodična kuća",
      
    },
    {
      label: "Crkveno venčanje",
      time: "15:30",
      icon: "gathering",
      location: "Hram Svete Trojice, Letnjikovac",
      mapLink: "https://www.google.com/maps/place/Church+of+the+Holy+Trinity/data=!4m2!3m1!1s0x0:0xb63c516e0e4822d9?sa=X&ved=1t:2428&ictx=111",
    },
    {
      label: "Okupljanje gostiju",
      time: "16:30",
      icon: "civil",
      location: "Hotel Euforija, Obilazni put BB, Majur",
      mapLink: "https://www.google.com/maps/place/Hotel+Euforija,+Obilazni+put+BB,+Majur/data=!4m2!3m1!1s0x475bcbb440cbc269:0x844f650670df7b7d?sa=X&ved=1t:242&ictx=111",
    },
  ],

  showDressCode: false,
  dressCodeTitle: "Dress code",
  dressCodeNote: "Svečano i elegantno, u stilu koji vam najviše prija.",
  dressCodePalette: [],
  note: "Molimo vas da svoj dolazak potvrdite do 15. maja.",

  theme: {
    introMainText: "#7a7f46",
    introAccent: "#5f633a",

    cardAccent: "#5f633a",
    cardTextMain: "rgba(255,255,255,0.84)",
    cardTextSoft: "rgba(255,255,255,0.72)",
    cardTextMuted: "rgba(255,255,255,0.66)",

    rsvpDividerAccent: "#5f633a",
    rsvpChoiceActiveBorder: "#5f633a",
    rsvpInputBorderFocus: "#5f633a",
    rsvpConfettiAccent: "#5f633a",

    rsvpButtonBorder: "rgba(95,99,58,0.34)",
    rsvpButtonBg: "linear-gradient(180deg, #6f7442, #5f633a)",
    rsvpButtonText: "#fffdf7",
  locationButtonBg: "rgba(95,99,58,0.18)",
  locationButtonBorder: "rgba(95,99,58,0.34)",
  locationButtonTextColor: "#f5f1e8",
    countdownDividerTop: "#5f633a",
    nameFont: '"Tangerine", cursive',
    scriptFont: '"Cormorant Garamond", serif',
  },
}),},



{
  slug: "aleksandra-marko-6",
  type: "wedding",
  template: "silk",
  script: "cyrillic",

  brideName: "Александра",
  groomName: "Марко",

 
  musicSrc: "/music/aleksandra-marko.mp3",

  videoSrc: "/videos/aleksandra-marko-4.mp4",
  fontMode: "light",

  weddingDate: "20 СЕП 2026",
  weddingTime: "11:00",
  venue: "Jet Set Lux, Нова Пазова",

  backgroundImage: "/images/aleksandra-marko-4.jpg",

  details: createDetails({
    welcomeText:
      "Биће нам изузетно драго да својим присуством улепшате наш посебан дан.",

    date: "20 СЕП 2026",
    dateISO: "2026-09-20T11:00:00+02:00",

    events: [
      {
        label: "Дочек сватова",
        time: "11:00",
        icon: "guest",
        location: "Породица Шарац",
      },
      {
        label: "Црквено венчање",
        time: "14:00",
        icon: "rings",
        location: "Храм Рођења Пресвете Богородице, Батајница",
        mapLink:
          "https://maps.google.com/?q=Hram+Rodjenja+Presvete+Bogorodice+Batajnica",
      },
      {
        label: "Ресторан",
        time: "15:00",
        icon: "dinner",
        location: "Jet Set Lux, Пионирска 12, Нова Пазова",
        mapLink:
          "https://maps.google.com/?q=Jet+Set+Lux+Pionirska+12+Nova+Pazova",
      },
    ],

    showDressCode: false,

    mapLink:
      "https://maps.google.com/?q=Jet+Set+Lux+Pionirska+12+Nova+Pazova",

    note: "Молимо вас да свој долазак потврдите до 1. септембра 2026.",
  }),
},
{
  slug: "marija-milan",
  type: "wedding",
  template: "envelope-split-v2",

  brideName: "Marija",
  groomName: "Milan",

  weddingDate: "15 AVG 2026",
  weddingTime: "15:30",
  venue: "Talas Resort",
 musicSrc: "/music/marija-milan.mp3",
  backgroundImage: "/images/floral-marija-milan.jpg",
uploadCoverImage: "/images/upload/birthday-glass-upload.jpg",

  details: createDetails({
    welcomeText:
      "Radujemo se što ćemo najlepše trenutke našeg dana podeliti sa vama.",
showCalendarButton: true,
    date: "15 AVG 2026",
    dateISO: "2026-08-15T15:30:00+02:00",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "15:30",
        icon: "gathering",
        location: "Talas Resort, Kraljevo",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Talas+Resort",
      },
      {
        label: "Građansko venčanje",
        time: "16:30",
        icon: "civil",
        location: "Talas Resort, Kraljevo",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Talas+Resort",
      },
    ],

 showDressCode: true,
dressCodeTitle: "Dress code",
dressCodeNote:
  "Bez pravila za boje — po Vašoj želji.",
dressCodePalette: [],

    mapLink: "https://www.google.com/maps/search/?api=1&query=Talas+Resort",
    note: "Molimo vas da svoj dolazak potvrdite do 25. jula.",
  }),
},
{
  slug: "stefana-stefan",
  type: "wedding",
  template: "angel",

  brideName: "Stefana",
  groomName: "Stefan",
  image: "/images/angel/stefana-stefan.jpg",
  weddingDate: "25 JUL 2026",
  weddingTime: "13:30",
  venue: "Manastir Svetog Nikole, Vranje",
musicSrc: "/music/stefana-stefan.mp3",
  details: createDetails({
    welcomeText: "Sa radošću vas pozivamo da zajedno proslavimo naš dan.",

    date: "25 JUL 2026",
    dateISO: "2026-07-25T13:30:00+02:00",

    venue: "Manastir Svetog Nikole, Vranje",
    mapLink: "https://www.google.com/maps/place/St.+Nicholas+church,+Vranje/data=!4m2!3m1!1s0x1355202930267b4d:0xb4c2b186dc6c0bde?sa=X&ved=1t:155783&hl=hr-rs&ictx=111",

    showCalendarButton: true,

    showDressCode: false,

    rsvpDeadline: "10.07.2026",
    rsvpDeadlineISO: "2026-07-10",

    events: [
      {
        label: "Crkveno venčanje",
        time: "13:30",
        location: "Manastir Svetog Nikole, Vranje",
        mapLink: "https://www.google.com/maps/place/St.+Nicholas+church,+Vranje/data=!4m2!3m1!1s0x1355202930267b4d:0xb4c2b186dc6c0bde?sa=X&ved=1t:155783&hl=hr-rs&ictx=111",
        icon: "church",
      },
      {
        label: "Skup svatova",
        time: "15:30",
        location: "Hotel Vojvoda Putnik",
        mapLink: "https://www.google.com/maps/place/hotel+vojvoda+putnik/data=!4m2!3m1!1s0x13551f1fdd0ece71:0x34c6aa0a4b47a2b2?sa=X&ved=1t:242&hl=hr-rs&ictx=111&cshid=1778228499663687",
        icon: "restaurant",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        location: "Hotel Vojvoda Putnik",
        mapLink: "https://www.google.com/maps/place/hotel+vojvoda+putnik/data=!4m2!3m1!1s0x13551f1fdd0ece71:0x34c6aa0a4b47a2b2?sa=X&ved=1t:242&hl=hr-rs&ictx=111&cshid=1778228499663687",
        icon: "civil",
      },
    ],

    note: "Molimo vas da potvrdite dolazak do 10.07.2026.",
  }),
},
{
  slug: "anabela-marko",
  template: "envelope-side-split-v2",

  brideName: "Anabela",
  groomName: "Marko",

  weddingDate: "12.09.2026.",
  weddingTime: "13H",
  venue: "Crkva Sveta Petka",

  musicSrc: "/music/anabela-marko.mp3",

  backgroundImage: "/images/cards/envelope-side-split-v2-paper.jpg",

  details: {
    cardBackgroundImage: "/images/cards/envelope-side-split-v2-paper.jpg",

    invitationText:
      "POZIVAMO VAS DA SVOJIM\nPRISUSTVOM ULEPŠATE NAŠE SLAVLJE",

    city: "NIŠ",
    date: "12.09.2026.",

    events: [
      {
        time: "13H",
        location: "CRKVA SVETA PETKA",
        icon: "church",
        mapLink:
          "https://www.google.com/maps/place/%D0%A1%D1%80%D0%BF%D1%81%D0%BA%D0%B0+%D0%BF%D1%80%D0%B0%D0%B2%D0%BE%D1%81%D0%BB%D0%B0%D0%B2%D0%BD%D0%B0+%D1%86%D1%80%D0%BA%D0%B2%D0%B0+%D0%A1%D0%B2%D0%B5%D1%82%D0%B5+%D0%9F%D0%B5%D1%82%D0%BA%D0%B5/@43.3153621,21.8756639,17z/data=!3m1!4b1!4m6!3m5!1s0x4755b753dfd02833:0xcb64df33c744cf05!8m2!3d43.3153621!4d21.8782388!16s%2Fg%2F11fzb1rkxl?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D",
      },
      {
        time: "17H",
        location: "DAMI RESORT (PROSEK)",
        icon: "rings",
        mapLink:
          "https://www.google.com/maps?sca_esv=828ada9278fc7429&output=search&q=dami+resort+nis&source=lnms&fbs=ADc_l-aN0CWEZBOHjofHoaMMDiKpaEWjvZ2Py1XXV8d8KvlI3j2nXl-YQ05KjnWz5SrU93HEjYyChsjChlPh8hoCFXOKGKdIkdWV9Y1jIT6MO4-1nGlfchNIc5D-klC_exTOWrKKe_kCTVhWhBJtlgR9t2IFizZKJRWqvxEYC_nin3RN3qM7yrmb9k7HQN7FFHERx57AJ_KtnFsSMRokLgDMbrpTS2zLMg&entry=mc&ved=1t:200715&ictx=111",
      },
    ],

    closingScript: "Radujemo se vašem dolasku",

    rsvpText: "Molimo Vas da potvrdite Vaš dolazak do 01.09.2026.",
  },
},

{
  slug: "djordje-rodjendan",
  type: "birthday",
  template: "birthday-glass-luxury",

  brideName: "Đorđe",

  weddingDate: "27.06.2026.",
  weddingTime: "19:00",
  venue: "Splav Côtier",

  backgroundImage: "/images/birthday-glass-bg.jpg",
  introBackgroundImage: "/images/birthday-glass-intro.jpg",
  musicSrc: "/music/djordje-18.mp3",
uploadCoverImage: "/images/upload/birthday-glass-upload.jpg",
  details: createDetails({
    age: 18,

    welcomeText:
      "Pozivamo vas da zajedno proslavimo Đorđev 18. rođendan.",

    date: "27.06.2026.",
    dateISO: "2026-06-27T19:00:00+02:00",

    rsvpSignature: "Đorđe Krušić",

    venue: "Splav Côtier",
    locationName: "Splav Côtier",
    locationAddress: "Zemunski kej",

    mapLink: "https://maps.google.com/?q=Splav+Cotier+Zemunski+kej",

    note: "Molimo vas da potvrdite dolazak do 10.06.",
    rsvpDeadline: "10.06.2026.",

    showCalendarButton: true,

    showDressCode: false,
    dressCodeTitle: "Dress code",
    dressCodePalette: ["#050403", "#d8aa68", "#f6ead4", "#17311f"],
    dressCodeNote:
      "Elegantne kombinacije u tamnim i zlatnim tonovima su dobrodošle.",
  }),
},
{
  slug: "nevena-nemanja",
  type: "wedding",
  template: "split-video",
  brideName: "Nevena",
  groomName: "Nemanja",
  videoSrc: "/videos/nevena-nemanja.mp4",
  weddingDate: "11 JUL 2026",
  weddingTime: "16:00",
  venue: "Beograd",
  introText: "Radujemo se da ovaj dan podelimo sa vama.",
   musicSrc: "/music/nevena-nemanja.mp3",
  details: createDetails({
      backgroundImage: "/images/nevena-nemanja.jpg",
    welcomeText:
      "Biće nam veliko zadovoljstvo da svojim prisustvom ulepšate naš poseban dan.",
    date: "11 JUL 2026",
    dateISO: "2026-07-11T16:00:00+02:00",
  showCalendarButton: true,
    events: [
     
      {
        label: "Proslava",
        time: "16.00",
        location: "Restoran Festina Palace",
        mapLink: "https://www.google.com/maps/place/Festina+Palace+Event+Centar/@43.2311955,21.5715658,14.5z/data=!4m6!3m5!1s0x4755c358d19b64c7:0x2acaf488a87cb79c!8m2!3d43.232074!4d21.5801227!16s%2Fg%2F11vz7xfjpc?entry=ttu&g_ep=EgoyMDI2MDUxMS4wIKXMDSoASAFQAw%3D%3D",
        note: "Trenutak kada počinje naše novo poglavlje.",
      },
 
    ],

  showDressCode: false,
  venue: "Prokuplje",
  dressCodeTitle: "Dress code",
  dressCodePalette: [],
  dressCodeNote:
    "Nježni, elegantni i prirodni tonovi lepo će se uklopiti u atmosferu našeg dana.",
  mapLink: "https://www.google.com/maps/place/Festina+Palace+Event+Centar/@43.2311955,21.5715658,14.5z/data=!4m6!3m5!1s0x4755c358d19b64c7:0x2acaf488a87cb79c!8m2!3d43.232074!4d21.5801227!16s%2Fg%2F11vz7xfjpc?entry=ttu&g_ep=EgoyMDI2MDUxMS4wIKXMDSoASAFQAw%3D%3D",
  note: "Molimo vas da svoj dolazak potvrdite do 30.06.",
  }),
},
{
  slug: "jovana-caslav",
  type: "wedding",
  template: "passport",

  brideName: "Jovana",
  groomName: "Časlav",

  weddingDate: "06 SEP 2026",
  weddingTime: "13:00",
  venue: "EKOPARK Event & catering center, Beograd",
 musicSrc: "/music/jovana-caslav.mp3",
  details: createDetails({
    cardBackground: "/images/passport/jovana-caslav-card-bg.jpg",
ticketNumber: "06SEP2026",
    welcomeText: "Radujemo se da ovaj poseban dan podelimo sa vama.",

    date: "06 SEP 2026",
    dateISO: "2026-09-06T13:00:00+02:00",
    venue: "EKOPARK Event & catering center, Beograd",

    showCalendarButton: true,

    theme: {
      /* OSNOVNE BOJE */
      main: "#1c3720",
      mainDark: "#102414",
      cream: "#f5efe3",
      white: "#ffffff",

      /* TEKST */
      textMain: "#ffffff",
      textSoft: "rgba(255,255,255,0.82)",
      textMuted: "rgba(255,255,255,0.64)",

      /* KARTICA */
      cardOverlay: "rgba(28, 55, 32, 0.90)",
      cardBorder: "rgba(255,255,255,0.28)",
      bandBg: "rgba(16, 36, 20, 0.92)",

      /* DETALJI */
      accent: "#ffffff",
      accentSoft: "rgba(255,255,255,0.22)",

      /* DUGMAD */
      buttonBg: "#ffffff",
      buttonText: "#1c3720",

      /* IKONICE */
      iconFilter: "brightness(0) invert(1)",

      /* INTRO */
      introButtonBg: "rgba(255,255,255,0.96)",
      introButtonBorder: "rgba(255,255,255,0.75)",
      introButtonText: "#1c3720",
      introButtonTextHover: "#102414",
      introButtonDot: "#1c3720",
      introButtonDotRing: "rgba(28,55,32,0.16)",
      introButtonHoverBg: "#ffffff",

      introOverlayTop: "rgba(28, 55, 32, 0.06)",
      introOverlayMid: "rgba(28, 55, 32, 0.04)",
      introOverlayMid2: "rgba(28, 55, 32, 0.08)",
      introOverlayBottom: "rgba(0, 0, 0, 0.10)",

      /* RSVP */
      rsvpButtonBg: "#ffffff",
      rsvpButtonText: "#1c3720",

      /* COUNTDOWN */
      countdownBg: "#1c3720",
    },

    events: [
      {
        label: "Crkveno venčanje",
        time: "13:00",
        icon: "church",
        location:
          "Crkva Svetog Vasilija Ostroškog, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Vasilija+Ostroskog+Crnotravska+2+Vozdovac+Beograd",
      },
      {
        label: "Skup gostiju",
        time: "15:00",
        icon: "gathering",
        location:
          "EKOPARK Event & catering center, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=EKOPARK+Event+catering+center+Staska+Sondermajera+18v+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "16:00",
        icon: "civil",
        location: "EKOPARK Event & catering center",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=EKOPARK+Event+catering+center+Staska+Sondermajera+18v+Beograd",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodePalette: ["#1c3720", "#f5efe3", "#ffffff", "#d8cfbd"],
    dressCodeNote:
      "Zelena i krem nijanse će se lepo uklopiti u atmosferu venčanja.",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=EKOPARK+Event+catering+center+Staska+Sondermajera+18v+Beograd",

    note: "Molimo vas da svoj dolazak potvrdite do 20.08.2026.",
    rsvpDeadline: "20.08.2026.",
  }),
},
{
  slug: "marija-aleksandar",
  type: "wedding",
  template: "italian-envelope-video",

  brideName: "Marija",
  groomName: "Aleksandar",

  weddingDate: "19.09.2026.",
  weddingTime: "14:00",
  venue: "New Lux Event",

  videoSrc: "/videos/marija-aleksandar.mp4",
  musicSrc: "/music/marija-aleksandar.mp3",



details: createDetails({
  welcomeText:
    "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",
rsvpImage: "/images/italian-rsvp/marija-aleksandar-rsvp.jpg",
rsvpPhotoTitle: "Radujemo se vašem dolasku!",
rsvpPhotoText: "Porodice Živić i Milutinović",
  heroText: "venčanje",
  showCalendarButton: true,
  date: "19.09.2026.",
  dateISO: "2026-09-19T14:00:00+02:00",

  cloudLeft: "/images/italian-clouds/cloud-left.svg",
  cloudRight: "/images/italian-clouds/cloud-right.svg",

  events: [
    {
      label: "Crkveno venčanje",
      time: "14:00",
      icon: "church",
      location: "Crkva Svetog Luke, Krnjača",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Luke+Krnjaca",
    },
    {
      label: "Skup gostiju",
      time: "15:00",
      icon: "gathering",
      location: "Restoran New Lux Event",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=New+Lux+Event",
    },
    {
      label: "Ceremonija građanskog venčanja",
      time: "16:20",
      icon: "civil",
      location: "Restoran New Lux Event",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=New+Lux+Event",
    },
  ],

  mapLink: "https://www.google.com/maps/search/?api=1&query=New+Lux+Event",
  note: "Molimo vas da svoj dolazak potvrdite do 1. septembra.",
})
},
{
  slug: "aleksandra-luka",
  type: "wedding",
  template: "silk",

  brideName: "Aleksandra",
  groomName: "Luka",

  videoSrc: "/videos/aleksandra-luka-1.mp4",
  fontMode: "light",

  weddingDate: "26 SEP 2026",
  weddingTime: "15:00",
  venue: "Restoran Smokvica, Airport City, Novi Beograd",

  backgroundImage: "/images/aleksandra-luka-minimal-1.jpg",

  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",

    date: "26 SEP 2026",
    dateISO: "2026-09-26T15:00:00+02:00",

    events: [
      {
        label: "Crkveno venčanje",
        time: "15:00",
        icon: "rings",
        location: "Crkva Sveti Stefan Dečanski, Železnik",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Sveti+Stefan+De%C4%8Danski+%C5%BDeleznik",
      },
      {
        label: "Okupljanje gostiju ispred restorana",
        time: "16:30",
        icon: "guest",
        location: "Restoran Smokvica, Airport City, Novi Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Restoran+Smokvica+Airport+City+Novi+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "18:15",
        icon: "ceremony",
        location: "Restoran Smokvica, Airport City, Novi Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Restoran+Smokvica+Airport+City+Novi+Beograd",
      },
  
    ],

    showCalendarButton: true,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Restoran+Smokvica+Airport+City+Novi+Beograd",

    note: "Molimo vas da svoj dolazak potvrdite do 10.09.2026.",
  }),
},
{
  slug: "relja-1",
  type: "birthday",
  template: "birthday-one-word",

  brideName: "Relja",
  title: "Relja slavi rođendan",

  weddingDate: "09 AUG 2026",
  weddingTime: "14:30",
  venue: "Restoran Romantična noć 2, Kaluđerica",

  backgroundImage: "/images/relja-1-bg.jpg",
  image1: "/images/relja-1-1.jpg",
  image2: "/images/relja-1-2.jpg",
  image3: "/images/relja-1-3.jpg",

  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da zajedno proslavimo Reljin poseban dan.",
showCalendarButton: true,

    date: "09 AUG 2026",
    dateISO: "2026-08-09T14:30:00+02:00",
rsvpText:
  "Radovaćemo se da zajedno proslavimo Reljin rođendan i krštenje.",
    venue: "Restoran Romantična noć 2, Kaluđerica",

    events: [
      {
        label: "Krštenje",
        time: "14:30",
        icon: "church",
        location: "Crkva Sv. Luka, Krnjača",
      },
      {
        label: "Rođendan",
        time: "16:00",
        icon: "cake",
        location: "Restoran Romantična noć 2, Kaluđerica",
      },
    ],
    sliderImages: [
      "/images/relja-1-card-1.jpg",
      "/images/relja-1-card-2.jpg",
      "/images/relja-1-card-3.jpg",
      "/images/relja-1-card-4.jpg",
      "/images/relja-1-card-5.jpg",
          "/images/relja-1-card-6.jpg",
      "/images/relja-1-card-7.jpg",
      "/images/relja-1-card-8.jpg",
    ],
    note: "Dolazak je potrebno potvrditi do 25.07.2026.",

    

    mapLink:
      "https://maps.google.com/?q=Restoran%20Romanti%C4%8Dna%20no%C4%87%202%20Kalu%C4%91erica",
  }),
},
{
  slug: "milica-djordje",
  type: "wedding",
  template: "italian-envelope-video",

  brideName: "Milica",
  groomName: "Đorđe",

  weddingDate: "21.08.2026.",
  weddingTime: "16:30",
  venue: "Mesečev konak, Niš",

  videoSrc: "/videos/milica-djordje.mp4",
  musicSrc: "/music/milica-djordje.mp3",

  details: createDetails({
    italianVariant: "silver",
    hideRsvpPhotoBlock: true,
envelopeBack: "/images/italian-envelope/milica-djordje-envelope-back.svg",
envelopeFront: "/images/italian-envelope/milica-djordje-envelope-front.svg",
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    heroText: "venčanje",
    showCalendarButton: true,

    date: "21.08.2026.",
    dateISO: "2026-08-21T16:30:00+02:00",

    cloudLeft: "/images/italian-clouds/milica-djordje-cloud-left.svg",
    cloudRight: "/images/italian-clouds/milica-djordje-cloud-right.svg",

    events: [
      {
        label: "Ceremonija građanskog venčanja",
        time: "16:30",
        icon: "civil",
        location: "Mesečev konak, Niš",
        mapLink:
          "https://www.google.com/maps/place/43%C2%B018'57.3%22N+21%C2%B047'54.7%22E/@43.31592,21.7972305,358m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d43.31592!4d21.798518?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D",
      },
      {
        label: "Večera i proslava",
        time: "17:00",
        icon: "restaurant",
        location: "Mesečev konak, Niš",
        mapLink:
          "https://www.google.com/maps/place/43%C2%B018'57.3%22N+21%C2%B047'54.7%22E/@43.31592,21.7972305,358m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d43.31592!4d21.798518?entry=ttu&g_ep=EgoyMDI2MDUyNy4wIKXMDSoASAFQAw%3D%3D",
      },
    ],

    showDressCode: false,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Mesecev+konak+Nis",

    note: "Molimo vas da svoj dolazak potvrdite do 1. avgusta.",
    rsvpText: "Molimo vas da svoj dolazak potvrdite do 1. avgusta.",
  }),
},

{
  slug: "magdalena-lazar",
  type: "wedding",
  template: "elegant-white",

  brideName: "Magdalena",
  groomName: "Lazar",
 musicSrc: "/music/magdalena-lazar.mp3",
  weddingDate: "02 AVG 2026",
  weddingTime: "13:00",
  venue: "Hotel Vojvoda Putnik",

  backgroundImage: "/images/elegant-white/background.jpg",

  details: createDetails({
    backgroundImage: "/images/elegant-white/background.jpg",

    welcomeText: "Radujemo se da ovaj dan podelimo sa vama.",

    date: "02 AVG 2026",
    dateISO: "2026-08-02T13:00:00+02:00",

    venue: "Hotel Vojvoda Putnik",

    showCalendarButton: true,

events: [
  {
    label: "Crkveno venčanje",
    time: "13:00",
    icon: "church",
    location: "Manastir Sv. Nikole",
    mapLink:
      "https://www.google.com/maps/place/manastir+svetog+nikole+vranje/data=!4m2!3m1!1s0x1355202930267b4d:0xb4c2b186dc6c0bde?sa=X&ved=1t:155783&ictx=111",
  },
  {
    label: "Prijem gostiju",
    time: "15:30",
    icon: "guests",
    location: "Hotel Vojvoda Putnik",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Hotel+Vojvoda+Putnik",
  },
  {
    label: "Građansko venčanje",
    time: "17:00",
    icon: "civil",
    location: "Hotel Vojvoda Putnik",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Hotel+Vojvoda+Putnik",
  },
],

    showDressCode: false,

    note: "Molimo vas da svoj dolazak potvrdite do 10. jula.",
   
  }),
},
{
  slug: "jelena-aleksandar",
  type: "wedding",
  template: "silk-minimal-split",

  brideName: "Jelena",
  groomName: "Aleksandar",

  videoSrc: "/videos/jelena-aleksandar.mp4",
  musicSrc: "/music/jelena-aleksandar.mp3",
  fontMode: "light",

  weddingDate: "22 AVG 2026",
  weddingTime: "16:30",
  venue: "Svečana sala Bjanka, Bogatić",

  backgroundImage: "/images/jelena-aleksandar-minimal.jpg",

  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",

    date: "22.08.2026.",
    dateISO: "2026-08-22T16:30:00+02:00",

    events: [
      {
        label: "Skup svatova",
        time: "16:30",
        icon: "gathering",
        location: "Svečana sala Bjanka, Bogatić",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Svecana+sala+Bjanka+Bogatic",
      },
      {
        label: "Građansko venčanje",
        time: "17:30",
        icon: "civil",
        location: "Svečana sala Bjanka, Bogatić",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Svecana+sala+Bjanka+Bogatic",
      },
    ],

    showCalendarButton: true,

    showDressCode: true,
    dressCodeTitle: "Dress code",

    dressCodeNote:
      "Elegantne kombinacije u tonovima naše palete.",

    dressCodeWomen:
      "Koktel haljine u roze, krem, bordo i zelenim tonovima.",

    dressCodeWomenPalette: [
      "#b45f72",
      "#d28f92",
    
      "#f5e8d1",
      "#7b1234",
      "#4f6b2c",
      "#9cad6f",
    ],

    dressCodeMen:
      "Odela ili elegantne kombinacije u braon, crnoj, beloj ili teget boji.",

    dressCodeMenPalette: [
      "#4a2f22",
      "#111111",
      "#f6efe3",
      "#1f2f4f",
    ],

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Svecana+sala+Bjanka+Bogatic",

    note: "Molimo Vas da potvrdite svoj dolazak do 1. avgusta.",
  }),
},
{
  slug: "tamara-ratko",
  type: "wedding",
  template: "italian-envelope-video",

  brideName: "Tamara",
  groomName: "Ratko",

  weddingDate: "17.10.2026.",
  weddingTime: "14:30",
  venue: "Klub Maestro, Višnjička 102, Beograd",

  videoSrc: "/videos/tamara-ratko.mp4",
  musicSrc: "/music/tamara-ratko.mp3",

  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    heroText: "venčanje",
    showCalendarButton: false,

    date: "17.10.2026.",
    dateISO: "2026-10-17T14:30:00+02:00",

    cloudLeft: "/images/italian-clouds/cloud-left.svg",
    cloudRight: "/images/italian-clouds/cloud-right.svg",

     rsvpImage: "/images/italian-rsvp/tamara-ratko-rsvp.jpg",
    rsvpPhotoTitle: "Vidimo se!",

    events: [
      {
        label: "Crkveno venčanje",
        time: "14:30",
        icon: "church",
        location: "Crkva Svetog Luke, Krnjača",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Luke+Krnjaca",
      },
      {
        label: "Skup gostiju",
        time: "15:30",
        icon: "gathering",
        location: "Klub Maestro, Višnjička 102, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Klub+Maestro+Visnjicka+102+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "16:00",
        icon: "civil",
        location: "Klub Maestro, Višnjička 102, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Klub+Maestro+Visnjicka+102+Beograd",
      },
    ],

    showDressCode: false,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Klub+Maestro+Visnjicka+102+Beograd",

    note: "Molimo vas da svoj dolazak potvrdite do 01.10.2026.",
    rsvpText: "Molimo vas da svoj dolazak potvrdite do 01.10.2026.",
    rsvpDeadline: "01.10.2026.",
    rsvpDeadlineISO: "2026-10-01",
  }),
},
{
  slug: "milica-nikola-gavrilo",
  type: "wedding",
  template: "wedding-baptism-silk",

  brideName: "Milica",
  groomName: "Nikola",
  childName: "Gavrila",

  videoSrc: "/videos/milica-nikola-gavrilo.mp4",
  musicSrc: "/music/milica-nikola-gavrilo.mp3",
  fontMode: "light",

  weddingDate: "06 AVG 2026",
  weddingTime: "15:00",
  venue: "Crkva Svetog Nikole, Vrbnica",

  backgroundImage: "/images/milica-nikola-gavrilo-minimal.jpg",

  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da zajedno sa nama proslavite naše venčanje i krštenje našeg sina Gavrila.",

    date: "06.08.2026.",
    dateISO: "2026-08-06T15:00:00+02:00",

  events: [
  {
    label: "Skup mladinih gostiju",
    time: "11:00",
    icon: "gathering",
    location: "Selo Buci",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=selo+Buci",
  },
  {
    label: "Skup mladoženjinih gostiju",
    time: "12:30",
    icon: "groom",
    location: "Donji Stupanj",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Donji+Stupanj",
  },
  {
    label: "Venčanje i krštenje",
    time: "15:00",
    icon: "church",
    location: "Crkva Svetog Nikole, Vrbnica",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Nikole+Vrbnica",
  },
  {
    label: "Svečani ručak",
    time: "17:00",
    icon: "ceremony",
    location: "Restoran Trifunović Company, Vitkovo",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Restoran+Trifunovic+Company+Vitkovo+Aleksandrovac",
  },
],

    showCalendarButton: false,
    showDressCode: false,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Restoran+Trifunovic+Company+Vitkovo+Aleksandrovac",

    note: "Molimo vas da svoj dolazak potvrdite do 16.07.2026.",
    rsvpDeadline: "16.07.2026.",
  }),
},
{
  slug: "benedikt-stela",
  type: "wedding",
  template: "minimal-gold",

  brideName: "Stela",
  groomName: "Benedikt",

  weddingDate: "10 LISTOPAD 2026",
  weddingTime: "17:30",
  venue: "Svetište sv. Leopolda Bogdana Mandića",

  backgroundImage: "/images/benedikt-stela-minimal-gold.jpg",

  details: createDetails({
    date: "10.10.2026.",
    dateISO: "2026-10-10T17:30:00+02:00",

    welcomeText:
      "Pozivamo vas da pred Bogom i u Kristu budete svjedoci našega bračnog zavjeta.",

  events: [
  {
    label: "Crkveno vjenčanje",
    time: "17:30",
    icon: "church",
    location: "Svetište sv. Leopolda Bogdana Mandića",
    address:
      "Ulica Svetog Leopolda Mandića 41, Zagreb (Dubrava)",
  },
  {
    label: "Svadbena svečanost",
    time: "20:00",
    icon: "restaurant",
    location: "Restoran Laguna",
    address:
      "Dugoselska cesta 33a, Sesvetski Kraljevec",
  },
],

    showCalendarButton: false,
    showDressCode: false,

    note:
      "A sad ostaju vjera, ufanje i ljubav, ovo troje – ali najveća je među njima ljubav.",

    rsvpDeadline: "20.09.2026.",
    rsvpDeadlineISO: "2026-09-20",
  }),
},

{
  slug: "nikolina-velibor",
  type: "wedding",
  template: "gold-print-video",
  script: "cyrillic",

  brideName: "Николина",
  groomName: "Велибор",
brideNameLatin: "Nikolina",
  groomNameLatin: "Velibor",
  videoSrc: "/videos/nikolina-velibor-intro.mp4",
  musicSrc: "/music/nikolina-velibor.mp3",
uploadCoverImage: "/images/upload/birthday-glass-upload.jpg",

  weddingDate: "2 АВГ 2026",
  weddingTime: "12:00",
  venue: "Херцеговачка Грачаница",

  backgroundImage: "/images/nikolina-velibor-fallback.jpg",

  details: createDetails({
    namesSvg: "/images/names/nikolina-velibor.svg",

    videoSrc: "/videos/nikolina-velibor-intro-2.mp4",
    rsvpImage: "/images/italian-rsvp/nikolina-velibor-rsvp.jpg",

    welcomeText:
      "Са великом радошћу вас позивамо да будете део нашег посебног дана.",

    heroText: "вjенчање",

    date: "2 АВГ 2026",
    dateISO: "2026-08-02T12:00:00+02:00",

    showCalendarButton: true,

    envelopeLeft: "/images/goldprint-envelope/nikolina-velibor-left.svg",
    envelopeRight: "/images/goldprint-envelope/nikolina-velibor-right.svg",

    letterIntro: "У срцу Херцеговине,",

    letterText1:
      "тамо где сунце најтоплије грли небо, а камен чува приче о вечности, куцнуо је час да и ми испишемо наше најважније поглавље.",

    letterText2:
      "Под окриљем љубави која нас покреће, желимо да крунишемо наш заједнички пут и закорачимо у нови почетак.",

events: [
  {
    label: "Окупљање гостију",
    time: "12:00h - 12:45h",
    icon: "gathering",
    location: "Хотел Bellevue, Требиње",
    description: "Почетак окупљања и драги сусрети прије церемоније.",
    mapLink: "https://maps.google.com/?q=Hotel+Bellevue+Trebinje",
  },
  {
    label: "Црквено вјенчање",
    time: "14:30h",
    icon: "church",
    location: "Црква Пресвете Богородице, Херцеговачка Грачаница",
    description: "Круна наше љубави и почетак новог животног поглавља.",
    mapLink:
      "https://maps.google.com/?q=Crkva+Presvete+Bogorodice+Hercegovacka+Gracanica",
  },
  {
    label: "Фотографисање",
    time: "16:30h",
    icon: "camera",
    location: "По повратку са црквеног вјенчања",
  },
  {
    label: "Свечани ручак / вечера",
    time: "17:30h",
    icon: "restaurant",
    location: "Прослава са породицом и пријатељима",
  },
  {
    label: "Први плес",
    time: "18:30h",
    icon: "music",
    location: "Наш први плес & Почетак журке",
  },
  {
    label: "Торта",
    time: "21:00h",
    icon: "cake",
    location: "Слатки тренутак који ћемо подијелити са вама",
  },
],
    showDressCode: false,

    mapLink:
      "https://maps.google.com/?q=Crkva+Presvete+Bogorodice+Hercegovacka+Gracanica",

    note: "Молимо Вас да свој долазак потврдите до 10. јула .2026..",
  }),
},

{
  slug: "jasmina-sinisa",
  type: "wedding",
  template: "silk",

  brideName: "Jasmina",
  groomName: "Siniša",

  // ovde zameni kad budeš imala njihov video/muziku
  videoSrc: "/videos/jasmina-sinisa.mp4",
  // musicSrc: "/music/jasmina-sinisa.mp3",

  fontMode: "light",

  weddingDate: "13 SEP 2026",
  weddingTime: "15:00",
  venue: "Fruška 151, Sremski Karlovci",

  backgroundImage: "/images/jasmina-sinisa-minimal.jpg",

  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",

    date: "13 SEP 2026",
    dateISO: "2026-09-13T15:00:00+02:00",

    showCalendarButton: true,

    events: [
      {
        label: "Okupljanje svatova",
        time: "15:00",
        icon: "gathering",
        location: "Fruška 151, Sremski Karlovci",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Fruska+151+Sremski+Karlovci",
      },
      {
        label: "Građansko venčanje",
        time: "16:00",
        icon: "civil",
        location: "Fruška 151, Sremski Karlovci",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Fruska+151+Sremski+Karlovci",
      },
      {
        label: "Proslava",
        time: "16:30",
        icon: "restaurant",
        location: "Fruška 151, Sremski Karlovci",
        note: "Nakon ceremonije nastavljamo sa slavljem.",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Fruska+151+Sremski+Karlovci",
      },
      {
        label: "Završetak proslave",
        time: "23:00",
        icon: "party",
        location: "Fruška 151, Sremski Karlovci",
      },
    ],

    showDressCode: false,
    dressCodeTitle: "Dress code",
    dressCodePalette: [],
    dressCodeNote: "",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Fruska+151+Sremski+Karlovci",

    note: "Molimo vas da svoj dolazak potvrdite do 20.08.2026.",
    rsvpDeadline: "20.08.2026.",
    rsvpDeadlineISO: "2026-08-20",
  }),
},
{
  slug: "jovana-dusan",
  type: "wedding",
  template: "cyrillic-svg-silk",

  brideName: "Јована",
  groomName: "Душан",
  script: "cyrillic",
  fontMode: "light",

  weddingDate: "8 NOV 2026",
  weddingTime: "12:00",
  venue: "Краљево",

  introNamesSvg: "/images/names/jovana-dusan.svg",
  videoSrc: "/videos/jovana-dusan.mp4",
musicSrc: "/music/jovana-dusan-1.mp3",
  details: {
    date: "8. новембар 2026.",
    dateText: "8. новембар 2026.",
    dateISO: "2026-11-08T12:00:00+01:00",

    rsvpDeadline: "20. октобра 2026.",
    rsvpDeadlineISO: "2026-10-20",

    fixedBackgroundImage: "/images/cyrillic-svg-silk/paper-bg.jpg",

    foreverSvg: "/images/names/zauvek.svg",
    namesSvg: "/images/names/jovana-dusan-main.svg",

    welcomeText:
      "Са радошћу вас позивамо да увеличате наше венчање.",

    note:
      "Молимо вас да свој долазак потврдите до 20. октобра.",

    events: [
      {
        label: "Скуп сватова",
        time: "12.00ч",
        icon: "gathering",
        location: "Породична кућа Дуњић",
        address: "Ушћанских рудара 5, Краљево",
        mapLink:
          "https://maps.google.com/?q=Uscanskih+rudara+5+Kraljevo",
        buttonText: "Погледај локацију",
      },
      {
        label: "Црквено венчање",
        time: "14.00ч",
        icon: "church",
        location: "Храм Светог Саве, Краљево",
        mapLink:
          "https://maps.google.com/?q=Hram+Svetog+Save+Kraljevo",
        buttonText: "Погледај локацију",
      },
      {
        label: "Свечана сала",
        time: "16.00ч",
        icon: "restaurant",
        location: "Talas Resort, Краљево",
        mapLink:
          "https://maps.google.com/?q=Talas+Resort+Kraljevo",
        buttonText: "Погледај локацију",
      },
       {
        label: "Грађанско венчање",
        time: "17.00ч",
        icon: "rings",
        location: "Talas Resort, Краљево",
        mapLink:
          "https://maps.google.com/?q=Talas+Resort+Kraljevo",
        buttonText: "Погледај локацију",
      },
    ],

    showDressCode: false,
    showCalendarButton: true,
  },
},
{
  slug: "jovana-stefan",
  type: "wedding",
  template: "silk",

  brideName: "Jovana",
  groomName: "Stefan",

  // ako nemaš video još, obriši ovu liniju ili je zakomentariši
  videoSrc: "/videos/jovana-stefan.mp4",

  fontMode: "light",

  weddingDate: "20 SEP 2026",
  weddingTime: "13:00",
  venue: "Wind Rose Jagodina",
  uploadCoverImage:
    "/images/upload/birthday-glass-upload.jpg",
  // zameni pravom slikom kad je budeš imala
  backgroundImage: "/images/jovana-stefan-minimal.jpg",

  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",

    date: "20 SEP 2026",
    dateISO: "2026-09-20T13:00:00+02:00",

    showCalendarButton: true,

    events: [
      {
        label: "Crkveno venčanje",
        time: "13:00",
        icon: "church",
        location: "Hram Svetih arhangela Mihaila i Gavrila, Jagodina",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hram+Svetih+arhangela+Mihaila+i+Gavrila+Jagodina",
      },
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        icon: "gathering",
        location: "Wind Rose, Jagodina",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Wind+Rose+Jagodina",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Wind Rose, Jagodina",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Wind+Rose+Jagodina",
      },
    ],

    showDressCode: false,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Wind+Rose+Jagodina",

    note: "Molimo vas da svoj dolazak potvrdite do 10.08.2026.",
    rsvpText: "Molimo vas da svoj dolazak potvrdite do 10.08.2026.",
  }),
},
{
  slug: "teodora-branislav",
  type: "wedding",
  template: "magazine-editorial",

  brideName: "Teodora",
  groomName: "Branislav",

  weddingDate: "29 AVG 2026",
  weddingTime: "10:00",
  venue: "Hotel Hedonic",

  backgroundImage: "/images/teodora-branislav-intro-bg.png",
 image1: "/images/nevena-pedja/location.jpg", // dodaj samo ako imaš sliku
musicSrc: "/music/teodora-branislav.mp3",
  details: createDetails({
    backgroundImage: "/images/magazine-intro-bg.png",

    ticketNumber: "290826TB",

    welcomeText:
      "Radujemo se da ovaj poseban dan podelimo sa vama.",

    date: "29 AVG 2026",
    dateISO: "2026-08-29T10:00:00+02:00",

    venue: "Hotel Hedonic",

    showCalendarButton: false,
    showDressCode: false,

    events: [
      {
        label: "Skup svatova",
        time: "10:00",
        icon: "gathering",
        location: "Kod mladoženje",
      },
      {
        label: "Crkveno venčanje",
        time: "13:00",
        icon: "church",
        location: "Hram Preobraženja Gospodnjeg",
        mapLink:
          "https://www.google.com/maps/place/%D0%A5%D1%80%D0%B0%D0%BC+%D0%9F%D1%80%D0%B5%D0%BE%D0%B1%D1%80%D0%B0%D0%B6%D0%B5%D1%9A%D0%B0+%D0%93%D0%BE%D1%81%D0%BF%D0%BE%D0%B4%D1%9A%D0%B5%D0%B3/@44.790724,20.4839501,699m/data=!3m2!1e3!4b1!4m6!3m5!1s0x475a707ca8676db3:0x8108329da96527e0!8m2!3d44.790724!4d20.486525!16s%2Fg%2F1z449_5ln?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D",
      },
      {
        label: "Skup gostiju",
        time: "15:00",
        icon: "gathering",
        location: "Hotel Hedonic",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hotel+Hedonic",
      },
      {
        label: "Građansko venčanje",
        time: "16:00",
        icon: "civil",
        location: "Hotel Hedonic",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hotel+Hedonic",
      },
    ],

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Hotel+Hedonic",

    note: "Molimo vas da svoj dolazak potvrdite do 14.08.2026.",
    rsvpDeadline: "14.08.2026.",
    rsvpDeadlineISO: "2026-08-14",
  }),
},
{
  slug: "doroteja-marko",
  type: "wedding",
  template: "passport",

  brideName: "Doroteja",
  groomName: "Marko",

  weddingDate: "30 AVG 2026",
  weddingTime: "16:00",
  venue: "Hotel „Sloboda”, Odžaci",

musicSrc: "/music/jovana-caslav.mp3",

  details: createDetails({
    cardBackground: "/images/passport/doroteja-marko-card-bg.jpg",

    ticketNumber: "300826DM",

    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    date: "30.08.2026.",
    dateISO: "2026-08-30T16:00:00+02:00",

    venue: "Hotel „Sloboda”, Odžaci",

    showCalendarButton: true,
    showDressCode: false,

    

    events: [
      {
        label: "Skup gostiju",
        time: "11:00",
        icon: "gathering",
        location: "Kod mladoženje",
      },
      {
        label: "Skup gostiju",
        time: "12:00",
        icon: "guests",
        location: "Kod mlade",
      },
      {
        label: "Crkveno venčanje",
        time: "14:00",
        icon: "church",
        location: "Hram svetih apostola Petra i Pavla",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hram+svetih+apostola+Petra+i+Pavla+Odzaci",
      },
      {
        label: "Skup u sali",
        time: "16:00",
        icon: "restaurant",
        location: "Hotel „Sloboda”, Odžaci",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hotel+Sloboda+Odzaci",
      },
      {
        label: "Građansko venčanje u sali",
        time: "17:00",
        icon: "civil",
        location: "Hotel „Sloboda”, Odžaci",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hotel+Sloboda+Odzaci",
      },
    ],

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Hotel+Sloboda+Odzaci",

    note: "Molimo vas da svoj dolazak potvrdite do 30. jula.",
    rsvpText: "Dolazak je potrebno potvrditi do 30. jula.",
    rsvpDeadline: "30.07.2026.",
    rsvpDeadlineISO: "2026-07-30",
  }),
},
{
  slug: "jovana-nikola",
  type: "wedding",
  template: "silk",

  brideName: "Jovana",
  groomName: "Nikola",

  videoSrc: "/videos/jovana-nikola-4.mp4",
  fontMode: "light",
  uploadCoverImage: "/images/upload/birthday-glass-upload.jpg",
  weddingDate: "13 SEP 2026",
  weddingTime: "10:00",
  venue: "Events centar Anđela, Šabac",

  backgroundImage: "/images/jovana-nikola-minimal-1.jpg",
musicSrc: "/music/jovana-nikola.mp3",
  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",

    date: "13 SEP 2026",
    dateISO: "2026-09-13T10:00:00+02:00",

    showCalendarButton: false,

    events: [
      {
        label: "Skup svatova",
        time: "10:00",
        icon: "gathering",
        location: "Porodična kuća",
      },
      {
        label: "Crkveno venčanje",
        time: "15:00",
        icon: "church",
        location: "Hram Svete Trojice, Letnjikovac",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hram+Svete+Trojice+Letnjikovac",
      },
      {
        label: "Svečana sala",
        time: "16:00",
        icon: "restaurant",
        location: "Events centar Anđela, Šabac",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Events+centar+Andjela+Sabac",
      },
    ],

    showDressCode: false,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Events+centar+Andjela+Sabac",

    note: "Molimo vas da svoj dolazak potvrdite do 01.09.2026.",
    rsvpText: "Molimo vas da svoj dolazak potvrdite do 01.09.2026.",
    rsvpDeadline: "01.09.2026.",
    rsvpDeadlineISO: "2026-09-01",
  }),
},
{
  slug: "andrijana-marko",
  type: "wedding",
  template: "silk",

  brideName: "Andrijana",
  groomName: "Marko",

  videoSrc: "/videos/andrijana-marko.mp4",

  fontMode: "light",

  weddingDate: "16 AVG 2026",
  weddingTime: "19:00",
  venue: "Hotel-Restoran Madera",

  backgroundImage: "/images/andrijana-marko-minimal-1.jpg",
musicSrc: "/music/andrijana-marko.mp3",
 details: createDetails({
  welcomeText:
    "Pozivamo Vas da sa nama podelite radost našeg venčanja i krunisanja ljubavi koju već dugo živimo, čuvamo i zajedno gradimo.",

  date: "16 AVG 2026",
  dateISO: "2026-08-16T19:00:00+02:00",
rsvpOptions: {
  fasting: true,
},

  venue: "Hotel-Restoran Madera",
  showCalendarButton: true,
calendarDurationHours: 7,
 events: [
  {
    label: "Doček gostiju",
    time: "19:00",
    icon: "gathering",
    location: "Hotel-Restoran Madera, pored bazena",
    mapLink:
      "https://www.google.com/maps/place/Hotel-Restoran+Madera/@43.2556178,21.8643691,718m/data=!3m2!1e3!4b1!4m6!3m5!1s0x4755bb2b0b017195:0x1da2df081511f09e!8m2!3d43.2556178!4d21.8643691!16s%2Fg%2F11hdvr4w80?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    label: "Građansko venčanje",
    time: "20:00",
    icon: "civil",
  },
  {
    label: "Večera",
    time: "21:30",
    icon: "vecera",
  },
  {
    label: "Torta",
    time: "00:00",
    icon: "ceremony",
  },
],

  showDressCode: true,
  dressCodeTitle: "Dress code",
  dressCodePalette: [],
  dressCodeNote: "Svečano i elegantno, u stilu koji vam najviše prija.",

  mapLink:
    "https://www.google.com/maps/place/Hotel-Restoran+Madera/@43.2556178,21.8643691,718m/data=!3m2!1e3!4b1!4m6!3m5!1s0x4755bb2b0b017195:0x1da2df081511f09e!8m2!3d43.2556178!4d21.8643691!16s%2Fg%2F11hdvr4w80?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D",

  note: "Molimo vas da svoj dolazak potvrdite do 01.08.2026.",
  rsvpText: "Molimo vas da svoj dolazak potvrdite do 01.08.2026.",
  rsvpDeadline: "01.08.2026.",
  rsvpDeadlineISO: "2026-08-01",
}),
},

{
  slug: "marija-petar",
  type: "wedding",
  template: "silk",
  script: "cyrillic",

  brideName: "Марија",
  groomName: "Петар",

  videoSrc: "/videos/marija-petar.mp4",
  musicSrc: "/music/marija-petar.mp3",

  fontMode: "dark",

  weddingDate: "24 ОКТ 2026",
  weddingTime: "15:30",
  venue: "Месечев конак",

  backgroundImage: "/images/marija-petar-minimal.jpg",

  details: createDetails({
    welcomeText:
      "Наша прича добија ново поглавље, зато вас са радошћу позивамо да будете део наше успомене.",

    date: "24.10.2026.",
    dateISO: "2026-10-24T15:30:00+02:00",

    venue: "Месечев конак",

    showCalendarButton: true,
    calendarDurationHours: 9,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Mesecev+konak+Nis",

    showLanguageSwitcher: true,
    defaultLanguage: "sr",
    languages: ["sr", "en"],

    languageLabels: {
      sr: "SR",
      en: "EN",
    },

    translations: {
      en: {
        script: "latin",

        brideName: "Marija",
        groomName: "Petar",

        weddingDate: "24 OCT 2026",
        weddingTime: "3:30 PM",
        venue: "Mesečev konak",

        details: {
          welcomeText:
            "Our story begins a new chapter, and we joyfully invite you to be part of our special memory.",

          date: "24 OCT 2026",
          venue: "Mesečev konak",

          events: [
            {
              label: "Civil wedding ceremony",
              time: "3:30 PM",
              icon: "civil",
              location: "Oficirski dom",
              mapLink:
                "https://www.google.com/maps/search/?api=1&query=Oficirski+dom+Nis",
            },
            {
              label: "Guest gathering",
              time: "5:00 PM",
              icon: "restaurant",
              location: "Restaurant Mesečev konak",
              mapLink:
                "https://www.google.com/maps/search/?api=1&query=Mesecev+konak+Nis",
            },
          ],

          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Mesecev+konak+Nis",

          note:
            "Please confirm your attendance by October 10, 2026.",

          rsvpText:
            "Please confirm your attendance by October 10, 2026.",

          rsvpDeadline: "10 OCT 2026",
          rsvpDeadlineISO: "2026-10-10",
        },
      },
    },

    events: [
      {
        label: "Церемонија општинског венчања",
        time: "15:30",
        icon: "civil",
        location: "Официрски дом",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Oficirski+dom+Nis",
      },
      {
        label: "Окупљање гостију",
        time: "17:00",
        icon: "restaurant",
        location: "Ресторан „Месечев конак”",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Mesecev+konak+Nis",
      },
    ],

    showDressCode: false,
    dressCodeTitle: "",
    dressCodePalette: [],
    dressCodeNote: "",

    note:
      "Молимо вас да свој долазак потврдите до 10.10.2026. године.",

    rsvpText:
      "Молимо вас да свој долазак потврдите до 10.10.2026. године.",

    rsvpDeadline: "10.10.2026.",
    rsvpDeadlineISO: "2026-10-10",
  }),
},

{
  slug: "mina-dragan",
  type: "wedding",
  template: "split-video",
  script: "cyrillic",

  brideName: "Мина",
  groomName: "Драган",

  videoSrc: "/videos/mina-dragan.mp4",
  musicSrc: "/music/mina-dragan.mp3",

  weddingDate: "12 СЕП 2026",
  weddingTime: "09:00",
  venue: "Сала „Гранд”, Ново Село",

  introText: "Радујемо се да овај дан поделимо са вама.",

  details: createDetails({
    backgroundImage: "/images/mina-dragan-split-1.jpg",

   welcomeText:
  "Пре годину дана започела је наша најлепша прича… \n\nА сада је време да започнемо ново поглавље.\n\nСа великом радошћу позивамо вас да будете део нашег венчања и својим присуством улепшате наш најважнији дан.",

    date: "12 СЕП 2026",
    dateISO: "2026-09-12T09:00:00+02:00",

    showCalendarButton: true,
    calendarDurationHours: 9,

    events: [
      {
        label: "Скуп сватова",
        time: "09:00",
        icon: "gathering",
        location: "Код породице Рајковић",
        note: "Окупљање сватова",
      },
      {
        label: "Скуп сватова",
        time: "10:00",
        icon: "gathering",
        location: "Код породице Ивановић",
        note: "Окупљање сватова",
      },
      {
        label: "Венчање",
        time: "12:30",
        icon: "church",
        location: "Храм Пресвете Богородице",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hram+Presvete+Bogorodice",
        note: "Свечани чин венчања у храму.",
      },
      {
        label: "Свечани ручак",
        time: "15:00",
        icon: "restaurant",
        location: "Сала „Гранд”, Ново Село",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Sala+Grand+Novo+Selo",
        note: "Свечани ручак у сали „Гранд”.",
      },
      {
        label: "Грађанско венчање",
        time: "16:15",
        icon: "civil",
        location: "Сала „Гранд”, Ново Село",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Sala+Grand+Novo+Selo",
        note: "Грађанско венчање.",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Стил облачења",
    dressCodePalette: [],
    dressCodeNote:
      "Обуците шта вам најлепше стоји, а понесите добро расположење.",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Sala+Grand+Novo+Selo",

    note: "Молимо вас да свој долазак потврдите до 20. августа 2026.",
    rsvpText: "Молимо вас да свој долазак потврдите до 20. августа 2026.",
    rsvpDeadline: "20.08.2026.",
    rsvpDeadlineISO: "2026-08-20",
    rsvpSignature: "Породице Рајковић и Ивановић",
  }),
},

{
  slug: "nina-andrija",
  type: "wedding",
  template: "silk",
 

  brideName: "Nina",
  groomName: "Andrija",

  videoSrc: "/videos/jovana-nikola-4.mp4",
musicSrc: "/music/nina-andrija.mp3",

  fontMode: "light",

  weddingDate: "20 SEP 2026",
  weddingTime: "10:00",
  venue: "Woodland Resort, Kragujevac",

  backgroundImage: "/images/jovana-nikola-minimal-1.jpg",

  details: createDetails({
    welcomeText:
      "Sa velikom radošću pozivamo Vas da sa nama proslavite naš dan ljubavi.",

    date: "20 SEP 2026",
    dateISO: "2026-09-20T10:00:00+02:00",

    showCalendarButton: true,
    calendarDurationHours: 12,

    events: [
      {
        label: "Skup svatova",
        time: "10:00",
        icon: "gathering",
        location: "Kod porodice Radovanović",
      },
      {
        label: "Skup svatova",
        time: "11:30",
        icon: "gathering",
        location: "Kod porodice Savić",
      },
      {
        label: "Crkveno venčanje",
        time: "13:00",
        icon: "church",
        location: "Svetouspenski saborni hram, Kragujevac",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Svetouspenski+saborni+hram+Kragujevac",
      },
      {
        label: "Koktel dobrodošlice i okupljanje gostiju",
        time: "15:00",
        icon: "gathering",
        location: "Woodland Resort",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Woodland+Resort+Kragujevac",
      },
      {
        label: "Svečani ručak",
        time: "16:00",
        icon: "restaurant",
        location: "Woodland Resort",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Woodland+Resort+Kragujevac",
      },
    ],

    showDressCode: false,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Woodland+Resort+Kragujevac",

    note: "Molimo Vas da svoj dolazak potvrdite do 15. avgusta 2026. godine.",
    rsvpText: "Molimo Vas da svoj dolazak potvrdite do 15. avgusta 2026. godine.",
    rsvpDeadline: "15.08.2026.",
    rsvpDeadlineISO: "2026-08-15",
  }),
},

{
  slug: "marina-ilija",
  type: "wedding",
  template: "silk",

  brideName: "Marina",
  groomName: "Ilija",

  videoSrc: "/videos/jovana-stefan.mp4",
  musicSrc: "/music/mina-dragan.mp3",

  fontMode: "light",

  weddingDate: "13 SEP 2026",
  weddingTime: "15:30",
  venue: "Restoran Belwood wedding centar Ada",

  backgroundImage: "/images/jovana-stefan-minimal.jpg",

  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",

    date: "13 SEP 2026",
    dateISO: "2026-09-13T15:30:00+02:00",

    venue: "Restoran Belwood wedding centar Ada",

    showCalendarButton: true,
    calendarDurationHours: 9,

    events: [
      {
        label: "Crkveno venčanje",
        time: "15:30",
        icon: "church",
        location: "Saborna crkva",
        mapLink:
          "https://www.google.com/maps?q=Cathedral+Church+of+Saint+Michael+the+Archangel,+Tomb+of+Vuk+Karadzic,+Kneza+Sime+Markovi%C4%87a,+Beograd+11000&ftid=0x475a654db6ac097d:0x98763d658b7a685f&entry=gps&shh=CAE&lucs=,94297699,94231188,94280568,47071704,94218641,94282134,100813464,94286869&g_ep=CAISEjI2LjI1LjMuOTMyMTI1MTg3MBgAIIgnKkksOTQyOTc2OTksOTQyMzExODgsOTQyODA1NjgsNDcwNzE3MDQsOTQyMTg2NDEsOTQyODIxMzQsMTAwODEzNDY0LDk0Mjg2ODY5QgJSUw%3D%3D&skid=cc9aa62e-1347-42ff-9079-757c736be7b5&g_st=ii",
      },
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        icon: "gathering",
        location: "Restoran Belwood wedding centar Ada",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Belwood+wedding+centar+Ada+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Restoran Belwood wedding centar Ada",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Belwood+wedding+centar+Ada+Beograd",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodePalette: [],
    dressCodeNote:
      "Svečano i elegantno, u stilu koji vam najviše odgovara i prija.",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Belwood+wedding+centar+Ada+Beograd",

    note: "Molimo vas da svoj dolazak potvrdite do 01.09.2026.",
    rsvpText: "Molimo vas da svoj dolazak potvrdite do 01.09.2026.",
    rsvpDeadline: "01.09.2026.",
    rsvpDeadlineISO: "2026-09-01",
  }),
},

{
  slug: "jovana-aleksandar",
  type: "wedding",
  template: "silk",

  brideName: "Jovana Nikolić",
  groomName: "Aleksandar Vukosavljević",

  videoSrc: "/videos/jovana-stefan.mp4",
  musicSrc: "/music/jovana-aleksandar.mp3",
 uploadCoverImage: "/images/upload/jovana-aleksandar-upload.jpg",
  fontMode: "light",

  weddingDate: "16 AVG 2026",
  weddingTime: "17:00",
  venue: "Restoran Vidikovac, Niš",

  backgroundImage: "/images/jovana-stefan-minimal.jpg",

  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",
rsvpOptions: {
  fasting: true,
},
    date: "16.08.2026.",
    dateISO: "2026-08-16T17:00:00+02:00",

    venue: "Restoran Vidikovac, Niš",

    showCalendarButton: true,
    calendarDurationHours: 7,

    events: [
      {
        label: "Skup gostiju",
        time: "17:00",
        icon: "gathering",
        location: "Restoran Vidikovac, Niš",
        mapLink:
          "https://www.google.rs/maps/place/Hotel+Vidikovac/@43.3049147,21.9114184,17z/data=!3m1!4b1!4m9!3m8!1s0x4755b16d66585f8d:0xbb8adf1b3cab20ad!5m2!4m1!1i2!8m2!3d43.3049147!4d21.9114184!16s%2Fg%2F11fkw8qhyf?hl=en&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D",
      },
      {
        label: "Građansko venčanje",
        time: "18:00",
        icon: "civil",
        location: "Restoran Vidikovac, Niš",
        mapLink:
          "https://www.google.rs/maps/place/Hotel+Vidikovac/@43.3049147,21.9114184,17z/data=!3m1!4b1!4m9!3m8!1s0x4755b16d66585f8d:0xbb8adf1b3cab20ad!5m2!4m1!1i2!8m2!3d43.3049147!4d21.9114184!16s%2Fg%2F11fkw8qhyf?hl=en&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D",
      },
    ],

    showDressCode: false,
    dressCodeTitle: "Dress code",
    dressCodePalette: [],
    dressCodeNote: "",

    mapLink:
      "https://www.google.rs/maps/place/Hotel+Vidikovac/@43.3049147,21.9114184,17z/data=!3m1!4b1!4m9!3m8!1s0x4755b16d66585f8d:0xbb8adf1b3cab20ad!5m2!4m1!1i2!8m2!3d43.3049147!4d21.9114184!16s%2Fg%2F11fkw8qhyf?hl=en&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D",

    note: "Molimo vas da svoj dolazak potvrdite do 01.08.2026.",
    rsvpText: "Molimo vas da svoj dolazak potvrdite do 01.08.2026.",
    rsvpDeadline: "01.08.2026.",
    rsvpDeadlineISO: "2026-08-01",
  }),
},

{
  slug: "dijana-pavle",
  type: "wedding",
  template: "photo-card-split-video",

  brideName: "Dijana",
  groomName: "Pavle",

  videoSrc: "/videos/dijana-pavle.mp4",
  musicSrc: "/music/dijana-pavle.mp3",

  weddingDate: "10 OKT 2026",
  weddingTime: "16:00",
  venue: "Glamoure Event Center",

  introText: "Radujemo se da ovaj dan podelimo sa vama.",

  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    date: "10 OKT 2026",
    dateISO: "2026-10-10T16:00:00+02:00",

    venue: "Glamoure Event Center",

    showCalendarButton: true,
    calendarDurationHours: 9,

    events: [
      {
        label: "Crkveno venčanje",
        time: "13:30",
        icon: "church",
        location: "Saborna crkva",
        mapLink:
          "https://www.google.com/maps?q=Cathedral+Church+of+Saint+Michael+the+Archangel,+Tomb+of+Vuk+Karadzic,+Kneza+Sime+Markovi%C4%87a,+Beograd+11000&ftid=0x475a654db6ac097d:0x98763d658b7a685f&entry=gps&shh=CAE&lucs=,94297699,94231188,94280568,47071704,94218641,94282134,100813464,94286869&g_ep=CAISEjI2LjI1LjMuOTMyMTI1MTg3MBgAIIgnKkksOTQyOTc2OTksOTQyMzExODgsOTQyODA1NjgsNDcwNzE3MDQsOTQyMTg2NDEsOTQyODIxMzQsMTAwODEzNDY0LDk0Mjg2ODY5QgJSUw%3D%3D&skid=cc9aa62e-1347-42ff-9079-757c736be7b5&g_st=ii",
      },
      {
        label: "Skup gostiju",
        time: "15:00",
        icon: "gathering",
        location: "Glamoure Event Center",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Glamoure+Event+Center",
      },
      {
        label: "Građansko venčanje",
        time: "16:00",
        icon: "civil",
        location: "Glamoure Event Center",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Glamoure+Event+Center",
      },
    ],

    showDressCode: false,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Glamoure+Event+Center",

    note: "Molimo vas da svoj dolazak potvrdite do 30.09.2026.",
    rsvpText: "Molimo vas da svoj dolazak potvrdite do 30.09.2026.",
    rsvpDeadline: "30.09.2026.",
    rsvpDeadlineISO: "2026-09-30",

    theme: {
      backgroundColor: "#f7efe9",
      mainText: "#5f544d",
      softText: "#7c7068",
      mutedText: "#8d7d72",
      accent: "#b11c3f",
      accentStrong: "#981835",
      buttonText: "#ffffff",
      rsvpButtonBg: "#981835",
      rsvpButtonText: "#ffffff",
      cardBg: "rgba(255,255,255,0.45)",
      cardBorder: "rgba(152,24,53,0.14)",
      dividerLine: "rgba(152,24,53,0.28)",
      paperOverlayTop: "rgba(255,250,245,0.98)",
      paperOverlayBottom: "rgba(244,236,229,0.98)",

      introMainText: "#ffffff",
      introAccent: "#ffffff",
      introButtonBg: "rgba(255,255,255,0.18)",
      introButtonBorder: "#2a2a2a43",
      introButtonText: "#2a2a2a",
    },
  }),
},

{
  slug: "aleksandra-aleksa",
  type: "wedding",
  template: "envelope-split-v2-editorial",

  brideName: "Aleksandra",
  groomName: "Aleksa",

  weddingDate: "03 OKT 2026",
  weddingTime: "15:00",
  venue: "Diamond Garden, Beograd",

  image1: "/images/nevena-pedja/location.jpg", // zameni kad budeš imala pravu sliku
  musicSrc: "/music/aleksandra-aleksa.mp3",

  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    date: "03.10.2026.",
    dateISO: "2026-10-03T15:00:00+02:00",

    venue: "Diamond Garden, Beograd",
rsvpClosed: true,
    showCalendarButton: true,
    calendarDurationHours: 10,

    events: [
      {
        label: "Crkveno venčanje",
        time: "15:00",
        icon: "church",
        location: "Crkva Svetog Save, Vračar",
        mapLink:
          "https://www.google.com/maps?vet=10CAAQoqAOahcKEwig05DH_cKVAxUAAAAAHQAAAAAQDA..i&pvq=Cg0vZy8xMWp6eWdsbGN2IgsKBWNya3ZhEAIYAw&lqi=Chljcmt2YSBzdmV0b2cgc2F2ZSBiZW9ncmFkSPqSpdf7sICACFovEAAYABgBGAIYAyIZY3JrdmEgc3ZldG9nIHNhdmUgYmVvZ3JhZCoECAIQADICc3KSAQ9vcnRob2RveF9jaHVyY2g&fvr=1&cs=0&um=1&ie=UTF-8&fb=1&gl=rs&sa=X&ftid=0x475a710f60dbaab5:0xcc14c28de0839597",
      },
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        icon: "gathering",
        location: "Diamond Garden, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Diamond+Garden+Beograd",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Diamond Garden, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Diamond+Garden+Beograd",
      },
    ],

    showDressCode: false,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Diamond+Garden+Beograd",

    note: "Molimo vas da svoj dolazak potvrdite do 15.09.2026.",
    rsvpText: "Molimo vas da svoj dolazak potvrdite do 15.09.2026.",
    rsvpDeadline: "15.09.2026.",
    rsvpDeadlineISO: "2026-09-15",

    showRsvpText: true,
  }),
},
{
  slug: "doroteja-dragan",
  type: "wedding",
  template: "italian-envelope-video",

  brideName: "Doroteja",
  groomName: "Dragan",

  weddingDate: "25.09.2026.",
  weddingTime: "15:00",
  venue: "Sala Faena, Ada Ciganlija",

  videoSrc: "/videos/tamara-ratko.mp4",
  musicSrc: "/music/doroteja-dragan.mp3",

  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da zajedno proslavimo venčanje Doroteje i Dragana i Stefanovo krštenje.",

    heroText: "VENČANJE",
    heroScriptText: "Stefanovo",
    heroSubText: "KRŠTENJE",

    showCalendarButton: true,
    calendarDurationHours: 8,

    date: "25.09.2026.",
    dateISO: "2026-09-25T15:00:00+02:00",

    cloudLeft: "/images/italian-clouds/cloud-left.svg",
    cloudRight: "/images/italian-clouds/cloud-right.svg",

    hideRsvpPhotoBlock: true,


    letterIntro: "Dragi naši,",

    letterText1:
      "Sa velikom radošću vas pozivamo da budete deo venčanja Doroteje i Dragana.",

    letterText2:
      "Istog dana proslavljamo i Stefanovo krštenje, zato će nam biti posebno drago da ovaj dan podelimo sa vama.",

    events: [
      {
        label: "Venčanje i krštenje",
        time: "15:00",
        icon: "church",
        location: "Crkva Svetog Marka, Beograd",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Marka+Beograd",
      },
      {
        label: "Proslava",
        time: "17:00",
        icon: "restaurant",
        location: "Sala Faena, Ada Ciganlija",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Sala+Faena+Ada+Ciganlija+Beograd",
      },
    ],

    showDressCode: false,
    dressCodeTitle: "",
    dressCodePalette: [],
    dressCodeNote: "",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Sala+Faena+Ada+Ciganlija+Beograd",

    note: "Molimo vas da svoj dolazak potvrdite do 01.09.2026.",
    rsvpText: "Molimo vas da svoj dolazak potvrdite do 01.09.2026.",
    rsvpDeadline: "01.09.2026.",
    rsvpDeadlineISO: "2026-09-01",
  }),
},

{
  slug: "nikoleta-marko",
  type: "wedding",
  template: "envelope-split-v2-photo-card",
  script: "cyrillic",

  brideName: "Николета",
  groomName: "Марко",

  weddingDate: "10 ОКТ 2026",
  weddingTime: "12:00",
  venue: "Ресторан „Језеро“ / Event home, Ада Циганлија, Чукарица",
musicSrc: "/music/nikoleta-marko.mp3",
  /*
    Фотографија која се приказује преко целог екрана
    након отварања коверте.
  */
  introPreviewImage: "/images/nikoleta-marko/intro.jpg",

  details: {
    cardBackgroundImage: "/images/nikoleta-marko/card-bg.jpg",

 welcomeText:
  "Драги наши, имамо најлепши разлог да вас окупимо – дошло је време за наше венчање. Своје судбоносно „ДА“ изговорићемо два пута. Први пут под сводовима Цркве Рођења Пресвете Богородице, а други пут у ресторану „Језеро“. Било би нам неизмерно драго да будете део нашег посебног дана и да то чујете лично.",

    date: "10 ОКТ 2026",
    dateISO: "2026-10-10T12:00:00+02:00",

   

    showCalendarButton: false,
    showDressCode: false,

  events: [
  {
    label: "Окупљање сватова породице Илић",
    time: "12:00",
    icon: "gathering",
    location: "Палмира Тољатија 22а, Нови Београд",
  mapLink:
  "https://www.google.com/maps/search/?api=1&query=Palmira+Toljatija+22a+Novi+Beograd",
  },
  {
    label: "Окупљање сватова породице Кецојевић",
    time: "12:30",
    icon: "party",
    location: "Ресторан „Стара Пивница“, Земун",
    mapLink:
      "https://www.google.com/maps/place/stara+pivnica+bezanijska+2/data=!4m2!3m1!1s0x475a655ea82a5f13:0x93f2f3ecd9bea105?sa=X&ved=1t:242&ictx=111",
  },
  {
    label: "Црквено венчање",
    time: "14:15",
    icon: "church",
    location:
      "Црква Рођења Пресвете Богородице, Рајачићева, Земун",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Crkva+Rodjenja+Presvete+Bogorodice+Rajaciceva+Zemun",
  },
  {
    label: "Окупљање гостију",
    time: "16:00",
    icon: "restaurant",
    location: "Ресторан „Језеро“ / Event home, Ада Циганлија, Чукарица",
    mapLink:
      "https://www.google.com/maps/place/Event+Home+d.o.o.+Ada+Ciganlija/@44.7892915,20.4109418,699m/data=!3m2!1e3!4b1!4m6!3m5!1s0x475a7b4be6082af5:0x327a3b13a45cd002!8m2!3d44.7892915!4d20.4109418!16s%2Fg%2F11zxp_zr_6?entry=ttu&g_ep=EgoyMDI2MDkzMC4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    label: "Грађанско венчање",
    time: "16:30",
    icon: "civil",
    location: "Ресторан „Језеро“ / Event home, Ада Циганлија, Чукарица",
    mapLink:
      "https://www.google.com/maps/place/Event+Home+d.o.o.+Ada+Ciganlija/@44.7892915,20.4109418,699m/data=!3m2!1e3!4b1!4m6!3m5!1s0x475a7b4be6082af5:0x327a3b13a45cd002!8m2!3d44.7892915!4d20.4109418!16s%2Fg%2F11zxp_zr_6?entry=ttu&g_ep=EgoyMDI2MDkzMC4wIKXMDSoASAFQAw%3D%3DS",
  },
],

    rsvpDeadline: "10.09.2026.",
    rsvpDeadlineISO: "2026-09-10",

    rsvpText:
      "Молимо вас да свој долазак потврдите до 10.09.2026.",

    note:
      "Молимо вас да свој долазак потврдите до 10.09.2026.",

    theme: {
      backgroundColor: "#f7f3eb",

      mainText: "#4d4338",
      softText: "#766858",
      mutedText: "#8b7c69",

      accent: "#b3924d",
      accentStrong: "#8e6d2e",

      cardBg: "rgba(255,255,255,0.70)",
      cardBorder: "rgba(179,146,77,0.20)",
      frameBorder: "rgba(179,146,77,0.18)",
      dividerLine: "rgba(179,146,77,0.44)",

      rsvpButtonBg: "#b3924d",
      rsvpButtonText: "#ffffff",
    },
  },
},

{
  slug: "eva-1",
  type: "birthday",
  template: "birthday-eva",
  script: "cyrillic",

  brideName: "Ева",
  title: "Први рођендан",
videoSrc: "/videos/eva-1.mp4",
  weddingDate: "13. август 2026.",
  weddingTime: "17:00",
  venue: "Вила Вико-Ченеј",
musicSrc: "/music/eva-1.mp3",
  introPreviewImage: "/images/eva/eva-intro-bg.png",
  babyImage: "/images/eva/eva-bear.svg",
  introText: "слави свој први рођендан",

  backgroundImage: "/images/eva/eva-bg.png",

  details: createDetails({
    welcomeText: "Радујемо се Вашем доласку!",

    date: "13. август 2026.",
    dateISO: "2026-08-13T17:00:00+02:00",

    venue: "Вила Вико-Ченеј",

    note: "Молимо вас да долазак потврдите до 3. августа.",
    rsvpText: "Молимо вас да долазак потврдите до 3. августа.",

    showCalendarButton: true,
    calendarDurationHours: 4,
  }),
},

{
  slug: "tadija-1",
  type: "birthday",
  template: "birthday-gallery",
  script: "latin",

  brideName: "Tadija",

  weddingDate: "25 SEP 2026",
  weddingTime: "17:00",

  venue:
    "Restoran Bolji život 2 (Elektronska industrija)",

  backgroundImage: "/images/tadija-1-bg.jpg",
musicSrc: "/music/eva-1.mp3",
  /*
   * Ove tri slike ostaju kao fallback
   * za delove template-a koji koriste
   * image1, image2 i image3.
   */
  image1: "/images/tadija-1/tadija-1-1.jpg",
  image2: "/images/tadija-1/tadija-1-2.jpg",
  image3: "/images/tadija-1/tadija-1-3.jpg",

  details: createDetails({
    age: 1,

    /*
     * Slider koristi svih šest slika.
     */
    sliderImages: [
      "/images/tadija-1/tadija-1-1.jpg",
      "/images/tadija-1/tadija-1-2.jpg",
      "/images/tadija-1/tadija-1-3.jpg",
      "/images/tadija-1/tadija-1-4.jpg",
      "/images/tadija-1/tadija-1-5.jpg",
      "/images/tadija-1/tadija-1-6.jpg",
    ],

    date: "25.09.2026.",
    dateISO: "2026-09-25T17:00:00+02:00",

    welcomeText:
      "Lete dani kao ptica, prođe jedna godinica. Došao je i taj dan, Tadija slavi prvi rođendan!",

    venue:
      "Restoran Bolji život 2                                         (Elektronska industrija)",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Restoran+Bolji+zivot+2+Elektronska+industrija",

    note:
      "Molimo vas da svoj dolazak potvrdite najkasnije do 15.09.2026.",

    rsvpDeadline: "15.09.2026.",
    rsvpDeadlineISO: "2026-09-15",

    /* =========================
       SVE BOJE TEMPLATE-A
    ========================= */

    theme: {
      /* =========================
         OPŠTE BOJE
      ========================= */

      backgroundColor: "#B2BC9A",

      mainText: "#343923",
      softText: "#656B4E",
      mutedText: "#858A6A",

      accent: "#B5985F",
      accentStrong: "#947641",

      buttonBackground: "#4A332A",
      buttonText: "#FFF9F0",
      buttonBorder: "#4A332A",

      /* =========================
         INTRO
      ========================= */

      introCardBackground:
        "rgba(255, 250, 239, 0.06)",

      introMainText: "#3D2B24",
      introSoftText: "#FFF8EA",
      introAccent: "#D6BE89",

      introButtonBg: "#3D2B24",
      introButtonText: "#FFF9F0",

      introButtonBorder:
        "rgba(255, 249, 240, 0.22)",

      /* =========================
         GLAVNA KARTICA
      ========================= */

      cardMainText: "#4A332A",
      cardSoftText: "#3D2B24",
      cardAccent: "#3D2B24",

      cardKickerText: "#4A332A",
      cardTitleText: "#3D2B24",
      cardSubtitleText: "#4A332A",

      cardCalendarText: "#4A332A",
      cardCalendarDayText: "#3D2B24",

      cardInfoLabelText: "#947641",
      cardInfoValueText: "#343923",

      cardFooterText: "#4A332A",

      cardOverlay:
        "rgba(71, 78, 47, 0.16)",

      cardSurfaceBackground:
        "rgba(255, 252, 244, 0.08)",

      cardSurfaceBorder:
        "rgba(255, 252, 244, 0.12)",

      cardInfoBackground:
        "rgba(250, 246, 235, 0.92)",

      cardInfoBorder:
        "rgba(71, 78, 47, 0.18)",

      cardDivider:
        "rgba(71, 78, 47, 0.20)",

      cardCalendarHeaderBackground:
        "#4A332A",

      cardCalendarHeaderText:
        "#FFF9F0",

      cardCalendarBackground:
        "rgba(250, 246, 235, 0.94)",

      cardCalendarBorder:
        "rgba(71, 78, 47, 0.18)",

      cardCalendarDayBackground:
        "linear-gradient(180deg, #F7F1E2 0%, #EDE3CB 100%)",

      cardCalendarRing:
        "rgba(181, 152, 95, 0.30)",

      cardButtonBackground: "#4A332A",
      cardButtonText: "#FFF9F0",
      cardButtonBorder: "#4A332A",

      cardGlowOne:
        "rgba(237, 224, 187, 0.28)",

      cardGlowTwo:
        "rgba(150, 158, 103, 0.20)",

      /* =========================
         RSVP
      ========================= */

      rsvpPageBackground: "#6C7450",

      rsvpMainText: "#343923",
      rsvpSoftText: "#656B4E",
      rsvpAccent: "#9B7D48",

      rsvpKickerText: "#9B7D48",
      rsvpTitleText: "#343923",
      rsvpSubtitleText: "#656B4E",

      rsvpLabelText: "#343923",

      rsvpInputText: "#343923",
      rsvpPlaceholderText: "#858A6A",

      rsvpChoiceTitleText: "#343923",
      rsvpChoiceText: "#656B4E",

      rsvpOverlay:
        "rgba(82, 90, 55, 0.22)",

      rsvpCardBackground:
        "rgba(250, 246, 235, 0.94)",

      rsvpCardBorder:
        "rgba(71, 78, 47, 0.18)",

      rsvpInputBackground:
        "rgba(255, 252, 244, 0.90)",

      rsvpInputBorder:
        "rgba(71, 78, 47, 0.23)",

      rsvpChoiceBackground:
        "rgba(255, 252, 244, 0.72)",

      rsvpChoiceActiveBackground:
        "rgba(108, 116, 80, 0.16)",

      rsvpChoiceActiveBorder: "#7C855C",

      rsvpDivider:
        "rgba(71, 78, 47, 0.18)",

      rsvpButtonBackground: "#4A332A",
      rsvpButtonText: "#FFF9F0",
      rsvpButtonBorder: "#4A332A",

      rsvpSuccess: "#8C7040",
      rsvpSuccessTitleText: "#343923",
      rsvpSuccessText: "#656B4E",

      /* =========================
         COUNTDOWN
      ========================= */

      countdownPageBackground: "#6C7450",

      countdownMainText: "#343923",
      countdownSoftText: "#656B4E",
      countdownAccent: "#9B7D48",

      countdownKickerText: "#9B7D48",
      countdownTitleText: "#343923",
      countdownSubtitleText: "#656B4E",

      countdownNumberText: "#343923",
      countdownLabelText: "#656B4E",

      countdownFinishedText: "#343923",

      countdownOverlay:
        "rgba(82, 90, 55, 0.22)",

      countdownCardBackground:
        "rgba(250, 246, 235, 0.92)",

      countdownCardBorder:
        "rgba(71, 78, 47, 0.18)",

      countdownUnitBackground:
        "rgba(255, 252, 244, 0.72)",

      countdownUnitBorder:
        "rgba(71, 78, 47, 0.18)",

      countdownButtonBackground: "#4A332A",
      countdownButtonText: "#FFF9F0",
      countdownButtonBorder: "#4A332A",

      countdownGlowOne:
        "rgba(237, 224, 187, 0.26)",

      countdownGlowTwo:
        "rgba(150, 158, 103, 0.18)",
    },

    /* =========================
       INTRO
    ========================= */

    birthdayIntro: {
      buttonText: "Otvorite pozivnicu",
    },

    /* =========================
       COUNTDOWN I KALENDAR
    ========================= */

    birthdayGalleryCountdown: {
      showCalendarButton: true,

      /*
       * Događaj u kalendaru traje
       * od 17:00 do 21:00.
       */
      calendarDurationHours: 4,
    },
  }),
},

{
  slug: "nina-milan",
  type: "wedding",
  template: "split-video",

  brideName: "Nina",
  groomName: "Milan",

  videoSrc: "/videos/nina-milan.mp4",
  musicSrc: "/music/nina-milan.mp3",
 uploadCoverImage: "/images/upload/birthday-glass-upload.jpg",
  weddingDate: "23 AVG 2026",
  weddingTime: "16:00",
  venue: "Garni Hotel Oblačinsko Jezero",

  introText: "Radujemo se da ovaj dan podelimo sa vama.",

  details: createDetails({
    backgroundImage: "/images/nina-milan-split.jpg",

    welcomeText:
      "Biće nam veliko zadovoljstvo da svojim prisustvom ulepšate naš poseban dan.",

    date: "23 AVG 2026",
    dateISO: "2026-08-23T16:00:00+02:00",

    showCalendarButton: false,

    events: [
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        location: "Bašta restorana",
        mapLink:
          "https://maps.app.goo.gl/zXUEBhvvcvomiikN9?g_st=ipc",
        note:
          "Početak okupljanja i dragi susreti pre ceremonije.",
      },
      {
        label: "Ceremonija građanskog venčanja",
        time: "17:15",
        location: "Plaža",
        mapLink:
          "https://maps.app.goo.gl/zXUEBhvvcvomiikN9?g_st=ipc",
        note:
          "Trenutak kada počinje naše novo poglavlje.",
      },
      {
        label: "Večera",
        time: "18:00",
        location: "Bašta restorana",
        mapLink:
          "https://maps.app.goo.gl/zXUEBhvvcvomiikN9?g_st=ipc",
        note:
          "Veče uz muziku, nazdravljanje i slavlje.",
      },
      {
        label: "Torta",
        time: "21:00",
        location: "Bašta restorana",
        mapLink:
          "https://maps.app.goo.gl/zXUEBhvvcvomiikN9?g_st=ipc",
        note:
          "Slatki trenutak koji ćemo podeliti sa svima vama.",
      },
    ],

    theme: {
      mainText: "#ffffff",
      softText: "#ffffff",
      scriptText: "#ffffff",
      mutedText: "#ffffff",

      accent: "#ffffff",
      accentStrong: "#ffffff",
      buttonText: "#000000",

      cardBg: "rgba(255, 255, 255, 0.1)",
      cardBorder: "transparent",
      frameBorder: "rgba(255, 255, 255, 0.25)",

      paperOverlayTop: "rgba(255, 255, 255, 0.03)",
      paperOverlayBottom: "rgba(36, 59, 107, 0.06)",
      vignetteColor: "rgba(123, 18, 52, 0.08)",

      flowLine: "#ffffff",
      dividerLine: "#ffffff",
      nodeRing: "rgba(181, 144, 59, 0.16)",
      backgroundColor: "#000000",

      /* INTRO */
      introMainText: "#ffffff",
      introAccent: "#ffffff",
      introButtonBg: "rgba(255, 255, 255, 0.18)",
      introButtonBorder: "rgba(255, 255, 255, 0.35)",
      introButtonText: "#000000",
      introButtonHoverBg: "rgba(255, 255, 255, 0.28)",

      /* RSVP */
      rsvpButtonBg: "#a24242",
      rsvpButtonText: "#ffffff",
    },

    showDressCode: true,
    dressCodeTitle: "Dress code",

    dressCodeNote:
      "Birajte nežne zemljane i puderaste tonove.",

  
dressCodeWomenPalette: [
  "#8F9C70", // maslinasta
  "#C7B299", // tamnija bež
  "#D4D4D4", // svetlo siva
  "#FFFCB7", // svetlo žuta
],


dressCodeMenPalette: [
  "#111111", // crna
  
  "#8F9C70", // maslinasta
  
  "#C7B299", // tamnija bež
   "#D4D4D4", // svetlo siva
  "#FFFFFF", // bela
],

    venue: "Garni Hotel Oblačinsko Jezero",

    mapLink:
      "https://maps.app.goo.gl/zXUEBhvvcvomiikN9?g_st=ipc",

    note:
      "Molimo vas da svoj dolazak potvrdite do 08.08.",
  }),
},


{
  slug: "elena-18-3",
  type: "birthday",
  template: "birthday-intro",
  script: "latin",

  brideName: "Elena",

  weddingDate: "12.09.2026.",
  weddingTime: "18:00",
  venue: "Svečana sala Lollywood",

  musicSrc:
    "/music/eva-1.mp3",

  introPreviewImage:
    "/images/elena-intro-3/background.webp",
  uploadCoverImage: "/images/upload/birthday-glass-upload.jpg",

  details: createDetails({
    age: 18,

    date:
      "12.09.2026.",

    dateISO:
      "2026-09-12T18:00:00+02:00",

    welcomeText:
      "Pozivamo vas da zajedno proslavimo Elenin 18. rođendan.",

    venue:
      "Svečana sala Lollywood",

    locationName:
      "Svečana sala Lollywood",

    locationAddress:
      "Savska 2a, Ostružnica",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Svecana+sala+Lollywood+Savska+2a+Ostruznica",

    showCalendarButton: true,

    showDressCode: true,

    dressCodeTitle:
      "Dress code",

    dressCodeNote:
      "Sve boje su dozvoljene osim bele i baby roze.",

    dressCodePalette: [],

    note:
      "Molimo vas da svoj dolazak potvrdite do 01.09.2026.",

    rsvpText:
      "Molimo vas da svoj dolazak potvrdite do 01.09.2026.",

    /*
     * Pozadina invitation card sekcije
     */
    cardBackground:
      "/images/elena-intro-3/elena-card-background.webp",

    /*
     * Pozadina RSVP sekcije
     */
    rsvpImage:
      "/images/elena-intro-3/elena-rsvp-background.webp",

    /*
     * Countdown sekcija
     */
    birthdayGalleryCountdown: {
      backgroundImage:
        "/images/elena-intro-3/elena-countdown-background.webp",

      kicker:
        "ODBROJAVANJE",

      title:
        "DO PROSLAVE JE OSTALO",

      finishedTitle:
        "POSEBAN DAN JE STIGAO",

      finishedText:
        "Vidimo se na proslavi!",

      calendarButtonText:
        "DODAJ U KALENDAR",

      calendarHint:
        "Sačuvajte datum proslave u svom telefonu.",

      showCalendarButton: true,
    },

    /*
     * Intro sekcija
     */
    birthdayIntro: {
      backgroundImage:
        "/images/elena-intro-3/background.webp",

      backgroundPosition:
        "center top",

      backgroundSize:
        "cover",

      name:
        "Elena",

      age:
        18,

      date:
        "12.09.2026.",

      birthdayLabel:
        "ROĐENDAN",

      buttonText:
        "POGLEDAJ POZIVNICU",

      contentTop:
        "18.5%",

      buttonBottom:
        "7.5%",

      /*
       * Hladnija srebrno-šampanj paleta
       * samo za ovu treću verziju.
       */
      textColor:
        "#7d7778",

      accentColor:
        "#aaa2a3",

      nameColor:
        "#8f8788",

      ageColor:
        "#8f8788",

      nameGradient:
        "linear-gradient(180deg, #6f6a6c 0%, #b8b1b2 18%, #f1eeee 38%, #aaa2a4 56%, #7c7577 76%, #c9c2c3 100%)",

      ageGradient:
        "linear-gradient(180deg, #6d686a 0%, #b5adaf 18%, #eee9ea 38%, #a79fa1 58%, #777173 78%, #c5bdbe 100%)",

      buttonBackground:
        "rgba(250, 248, 248, 0.8)",

      buttonTextColor:
        "#777173",

      buttonBorderColor:
        "rgba(164, 156, 158, 0.48)",

      pageBackground:
        "#f5efed",
    },
  }),
},

{
  slug: "marija-nikola",
  type: "wedding",
  template: "silk",

  brideName: "Marija",
  groomName: "Nikola",

  videoSrc: "/videos/marija-nikola.mp4",
  musicSrc: "/music/marija-nikola-1.mp3",
  fontMode: "dark",

  weddingDate: "07 NOV 2026",
  weddingTime: "14:30",
  venue: "The Dream Event Venue, Beton hala",

  backgroundImage: "/images/marija-nikola-minimal.jpg",

  details: createDetails({
 welcomeText:
  "Dragi naši,\nSa velikom radošću i uzbuđenjem, da svojim prisustvom upotpunite naš poseban dan, pozivamo vas na naše venčanje",

    date: "07 NOV 2026",
    dateISO: "2026-11-07T14:30:00+01:00",

    showCalendarButton: true,
    showDressCode: false,

    events: [
      {
        label: "Ceremonija crkvenog venčanja",
        time: "14:30",
        icon: "church",
        location:
          "Saborna crkva Svetog arhangela Mihaila",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Saborni+hram+Svetog+arhangela+Mihaila+Kneza+Sime+Markovica+3+Beograd",
      },
      {
        label: "Svečani prijem u restoranu",
        time: "15:30",
        icon: "gathering",
        location:
          "The Dream Event Venue, Beton hala",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=The+Dream+Event+Venue+Beton+hala+Karadjordjeva+2-4+Beograd",
      },
      {
        label: "Ceremonija građanskog venčanja",
        time: "16:30",
        icon: "civil",
        location:
          "The Dream Event Venue, Beton hala",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=The+Dream+Event+Venue+Beton+hala+Karadjordjeva+2-4+Beograd",
      },
    ],

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=The+Dream+Event+Venue+Beton+hala+Karadjordjeva+2-4+Beograd",

    note:
      "Molimo vas da svoj dolazak potvrdite najkasnije do 25.10.2026.",
    rsvpText:
      "Molimo vas da svoj dolazak potvrdite najkasnije do 25.10.2026.",
  }),
},

{
  slug: "anja-18",
  type: "birthday",
  template: "birthday-intro",
  script: "latin",

  brideName: "Anja",

  weddingDate: "04.09.2026.",
  weddingTime: "19:00",
  venue: "Sala Grand M",

  musicSrc: "/music/eva-1.mp3",

  introPreviewImage:
    "/images/anja-18/background.webp",

  

  details: createDetails({
    age: 18,

    date: "04.09.2026.",

    dateISO:
      "2026-09-04T19:00:00+02:00",

    welcomeText:
      "Pozivamo vas da zajedno proslavimo Anjin 18. rođendan.",

    venue:
      "Sala Grand M",

    locationName:
      "Sala Grand M",

    locationAddress:
      "Novi Bečej",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Sala+Grand+M+Novi+Becej",

    showCalendarButton: true,

    showDressCode: false,

    note:
      "Molimo vas da svoj dolazak potvrdite do 28.08.2026.",

    rsvpText:
      "Molimo vas da svoj dolazak potvrdite do 28.08.2026.",

    /*
     * Ista poslata slika koristi se kao pozadina
     * invitation card sekcije.
     */
    cardBackground:
      "/images/anja-18/card.webp",

    /*
     * Pozadina RSVP sekcije
     */
    rsvpImage:
      "/images/anja-18/rsvp.webp",

    /*
     * Countdown sekcija
     */
    birthdayGalleryCountdown: {
      backgroundImage:
        "/images/anja-18/2.webp",

      kicker:
        "ODBROJAVANJE",

      title:
        "DO PROSLAVE JE OSTALO",

      finishedTitle:
        "POSEBAN DAN JE STIGAO",

      finishedText:
        "Vidimo se na proslavi!",

      calendarButtonText:
        "DODAJ U KALENDAR",

      calendarHint:
        "Sačuvajte datum proslave u svom telefonu.",

      showCalendarButton: true,
    },

    /*
     * Intro sekcija
     */
    birthdayIntro: {
      backgroundImage:
        "/images/anja-18/background.webp",

      backgroundPosition:
        "center top",

      backgroundSize:
        "cover",

      name:
        "Anja",

      age:
        18,

      date:
        "04.09.2026.",

      birthdayLabel:
        "ROĐENDAN",

      buttonText:
        "POGLEDAJ POZIVNICU",

      contentTop:
        "18.5%",

      buttonBottom:
        "7.5%",

      /*
       * Topla krem i šampanj paleta
       * prilagođena poslatoj pozadini.
       */
      textColor:
        "#89745f",

      accentColor:
        "#b99a72",

      nameColor:
        "#957653",

      ageColor:
        "#957653",

      nameGradient:
        "linear-gradient(180deg, #72583f 0%, #b89567 18%, #f5e4bd 38%, #aa8458 57%, #745a40 77%, #c8a777 100%)",

      ageGradient:
        "linear-gradient(180deg, #72583f 0%, #b89567 18%, #f5e4bd 38%, #aa8458 57%, #745a40 77%, #c8a777 100%)",

      buttonBackground:
        "rgba(255, 250, 241, 0.82)",

      buttonTextColor:
        "#80684f",

      buttonBorderColor:
        "rgba(177, 145, 105, 0.48)",

      pageBackground:
        "#f3e5d3",
    },
  }),
},

{
  slug: "nevena-aleksandar",
  type: "wedding",
  template: "split-video",
  script: "cyrillic",

  brideName: "Невена",
  groomName: "Александар",

  videoSrc: "/videos/nevena-aleksandar.mp4",
  musicSrc: "/music/nevena-aleksandar.mp3",

  weddingDate: "17 ОКТ 2026",
  weddingTime: "08:00",
  venue: "Империја Голд, Степојевац",

  uploadCoverImage:
    "/images/upload/birthday-glass-upload.jpg",

  introText:
    "Радујемо се да овај посебан дан поделимо са вама.",

  details: createDetails({
    backgroundImage:
      "/images/nevena-aleksandar-split.jpg",

    heroText: "и крштење Василије",

    welcomeText:
      "Са великом радошћу вас позивамо да заједно са нама прославите наше венчање и крштење Василије.",

    date: "17 ОКТ 2026",
    dateISO: "2026-10-17T08:00:00+02:00",

    showCalendarButton: true,
    calendarDurationHours: 10,

    events: [
      {
        label: "Скуп сватова код младожење",
        time: "08:00",
        icon: "gathering",
        location:
          "Угриновачки пут 42. део 12, Алтина",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Ugrinovacki+put+42+deo+12+Altina",
        note:
          "Окупљање сватова и припрема за полазак по младу.",
      },
      {
        label: "Скуп сватова код младе",
        time: "09:30",
        icon: "gathering",
        location: "Косјерићка 6, Ваљево",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Kosjericka+6+Valjevo",
        note:
          "Дочек сватова код младе и заједничко окупљање пред церемонију.",
      },
      {
        label:
          "Црквено венчање и крштење Василије",
        time: "12:30",
        icon: "church",
        location:
          "Црква Светог великомученика Георгија, Ваљево",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Velikomucenika+Georgija+Valjevo",
        note:
          "Свечани чин црквеног венчања и крштења Василије.",
      },
      {
        label: "Свечани ручак",
        time: "15:00",
        icon: "restaurant",
        location: "Imperia Gold, Степојевац",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Imperia+Gold+Stepojevac",
        note:
          "Након церемоније настављамо славље уз ручак, музику и најдраже госте.",
      },
    ],

    theme: {
      mainText: "#7b1234",
      softText: "#243b6b",
      scriptText: "#7b1234",
      mutedText: "#7b1234",

      accent: "#7b1234",
      accentStrong: "#243b6b",
      buttonText: "#ffffff",

      cardBg: "rgba(255,255,255,0.28)",
      cardBorder: "transparent",
      frameBorder: "rgba(123,18,52,0.20)",

      paperOverlayTop:
        "rgba(255,255,255,0.03)",
      paperOverlayBottom:
        "rgba(36,59,107,0.06)",
      vignetteColor:
        "rgba(123,18,52,0.08)",

      flowLine: "#7b1234",
      dividerLine:
        "rgba(123,18,52,0.25)",
      nodeRing:
        "rgba(181,144,59,0.16)",

      backgroundColor: "#f3ece6",

      /* INTRO */
      introMainText: "#7b1234",
      introAccent: "#7b1234",
      introButtonBg:
        "rgba(255,255,255,0.18)",
      introButtonBorder:
        "rgba(255,255,255,0.35)",
      introButtonText: "#ffffff",
      introButtonHoverBg:
        "rgba(255,255,255,0.28)",

      /* RSVP */
      rsvpButtonBg: "#7b1234",
      rsvpButtonText: "#ffffff",
    },

    showDressCode: false,
    dressCodeTitle: "",
    dressCodePalette: [],
    dressCodeNote: "",

    venue: "Imperia Gold, Степојевац",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Imperia+Gold+Stepojevac",

    note:
      "Молимо вас да свој долазак потврдите најкасније до 5. октобра.",

    rsvpText:
      "Молимо вас да свој долазак потврдите најкасније до 5. октобра.",
  }),
},

{
  slug: "ivana-dusan",
  type: "wedding",
  template: "silk-elegant-white",
  script: "cyrillic",

  brideName: "Ивана",
  groomName: "Душан",

  videoSrc: "/videos/ivana-dusan.mp4",
  musicSrc: "/music/ivana-dusan.mp3",

  fontMode: "light",

  weddingDate: "20 СЕП 2026",
  weddingTime: "11:00",
  venue: "Ресторан Златиборска ноћ",

  backgroundImage:
    "/images/ivana-dusan.jpg",

  details: createDetails({
    welcomeText:
      "Са великом радошћу вас позивамо да својим присуством улепшате наш посебан дан.",

    date: "20 СЕП 2026",
    dateISO: "2026-09-20T11:00:00+02:00",

    venue: "Ресторан Златиборска ноћ",

    showCalendarButton: false,
    showDressCode: false,

    events: [
      {
        label: "Црквено венчање",
        time: "11:00",
        icon: "church",
        location: "Црква Светог Марка, Ужице",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Marka+Uzice",
      },
      {
        label: "Грађанско венчање",
        time: "12:00",
        icon: "civil",
        location: "Градска кућа, Ужице",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Gradska+kuca+Uzice",
      },
      {
        label: "Прослава",
        time: "15:00",
        icon: "restaurant",
       location: "Ресторан „Златиборска ноћ“",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Restoran+Zlatiborska+noc+Uzice",
      },
    ],

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Restoran+Zlatiborska+noc+Uzice",

    note:
      "Молимо вас да свој долазак потврдите до 5. септембра.",

    rsvpText:
      "Молимо вас да свој долазак потврдите до 5. септембра.",
  }),
},

{
  slug: "marija-nikola-1",
  type: "wedding",
  template: "silk-photo-script",
  script: "latin",

  brideName: "Marija",
  groomName: "Nikola",

  // Silk intro
 backgroundImage: "/images/silk-intro.jpg",
  videoSrc: "/videos/milica-nemanja-1.mp4",
 musicSrc: "/music/marija-nikola-5.mp3",

  weddingDate: "3. oktobar 2026.",
  weddingTime: "15:30",
  venue: "Restoran Švajcarija, Niš",

  introText:
    "Sa radošću vas pozivamo da budete deo našeg dana.",

  details: {
    script: "latin",

    dateISO: "2026-10-03T15:30:00+02:00",
    dateDisplay: "03.10.2026.",

    // Pozadina invitation card-a
    cardBackgroundImage:
      "/images/invitation-background.jpg",
    cardBackgroundPosition: "center",

    // Pozadina RSVP-a i countdown-a
    sectionBackgroundImage:
      "/images/invitation-background.jpg",
    sectionBackgroundPosition: "center",

    nameConnector: "heart",

    invitationKicker: "Pozivnica za venčanje",

    welcomeText:
      "Sa velikom radošću vas pozivamo da svojim prisustvom ulepšate početak našeg zajedničkog života.",

    events: [
   {
  time: "15:30",
  label: "Crkveno venčanje",
  location: "Crkva Svetog Vasilija Ostroškog, Niš",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Vasilija+Ostroskog+Bulevar+Medijana+Nis",
  icon: "church",
},
      {
        time: "17:00",
        label: "Okupljanje gostiju",
        location: "Restoran Švajcarija, Niš",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Restoran+Svajcarija+Nis",
        icon: "gathering",
      },
  
    ],

    locationTitle: "Čekamo vas",
    locationPrefix: "na adresi",

    venue: "Restoran Švajcarija",
    venueAddress: "Niš",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Restoran+Svajcarija+Nis",

    mapButtonText: "Pogledaj lokaciju",

    // Bez dress koda
    showDressCode: false,

    note:
      "Molimo vas da dolazak potvrdite najkasnije do 10. septembra 2026.",

    // RSVP
    rsvpKicker: "Potvrda dolaska",
    rsvpTitle: "Radujemo se vašem odgovoru",

    rsvpSubtitle:
      "Molimo vas da potvrdite dolazak najkasnije do 10. septembra.",

    rsvpButtonText: "Pošalji potvrdu",
    rsvpMaxGuests: 10,

    // Countdown
    countdownKicker: "Odbrojavamo zajedno",
    countdownTitle: "Do našeg dana je ostalo",

    countdownNote:
      "Jedva čekamo da ovaj poseban trenutak podelimo sa vama.",

    countdownFinishedTitle: "Naš dan je stigao",
    countdownFinishedNote: "Vidimo se na proslavi!",

    // Dodavanje u kalendar
    showCalendarButton: true,
    calendarButtonText: "Dodaj u kalendar",

    calendarHint:
      "Sačuvajte datum venčanja u svom telefonu.",

    theme: {
      backgroundColor: "#e9e2d8",

      mainText: "#5b514a",
      softText: "#786c64",
      mutedText: "#978a80",

      accent: "#c2a078",
      accentStrong: "#916842",
      onAccent: "#fffaf3",

      locationSoftText: "#916842",

      cardPaper: "rgba(255, 255, 255, 0.30)",
      cardBorder: "rgba(113, 91, 74, 0.22)",
      cardInnerBorder: "rgba(113, 91, 74, 0.15)",
      cardShadow: "rgba(55, 43, 35, 0.14)",

      cardPhotoOverlay: "rgba(245, 240, 233, 0.01)",
      cardPhotoOverlayBottom:
        "rgba(245, 237, 229, 0.30)",

      sectionOverlay: "rgba(255, 255, 255, 0.30)",
      cardBg: "rgba(255, 252, 247, 0.48)",
      inputBg: "rgba(255, 253, 249, 0.62)",

      rsvpButtonText: "#fffaf3",
    },
  },
},

{
  slug: "gordana-milos",
  type: "wedding",
  template: "italian-minimal",
  script: "cyrillic",

  brideName: "Гордана",
  groomName: "Милош",

  weddingDate: "17. октобар 2026.",
  weddingTime: "08:30",
  venue: "Свечана сала „Мимоза“",

  backgroundImage: "/images/gordana-milos-minimal.jpg",
  musicSrc: "/music/gordana-milos.mp3",

  details: {
    introOpenText: "Кликни да отвориш",

    welcomeText:
      "Са радошћу вас позивамо да будете уз нас док ступамо у свети завет брака и прослављамо нашу љубав",

    date: "17. ОКТ 2026.",
    dateISO: "2026-10-17T08:30:00+02:00",

    showCalendarButton: true,
    calendarButtonText: "Додај у календар",
note: "Молимо вас да свој долазак потврдите до 1. октобра 2026.",
    showDressCode: false,

    rsvpImage: "/images/gordana-milos-rsvp.jpg",

    rsvpPhotoTitle:
      "Тамо где љубав пронађе свој дом, почиње вечност.",

    rsvpPhotoText:
      "С поштовањем,\nпородице Станојевић и Петковић",

    events: [
      {
        label: "Скуп сватова",
        time: "08:30",
        icon: "gathering",
        location: "Породична кућа Петковић",
       
      },
      {
        label: "Црквено венчање",
        time: "13:00",
        icon: "church",
        location: "Манастир Грачаница",
        mapLink:
          "https://www.google.com/maps/place/%D0%BC%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80+%D0%B3%D1%80%D0%B0%D1%87%D0%B0%D0%BD%D0%B8%D1%86%D0%B0/data=!4m2!3m1!1s0x13549b89603b0297:0x63b853d64ac39927?sa=X&ved=1t:155783&ictx=111",
      },
      {
        label: "Пријем званица",
        time: "16:00",
        icon: "restaurant",
        location: "Свечана сала „Мимоза“",
        mapLink:
          "https://www.google.com/maps/place/Restoran+%22Mimoza%22/@42.5973076,21.1971238,725m/data=!3m2!1e3!4b1!4m9!3m8!1s0x13549b76b37a0dd1:0x9407665954c399f7!5m2!4m1!1i2!8m2!3d42.5973076!4d21.1996987!16s%2Fg%2F11q1lm46xr?entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D",
      },
    ],

    // Ovo pravi posebno dugme "Погледај локацију"
    // ispod plana venčanja
    mapLink:
      "https://www.google.com/maps/place/Restoran+%22Mimoza%22/@42.5973076,21.1971238,725m/data=!3m2!1e3!4b1!4m9!3m8!1s0x13549b76b37a0dd1:0x9407665954c399f7!5m2!4m1!1i2!8m2!3d42.5973076!4d21.1996987!16s%2Fg%2F11q1lm46xr?entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D",
  },
},

{
  slug: "ema-aleksa",
  type: "wedding",
  template: "silk-photo-script",
  script: "latin",

  brideName: "Ema",
  groomName: "Aleksa",

  // Silk intro
  backgroundImage: "/images/silk-intro.jpg",
  videoSrc: "/videos/ema-aleksa.mp4",

  // Muzika
 musicSrc: "/music/mina-dragan.mp3",

  weddingDate: "18. septembar 2026.",
  weddingTime: "16:00",
  venue: "Mesečev konak, Niš",

  introText:
    "Sa radošću vas pozivamo da budete deo našeg dana.",

  details: {
    script: "latin",

    dateISO: "2026-09-18T16:00:00+02:00",
    dateDisplay: "18.09.2026.",

    // Fotografija u pozadini invitation card-a
    cardBackgroundImage: "/images/invitation-background.jpg",
    cardBackgroundPosition: "center",

    // Fotografija u pozadini RSVP-a i countdown-a
    sectionBackgroundImage: "/images/invitation-background.jpg",
    sectionBackgroundPosition: "center",

    // Srce između imena
    nameConnector: "heart",

    invitationKicker: "Pozivnica za venčanje",

    welcomeText:
      "Sa velikom radošću vas pozivamo da svojim prisustvom ulepšate početak našeg zajedničkog života.",

    events: [
      {
        time: "16:00",
        label: "Crkveno venčanje",
        location: "Crkva Svetog Pantelejmona, Niš",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Pantelejmona+Nis",
        icon: "church",
      },
      {
        time: "17:30",
        label: "Građansko venčanje",
        location: "Oficirski dom, Niš",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Oficirski+dom+Nis",
        icon: "civil",
      },
      {
        time: "19:00",
        label: "Večera i proslava",
        location: "Restoran Mesečev konak, Niš",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Mesecev+konak+Nis",
        icon: "party",
      },
    ],

    // Donji blok sa glavnom lokacijom
    locationTitle: "Čekamo vas",
    locationPrefix: "na adresi",

    venue: "Restoran Mesečev konak",
    venueAddress: "Niš",

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Mesecev+konak+Nis",

    mapButtonText: "Pogledaj lokaciju",

    // Bez dress code-a
    showDressCode: false,

    note:
      "Molimo vas da dolazak potvrdite najkasnije do 1. septembra 2026.",

    // RSVP
    rsvpKicker: "Potvrda dolaska",
    rsvpTitle: "Radujemo se vašem odgovoru",

    rsvpSubtitle:
      "Molimo vas da potvrdite dolazak najkasnije do 1. septembra.",

    rsvpButtonText: "Pošalji potvrdu",
    rsvpMaxGuests: 10,

    // Postim / ne postim


    // Countdown
    countdownKicker: "Odbrojavamo zajedno",
    countdownTitle: "Do našeg dana je ostalo",

    countdownNote:
      "Jedva čekamo da ovaj poseban trenutak podelimo sa vama.",

    countdownFinishedTitle: "Naš dan je stigao",
    countdownFinishedNote: "Vidimo se na proslavi!",

    // Bez dugmeta za dodavanje u kalendar
    showCalendarButton: false,

    theme: {
      backgroundColor: "#e9e2d8",

      mainText: "#5b514a",
      softText: "#786c64",
      mutedText: "#978a80",

      accent: "#c2a078",
      accentStrong: "#916842",

      onAccent: "#fffaf3",

      locationSoftText: "#916842",

      cardPaper: "rgba(255, 255, 255, 0.30)",
      cardBorder: "rgba(113, 91, 74, 0.22)",
      cardInnerBorder: "rgba(113, 91, 74, 0.15)",
      cardShadow: "rgba(55, 43, 35, 0.14)",

      cardPhotoOverlay: "rgba(245, 240, 233, 0.01)",
      cardPhotoOverlayBottom: "rgba(245, 237, 229, 0.30)",

      sectionOverlay: "rgba(255, 255, 255, 0.30)",
      cardBg: "rgba(255, 252, 247, 0.48)",
      inputBg: "rgba(255, 253, 249, 0.62)",

      rsvpButtonText: "#fffaf3",
    },
  },
},

{
  slug: "kristina-vukasin",
  type: "wedding",
  template: "split-video",

  brideName: "Kristina",
  groomName: "Vukašin",

  videoSrc: "/videos/kristina-vukasin.mp4",
musicSrc: "/music/kristina-vukasin.mp3",
  weddingDate: "07 NOV 2026",
  weddingTime: "13:00",
  venue: "Vranje",

  introText: "Radujemo se da ovaj dan podelimo sa vama.",

  details: createDetails({
    backgroundImage: "/images/ANA-OGNJEN-split-1.jpg",

    welcomeText:
      "Biće nam veliko zadovoljstvo da svojim prisustvom ulepšate naš poseban dan.",

    date: "07 NOV 2026",
    dateISO: "2026-11-07T13:00:00+01:00",

    showCalendarButton: true,

    events: [
      {
        label: "Crkveno venčanje",
        time: "13:00",
        location: "Crkva Svete Trojice",
        mapLink:
          "https://maps.google.com/?q=Crkva+Svete+Trojice+Vranje",
        note: "Trenutak kada počinje naše zajedničko novo poglavlje.",
      },
      {
        label: "Prijem gostiju",
        time: "15:30",
        location: "Hotel Vojvoda Putnik, Vranje",
        mapLink:
          "https://maps.google.com/?q=Hotel+Vojvoda+Putnik+Vranje",
        note: "Radujemo se zajedničkom slavlju sa vama.",
      },
    ],

 theme: {
  mainText: "#F7F2F4",
  softText: "#E8E0E3",
  scriptText: "#FFF8FA",
  mutedText: "#CFC5CB",

accent: "#F5F3F4",
accentStrong: "#FFFFFF",
  buttonText: "#2A1F24",

  cardBg: "rgba(18, 15, 20, 0.46)",
  cardBorder: "rgba(255,255,255,0.14)",
  frameBorder: "rgba(255,255,255,0.16)",

 paperOverlayTop: "rgba(0, 0, 0, 0.72)",
paperOverlayBottom: "rgba(0, 0, 0, 0.42)",
vignetteColor: "rgba(0, 0, 0, 0.38)",

  flowLine: "#F6EEF1",
  dividerLine: "rgba(255,255,255,0.18)",
  nodeRing: "rgba(255,255,255,0.24)",

  backgroundColor: "#09070B",

  /* INTRO */
  introMainText: "#FFF8FA",
  introAccent: "#FFF8FA",
  introButtonBg: "rgba(255,255,255,0.08)",
  introButtonBorder: "rgba(255,255,255,0.42)",
  introButtonText: "#FFF8FA",
  introButtonHoverBg: "rgba(255,255,255,0.14)",

  /* RSVP */
  rsvpButtonBg: "#A84F59",
  rsvpButtonText: "#FFF9FA",
},

    showDressCode: false,

    venue: "Hotel Vojvoda Putnik, Vranje",

    mapLink:
      "https://maps.google.com/?q=Hotel+Vojvoda+Putnik+Vranje",

    note:
      "Molimo vas da svoj dolazak potvrdite do 25. oktobra 2026.",
  }),
},

{
  slug: "milica-milos",
  type: "wedding",
  template: "silk",
  script: "latin",

  brideName: "Milica",
  groomName: "Miloš",

  videoSrc: "/videos/milica-milos.mp4",
  musicSrc: "/music/milica-milos.mp3",

  fontMode: "light",

  weddingDate: "11 OKT 2026",
  weddingTime: "15:30",
  venue: "Restoran Triniti",

  backgroundImage: "/images/marija-petar-minimal.jpg",

  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",

    date: "11.10.2026.",
    dateISO: "2026-10-11T15:30:00+02:00",

    venue: "Restoran Triniti",

mapLink:
  "https://www.google.com/maps/search/?api=1&query=Restoran+Triniti",

    showCalendarButton: true,
    calendarDurationHours: 9,

    events: [
      {
          label: "Crkveno venčanje",
        time: "15:30",
        icon: "church",
        location: "Crkva Svete Petke",
        mapLink:
          "https://www.google.com/maps/place/%D0%A1%D1%80%D0%BF%D1%81%D0%BA%D0%B0+%D0%BF%D1%80%D0%B0%D0%B2%D0%BE%D1%81%D0%BB%D0%B0%D0%B2%D0%BD%D0%B0+%D1%86%D1%80%D0%BA%D0%B2%D0%B0+%D0%A1%D0%B2%D0%B5%D1%82%D0%B5+%D0%9F%D0%B5%D1%82%D0%BA%D0%B5/@43.3153621,21.8782388,717m/data=!3m2!1e3!4b1!4m6!3m5!1s0x4755b753dfd02833:0xcb64df33c744cf05!8m2!3d43.3153621!4d21.8782388!16s%2Fg%2F11fzb1rkxl?entry=ttu&g_ep=EgoyMDI2MDgzMC4wIKXMDSoASAFQAw%3D%3D",
      },
      {
        label: "Slikanje ispred restorana",
        time: "17:00",
        icon: "guests",
        location: "Restoran Triniti",
      },
      {
        label: "Građansko venčanje",
        time: "18:00",
        icon: "civil",
        location: "Restoran Triniti",
      },
    ],

    showDressCode: true,
    dressCodeTitle: "Dress code",
    dressCodeNote:
      "Svečano i elegantno, u stilu koji vam najviše prija.",
    dressCodePalette: [],

    note:
      "Molimo vas da svoj dolazak potvrdite do 25. septembra.",

    rsvpText:
      "Molimo vas da svoj dolazak potvrdite do 25. septembra.",

    rsvpDeadline: "25.09.2026.",
    rsvpDeadlineISO: "2026-09-25",
  }),
},

{
  slug: "lara-1",
  type: "birthday",
  template: "birthday-split",
  script: "latin",

  brideName: "Lara",

  backgroundImage: "/images/lara-1-bg.jpg",

  weddingDate: "04.10.2026.",
  weddingTime: "14:00",
 musicSrc: "/music/lara-1.mp3",
  venue: "Triniti Resort, Mala sala",

  details: {
    date: "04 OKT 2026",
    dateISO: "2026-10-04T14:00:00+02:00",

    venue: "Triniti Resort, Mala sala",

    sliderImages: [
      "/images/lara-1.jpg",
      "/images/lara-2.jpg",
      "/images/lara-3.jpg",
      "/images/lara-4.jpg",
      "/images/lara-5.jpg",
      "/images/lara-6.jpg",
      "/images/lara-7.jpg",
      
      "/images/lara-9.jpg",
      "/images/lara-10.jpg",
      "/images/lara-11.jpg",
      "/images/lara-12.jpg",
    ],

    welcomeText:
      "Radujemo se vašem dolasku!",

    note:
      "Molimo vas da svoje prisustvo potvrdite do 25.09.2026.",

    rsvpDeadline: "01.10.2026.",
    rsvpDeadlineISO: "2026-10-01",
calendarDurationHours: 6,
    showCalendarButton: true,
  },
},

{
  slug: "marija-filip",
  type: "wedding",
  template: "playing-card",

  brideName: "Marija",
  groomName: "Filip",
 musicSrc: "/music/marija-filip.mp3",
  weddingDate: "01 NOV 2026",
  weddingTime: "14:00",
  venue: "Restoran Imperija Gold",

  details: createDetails({
    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    date: "01 NOV 2026",
    dateISO: "2026-11-01T14:00:00+01:00",

    venue: "Restoran Imperija Gold",

    showCalendarButton: true,
    calendarDurationHours: 9,

    showDressCode: false,

    events: [
      {
        label: "Crkveno venčanje",
        time: "14:00",
        icon: "church",
        location: "Crkva Svete Petke",
        address: "Čukarička padina, Beograd",
        mapLink:
          "https://www.google.com/maps/place/%D0%A1%D1%80%D0%BF%D1%81%D0%BA%D0%B0+%D0%BF%D1%80%D0%B0%D0%B2%D0%BE%D1%81%D0%BB%D0%B0%D0%B2%D0%BD%D0%B0+%D1%86%D1%80%D0%BA%D0%B2%D0%B0+%D0%A1%D0%B2%D0%B5%D1%82%D0%B5+%D0%9F%D0%B5%D1%82%D0%BA%D0%B5+%D0%9F%D0%B0%D1%80%D0%B0%D1%81%D0%BA%D0%B5%D0%B2%D0%B5/@44.7754562,19.1873945,179077m/data=!3m1!1e3!4m10!1m2!2m1!1z0KHRgNC_0YHQutCwINC_0YDQsNCy0L7RgdC70LDQstC90LAg0YbRgNC60LLQsCDQodCy0LXRgtC1INCf0LXRgtC60LUg0J_QsNGA0LDRgdC60LXQstC1!3m6!1s0x475a6e332fb00e1b:0xc42d9b319133319e!8m2!3d44.7754562!4d20.4068769!15sClfQodGA0L_RgdC60LAg0L_RgNCw0LLQvtGB0LvQsNCy0L3QsCDRhtGA0LrQstCwINCh0LLQtdGC0LUg0J_QtdGC0LrQtSDQn9Cw0YDQsNGB0LrQtdCy0LWSAQ9vcnRob2RveF9jaHVyY2jgAQA!16s%2Fg%2F1hf4jq00d?entry=ttu&g_ep=EgoyMDI2MDkwMS4wIKXMDSoASAFQAw%3D%3Dhttps://www.google.com/maps/dir/44.7858469,20.4845733/%D0%A1%D1%80%D0%BF%D1%81%D0%BA%D0%B0+%D0%BF%D1%80%D0%B0%D0%B2%D0%BE%D1%81%D0%BB%D0%B0%D0%B2%D0%BD%D0%B0+%D1%86%D1%80%D0%BA%D0%B2%D0%B0+%D0%A1%D0%B2%D0%B5%D1%82%D0%B5+%D0%9F%D0%B5%D1%82%D0%BA%D0%B5+%D0%9F%D0%B0%D1%80%D0%B0%D1%81%D0%BA%D0%B5%D0%B2%D0%B5,+%D0%9E%D0%B1%D0%B0%D0%BB%D1%81%D0%BA%D0%B8%D1%85+%D1%80%D0%B0%D0%B4%D0%BD%D0%B8%D0%BA%D0%B0,+%D0%91%D0%B5%D0%BE%D0%B3%D1%80%D0%B0%D0%B4/@44.7871848,20.3631801,22380m/data=!3m2!1e3!4b1!4m10!4m9!1m1!4e1!1m5!1m1!1s0x475a6e332fb00e1b:0xc42d9b319133319e!2m2!1d20.406671!2d44.7755281!3e0?entry=ttu&g_ep=EgoyMDI2MDkwMS4wIKXMDSoASAFQAw%3D%3D",
        buttonText: "Pogledaj lokaciju",
      },
      {
        label: "Okupljanje gostiju",
        time: "16:00",
        icon: "restaurant",
        location: "Restoran Imperija Gold",
        mapLink:
          "https://www.google.com/maps?sca_esv=daafaa10f68735e4&output=search&q=%D0%A1%D0%B2%D0%B5%D1%87%D0%B0%D0%BD%D0%B0+%D1%81%D0%B0%D0%BB%D0%B0+%27%27Imperia+Gold%27%27,+7.+Oktobar+11564,+%D0%A1%D1%82%D0%B5%D0%BF%D0%BE%D1%98%D0%B5%D0%B2%D0%B0%D1%86&source=lnms&fbs=ABfTbFVyMZGZf1hfvX9uKjN_-G8c4u0nXx4bEIpwm1lnNH832cK-OlyrFp0q_lDSVqWSWpCnpnP4ky6xnUEVIDkxkfIzvBBPF3WcYHirTQE36eDhJaNoQFztMiPnvohT2C-VOslYu8RVo8o_SEeraufUFtlIg-97dRUc1e5qy13niWZdPll3TJ_CB8wclyYGmzmJdKX1_bSqpT70KLCFcFYVTp9Nlb-ZXg&entry=mc&ved=1t:200715&ictx=111",
        buttonText: "Pogledaj lokaciju",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Restoran Imperija Gold",
        mapLink:
          "https://www.google.com/maps?sca_esv=daafaa10f68735e4&output=search&q=%D0%A1%D0%B2%D0%B5%D1%87%D0%B0%D0%BD%D0%B0+%D1%81%D0%B0%D0%BB%D0%B0+%27%27Imperia+Gold%27%27,+7.+Oktobar+11564,+%D0%A1%D1%82%D0%B5%D0%BF%D0%BE%D1%98%D0%B5%D0%B2%D0%B0%D1%86&source=lnms&fbs=ABfTbFVyMZGZf1hfvX9uKjN_-G8c4u0nXx4bEIpwm1lnNH832cK-OlyrFp0q_lDSVqWSWpCnpnP4ky6xnUEVIDkxkfIzvBBPF3WcYHirTQE36eDhJaNoQFztMiPnvohT2C-VOslYu8RVo8o_SEeraufUFtlIg-97dRUc1e5qy13niWZdPll3TJ_CB8wclyYGmzmJdKX1_bSqpT70KLCFcFYVTp9Nlb-ZXg&entry=mc&ved=1t:200715&ictx=111",
        buttonText: "Pogledaj lokaciju",
      },
    ],

    mapLink:
      "https://maps.app.goo.gl/MUvFA3ZsKRMbYD1p7?g_st=ac",

    note:
      "Molimo vas da svoj dolazak potvrdite do 15. oktobra.",

    rsvpDeadline: "15.10.2026.",
    rsvpDeadlineISO: "2026-10-15",
  }),
},

{
  slug: "teodora-petar",
  type: "wedding",
  template: "minimal",

  brideName: "Teodora",
  groomName: "Petar",

  weddingDate: "04 OKT 2026",
  weddingTime: "16:00",
  venue: "Hotel Šumadija, Gornji Milanovac",
 musicSrc: "/music/teodora-petar.mp3",
  backgroundImage: "/images/milica-ognjen-minimal.jpg",

  introText:
    "Pozivamo vas da zajedno sa nama proslavite ljubav, radost i početak novog poglavlja.",

  details: createDetails({
    welcomeText:
      "Biće nam izuzetno drago da svojim prisustvom ulepšate naš poseban dan.",

    date: "04 OKT 2026",
    dateISO: "2026-10-04T16:00:00+02:00",

    events: [
      
      {
        label: "Skup svatova",
        time: "16:00",
        icon: "gathering",
        location: "Hotel Šumadija, Gornji Milanovac",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hotel+Sumadija+Gornji+Milanovac",
      },
      {
        label: "Građansko venčanje",
        time: "17:00",
        icon: "civil",
        location: "Hotel Šumadija, Gornji Milanovac",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hotel+Sumadija+Gornji+Milanovac",
      },
    ],
      showCalendarButton: true,

    showDressCode: false,

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Hotel+Sumadija+Gornji+Milanovac",

    note:
      "Molimo vas da svoj dolazak potvrdite do 20. septembra.",
  }),
},

{
  slug: "relja",
  type: "birthday",
  template: "birthday-split",
  script: "latin",

  brideName: "Relja",

  // Privremeno isto kao Lara
  backgroundImage: "/images/relja-bg.png",
  musicSrc: "/music/relja.mp3",

  weddingDate: "04.10.2026.",
  weddingTime: "15:00",
  venue: "Hotel Vojvoda Putnik, Mala sala",

  details: {
    date: "04 OKT 2026",
    dateISO: "2026-10-04T15:00:00+02:00",

    venue: "Hotel Vojvoda Putnik, Mala sala",

    sliderImages: [
      "/images/relja-1.jpg",
      "/images/relja-2.jpg",
      "/images/relja-3.jpg",
      "/images/relja-4.jpg",
      "/images/relja-5.jpg",
      "/images/relja-6.jpg",
      "/images/relja-7.jpg",
      "/images/relja-8.jpg",
    ],

    welcomeText: "Radujemo se vašem dolasku!",

    note: "Molimo vas da svoje prisustvo potvrdite do 27.09.2026.",

    rsvpDeadline: "27.09.2026.",
    rsvpDeadlineISO: "2026-09-27",

    showCalendarButton: true,
  },
},

{
  slug: "hana-1",
  type: "birthday",
  template: "birthday-split",
  script: "latin",

  brideName: "Hana",

  // Prva Hanina slika kao glavna pozadina
  backgroundImage: "/images/hana-1-bg.jpg",
musicSrc: "/music/hana-1.mp3",
  // Koristi Evin video
  videoSrc: "/videos/eva-1.mp4",

  weddingDate: "18.10.2026.",
  weddingTime: "14:30",
  venue: "Sala Belwood, Ada Ciganlija",

  details: {
    date: "18 OKT 2026",
    dateISO: "2026-10-18T14:30:00+02:00",

    venue: "Sala Belwood, Ada Ciganlija",

    events: [
      {
        label: "Krštenje",
        time: "14:30",
        icon: "church",
        location: "Crkva Svetog Save",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Save+Beograd",
      },
      {
        label: "Proslava",
        time: "16:00",
        icon: "cake",
        location: "Sala Belwood, Ada Ciganlija",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Belwood+Ada+Ciganlija",
      },
    ],

    sliderImages: [
      "/images/hana-1-1.jpg",
      "/images/hana-1-3.jpg",
       "/images/hana-1-2.jpg",
      "/images/hana-1-4.jpg",
      "/images/hana-1-5.jpg",
      "/images/hana-1-6.jpg",
    ],

    welcomeText: "Radujemo se vašem dolasku!",

    note:
      "Molimo vas da svoje prisustvo potvrdite do 10.10.2026.",

    rsvpDeadline: "10.10.2026.",
    rsvpDeadlineISO: "2026-10-10",

    calendarDurationHours: 6,
    showCalendarButton: true,
  },
},

{
  slug: "bojana-vasilije",
  type: "wedding",
  template: "envelope-flap",
  script: "cyrillic",

  brideName: "Бојана",
  groomName: "Василије",

  weddingDate: "19.09.2027.",
  weddingTime: "17:00",
  venue: "Ресторан Акација",

  image: "/images/invitations/bojana-vasilije.jpg",
  musicSrc: "/music/bojana-vasilije.mp3",

  details: createDetails({
    cardBackground: "#f3f2f2",

    welcomeText:
      "Са великом радошћу вас позивамо да будете део нашег посебног дана.",

    date: "19.09.2027.",

    // Почетак целог венчања — црква у 15:00
    dateISO: "2027-09-19T15:00:00+02:00",

    venue: "Ресторан Акација",

    // 15:00 → 01:00 наредног дана
    calendarDurationHours: 10,
    showCalendarButton: true,

    events: [
      {
        label: "Црквено венчање",
        time: "15:00",
        icon: "church",
        location:
          "Црква Светог Александра Невског, Дорћол",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Aleksandra+Nevskog+Dorcol+Beograd",
      },
      {
        label: "Грађанско венчање и прослава",
        time: "17:00",
        icon: "civil",
        location: "Ресторан Акација",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Restoran+Akacija+Beograd",
      },
    ],

    showDressCode: true,

    dressCodeTitle:
      "Формално · свечана комбинација - кравата по жељи",

    dressCodeNote:
      "Било би нам драго да овај посебан дан улепшате елегантним и свечаним издањем.",

    // Користи се за Додај у календар
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Restoran+Akacija+Beograd",

    note:
      "Молимо вас да свој долазак потврдите до 15. јула 2027.",

    /* LANGUAGE */
    showLanguageSwitcher: true,
    defaultLanguage: "sr",

    languages: ["sr", "en"],

    languageLabels: {
      sr: "SR",
      en: "EN",
    },

    translations: {
      en: {
        script: "latin",

        brideName: "Bojana",
        groomName: "Vasilije",

        weddingDate:
          "19 September 2027",

        weddingTime: "5:00 PM",

        venue:
          "Akacija Restaurant",

        details: {
          welcomeText:
            "With great joy, we invite you to be a part of our special day.",

          date:
            "19 September 2027",

          venue:
            "Akacija Restaurant",

          events: [
            {
              label:
                "Church ceremony",

              time: "3:00 PM",

              icon: "church",

              location:
                "Church of Saint Alexander Nevsky, Dorćol",

              mapLink:
                "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Aleksandra+Nevskog+Dorcol+Beograd",
            },
            {
              label:
                "Civil ceremony and reception",

              time: "5:00 PM",

              icon: "civil",

              location:
                "Akacija Restaurant",

              mapLink:
                "https://www.google.com/maps/search/?api=1&query=Restoran+Akacija+Beograd",
            },
          ],

          showDressCode: true,

          dressCodeTitle:
            "Formal · Black-Tie Optional",

          dressCodeNote:
            "We would love you to join us in elegant, formal attire for this special day.",

          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Restoran+Akacija+Beograd",

          note:
            "Please confirm your attendance by 15 July 2027.",
        },
      },
    },
  }),
},


{
  slug: "ana-nemanja",
  type: "wedding",
  template: "envelope-flap-minimal",

  brideName: "Ana",
  groomName: "Nemanja",

  weddingDate: "21.11.2026.",
  weddingTime: "17:00",
  venue: "Hotel Vojvodina, Zrenjanin",

  musicSrc: "/music/mina-dragan.mp3",
  backgroundImage: "/images/ana-nemanja-minimal.jpg",

  details: createDetails({
    backgroundImage: "/images/ana-nemanja-minimal.jpg",

    welcomeText:
      "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana.",

    date: "21.11.2026.",
    dateISO: "2026-11-21T17:00:00+01:00",

    venue: "Hotel Vojvodina, Zrenjanin",

    showCalendarButton: false,
    showDressCode: false,

    events: [
      {
        label: "Skup gostiju",
        time: "16:00",
        icon: "gathering",
        location: "Hotel Vojvodina, Zrenjanin",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hotel+Vojvodina+Trg+Slobode+3-5+Zrenjanin",
      },
      {
        label: "Venčanje",
        time: "17:00",
        icon: "civil",
        location: "Hotel Vojvodina, Zrenjanin",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Hotel+Vojvodina+Trg+Slobode+3-5+Zrenjanin",
      },
    ],

    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Hotel+Vojvodina+Trg+Slobode+3-5+Zrenjanin",

    note:
      "Molimo vas da svoj dolazak potvrdite do 01.11.2026.",

    rsvpText:
      "Molimo vas da svoj dolazak potvrdite do 01.11.2026.",
  }),
},

{
  slug: "save-katarina-nikola",
  type: "save-the-date",
  template: "save-the-date-petals",
  script: "cyrillic",

  brideName: "Катарина",
  groomName: "Никола",
  weddingDate: "15.05.2027.",
  venue: "Београд",
   musicSrc: "/music/mina-dragan.mp3",

  details: {
    ...createDetails({
      date: "15.05.2027.",
      dateISO: "2027-05-15",
      venue: "Београд",
    }),

    saveTheDate: {
      script: "cyrillic",
      petalImageSrc: "/images/save-the-date/white-rose-petals.webp",
      heartImageSrc: "/images/save-the-date/mint-glass-heart.webp",
      revealThreshold: 0.46,
      heartRevealOpacity: 0.33,
      heartSaturation: 0.72,
      heartBrightness: 1.08,
      heartContrast: 1.01,
      accentColor: "#b79a72",

      backgroundImage: "/images/save-the-date/ana-nikola-bg-1.jpg",
      backgroundPosition: "center center",
      backgroundOverlay: 0.3,
      pageBackground: "#f8f6f1",

      showCountdown: true,
      showCalendarButton: true,
      dateISO: "2027-05-15",
      calendarTitle: "Сачувајте датум - Катарина & Никола",
      calendarDescription: "Сачувајте датум за наш посебан дан.",
    },
  },
},




{
  slug: "save-andjela-andrija-2",

  type: "save-the-date",
  template: "save-the-date-envelope-video",
  script: "latin",

  musicSrc: "/music/andjela-andrija.mp3",

  brideName: "Andjela",
  groomName: "Andrija",

  weddingDate: "12.09.2027.",
  venue: "Hotel Izvor, Aranđelovac",

  details: {
    ...createDetails({
   date: "12.09.2027.",
dateISO: "2027-09-17",
      venue: "Hotel Izvor, Aranđelovac",
    }),

    saveTheDate: {
      /* ===============================
         KOVERTA
      ================================ */

      envelopeTopImage:
        "/images/save-the-date/envelope/ana-nikola-video-top.png",

      envelopeBottomImage:
        "/images/save-the-date/envelope/ana-nikola-video-bottom.png",

      /* ===============================
         SLIKA POSLE OTVARANJA PISMA
         SAMO ZA OVAJ SLUG
      ================================ */

      imageSrc:
        "/images/save-the-date/andjela-andrija-2.jpg",

      imagePosition:
        "center center",

      imageDurationMs: 3600,

      /* ===============================
         POSLE SLIKE — INICIJALI
      ================================ */

      monogram: "AA",

      monogramDurationMs: 2300,

      monogramColor:
        "#ffffff",

      monogramBackground:
        "rgba(11, 10, 9, 0.78)",

      /* ===============================
         FINALNI SAVE THE DATE
      ================================ */

      cardArtImage:
        "/images/save-the-date/andjela-andrija.png",

      pageBackground:
        "#000000",

      paperColor:
        "#fbf6ef",

      inkColor:
        "#6d5b4e",

      mutedColor:
        "#8c7462",

      accentColor:
        "#b79a72",

      /* ===============================
         COUNTDOWN
      ================================ */

      showCountdown: true,

      countdownTitle:
        "Do našeg dana",

      /* ===============================
         KALENDAR
      ================================ */

      showCalendarButton: true,

     dateISO:
  "2027-09-12",

      calendarTitle:
        "Sačuvajte datum - Andjela & Andrija",

      calendarDescription:
        "Sačuvajte datum za naš poseban dan.",

      /* ===============================
         TEKST
      ================================ */

      eyebrow:
        "ZAJEDNO SA SVOJIM PORODICAMA",

      message:
        "MOLIMO VAS DA SAČUVATE DATUM NAŠEG VENČANJA",

      signature:
        "Svečana pozivnica uskoro stiže",

      connector:
        "I",

      /* ===============================
         INTRO
      ================================ */

      envelopeHint:
        "Dodirnite da otvorite pismo",
    },
  },
},



{
  slug: "andjela-andrija-5",

  type: "wedding",
  template: "envelope-flap-video-minimal",
  script: "latin",

  brideName: "Andjela",
  groomName: "Andrija",

weddingDate: "12.09.2027.",
  weddingTime: "",

  musicSrc: "/music/andjela-andrija.mp3",
uploadCoverImage: "/images/upload/birthday-glass-upload.jpg",
  venue: "Hotel Izvor, Aranđelovac",

  /* =========================
     VIDEO POSLE OTVARANJA KOVERTE
  ========================== */

  videoSrc:
    "/videos/andjela-andrija-1.mp4",

  /* =========================
     POZADINA MINIMAL POZIVNICE
  ========================== */

  backgroundImage:
    "/images/anđela-jovan-minimal.jpg",

  details: {
    ...createDetails({
      /* =========================
         POZADINA
      ========================== */

      backgroundImage:
        "/images/anđela-jovan-minimal.jpg",

      /* =========================
         JEZICI
      ========================== */

      defaultLanguage: "sr",

      showLanguageSwitcher: true,

      languages: [
        "sr",
        "de",
      ],

      languageLabels: {
        sr: "SR",
        de: "DE",
      },

      /* =========================
         UVOD
      ========================== */

      welcomeText:
        "Sa velikom radošću vas pozivamo da budete deo našeg posebnog dana i zajedno sa nama proslavite početak našeg novog poglavlja.",

      /* =========================
         DATUM
      ========================== */

    date: "12.09.2027.",

dateISO:
  "2027-09-12",

      /* =========================
         LOKACIJA
      ========================== */

      venue:
        "Hotel Izvor, Aranđelovac",

      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",

      /* =========================
         RASPORED
      ========================== */

      events: [
        { time: "Oko 12:00", label: "Okupljanje kod mlade", icon: "gathering", note: "Adresu okupljanja javićemo naknadno." },
        { time: "12:30", label: "Polazak ka crkvi", icon: "guests" },
        { time: "13:00", label: "Crkveno venčanje", icon: "church", note: "U Hramu Svetih apostola Petra i Pavla. Termin čeka potvrdu." },
        { time: "13:30–14:00", label: "Zajedničko fotografisanje", icon: "guests", note: "Ispred crkve." },
        { time: "14:30–15:30", label: "Piće dobrodošlice", icon: "restaurant", note: "Vidimo se u Hotelu Izvor." },
        { time: "16:00", label: "Predjelo uz muziku", icon: "dinner", note: "Zauzimamo mesta za stolovima na otvorenom." },
        { time: "16:30", label: "Dolazak mladenaca i prvi ples", icon: "rings" },
        { time: "17:00", label: "Građansko venčanje", icon: "civil", note: "Posle ceremonije sledi bacanje bidermajera. Termin ceremonije čeka potvrdu." },
        { time: "17:15", label: "Svečana večera", icon: "dinner", note: "Služi se glavno jelo." },
        { time: "18:00", label: "Vreme je za ples", icon: "party" },
        { time: "21:00", label: "Svadbena torta", icon: "cake" },
        { time: "Oko 23:00", label: "Planirani završetak proslave", icon: "party" },
      ],

      /* =========================
         DRESS CODE
      ========================== */

      showDressCode: true,

      dressCodeTitle:
        "Letnja elegancija",

      dressCodeNote:
        "Svečano, elegantno i lagano — u duhu jedne letnje večeri.",

      dressCodeWomen:
        "Elegantne midi ili maxi haljine, lagani materijali i nežni, sofisticirani detalji.",

      dressCodeMen:
        "Smoking ili elegantno odelo od laganijih materijala, uz svečan i opušten letnji izgled.",

      dressCodeWomenPalette: [
        "#eadfd5",
        "#d6b9ad",
        "#c9c4ac",
        "#b7c1b3",
      ],

      dressCodeMenPalette: [
        "#1e1e1d",
        "#45423e",
        "#8b8178",
        "#d6cec5",
      ],

      /* =========================
         RSVP
      ========================== */

      note:
        "Molimo vas da svoj dolazak potvrdite do 31.05.2027.",

      rsvpText:
        "Molimo vas da svoj dolazak potvrdite do 31.05.2027.",

      /* =========================
         KALENDAR
      ========================== */

      showCalendarButton: true,

      calendarDurationHours: 9,

      /* =========================
         PREVODI
         VAŽNO:
         translated content ide u details
         zbog getLocalizedInvitation()
      ========================== */

      translations: {
        de: {
          details: {
            /* =====================
               UVOD
            ====================== */

            welcomeText:
              "Mit großer Freude laden wir euch ein, Teil unseres besonderen Tages zu sein und gemeinsam mit uns den Beginn unseres neuen Lebenskapitels zu feiern.",

            /* =====================
               DATUM
            ====================== */

           date:
  "12.09.2027.",

            /* =====================
               RASPORED
            ====================== */

            events: [
              { time: "Ca. 12:00", label: "Treffen bei der Braut", icon: "gathering", note: "Die Adresse geben wir noch bekannt." },
              { time: "12:30", label: "Abfahrt zur Kirche", icon: "guests" },
              { time: "13:00", label: "Kirchliche Trauung", icon: "church", note: "In der Kirche der Heiligen Apostel Petrus und Paulus. Die Uhrzeit wird noch bestätigt." },
              { time: "13:30–14:00", label: "Gemeinsame Fotos", icon: "guests", note: "Vor der Kirche." },
              { time: "14:30–15:30", label: "Sektempfang", icon: "restaurant", note: "Wir treffen uns im Hotel Izvor." },
              { time: "16:00", label: "Vorspeise mit Musik", icon: "dinner", note: "Wir nehmen an den Tischen im Freien Platz." },
              { time: "16:30", label: "Einzug des Brautpaars und erster Tanz", icon: "rings" },
              { time: "17:00", label: "Standesamtliche Trauung", icon: "civil", note: "Anschließend wird der Brautstrauß geworfen. Die Uhrzeit der Trauung wird noch bestätigt." },
              { time: "17:15", label: "Festessen", icon: "dinner", note: "Der Hauptgang wird serviert." },
              { time: "18:00", label: "Die Tanzfläche öffnet", icon: "party" },
              { time: "21:00", label: "Hochzeitstorte", icon: "cake" },
              { time: "Ca. 23:00", label: "Voraussichtliches Ende der Feier", icon: "party" },
            ],

            weddingVenues: {
              church: { name: "Kirche der Heiligen Apostel Petrus und Paulus" },
            },

            /* =====================
               DRESS CODE
            ====================== */

            dressCodeTitle:
              "Sommerliche Eleganz",

            dressCodeNote:
              "Festlich, elegant und leicht – passend zu einem Sommerabend.",

            dressCodeWomen:
              "Elegante Midi- oder Maxikleider, leichte Stoffe und dezente, stilvolle Details.",

            dressCodeMen:
              "Smoking oder eleganter Anzug aus leichten Stoffen – festlich und zugleich sommerlich.",

            /* =====================
               RSVP
            ====================== */

            note:
              "Bitte gebt uns bis zum 31.05.2027 Bescheid, ob ihr dabei sein könnt.",

            rsvpText:
              "Bitte gebt uns bis zum 31.05.2027 Bescheid, ob ihr dabei sein könnt.",

            /* =====================
               PUTOVANJE I SMEŠTAJ
            ====================== */

            foreignGuests: {
              enabled: true,

              eyebrow:
                "FÜR UNSERE GÄSTE AUS DEM AUSLAND",

              title:
                "Anreise & Unterkunft",

              intro:
                "Damit eure Reise zu unserem besonderen Tag so angenehm wie möglich wird, haben wir einige hilfreiche Informationen für euch zusammengestellt.",

              arrival: {
                eyebrow:
                  "ANREISE",

                title:
                  "Anreise nach Serbien",

                text:
                  "Für internationale Gäste ist die Anreise über den Flughafen Belgrad Nikola Tesla (BEG) besonders praktisch. Von dort geht es weiter nach Aranđelovac, wo unsere Hochzeitsfeier stattfindet.",

                buttonText:
                  "Route anzeigen",

                mapLink:
                  "https://www.google.com/maps/dir/?api=1&origin=Belgrade+Nikola+Tesla+Airport&destination=Hotel+Izvor+Arandjelovac",
              },

              accommodation: {
                eyebrow:
                  "UNTERKUNFT",

                title:
                  "Übernachtungsmöglichkeiten",

                text:
                  "Für eure Übernachtung stehen verschiedene Unterkünfte in Aranđelovac zur Verfügung.",

                hotels: [
                  {
                    name:
                      "Hotel Izvor",

                    note:
                      "Hier findet auch unsere Hochzeitsfeier statt.",

                    mapLink:
                      "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
                  },

                  {
                    name:
                      "Vila Mila",

                    note:
                      "Eine Unterkunft in unmittelbarer Nähe des Hotels Izvor.",

                    mapLink:
                      "https://www.google.com/maps/search/?api=1&query=Vila+Mila+Arandjelovac",
                  },

                  {
                    name:
                      "Pansion Major",

                    note:
                      "Eine weitere Unterkunftsmöglichkeit in der Nähe.",

                    mapLink:
                      "https://www.google.com/maps/search/?api=1&query=Pansion+Major+Arandjelovac",
                  },
                ],

                footer:
                  "Bitte prüft Verfügbarkeit und Buchung direkt bei der jeweiligen Unterkunft.",
              },
            },
          },
        },
      },
    }),

    plannerContact: {
      name: "Sofija Muljus",
      phone: "+381 66 213233",
    },

    weddingVenues: {
      church: {
        name: "Hram Svetih apostola Petra i Pavla",
        address: "Aranđelovac",
        mapLink: "https://www.google.com/maps/place/Orthodox+Church+of+the+Holy+Apostles+Peter+%26+Paul/@44.3131492,20.559008,705m/data=!3m2!1e3!4b1!4m6!3m5!1s0x47574d38498d40af:0xcf3fb18cc9eb93a2!8m2!3d44.3131492!4d20.5615829!16s%2Fg%2F11c5qpw3fh?hl=de-ch&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
        image: "/images/andjela-andrija-5/crkva.webp",
      },
      reception: {
        name: "Hotel Izvor",
        address: "Mišarska 2b, Aranđelovac",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor%2C+Mi%C5%A1arska+2b%2C+Aran%C4%91elovac",
        image: "/images/andjela-andrija-5/hotel-izvor.webp",
      },
    },

    /* =========================
       PUTOVANJE I SMEŠTAJ
       SRPSKI
    ========================== */

    foreignGuests: {
      enabled: true,

      eyebrow:
        "ZA GOSTE KOJI DOLAZE IZ INOSTRANSTVA",

      title:
        "Putovanje i smeštaj",

      intro:
        "Kako bi vam dolazak na naš poseban dan bio što jednostavniji, izdvojili smo nekoliko korisnih informacija o putovanju i smeštaju.",

      arrival: {
        eyebrow:
          "DOLAZAK",

        title:
          "Dolazak u Srbiju",

        text:
          "Za goste koji dolaze iz inostranstva praktičan izbor je dolazak preko Aerodroma Nikola Tesla Beograd (BEG). Od aerodroma se putovanje nastavlja do Aranđelovca, gde će biti održano naše svadbeno slavlje.",

        buttonText:
          "Prikaži rutu",

        mapLink:
          "https://www.google.com/maps/dir/?api=1&origin=Belgrade+Nikola+Tesla+Airport&destination=Hotel+Izvor+Arandjelovac",
      },

      accommodation: {
        eyebrow:
          "SMEŠTAJ",

        title:
          "Gde možete odsesti",

        text:
          "Za boravak u Aranđelovcu izdvojili smo nekoliko opcija u blizini mesta proslave.",

        hotels: [
          {
            name:
              "Hotel Izvor",

            note:
              "Ovde će biti održano i naše svadbeno slavlje.",

            mapLink:
              "https://www.google.com/maps/search/?api=1&query=Hotel+Izvor+Arandjelovac",
          },

          {
            name:
              "Vila Mila",

            note:
              "Smeštaj u neposrednoj blizini Hotela Izvor.",

            mapLink:
              "https://www.google.com/maps/search/?api=1&query=Vila+Mila+Arandjelovac",
          },

          {
            name:
              "Pansion Major",

            note:
              "Još jedna opcija za smeštaj u blizini.",

            mapLink:
              "https://www.google.com/maps/search/?api=1&query=Pansion+Major+Arandjelovac",
          },
        ],

        footer:
          "Molimo vas da dostupnost i rezervaciju smeštaja proverite direktno sa izabranim objektom.",
      },
    },

    /* =========================
       KOVERTA
    ========================== */

    envelopeFlap: {
      hingePercent: 0,
    },

    /* =========================
       KOVERTA → VIDEO → INICIJALI
       → MINIMAL POZIVNICA
    ========================== */

    envelopeVideoFlow: {
      videoMuted: true,

      videoFit: "cover",

      videoPosition:
        "center center",

      videoFadeBeforeEnd: 0.8,

      initialsDuration: 2200,

      initialsBackground:
        "#f4f0e9",

      initialsColor:
        "#514943",

      ampersandColor:
        "#8b7768",

      brideInitial:
        "A",

      groomInitial:
        "A",
    },
  },
},




{
  slug: "jovana-oliver",
  type: "wedding",
  template: "split-video",
  script: "latin",

  brideName: "Jovana",
  groomName: "Oliver",

  // VIDEO I MUZIKA
  videoSrc: "/videos/ana-ognjen-2.mp4",
  musicSrc: "/music/jovana-oliver.mp3",

  weddingDate: "05 JUN 2027",
  weddingTime: "16:00",
  venue: "Kotor i Budva",

  introText:
    "Radujemo se što ćemo naš poseban dan podijeliti sa vama.",

  details: {
    ...createDetails({
      backgroundImage: "/images/ANA-OGNJEN-split-2.jpg",

      welcomeText:
        "Sa velikom radošću vas pozivamo da budete dio našeg posebnog dana i zajedno sa nama proslavite početak našeg novog poglavlja.",

      date: "05 JUN 2027",
      dateISO: "2027-06-05T16:00:00+02:00",

      showCalendarButton: true,

      // =========================
      // RASPORED DOGAĐAJA — SR
      // =========================

      events: [
        {
          label: "Crkveno vjenčanje",
          time: "16:00",
          location: "Crkva Svetog Nikole, Kotor",

          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Nikole+Kotor",

         note:
  "Budite uz nas dok jedno drugom obećavamo ljubav i vjernost za cijeli život.",
        },
        {
          label: "Piće dobrodošlice i večera",
          time: "18:00",
          location: "Carević Resort, Budva",

          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Carevic+Resort+Budva",

          note:
            "Nakon crkvenog vjenčanja dočekaćemo vas uz piće dobrodošlice, nakon čega slijedi svečana večera.",
        },
        {
          label: "Slavlje",
          time: "20:30 – 01:00",
          location: "Carević Resort, Budva",

          mapLink:
            "https://www.google.com/maps/search/?api=1&query=Carevic+Resort+Budva",

          note:
            "Veče nastavljamo uz muziku, ples i nezaboravne zajedničke trenutke.",
        },
      ],

      // =========================
      // BOJE
      // =========================

      theme: {
        mainText: "#FFFDF7",
        softText: "#F7F2E8",
        scriptText: "#FFFDF7",
        mutedText: "#EEE7D8",

        accent: "#F4E8C8",
        accentStrong: "#E2D0A2",
        buttonText: "#2F352A",

        cardBg: "rgba(32, 38, 29, 0.42)",
        cardBorder: "rgba(255,255,255,0.16)",
        frameBorder: "rgba(244,232,200,0.32)",

        paperOverlayTop: "rgba(25, 31, 24, 0.58)",
        paperOverlayBottom: "rgba(25, 31, 24, 0.32)",
        vignetteColor: "rgba(20, 25, 19, 0.34)",

        flowLine: "#FFF8E8",
        dividerLine: "rgba(255,248,232,0.42)",
        nodeRing: "rgba(255,248,232,0.30)",

        backgroundColor: "#343A2E",

        // INTRO
        introMainText: "#FFFDF7",
        introAccent: "#F4E8C8",
        introButtonBg: "rgba(35, 42, 31, 0.42)",
        introButtonBorder: "rgba(255,248,232,0.55)",
        introButtonText: "#FFFDF7",
        introButtonHoverBg: "rgba(35, 42, 31, 0.58)",

        // RSVP
        rsvpButtonBg: "#596047",
        rsvpButtonText: "#FFFDF7",
      },

      // =========================
      // LOKACIJE
      // =========================

      showDressCode: false,

      venue: "Crkva Svetog Nikole, Kotor",

      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Nikole+Kotor",

      // =========================
      // IZBOR JEZIKA SR / DE
      // =========================

      showLanguageSwitcher: true,
      defaultLanguage: "sr",

      languages: ["sr", "de"],

      languageLabels: {
        sr: "SR",
        de: "DE",
      },

      // =========================
      // NEMAČKI PREVOD
      // =========================

      translations: {
        de: {
          weddingDate: "05 JUNI 2027",
          venue: "Kotor und Budva",

          introText:
            "Wir freuen uns darauf, diesen besonderen Tag mit euch zu teilen.",

          details: {
            welcomeText:
              "Mit grosser Freude laden wir euch ein, unseren besonderen Tag mit uns zu feiern und den Beginn unseres gemeinsamen Lebensweges zu begleiten.",

            date: "05 JUNI 2027",

            venue: "Kirche des Heiligen Nikolaus, Kotor",

            // =========================
            // RASPORED DOGAĐAJA — DE
            // =========================

            events: [
              {
                label: "Kirchliche Trauung",
                time: "16:00",

                location:
                  "Kirche des Heiligen Nikolaus, Kotor",

                mapLink:
                  "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Nikole+Kotor",

                note:
  "Seid dabei, wenn wir einander Liebe und Treue fürs Leben versprechen.",
              },
              {
                label: "Empfang und Abendessen",
                time: "18:00",

                location: "Carević Resort, Budva",

                mapLink:
                  "https://www.google.com/maps/search/?api=1&query=Carevic+Resort+Budva",

                note:
                  "Nach der kirchlichen Trauung heissen wir euch herzlich zu einem Empfang willkommen. Anschliessend geniessen wir gemeinsam das festliche Abendessen.",
              },
              {
                label: "Hochzeitsfeier",
                time: "20:30 – 01:00",

                location: "Carević Resort, Budva",

                mapLink:
                  "https://www.google.com/maps/search/?api=1&query=Carevic+Resort+Budva",

                note:
                  "Lasst uns den Abend gemeinsam mit Musik, Tanz und unvergesslichen Momenten ausklingen.",
              },
            ],

            mapLink:
              "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Nikole+Kotor",

            // =========================
            // KORISNE INFORMACIJE — DE
            // =========================

            guestInfo: {
              eyebrow: "FÜR UNSERE GÄSTE",
              title: "Gut zu wissen",

              transport: {
                title: "Organisierter Transfer",

                text:
                  "Für unsere Gäste wird der Transfer zur Kirche sowie von der Kirche zum Veranstaltungsort der Feier organisiert.",
              },

              accommodation: {
                title: "Hotelempfehlungen",

                intro:
                  "Für euren Aufenthalt empfehlen wir folgende Hotels:",

                hotels: [
                  {
                    name: "Iberostar Bellevue",
                    location: "Bečići, Budva",
                  },
                  {
                    name: "Iberostar Slavija",
                    location: "Budva",
                  },
                  {
                    name: "Hotel Avala",
                    location: "Budva",
                  },
                ],

                note:
                  "Für 20% Rabatt in den Hotels Iberostar Bellevue und Iberostar Slavija meldet euch bitte vor der Buchung direkt bei uns.",
              },

              airports: {
                title: "Anreise mit dem Flugzeug",

                text:
                  "Die nächstgelegenen Flughäfen sind Tivat und Podgorica.",
              },

              // KONTAKTI NA KRAJU POZIVNICE
              contacts: {
                eyebrow: "WIR SIND FÜR EUCH DA",
                title: "Unsere Kontakte",

                text:
                  "Bei Fragen oder für Unterstützung bei der Unterkunft meldet euch gerne bei uns.",

                callLabel: "Anrufen",

                hint:
                  "Tippt auf eine Telefonnummer, um uns anzurufen.",

                people: [
                  {
                    name: "Oliver Janjic",
                    phone: "+41764438445",
                    displayPhone: "+41 76 443 84 45",
                  },
                  {
                    name: "Jovana Adamovic",
                    phone: "+41796772426",
                    displayPhone: "+41 79 677 24 26",
                  },
                ],
              },
            },
          },
        },
      },
    }),

    // =========================
    // KORISNE INFORMACIJE — SR
    // =========================

    guestInfo: {
      eyebrow: "ZA NAŠE GOSTE",
      title: "Korisne informacije",

      // ORGANIZOVANI PREVOZ
      transport: {
        title: "Organizovani prevoz",

        text:
          "Prevoz do crkve, kao i od crkve do lokacije proslave, biće organizovan.",
      },

      // PREPORUČENI SMEŠTAJ
      accommodation: {
        title: "Preporučeni smještaj",

        intro:
          "Za vaš boravak preporučujemo sljedeće hotele:",

        hotels: [
          {
            name: "Iberostar Bellevue",
            location: "Bečići, Budva",
          },
          {
            name: "Iberostar Slavija",
            location: "Budva",
          },
          {
            name: "Hotel Avala",
            location: "Budva",
          },
        ],

        note:
          "Za 20% popusta u hotelima Iberostar Bellevue i Iberostar Slavija, javite se direktno nama prije rezervacije.",
      },

      // AERODROMI
      airports: {
        title: "Dolazak avionom",

        text:
          "Najbliži aerodromi su Tivat i Podgorica.",
      },

      // KONTAKTI NA KRAJU POZIVNICE
      contacts: {
        eyebrow: "TU SMO ZA VAS",
        title: "Naši kontakti",

        text:
          "Za sva pitanja i pomoć oko smještaja, slobodno nam se javite.",

        callLabel: "Pozovi",

        hint:
          "Dodirnite broj telefona da nas pozovete.",

        people: [
          {
            name: "Oliver Janjic",
            phone: "+41764438445",
            displayPhone: "+41 76 443 84 45",
          },
          {
            name: "Jovana Adamovic",
            phone: "+41796772426",
            displayPhone: "+41 79 677 24 26",
          },
        ],
      },
    },

    // =========================
    // RSVP ROK
    // =========================

    rsvpDeadline: "05.02.2027.",
    rsvpDeadlineISO: "2027-02-05",
  },
},

  {
  slug: "matej-18",
  type: "birthday",
  template: "birthday-cream-glass",
  script: "latin",

  brideName: "Matej",
  weddingDate: "21.08.2027.",
  weddingTime: "18:00",
  venue: "Dami resort, Prosek",
musicSrc: "/music/matej-18.mp3",
  backgroundImage: "/images/birthday-cream/cream-stone-premium.webp",
  introPreviewImage: "/images/birthday-cream/cream-stone-premium.webp",
  uploadCoverImage: "/images/birthday-cream/cream-stone-premium.webp",


  details: {
    ...createDetails({
      age: 18,
      backgroundImage: "/images/birthday-cream/cream-stone-premium.webp",

      welcomeText:
        "Slavim punoletstvo i želim da budete deo večeri koju ću zauvek pamtiti.",

      date: "21.08.2027.",
      dateISO: "2027-08-21T18:00:00+02:00",

      venue: "DAMI resort, Prosek",
      locationName: "DAMI resort",
      locationAddress: "Pukovnika Slobodana Perića 74, Prosek",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Dami%20resort%2C%20Pukovnika%20Slobodana%20Peri%C4%87a%2074%2C%20Prosek",
      showLocationButton: true,
      locationButtonText: "Pogledaj lokaciju",
      locationButtonLink:
        "https://www.google.com/maps/search/?api=1&query=Dami%20resort%2C%20Pukovnika%20Slobodana%20Peri%C4%87a%2074%2C%20Prosek",

      note:
        "Uz drage ljude, muziku i osmehe, svako veče postaje posebno. Radujem se što ćemo ovo pamtiti zajedno.",
      rsvpSignature: "Matej",
      showCalendarButton: true,
      showDressCode: true,
      dressCodeTitle: "Dress code",
      dressCodeNote: "Dobro raspoloženje",
      events: [],
    }),

    // Ova polja su VAN createDetails jer ih postojeći helper ne prenosi.
    rsvpDeadline: "05.08.2027.",
    rsvpText: "Biće mi drago da ovaj poseban dan provedemo zajedno.",
  },
},

  {
  "slug": "valerija-marko",
  "type": "wedding",
  "template": "adriatica-destination",
  "script": "latin",
  "brideName": "Valerija",
  "groomName": "Marko",
  "weddingDate": "12. jun 2027.",
  "weddingTime": "13:00",
  "venue": "Restoran Adriatica, Kamenari, Crna Gora",
  uploadCoverImage: "/images/upload/birthday-glass-upload.jpg",
  "musicSrc": "/music/valerija-marko.mp3",
  "details": {
    "defaultLanguage": "sr",
    "showLanguageSwitcher": true,
    "languages": [
      "sr",
      "de"
    ],
    "date": "12. jun 2027.",
    "dateISO": "2027-06-12T13:00:00+02:00",
    "venue": "Restoran Adriatica, Kamenari, Crna Gora",
    "locationName": "Restoran Adriatica",
    "locationAddress": "Kamenari, Crna Gora",
    "mapLink": "https://www.google.com/maps/search/?api=1&query=Restoran%20Adriatica%2C%20Kamenari%2C%20Crna%20Gora",
    "showCalendarButton": true,
    "calendarDurationHours": 10,
    "welcomeText": "Od venčanja u crkvi do večere kraj mora, želimo da ovaj dan provedemo sa ljudima koji su nam bliski. Biće nam drago da sa nama proslavite početak našeg zajedničkog života u Boki.",
    "showDressCode": false,
    "rsvpClosed": false,
    "rsvpOptions": {
      "individualMenus": true,
      "menuChoices": [
        "meat",
        "fish",
        "vegetarian"
      ],
      "showGuestAllergies": true,
      "maxGuests": 8,
      "deadlineLabel": "20. decembra 2026.",
      "closesAt": "2027-05-13T00:00:00+02:00"
    },
    "events": [
      {
        "label": "Crkveno venčanje",
        "scheduleSummary": "Hram Sv. Nikole, Kotor",
        "time": "13:00",
        "icon": "chapel",
        "location": "Hram Sv. Nikole",
        "address": "Stari grad 317,\n85330 Kotor,\nCrna Gora",
        "mapLink": "https://www.google.com/maps/search/?api=1&query=Hram%20Sv.%20Nikole%2C%20Stari%20grad%20317%2C%2085330%20Kotor%2C%20Crna%20Gora"
      },
      {
        "label": "Boat transfer",
        "scheduleSummary": "Glavna marina u Kotoru, preko puta Starog grada.",
        "time": "14:10",
        "icon": "boat",
        "description": "Okupljamo se u glavnoj marini u Kotoru, odmah preko puta Starog grada.",
        "journey": {
          "from": "Kotor",
          "to": "Kamenari",
          "boarding": "",
          "boardingMapLink": "",
          "pendingBoarding": "Tačna lokacija ukrcavanja biće potvrđena na dan polaska."
        }
      },
      {
        "label": "Doček gostiju",
        "time": "15:30",
        "icon": "glass",
        "description": "Restoran Adriatica — doček gostiju i piće dobrodošlice."
      },
      {
        "label": "Građansko venčanje",
        "time": "16:20",
        "icon": "rings"
      },
      {
        "label": "Svečana večera",
        "time": "18:00",
        "icon": "dinner"
      },
      {
        "label": "Prvi ples i žurka",
        "time": "20:00",
        "icon": "party"
      }
    ],
    "adriatica": {
      "placeLine": "Boka Kotorska · Crna Gora",
      "artwork": "/images/adriatica-destination/adriatica-restoran-akvarel.webp",
      "artworkAlt": "Akvarel kamene fasade restorana Adriatica i terase sa maslinama",
      "timeZone": "Europe/Podgorica",
      "calendarLocation": "Hram Sv. Nikole, Stari grad 317, 85330 Kotor, Crna Gora",
      "calendarNote": "13:00 Crkveno venčanje — Hram Sv. Nikole, Stari grad 317, Kotor. 14:10 Boat transfer, glavna marina u Kotoru, preko puta Starog grada; tačna lokacija ukrcavanja biće potvrđena na dan polaska. 15:30 doček gostiju u restoranu Adriatica, Kamenari. 16:20 građansko venčanje. 18:00 svečana večera. 20:00 prvi ples i žurka.",
      "transport": {
        "airports": [
          {
            "name": "Aerodrom Tivat",
            "code": "TIV",
            "description": "Najbliži Kotoru.",
            "mapLink": "https://www.google.com/maps/search/?api=1&query=Aerodrom%20Tivat%2C%20Crna%20Gora"
          },
          {
            "name": "Aerodrom Podgorica",
            "code": "TGD",
            "description": "Oko dva sata vožnje do Kotora.",
            "mapLink": "https://www.google.com/maps/search/?api=1&query=Aerodrom%20Podgorica%2C%20Crna%20Gora"
          }
        ],
        "taxis": [
          {
            "area": "Sa aerodroma Tivat",
            "name": "Red Tivat",
            "phone": "+382 67 019 729"
          },
          {
            "area": "Kotor i okolina",
            "name": "Red Kotor",
            "phone": "+382 67 019 719"
          },
          {
            "area": "Od restorana Adriatica (područje Herceg Novog)",
            "name": "Taxi More",
            "phone": "+382 67 019 730"
          }
        ],
        "carRental": {
          "url": "https://dsa-travel.com/carrental/",
          "description": "Na sajtu DSA Travel možete uporediti rent-a-car ponude u Crnoj Gori i rezervisati vozilo po želji.",
          "bookingNote": "Nakon uplate avansa, mejlom dobijate potvrdu rezervacije i kontakt agencije."
        },
        "transfers": "",
        "flights": [],
        "flightNote": "Za goste koji putuju iz Ciriha, letovi uglavnom uključuju kratko presedanje u Beogradu. Molimo vas da prilikom rezervacije pažljivo proverite vreme i trajanje putovanja.",
        "weddingTransferNote": "Nakon crkvenog venčanja, do restorana Adriatica u Kamenarima putujemo zajedno brodom kroz Boku Kotorsku.",
        "boatArtwork": "/images/adriatica-destination/brod-valerija-marko-akvarel.webp",
        "boatArtworkAlt": "Akvarel belog putničkog broda s plavim trupom u Boki Kotorskoj"
      },
      "accommodation": {
        "bookingLink": "https://www.booking.com/",
        "hotels": [
          {
            "name": "Huma Kotor Bay Hotel & Villas",
            "location": "Kotor"
          },
          {
            "name": "Hyatt Regency Kotor Bay Resort",
            "location": "Kotor"
          },
          {
            "name": "Kotor Nest",
            "location": "Kotor"
          },
          {
            "name": "Apartments Olive",
            "location": "Kotor",
            "mapLink": "https://www.booking.com/Share-NYIkCR"
          },
          {
            "name": "Apartments Amigo",
            "location": "Kotor",
            "mapLink": "https://www.booking.com/Share-YjeCXaN"
          },
          {
            "name": "The Quince, Porto Montenegro",
            "location": "Tivat"
          },
          {
            "name": "SIRO Porto Montenegro",
            "location": "Tivat"
          },
          {
            "name": "Porto Montenegro Residences",
            "location": "Tivat"
          },
          {
            "name": "Waikiki Apartments",
            "location": "Tivat",
            "mapLink": "https://www.booking.com/Share-GOCxlk9"
          },
          {
            "name": "Apartments Isja",
            "location": "Tivat",
            "mapLink": "https://www.booking.com/Share-Yj7RHa"
          }
        ]
      },
      "guide": {
        "title": "Restorani i plaže",
        "lead": "",
        "intro": "Ukoliko planirate da dođete ranije ili produžite boravak nakon našeg venčanja, izdvojili smo za vas nekoliko restorana i plaža za uživanje u lokalnim specijalitetima i prelepim trenucima kraj mora.",
        "places": [
          {
            "name": "Verige 65",
            "category": "Restorani",
            "location": "Kostanjica · Kotor"
          },
          {
            "name": "Forza Kuk",
            "category": "Restorani",
            "location": "Žanjev Do · Lovćen"
          },
          {
            "name": "Maya Bay",
            "category": "Restorani",
            "location": "Porto Montenegro · Tivat"
          },
          {
            "name": "Murano Restaurant",
            "category": "Restorani",
            "location": "Porto Montenegro · Tivat"
          },
          {
            "name": "Ribarsko Selo",
            "category": "Restorani",
            "location": "Žanjice · Luštica"
          },
          {
            "name": "Vidikovac",
            "category": "Restorani",
            "location": "Škaljari · Kotor",
            "mapLink": "https://www.google.com/maps/search/?api=1&query=Restoran%20Vidikovac%2C%20%C5%A0kaljari%2C%20Kotor%2C%20Crna%20Gora"
          },
          {
            "name": "Tapasake Portonovi",
            "category": "Plaže",
            "location": "Portonovi · Herceg Novi"
          },
          {
            "name": "Limoneto",
            "category": "Plaže",
            "location": "Đurići · Herceg Novi",
            "mapLink": "https://www.google.com/maps/search/?api=1&query=Limoneto%20Restaurant%20%26%20Beach%2C%20%C4%90uri%C4%87i%2C%20Crna%20Gora"
          },
          {
            "name": "Monte Palm",
            "category": "Plaže",
            "location": "Bogišići · Tivat",
            "mapLink": "https://www.google.com/maps/search/?api=1&query=Monte%20Palm%20Beach%2C%20Bogi%C5%A1i%C4%87i%2C%20Tivat%2C%20Crna%20Gora"
          },
          {
            "name": "Galija",
            "category": "Plaže",
            "location": "Sveti Stefan",
            "mapLink": "https://www.google.com/maps/search/?api=1&query=Galija%20Beach%2C%20Sveti%20Stefan%2C%20Crna%20Gora"
          },
          {
            "name": "Waikiki Beach",
            "category": "Plaže",
            "location": "Donja Lastva · Tivat",
            "mapLink": "https://www.google.com/maps/search/?api=1&query=Waikiki%20Beach%20Resort%2C%20Donja%20Lastva%2C%20Tivat%2C%20Montenegro"
          },
          {
            "name": "Almara Beach",
            "category": "Plaže",
            "location": "Oblatno · Luštica",
            "mapLink": "https://www.google.com/maps/search/?api=1&query=Almara%20Beach%20Club%2C%20Oblatno%2C%20Lu%C5%A1tica%2C%20Crna%20Gora"
          }
        ]
      },
      "contacts": [
        {
          "name": "Alina Kojičić",
          "description": "Za hitna pitanja na licu mesta. Govori srpski i engleski.",
          "phone": "+382 67 268560"
        }
      ],
      "couplePhoto": {
        "src": "/images/adriatica-destination/valerija-marko-fotografija.png",
        "alt": "Valerija i Marko",
        "frameSrc": "/images/adriatica-destination/ovalni-ram-slonovaca.webp",
        "position": "50% 50%",
        "caption": "Jedva čekamo da ovaj dan podelimo sa vama."
      }
    },
    "translations": {
      "de": {
        "weddingDate": "12. Juni 2027",
        "venue": "Restaurant Adriatica, Kamenari, Montenegro",
        "details": {
          "date": "12. Juni 2027",
          "venue": "Restaurant Adriatica, Kamenari, Montenegro",
          "locationName": "Restaurant Adriatica",
          "locationAddress": "Kamenari, Montenegro",
          "welcomeText": "Von der kirchlichen Trauung bis zum Abendessen am Meer möchten wir diesen Tag mit den Menschen verbringen, die uns nahestehen. Wir freuen uns darauf, mit euch den Beginn unseres gemeinsamen Lebens in der Bucht von Kotor zu feiern.",
          "rsvpOptions": {
            "deadlineLabel": "20. Dezember 2026"
          },
          "events": [
            {
              "label": "Kirchliche Trauung",
              "scheduleSummary": "Nikolauskirche, Kotor",
              "time": "13:00",
              "icon": "chapel",
              "location": "Kirche des Hl. Nikolaus",
              "address": "Stari grad 317,\n85330 Kotor,\nMontenegro",
              "mapLink": "https://www.google.com/maps/search/?api=1&query=Hram%20Sv.%20Nikole%2C%20Stari%20grad%20317%2C%2085330%20Kotor%2C%20Crna%20Gora"
            },
            {
              "label": "Boat transfer",
              "scheduleSummary": "Hauptmarina von Kotor, gegenüber der Altstadt.",
              "time": "14:10",
              "icon": "boat",
              "description": "Wir treffen uns in der Hauptmarina von Kotor, direkt gegenüber der Altstadt.",
              "journey": {
                "from": "Kotor",
                "to": "Kamenari",
                "boarding": "",
                "boardingMapLink": "",
                "pendingBoarding": "Der genaue Ort zum Einsteigen wird am Tag der Abfahrt bestätigt."
              }
            },
            {
              "label": "Empfang der Gäste",
              "time": "15:30",
              "icon": "glass",
              "description": "Restaurant Adriatica — Empfang der Gäste mit einem Willkommensdrink."
            },
            {
              "label": "Standesamtliche Trauung",
              "time": "16:20",
              "icon": "rings"
            },
            {
              "label": "Festliches Abendessen",
              "time": "18:00",
              "icon": "dinner"
            },
            {
              "label": "Erster Tanz und Party",
              "time": "20:00",
              "icon": "party"
            }
          ],
          "adriatica": {
            "placeLine": "Bucht von Kotor · Montenegro",
            "artworkAlt": "Aquarell des Restaurants Adriatica mit Steinfassade und Oliventerrasse",
            "calendarNote": "13:00 kirchliche Trauung — Kirche des Hl. Nikolaus, Stari grad 317, Kotor. 14:10 Boat transfer, Hauptmarina von Kotor, gegenüber der Altstadt; der genaue Ort zum Einsteigen wird am Tag der Abfahrt bestätigt. 15:30 Empfang im Restaurant Adriatica, Kamenari. 16:20 standesamtliche Trauung. 18:00 festliches Abendessen. 20:00 erster Tanz und Party.",
            "transport": {
              "airports": [
                {
                  "description": "Der nächstgelegene Flughafen zu Kotor."
                },
                {
                  "description": "Etwa zwei Stunden Fahrt bis Kotor."
                }
              ],
              "taxis": [
                {
                  "area": "Vom Flughafen Tivat"
                },
                {
                  "area": "Kotor und Umgebung"
                },
                {
                  "area": "Vom Restaurant Adriatica (Raum Herceg Novi)"
                }
              ],
              "carRental": {
                "description": "Bei DSA Travel könnt ihr Mietwagenangebote in Montenegro vergleichen und ein Fahrzeug nach Wahl buchen.",
                "bookingNote": "Nach der Anzahlung erhaltet ihr per E-Mail die Buchungsbestätigung und die Kontaktdaten der Autovermietung."
              },
              "flightNote": "Für Gäste, die ab Zürich reisen, beinhalten die Flüge in der Regel einen kurzen Zwischenstopp in Belgrad. Bitte prüft bei der Buchung die Flugzeiten und die gesamte Reisedauer sorgfältig.",
              "boatArtworkAlt": "Aquarell des weißen Ausflugsboots mit blauem Rumpf in der Bucht von Kotor",
              "weddingTransferNote": "Nach der kirchlichen Trauung fahren wir gemeinsam mit dem Boot durch die Bucht von Kotor zum Restaurant Adriatica in Kamenari."
            },
            "guide": {
              "title": "Restaurants und Strände",
              "lead": "",
              "intro": "Falls ihr früher anreisen oder euren Aufenthalt nach unserer Hochzeit verlängern möchtet, haben wir für euch einige Restaurants und Strände ausgesucht, an denen ihr lokale Spezialitäten und schöne Momente am Meer genießen könnt."
            },
            "contacts": [
              {
                "description": "Bei dringenden Fragen vor Ort. Spricht Serbisch und Englisch."
              }
            ],
            "calendarLocation": "Kirche des Hl. Nikolaus, Stari grad 317, 85330 Kotor, Montenegro",
            "couplePhoto": {
              "src": "/images/adriatica-destination/valerija-marko-fotografija.png",
              "alt": "Valerija und Marko",
              "caption": "Wir freuen uns darauf, diesen Tag mit euch zu teilen."
            }
          },
          "showDressCode": false
        }
      }
    }
  }
},


{
  slug: "sergije-18",
  type: "birthday",
  template: "birthday-noir",
  script: "latin",

  brideName: "Sergije",

  weddingDate: "09.01.2027.",
  weddingTime: "18:00",
  venue: "Kur salon, Banja Koviljača",
 musicSrc: "/music/sergije-18.mp3",
  introPreviewImage:
    "/images/birthday-noir/noir-glasses.webp",

  details: {
    ...createDetails({
      age: 18,

      date: "09.01.2027.",
      dateISO: "2027-01-09T18:00:00+01:00",

      welcomeText:
        "Pozivam vas da zajedno proslavimo moj 18. rođendan. Radujem se što ćemo ovo posebno veče ispuniti muzikom, smehom i nezaboravnim uspomenama.",

      locationName: "Kur salon",
      locationAddress: "Banja Koviljača",

      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Kur+salon+Banja+Koviljaca",

      rsvpText:
        "Molim te da svoj dolazak potvrdiš do 01.01.2027.",

      note:
        "Molim te da svoj dolazak potvrdiš do 01.01.2027.",

      showCalendarButton: true,
      calendarDurationHours: 8,

      showDressCode: false,

      events: [],
      rsvpClosed: false,
    }),

    rsvpDeadline: "01.01.2027.",
    rsvpDeadlineISO: "2027-01-01",

    rsvpMaxGuests: 8,

    noir: {
      coverImage:
        "/images/birthday-noir/noir-glasses.webp",

      coverPosition: "58% 55%",
      coverCity: "BANJA KOVILJAČA",
      introLine: "NOĆ ZA PAMĆENJE",

      discoImage:
        "/images/birthday-noir/noir-disco.webp",

      heroTitle: "Slavimo",
      heroScript: "zajedno.",

      heroText:
        "Jedno posebno veče. Ljudi koje volim. Uspomene koje ostaju.",

      heroPosition: "35% 40%",

      toastTitle: "Za trenutke",
      toastScript: "koji ostaju.",

      toastImage:
        "/images/birthday-noir/noir-glasses.webp",

      toastPosition: "50% 78%",
    },
  },
},


{
  slug: "hana-2",
  type: "birthday",
  template: "birthday-split",
  script: "latin",

  brideName: "Hana",

  backgroundImage: "/images/hana-1-bg.jpg",
  musicSrc: "/music/hana-2.mp3",
  videoSrc: "/videos/eva-1.mp4",

  weddingDate: "30.01.2027.",
  weddingTime: "11:00",
  venue: "Lav Saal, 3400 Klosterneuburg",

  details: {
    date: "30 JAN 2027",
    dateISO: "2027-01-30T11:00:00+01:00",

    venue: "Lav Saal, 3400 Klosterneuburg",

    events: [
      {
        label: "Krštenje",
        time: "11:00",
        icon: "church",
        location: "Crkva Svetog Save",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Serbisch+Orthodoxe+Kirche+Heiliger+Sava+1030+Wien",
      },
      {
        label: "Proslava",
        time: "14:00",
        icon: "cake",
        location: "Lav Saal",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Lav+Saal+3400+Klosterneuburg+Austria",
      },
    ],

    sliderImages: [
      "/images/hana-2-1.jpg",
      "/images/hana-2-2.jpg",
      "/images/hana-2-3.jpg",
      "/images/hana-2-4.jpg",
      "/images/hana-2-5.jpg",
      "/images/hana-2-6.jpg",
      "/images/hana-2-7.jpg",
      "/images/hana-2-8.jpg",
      "/images/hana-2-9.jpg",
      "/images/hana-2-10.jpg",
      "/images/hana-2-11.jpg",
      "/images/hana-2-12.jpg",
    ],

    welcomeText: "Radujemo se vašem dolasku!",

    note:
      "Molimo vas da svoje prisustvo potvrdite do 15.01.2027.",

    rsvpDeadline: "15.01.2027.",
    rsvpDeadlineISO: "2027-01-15",

    showDressCode: false,

    calendarTitle: "Hana — prvi rođendan i krštenje",

    calendarDescription:
      "Krštenje u 11:00 — Crkva Svetog Save, 1030 Beč.\nProslava u 14:00 — Lav Saal, 3400 Klosterneuburg.",

    calendarLocation: "Crkva Svetog Save, 1030 Beč",
    calendarDurationHours: 6,
    showCalendarButton: true,
  },
},

// Martina i Lakić — Perla reljef
{
  slug: "martina-lakic",
  type: "wedding",
  template: "perla-reljef",
  script: "latin",
  brideName: "Martina",
  groomName: "Lakić",
  weddingDate: "09.05.2027.",
  weddingTime: "13:00",
  venue: "Hotel Berane, Berane",
  musicSrc: "/music/martina-lakic.mp3",
  rsvpDeadline: "15. marta 2027.",
  rsvpDeadlineISO: "2027-03-15",
  details: {
    ...createDetails({
      welcomeText: "Dva srca, jedna ljubav i zajednički san.\nLjubav nas je spojila, a sad želimo da našu sreću podijelimo sa vama.\nBudite uz nas na dan kada počinjemo pisati najljepše poglavlje naše priče.",
      date: "09.05.2027.",
      dateISO: "2027-05-09T13:00:00+02:00",
      venue: "Hotel Berane, Berane",
      churchVenue: "Manastir Đurđevi stupovi",
      churchTime: "13:00",
      events: [
        {
          icon: "church",
          iconSrc: "/icons/crkva.svg",
          label: "Crkveno vjenčanje",
          time: "13:00 h",
          location: "Manastir Đurđevi stupovi",
          mapLink: "https://www.google.com/maps/search/?api=1&query=Manastir%20%C4%90ur%C4%91evi%20stupovi%2C%20Berane%2C%20Crna%20Gora",
        },
        {
          icon: "celebration",
          label: "Ulazak u salu",
          time: "15:00 – 16:00 h",
          location: "Hotel Berane",
          mapLink: "https://www.google.com/maps/search/?api=1&query=Hotel%20Berane%2C%20Berane%2C%20Crna%20Gora",
        },
      ],
      rsvpText: "Molimo vas da svoj dolazak potvrdite najkasnije do 15. marta 2027.",
      rsvpOptions: { fasting: false },
      rsvpClosed: false,
      showDressCode: false,
      showCalendarButton: false,
      showLocationButton: false,
      showLanguageSwitcher: false,
    }),
    countdownIntro: "Sa radošću odbrojavamo dane do trenutka kada ćemo izgovoriti sudbonosno da.",
    countdownNote: "Biće nam posebno zadovoljstvo da ovaj dan podijelimo sa vama.",
    perla: {
      groomFirst: false,
      nameLines: ["Martina i", "Lakić"],
      portraitSrc: "/images/perla/martina-lakic/portret.webp",
      portraitAlt: "Martina i Lakić u reljefnom ramu",
      finalGreeting: "Do skorog viđenja",
    },
  },
},

{
  slug: "katarina-stefan",
  type: "wedding",
  template: "envelope-flap-video-silk-photo",
  script: "latin",

  brideName: "Katarina",
  groomName: "Stefan",
  weddingDate: "27. jun 2027.",
  weddingTime: "15:00",
  venue: "Kira, Velika Plana",

  videoSrc: "/videos/wedding-Ena-Aleksa-4.mp4",
  backgroundImage: "/images/invitation-background.jpg",
  musicSrc: "/music/katarina-stefan.mp3",

  details: {
    envelopeFlap: { hingePercent: 0 },
    cardBackgroundImage: "/images/invitation-background.jpg",
    sectionBackgroundImage: "/images/invitation-background.jpg",

    invitationKicker: "Pozivnica za venčanje",
    nameConnector: "heart",
    welcomeGreeting: "Dragi naši,",
    welcomeText:
      "sa velikom radošću vas pozivamo da svojim prisustvom ulepšate početak našeg zajedničkog života.",

    dateISO: "2027-06-27T15:00:00+02:00",
    dateDisplay: "27.06.2027.",
    programTitle: "Program dana",
    events: [
      { time: "07:00", label: "Skup kod mladoženje", location: "Jasenovo", icon: "gathering" },
      { time: "08:30", label: "Skup kod mlade", location: "Trnjane", icon: "gathering" },
      { time: "12:00", label: "Crkveno venčanje", location: "Medveđa", icon: "church" },
      {
        time: "15:00",
        label: "Svečani ručak",
        location: "Kira, Velika Plana",
        icon: "restaurant",
        mapLink: "https://www.google.com/maps/search/?api=1&query=Kira%20Velika%20Plana",
      },
    ],

    venue: "Kira – Velika Plana",
    locationTitle: "Mesto slavlja",
    venueDisplayName: "Kira",
    venueAddress: "Velika Plana",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Kira%20Velika%20Plana",
    showDressCode: true,
    dressCodeNote: "Svečano i elegantno",
    dressCodeDetail: "Belu boju sačuvajmo za mladu.",
    guestNote:
      "Ponesite dobro raspoloženje i udobne cipele za ples.\nZa sve ostalo ćemo se pobrinuti mi.",

    rsvpTitle: "Čekamo vas da zajedno nazdravimo i zaigramo.",
    rsvpSubtitle: "Molimo vas da dolazak potvrdite do 30. aprila 2027.",
    rsvpCloseISO: "2027-05-01T00:00:00+02:00",

    countdownKicker: "Odbrojavamo\nzajedno",
    countdownTitle: "Do našeg dana je ostalo",
    countdownClosing: {
      message: "Najlepši deo naše priče je što je delimo sa ljudima koje volimo.",
      signOff: "S ljubavlju,",
      initials: "K S",
    },
    showCalendarButton: true,
    calendarButtonText: "Dodaj u kalendar",
    calendarHint: "Otvorite događaj i potvrdite dodavanje u kalendar.",

    theme: {
      backgroundColor: "#f6f2ef",
      mainText: "#594a3d",
      softText: "#67594e",
      mutedText: "#756659",
      accent: "#916b47",
      accentStrong: "#765336",
      onAccent: "#fffdf9",
      rsvpButtonText: "#fffdf9",
      cardPaper: "rgba(255, 253, 251, 0.58)",
      cardBorder: "rgba(109, 88, 69, 0.22)",
      cardInnerBorder: "rgba(109, 88, 69, 0.16)",
      cardPhotoOverlay: "rgba(255, 252, 250, 0.16)",
      cardPhotoOverlayBottom: "rgba(255, 252, 250, 0.38)",
      cardShadow: "rgba(88, 68, 51, 0.12)",
      sectionOverlay: "rgba(250, 246, 242, 0.76)",
      cardBg: "rgba(255, 253, 251, 0.68)",
      inputBg: "rgba(255, 253, 251, 0.86)",
    },
  },
},







  // =========================
  // BIRTHDAY TEMPLATES
  // =========================
  {
  slug: "jelena-18",
  type: "birthday",
  template: "black-white-intro",
  brideName: "Jelena",
  groomName: "",
  weddingDate: "15 NOV 2026",
  weddingTime: "20:00",
  venue: "Beograd",
  details: createDetails({
    welcomeText: "Pozivam te da zajedno proslavimo moj 18. rođendan.",
    age: 18,
    date: "15 NOV 2026",
    dateISO: "2026-11-15T20:00:00",
    gatheringTime: "19:30",
    ceremonyTime: "20:00",
    venue: "Club XYZ, Beograd",
    dinnerTime: "20:30",
    dressCodeTitle: "Dress code",
    dressCodePalette: ["#000000", "#ffffff", "#d31717"],
    dressCodeNote: "Crno-beli outfit sa crvenim detaljem je dobrodošao.",
    mapLink: "https://maps.google.com/?q=Beograd",
    note: "Potvrdi dolazak na vreme.",
  }),
},
{
  slug: "jelena-retro",
  type: "birthday",
  template: "retro",
  backgroundImage: "/images/jelena-retro.png",
  videoSrc: "/videos/jelena-retro.mp4",
  rsvpVideoSrc: "/videos/jelena-retro-rsvp.mp4",
  weddingDate: "15 NOV 2026",
  weddingTime: "20:00",
  venue: "Beograd",
  details: createDetails({
    welcomeText: "Pozivam te da zajedno proslavimo moj 18. rođendan.",
    date: "15 NOV 2026",
    dateISO: "2026-11-15T20:00:00",
    gatheringTime: "19:30",
    ceremonyTime: "20:00",
    venue: "Club XYZ, Beograd",
    dinnerTime: "20:30",
    dressCodeTitle: "Dress code",
    dressCodePalette: ["#000000", "#ffffff", "#d31717"],
    dressCodeNote: "Crno-beli outfit sa crvenim detaljem je dobrodošao.",
    mapLink: "https://maps.google.com/?q=Beograd",
    note: "Potvrdi dolazak na vreme.",
  }),
},
{
  slug: "viktor-1",
  type: "birthday",
  template: "birthday-gallery",
  brideName: "Viktor",
  weddingDate: "10 SEP 2026",
  weddingTime: "11:00",
  venue: "Topčiderac, Beograd",
  backgroundImage: "/images/viktor-1-bg.jpg",
  image1: "/images/viktor-1-1.jpg",
  image2: "/images/viktor-1-2.jpg",
  image3: "/images/viktor-1-3.jpg",
  details: createDetails({
    welcomeText: "Join us for a very special first birthday celebration.",
    date: "10 SEP 2026",
    dateISO: "2026-09-10T11:00:00",
    venue: "Topčiderac, Beograd",
    note: "Potvrdite do 25. avgusta",
  }),
},
{
  slug: "aleksa-1",
  type: "birthday",
  template: "birthday-gallery",
  brideName: "Aleksa",
  weddingDate: "18 OCT 2026",
  weddingTime: "12:00",
  venue: "Sunset Hall, Chicago",
  image1: "/images/aleksa-1-1.jpg",
  image2: "/images/aleksa-1-2.jpg",
  image3: "/images/aleksa-1-3.jpg",
  details: createDetails({
    welcomeText: "Come celebrate Noah's first birthday with us.",
    date: "18 OCT 2026",
    dateISO: "2026-10-18T12:00:00",
    venue: "Sunset Hall, Chicago",
    note: "RSVP by 1 Oct",
  }),
},
{
  slug: "nina-1",
  type: "birthday",
  template: "birthday-one-word",
  brideName: "Nina",
  title: "Nina slavi rođendan",
  weddingDate: "24 SEP 2026",
  weddingTime: "15:00",
  venue: "Igraonica Sunce, Beograd",
  backgroundImage: "/images/nina-1-bg.jpg",
  image1: "/images/nina-1-1.jpg",
  image2: "/images/nina-1-2.jpg",
  image3: "/images/nina-1-3.jpg",
  details: createDetails({
    welcomeText: "Join us to celebrate Nina's first birthday.",
    date: "24 SEP 2026",
    dateISO: "2026-09-24T15:00:00+02:00",
    venue: "Igraonica Sunce, Beograd",
    note: "RSVP do 10. septembra",
    rsvpTitle: "Potvrdite dolazak",
    rsvpText: "Radovaćemo se da zajedno proslavimo Ninin rođendan.",
  }),
},
{
  slug: "vuk-1",
  type: "birthday",
  template: "birthday-split",
  brideName: "Vuk",
  title: "Vuk slavi rođendan",
  weddingDate: "24 SEP 2026",
  weddingTime: "15:00",
  venue: "Igraonica Sunce, Beograd",
  backgroundImage: "/images/vuk-1-bg.jpg",
  image1: "/images/vuk-1-1.jpg",
  image2: "/images/vuk-1-2.jpg",
  image3: "/images/vuk-1-3.jpg",
  details: createDetails({
    welcomeText: "Join us to celebrate Vuk's first birthday.",
    date: "24 SEP 2026",
    dateISO: "2026-09-24T15:00:00+02:00",
    venue: "Igraonica Sunce, Beograd",
    note: "RSVP do 10. septembra",
    rsvpTitle: "Potvrdite dolazak",
    rsvpText: "Radovaćemo se da zajedno proslavimo Ninin rođendan.",
  }),
},
{
  slug: "ana-rodjendan",
  type: "birthday",
  template: "birthday-party",
  partyGender: "girl",
  brideName: "Ana",
  weddingDate: "1 SEP 2026",
  weddingTime: "18:00",
  venue: "Igraonica Maštograd",

  videoSrc: "/videos/ana-rodjendan-intro-1.mp4",
  babyImage: "/images/ana-beba.svg",
  
  introText: "Pozivamo vas da zajedno proslavimo Anin prvi rođendan.",

  details: createDetails({
    dateISO: "2026-09-01T18:00:00+02:00",
    note: "Molimo vas da potvrdite dolazak.",
  }),
},
{
  slug: "ana-prvi-rodjendan",
  type: "birthday",
  template: "birthday-baby-luxury",

  brideName: "Ana",

  weddingDate: "15.09.2026.",
  weddingTime: "17:00",
  venue: "Restoran Romantična noć 2, Kaluđerica",

  videoSrc: "/videos/ana-rodjendan-intro-1.mp4",

  backgroundImage: "/images/ana-prvi-rodjendan-fallback.jpg",

  details: createDetails({
    introOrnamentTopSvg: "/images/birthday/ana/ornament-top.svg",
    introOrnamentBottomSvg: "/images/birthday/ana/ornament-bottom.svg",

    theme: {
      babyMain: "#ae6f60",
      babySoft: "#ead7bf",
      babyLight: "#fff6f1",
      babyMuted: "#a4695e",
      babyBorder: "rgba(198, 131, 101, 0.52)",
      babyShadow: "rgba(154, 94, 76, 0.18)",
    },

    welcomeText:
      "Sa velikom radošću vas pozivamo da zajedno proslavimo Anin prvi rođendan.",

    date: "15.09.2026.",
    dateISO: "2026-09-15T17:00:00+02:00",

    rsvpText:
      "Radovaćemo se da zajedno proslavimo Anin prvi rođendan.",

    venue: "Restoran Romantična noć 2, Kaluđerica",

    events: [
      {
        label: "Krštenje",
        time: "14:30",
        icon: "church",
        location: "Crkva Sv. Luka, Krnjača",
        mapLink: "https://maps.google.com/?q=Crkva+Sv.+Luka+Krnjaca",
      },
      {
        label: "Proslava",
        time: "16:00",
        icon: "cake",
        location: "Restoran Romantična noć 2, Kaluđerica",
        mapLink:
          "https://maps.google.com/?q=Restoran%20Romanti%C4%8Dna%20no%C4%87%202%20Kalu%C4%91erica",
      },
    ],

    showCalendarButton: true,
    showDressCode: false,
    note: "Dolazak je potrebno potvrditi do 01.09.2026.",
  }),
},

{
  slug: "nikola-prvi-rodjendan",
  type: "birthday",
  template: "birthday-baby-luxury",

  brideName: "Nikola",

  weddingDate: "15.09.2026.",
  weddingTime: "17:00",
  venue: "Restoran Primer",

  videoSrc: "/videos/nikola-rodjendan-intro-1.mp4",

  backgroundImage: "/images/nikola-prvi-rodjendan-fallback.jpg",

  details: createDetails({
    introOrnamentTopSvg: "/images/birthday/ana/ornament-top.svg",
    introOrnamentBottomSvg: "/images/birthday/ana/ornament-bottom.svg",

   theme: {
  babyMain: "#8a5f3d",
  babySoft: "#ead7bf",
  babyLight: "#fff8ef",
  babyMuted: "#7a5a43",
  babyBorder: "rgba(138, 95, 61, 0.42)",
  babyShadow: "rgba(112, 78, 48, 0.18)",
},

    welcomeText:
      "Sa velikom radošću vas pozivamo da zajedno proslavimo Nikolin prvi rođendan.",

    date: "15.09.2026.",
    dateISO: "2026-09-15T17:00:00+02:00",

    rsvpText:
      "Radovaćemo se da zajedno proslavimo Nikolin prvi rođendan.",

    venue: "Restoran Primer",

    events: [
      {
        label: "Rođendan",
        time: "17:00",
        icon: "cake",
        location: "Restoran Primer",
        mapLink: "https://maps.google.com/?q=Restoran+Primer",
      },
    ],

    showCalendarButton: true,
    showDressCode: false,
    note: "Dolazak je potrebno potvrditi do 01.09.2026.",
  }),
},
{
  slug: "nikola-1",
  type: "birthday",
  template: "birthday-party",
  partyGender: "boy",
  brideName: "Nikola",
  weddingDate: "1 SEP 2026",
  weddingTime: "18:00",
  venue: "Igraonica Maštograd",

  videoSrc: "/videos/nikola-rodjendan-intro-1.mp4",
  babyImage: "/images/nikola-beba.svg",
  
  introText: "Pozivamo vas da zajedno proslavimo Anin prvi rođendan.",

  details: createDetails({
    dateISO: "2026-09-01T18:00:00+02:00",
    note: "Molimo vas da potvrdite dolazak.",
  }),
},
  // =========================
  // CLASSIC TEMPLATES
  // =========================
{
  slug: "laura-david",
  type: "wedding",
  template: "classic",
  brideName: "Laura",
  groomName: "David",
  weddingDate: "26 AVG 2026",
  weddingTime: "14:00",
  backgroundImage: "/images/laura-david/intro-bg.jpg",
  introPreviewImage: "/images/laura-david/intro-preview.jpg",
  image1: "/images/laura-david/story1.jpg",
  image2: "/images/laura-david/story2.jpg",
  details: createDetails({
    welcomeText: "Biće nam zadovoljstvo da naš dan podelimo sa vama.",
    date: "26 AVG 2026",
    dateISO: "2026-08-26T14:00:00",

    events: [
{
  label: "Građansko venčanje",
  time: "14:00",
  location: "Opština",
  note: "Molimo vas da dođete 30 minuta ranije.",
},
{
  label: "Fotografisanje",
  time: "16:00",
  location: "Park",
  note: "Zabeležimo najlepše trenutke zajedno.",
},
{
  label: "Koktel",
  time: "18:00",
  location: "Restoran",
  note: "Dobrodošlica uz piće i muziku.",
},
{
  label: "Večera i slavlje",
  time: "20:00",
  location: "Sala",
  note: "Počinje proslava!",
},
    ],

    dressCodeNote: "The wedding theme is old money.",
    dressCodePalette: ["#e9e1d9", "#d8c5b7", "#9a836d", "#6b532e"],

    note: "Molimo vas da potvrdite dolazak."
  }),
},
  // =========================
  // EDITORIAL TEMPLATES
  // =========================
{
  slug: "nevena-pedja",
  type: "wedding",
  template: "editorial",

  brideName: "Nevena",
  groomName: "Pedja",

  weddingDate: "25 JUN 2026",
  weddingTime: "17:00",
  venue: "Restoran Tradition, Beograd",

  image1: "/images/nevena-pedja/location.jpg",

  details: createDetails({
    welcomeText:
      "Biće nam veliko zadovoljstvo da ovaj poseban dan podelimo sa vama.",

    date: "25 JUN 2026",
    dateISO: "2026-06-25T17:00:00",

    venue: "Restoran Tradition, Beograd",
    mapLink: "https://maps.google.com/?q=Restoran+Tradition+Beograd",

    dressCodeWomen:
      "Za dame preporučujemo elegantne haljine u crnim i neutralnim tonovima.",
    dressCodeMen:
      "Za muškarce preporučujemo odela u tamnim nijansama.",

    events: [
      {
        label: "Okupljanje gostiju",
        time: "17:00",
        location: "Restoran Tradition, Beograd",
      },
      {
        label: "Početak ceremonije",
        time: "18:00",
        location: "Restoran Tradition, Beograd",
      },
      {
        label: "Proslava i večera",
        time: "19:00",
        location: "Restoran Tradition, Beograd",
      },
    ],
  }),
}

];

export default demoWedding;