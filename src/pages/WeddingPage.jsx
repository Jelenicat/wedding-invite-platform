import { lazy, Suspense, useEffect, useMemo, useLayoutEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

import FloralIntro from "../components/FloralIntro";
import FloralInvitationCard from "../components/FloralInvitationCard";

import EnvelopeIntro from "../components/EnvelopeIntro";
import EnvelopeInvitationCard from "../components/EnvelopeInvitationCard";

import MinimalIntro from "../components/MinimalIntro";
import MinimalInvitationCard from "../components/MinimalInvitationCard";
import MinimalInvitationCardSplit from "../components/MinimalInvitationCardSplit";

import PhotoScriptIntro from "../components/PhotoScriptIntro";
import PhotoScriptInvitationCard from "../components/PhotoScriptInvitationCard";

import PhotoCardIntro from "../components/PhotoCardIntro";
import PhotoCardInvitationCard from "../components/PhotoCardInvitationCard";

import VideoBandIntro from "../components/VideoBandIntro";
import VideoBandInvitationCard from "../components/VideoBandInvitationCard";

import SplitVideoIntro from "../components/SplitVideoIntro";
import SplitVideoInvitationCard from "../components/SplitVideoInvitationCard";

import SplitImageIntro from "../components/SplitImageIntro";
import SplitImageInvitationCard from "../components/SplitImageInvitationCard";

import BlackWhiteIntro from "../components/BlackWhiteIntro";
import BlackWhiteInvitationCard from "../components/BlackWhiteInvitationCard";

import RetroIntro from "../components/RetroIntro";
import RetroInvitationCard from "../components/RetroInvitationCard";

import BirthdayGalleryIntro from "../components/BirthdayGalleryIntro";
import BirthdayGalleryInvitationCard from "../components/BirthdayGalleryInvitationCard";

import BirthdayOneWordIntro from "../components/BirthdayOneWordIntro";
import BirthdayOneWordInvitationCard from "../components/BirthdayOneWordInvitationCard";

import BirthdaySplitIntro from "../components/BirthdaySplitIntro";
import BirthdaySplitInvitationCard from "../components/BirthdaySplitInvitationCard";
import BirthdayPartyIntro from "../components/BirthdayPartyIntro";
import BirthdayIntro from "../components/BirthdayIntro";
import BirthdayElenaInvitationCard from "../components/BirthdayElenaInvitationCard";

import AngelIntro from "../components/AngelIntro";
import AngelInvitationCard from "../components/AngelInvitationCard";
import ClassicIntro from "../components/ClassicIntro";
import ClassicInvitationCard from "../components/ClassicInvitationCard";
import EditorialIntro from "../components/EditorialIntro";
import EditorialInvitationCard from "../components/EditorialInvitationCard";
import SilkIntro from "../components/SilkIntro";
import SilkPhotoInvitationCard from "../components/SilkPhotoInvitationCard";
import MonogramVideoIntro from "../components/MonogramVideoIntro";
import MonogramInvitationCard from "../components/MonogramInvitationCard";

import SilkDateFlowInvitationCard from "../components/SilkDateFlowInvitationCard";
import EnvelopeSplitIntro from "../components/EnvelopeSplitIntro";
import EnvelopeSideSplitIntro from "../components/EnvelopeSideSplitIntro";
import EnvelopeSplitIntroV2 from "../components/EnvelopeSplitIntroV2";
import EnvelopeSideSplitIntroV2 from "../components/EnvelopeSideSplitIntroV2";
import EnvelopeSideSplitV2InvitationCard from "../components/EnvelopeSideSplitV2InvitationCard";
import PassportIntro from "../components/PassportIntro";
import PassportInvitationCard from "../components/PassportInvitationCard";
import ElegantWhiteIntro from "../components/ElegantWhiteIntro";
import EleganWhiteInvitationCard from "../components/EleganWhiteInvitationCard";
import ElegantBlackIntro from "../components/ElegantBlackIntro";
import ElegantBlackInvitationCard from "../components/ElegantBlackInvitationCard";
import DarkFloralIntro from "../components/DarkFloralIntro";
import DarkFloralInvitationCard from "../components/DarkFloralInvitationCard";
import IntroHeart from "../components/IntroHeart";
import PlayingCardIntro from "../components/PlayingCardIntro";
import PlayingCardInvitationCard from "../components/PlayingCardInvitationCard";
import MagazineEditorialIntro from "../components/MagazineEditorialIntro";
import CallaLaceIntro from "../components/CallaLaceIntro";
import CallaLaceInvitationCard from "../components/CallaLaceInvitationCard";
import ItalianIntro from "../components/ItalianIntro";
import ItalianInvitationCard from "../components/ItalianInvitationCard";
import MinimalGoldIntro from "../components/MinimalGoldIntro";
import MinimalGoldInvitationCard from "../components/MinimalGoldInvitationCard";
import GoldPrintVideoIntro from "../components/GoldPrintVideoIntro";
import GoldPrintVideoInvitationCard from "../components/GoldPrintVideoInvitationCard";
import CyrillicSvgSilkIntro from "../components/CyrillicSvgSilkIntro";
import CyrillicSvgSilkInvitationCard from "../components/CyrillicSvgSilkInvitationCard";
import PhotoCardSplitInvitationCard from "../components/PhotoCardSplitInvitationCard";
import EnvelopeFlapIntro from "../components/EnvelopeFlapIntro";
import ScratchInvitationCard from "../components/ScratchInvitationCard";
import EnvelopeFlapVideoIntro from "../components/EnvelopeFlapVideoIntro";
import PhotoZoomIntro from "../components/PhotoZoomIntro";
import LegendFantasyIntro from "../components/LegendFantasyIntro";
import LegendFantasyInvitationCard from "../components/LegendFantasyInvitationCard";
import LumiereIntro from "../components/LumiereIntro";
import LumiereInvitationCard from "../components/LumiereInvitationCard";
import DentelleIntro from "../components/DentelleIntro";
import DentelleInvitationCard from "../components/DentelleInvitationCard";
import AmoreInvitationCard from "../components/AmoreInvitationCard";
import IvoryLaceIntro from "../components/IvoryLaceIntro";
import IvoryLaceInvitationCard from "../components/IvoryLaceInvitationCard";
import BordeauxBloomIntro from "../components/BordeauxBloomIntro";
import BordeauxBloomInvitationCard from "../components/BordeauxBloomInvitationCard";
import NewlywedTimesIntro from "../components/NewlywedTimesIntro";
import NewlywedTimesInvitationCard from "../components/NewlywedTimesInvitationCard";
import KeepsakeIntro from "../components/KeepsakeIntro";
import KeepsakeInvitationCard from "../components/KeepsakeInvitationCard";
import AdriaticaIntro from "../components/AdriaticaIntro.jsx";
import AdriaticaInvitationCard from "../components/AdriaticaInvitationCard.jsx";
import AureaIntro from "../components/AureaIntro";
import AureaInvitationCard from "../components/AureaInvitationCard";
import PerlaIntro from "../components/PerlaIntro";
import PerlaInvitationCard from "../components/PerlaInvitationCard";
import PortraitBlancIntro from "../components/PortraitBlancIntro";
import PortraitBlancInvitationCard from "../components/PortraitBlancInvitationCard";
import LabudoviIntro from "../components/LabudoviIntro";
import LabudoviInvitationCard from "../components/LabudoviInvitationCard";
import PismoIntro from "../components/PismoIntro";
import PismoInvitationCard from "../components/PismoInvitationCard";
import EnvelopeFlapVideoSilkPhotoIntro from "../components/EnvelopeFlapVideoSilkPhotoIntro";
import BisernaIntro from "../components/BisernaIntro";
import BisernaInvitationCard from "../components/BisernaInvitationCard";

import SaveTheDatePetals from "../components/SaveTheDatePetals";
import SaveTheDateEnvelope from "../components/SaveTheDateEnvelope";
import SaveTheDateFilm from "../components/SaveTheDateFilm";
import SaveTheDatePhotoSlot from "../components/SaveTheDatePhotoSlot";
import SaveTheDateOvalVideo from "../components/SaveTheDateOvalVideo";
import SaveTheDateCallaLace from "../components/SaveTheDateCallaLace";
import SaveTheDateEnvelopeVideo from "../components/SaveTheDateEnvelopeVideo";
import SaveTheDatePhotoAlbum from "../components/SaveTheDatePhotoAlbum";
import SaveTheDateCinema from "../components/SaveTheDateCinema";

import BirthdayLuxuryIntro from "../components/BirthdayLuxuryIntro";
import BirthdayEvaIntro from "../components/BirthdayEvaIntro";
import BirthdayLuxuryInvitationCard from "../components/BirthdayLuxuryInvitationCard";
import BirthdayGlassIntro from "../components/BirthdayGlassIntro";
import BirthdayGlassInvitationCard from "../components/BirthdayGlassInvitationCard";
import BirthdayMarbleIntro from "../components/BirthdayMarbleIntro";
import BirthdayMarbleInvitationCard from "../components/BirthdayMarbleInvitationCard";
import BirthdayBabyIntro from "../components/BirthdayBabyIntro";
import BirthdayBabyInvitationCard from "../components/BirthdayBabyInvitationCard";
import BirthdayHeartsIntro from "../components/BirthdayHeartsIntro";
import BirthdayHeartsInvitationCard from "../components/BirthdayHeartsInvitationCard";
import BirthdayScratchIntro from "../components/BirthdayScratchIntro";
import BirthdayTeddyElegantIntro from "../components/BirthdayTeddyElegantIntro";
import BirthdayEditionIntro from "../components/BirthdayEditionIntro";
import BirthdayEditionInvitationCard from "../components/BirthdayEditionInvitationCard";
import BirthdayNoirIntro from "../components/BirthdayNoirIntro";
import BirthdayNoirInvitationCard from "../components/BirthdayNoirInvitationCard";
import BirthdayCherryIntro from "../components/BirthdayCherryIntro";
import BirthdayCherryInvitationCard from "../components/BirthdayCherryInvitationCard";
import BirthdayVelvetIntro from "../components/BirthdayVelvetIntro";
import BirthdayVelvetInvitationCard from "../components/BirthdayVelvetInvitationCard";
import BirthdayStarlightIntro from "../components/BirthdayStarlightIntro";
import BirthdayStarlightInvitationCard from "../components/BirthdayStarlightInvitationCard";
import BirthdaySatinIntro from "../components/BirthdaySatinIntro";
import BirthdaySatinInvitationCard from "../components/BirthdaySatinInvitationCard";
import BirthdayRedSatinIntro from "../components/BirthdayRedSatinIntro";
import BirthdayRedSatinInvitationCard from "../components/BirthdayRedSatinInvitationCard";
import BirthdayCreamIntro from "../components/BirthdayCreamIntro";
import BirthdayCreamInvitationCard from "../components/BirthdayCreamInvitationCard";
import BirthdayArielIntro from "../components/BirthdayArielIntro";
import BirthdayArielInvitationCard from "../components/BirthdayArielInvitationCard";
import BirthdayLittleUniverseIntro from "../components/BirthdayLittleUniverseIntro";
import BirthdayLittleUniverseInvitationCard from "../components/BirthdayLittleUniverseInvitationCard";
import BirthdayJungleBookIntro from "../components/BirthdayJungleBookIntro";
import BirthdayJungleBookInvitationCard from "../components/BirthdayJungleBookInvitationCard";
import BirthdayLionKingIntro from "../components/BirthdayLionKingIntro";
import BirthdayLionKingInvitationCard from "../components/BirthdayLionKingInvitationCard";
import WeddingBaptismSilkIntro from "../components/WeddingBaptismSilkIntro";

import FleurDeSoieIntro, { FleurDeSoieStage } from "../components/FleurDeSoieIntro";
import FleurDeSoieInvitationCard from "../components/FleurDeSoieInvitationCard";

import demoWedding from "../data/demoWedding";
import "../styles/intro.css";



const TEMPLATE_COMPONENTS = {
  floral: {
    Intro: FloralIntro,
    Invitation: FloralInvitationCard,
  },
  envelope: {
    Intro: EnvelopeIntro,
    Invitation: EnvelopeInvitationCard,
  },
  minimal: {
    Intro: MinimalIntro,
    Invitation: MinimalInvitationCard,
  },
  "fleur-de-soie": {
    Intro: FleurDeSoieIntro,
    Invitation: FleurDeSoieInvitationCard,
  },

  "photo-script": {
    Intro: PhotoScriptIntro,
    Invitation: PhotoScriptInvitationCard,
  },
  "photo-card": {
    Intro: PhotoCardIntro,
    Invitation: PhotoCardInvitationCard,
  },
  "video-band": {
    Intro: VideoBandIntro,
    Invitation: VideoBandInvitationCard,
  },
  "split-video": {
    Intro: SplitVideoIntro,
    Invitation: SplitVideoInvitationCard,
  },
  "split-image": {
    Intro: SplitImageIntro,
    Invitation: SplitImageInvitationCard,
  },
  "black-white-intro": {
    Intro: BlackWhiteIntro,
    Invitation: BlackWhiteInvitationCard,
  },
  retro: {
    Intro: RetroIntro,
    Invitation: RetroInvitationCard,
  },
  "birthday-gallery": {
    Intro: BirthdayGalleryIntro,
    Invitation: BirthdayGalleryInvitationCard,
  },
  "birthday-one-word": {
    Intro: BirthdayOneWordIntro,
    Invitation: BirthdayOneWordInvitationCard,
  },
  "birthday-split": {
    Intro: BirthdaySplitIntro,
    Invitation: BirthdaySplitInvitationCard,
  },
  angel: {
    Intro: AngelIntro,
    Invitation: AngelInvitationCard,
  },
  classic: {
    Intro: ClassicIntro,
    Invitation: ClassicInvitationCard,
  },
  editorial: {
    Intro: EditorialIntro,
    Invitation: EditorialInvitationCard,
  },
  silk: {
    Intro: SilkIntro,
    Invitation: MinimalInvitationCard,
  },
  "silk-date-flow": {
    Intro: SilkIntro,
    Invitation: SilkDateFlowInvitationCard,
  },
  "silk-minimal-split": {
    Intro: SilkIntro,
    Invitation: MinimalInvitationCardSplit,
  },
  "envelope-split": {
    Intro: EnvelopeSplitIntro,
    Invitation: MinimalInvitationCard,
  },
  "envelope-side-split": {
    Intro: EnvelopeSideSplitIntro,
    Invitation: FloralInvitationCard,
  },
  passport: {
    Intro: PassportIntro,
    Invitation: PassportInvitationCard,
  },
  "elegant-white": {
    Intro: ElegantWhiteIntro,
    Invitation: EleganWhiteInvitationCard,
  },
  "elegant-black": {
    Intro: ElegantBlackIntro,
    Invitation: ElegantBlackInvitationCard,
  },
  "birthday-party": {
    Intro: BirthdayPartyIntro,
    Invitation: BirthdaySplitInvitationCard,
  },
  "envelope-split-v2": {
    Intro: EnvelopeSplitIntroV2,
    Invitation: FloralInvitationCard,
  },
  "envelope-side-split-v2": {
    Intro: EnvelopeSideSplitIntroV2,
    Invitation: EnvelopeSideSplitV2InvitationCard,
  },
  "birthday-luxury": {
    Intro: BirthdayLuxuryIntro,
    Invitation: BirthdayLuxuryInvitationCard,
  },
  "birthday-glass-luxury": {
    Intro: BirthdayGlassIntro,
    Invitation: BirthdayGlassInvitationCard,
  },
  "birthday-marble-luxury": {
    Intro: BirthdayMarbleIntro,
    Invitation: BirthdayMarbleInvitationCard,
  },
  "dark-floral": {
    Intro: DarkFloralIntro,
    Invitation: DarkFloralInvitationCard,
  },
  "heart-floral": {
    Intro: IntroHeart,
    Invitation: FloralInvitationCard,
  },
  "magazine-editorial": {
    Intro: MagazineEditorialIntro,
    Invitation: EditorialInvitationCard,
  },
  "calla-lace": {
    Intro: CallaLaceIntro,
    Invitation: CallaLaceInvitationCard,
  },
  "italian-envelope-video": {
    Intro: ItalianIntro,
    Invitation: ItalianInvitationCard,
  },
  "wedding-baptism-silk": {
    Intro: WeddingBaptismSilkIntro,
    Invitation: MinimalInvitationCard,
  },
  "minimal-gold": {
    Intro: MinimalGoldIntro,
    Invitation: MinimalGoldInvitationCard,
  },
  "gold-print-video": {
    Intro: GoldPrintVideoIntro,
    Invitation: GoldPrintVideoInvitationCard,
  },
  "cyrillic-svg-silk": {
    Intro: CyrillicSvgSilkIntro,
    Invitation: CyrillicSvgSilkInvitationCard,
  },
  "birthday-baby-luxury": {
    Intro: BirthdayBabyIntro,
    Invitation: BirthdayBabyInvitationCard,
  },
  "playing-card": {
    Intro: PlayingCardIntro,
    Invitation: PlayingCardInvitationCard,
  },
  "photo-card-split-video": {
  Intro: SplitVideoIntro,
  Invitation: PhotoCardSplitInvitationCard,
},
"envelope-split-v2-editorial": {
  Intro: EnvelopeSplitIntroV2,
  Invitation: EditorialInvitationCard,
},

"envelope-split-v2-photo-card": {
  Intro: EnvelopeSplitIntroV2,
  Invitation: PhotoCardSplitInvitationCard,
},

  "silk-photo-script": {
    Intro: SilkIntro,
    Invitation: SilkPhotoInvitationCard,
  },
"birthday-eva": {
  Intro: BirthdayEvaIntro,
  Invitation: BirthdaySplitInvitationCard,
},
"birthday-intro": {
  Intro: BirthdayIntro,
   Invitation: BirthdayElenaInvitationCard,
},
"silk-elegant-white": {
  Intro: SilkIntro,
  Invitation: EleganWhiteInvitationCard,
},
"italian-minimal": {
  Intro: ItalianIntro,
  Invitation: MinimalInvitationCard,
},

  "monogram-video": {
    Intro: MonogramVideoIntro,
    Invitation: MonogramInvitationCard,
  },
"birthday-hearts": {
  Intro: BirthdayHeartsIntro,
  Invitation: BirthdayHeartsInvitationCard,
},
"envelope-flap": {
  Intro: EnvelopeFlapIntro,
  Invitation: ScratchInvitationCard,
},
"birthday-scratch": {
  Intro: BirthdayScratchIntro,
  Invitation: BirthdayHeartsInvitationCard,
},
"envelope-flap-minimal": {
  Intro: EnvelopeFlapIntro,
  Invitation: MinimalInvitationCard,
},
"birthday-teddy-elegant": {
  Intro: BirthdayTeddyElegantIntro,
  Invitation: BirthdayHeartsInvitationCard,
},

"envelope-flap-video-minimal": {
  Intro: EnvelopeFlapVideoIntro,
  Invitation: MinimalInvitationCard,
},

"photo-zoom-minimal": {
  Intro: PhotoZoomIntro,
  Invitation: MinimalInvitationCard,
},

"legend-fantasy": {
  Intro: LegendFantasyIntro,
  Invitation: LegendFantasyInvitationCard,
},


  "lumiere-editorial": {
    Intro: LumiereIntro,
    Invitation: LumiereInvitationCard,
  },

    "dentelle-lace": {
    Intro: DentelleIntro,
    Invitation: DentelleInvitationCard,
  },

  "birthday-edition": {
  Intro: BirthdayEditionIntro,
  Invitation: BirthdayEditionInvitationCard,
},

"birthday-noir": {
  Intro: BirthdayNoirIntro,
  Invitation: BirthdayNoirInvitationCard,
},

"birthday-cherry": {
  Intro: BirthdayCherryIntro,
  Invitation: BirthdayCherryInvitationCard,
},

"birthday-velvet-rose": {
  Intro: BirthdayVelvetIntro,
  Invitation: BirthdayVelvetInvitationCard,
},

"birthday-velvet-onyx": {
  Intro: BirthdayVelvetIntro,
  Invitation: BirthdayVelvetInvitationCard,
},

"amore-editorial": {
  Intro: EnvelopeFlapIntro,
  Invitation: AmoreInvitationCard,
},

"birthday-starlight": {
  Intro: BirthdayStarlightIntro,
  Invitation: BirthdayStarlightInvitationCard,
},
"birthday-satin": {
  Intro: BirthdaySatinIntro,
  Invitation: BirthdaySatinInvitationCard,
},

"ivory-lace": {
  Intro: IvoryLaceIntro,
  Invitation: IvoryLaceInvitationCard,
},
"bordeaux-bloom": {
  Intro: BordeauxBloomIntro,
  Invitation: BordeauxBloomInvitationCard,
},

"newlywed-times": {
  Intro: NewlywedTimesIntro,
  Invitation: NewlywedTimesInvitationCard,
},

  "birthday-red-satin": {
    Intro: BirthdayRedSatinIntro,
    Invitation: BirthdayRedSatinInvitationCard,
  },

    "birthday-cream-glass": {
    Intro: BirthdayCreamIntro,
    Invitation: BirthdayCreamInvitationCard,
  },
 "keepsake": {
    Intro: KeepsakeIntro,
    Invitation: KeepsakeInvitationCard,
  },

  "adriatica-destination": {
  Intro: AdriaticaIntro,
  Invitation: AdriaticaInvitationCard,
},

"aurea-glitter": {
  Intro: AureaIntro,
  Invitation: AureaInvitationCard,
},

"birthday-ariel": {
  Intro: BirthdayArielIntro,
  Invitation: BirthdayArielInvitationCard,
},

"birthday-little-universe": {
  Intro: BirthdayLittleUniverseIntro,
  Invitation: BirthdayLittleUniverseInvitationCard,
},

"birthday-jungle-book": {
  Intro: BirthdayJungleBookIntro,
  Invitation: BirthdayJungleBookInvitationCard,
},

"birthday-lion-king": {
  Intro: BirthdayLionKingIntro,
  Invitation: BirthdayLionKingInvitationCard,
},

 "perla-reljef": {
    Intro: PerlaIntro,
    Invitation: PerlaInvitationCard,
  },
"portrait-blanc": {
  Intro: PortraitBlancIntro,
  Invitation: PortraitBlancInvitationCard,
},
  "labudovi": {
    Intro: LabudoviIntro,
    Invitation: LabudoviInvitationCard,
  },
    "pismo": {
    Intro: PismoIntro,
    Invitation: PismoInvitationCard,
  },

  "envelope-flap-video-silk-photo": {
  Intro: EnvelopeFlapVideoSilkPhotoIntro,
  Invitation: SilkPhotoInvitationCard,
 },

   "biserna": {
    Intro: BisernaIntro,
    Invitation: BisernaInvitationCard,
  },
 
};

const isObject = (value) =>
  value && typeof value === "object" && !Array.isArray(value);

function deepMerge(base, override) {
  if (Array.isArray(base) && Array.isArray(override)) {
    const maxLength = Math.max(base.length, override.length);

    return Array.from({ length: maxLength }, (_, index) => {
      if (override[index] === undefined) return base[index];
      if (base[index] === undefined) return override[index];

      return deepMerge(base[index], override[index]);
    });
  }

  if (isObject(base) && isObject(override)) {
    return Object.keys(override).reduce(
      (acc, key) => {
        acc[key] = deepMerge(acc[key], override[key]);
        return acc;
      },
      { ...base }
    );
  }

  return override !== undefined ? override : base;
}

function getLocalizedInvitation(invitation, language) {
  if (!invitation) return invitation;

  const translations = invitation.details?.translations || {};
  const translation = translations[language];

  if (!translation) return invitation;

  const { details: translatedDetails, ...rootTranslation } = translation;

  return {
    ...invitation,
    ...rootTranslation,
    details: deepMerge(invitation.details || {}, translatedDetails || {}),
  };
}

function WeddingPage() {
  const { slug } = useParams();

  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const [showInvitation, setShowInvitation] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const [envelopeRevealed, setEnvelopeRevealed] = useState(false);
  const [language, setLanguage] = useState("sr");

  const introTimeoutRef = useRef(null);
  const audioRef = useRef(null);
const photoZoomCardRef = useRef(null);

  const invitation = useMemo(() => {
    return demoWedding.find((item) => item.slug === slug);
  }, [slug]);
const templateKey = invitation?.template || "envelope";

useLayoutEffect(() => {
  if (templateKey !== "photo-zoom-minimal") return;

  const html = document.documentElement;
  const previousScrollBehavior = html.style.scrollBehavior;

  html.style.scrollBehavior = "auto";
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  html.style.scrollBehavior = previousScrollBehavior;

  if (showInvitation) {
    photoZoomCardRef.current?.focus({ preventScroll: true });
  }
}, [templateKey, slug, showInvitation]);

const musicSrc =
  invitation?.musicSrc ||
  invitation?.details?.saveTheDate?.musicSrc ||
  "";

const playInvitationMusic = () => {
  if (!musicSrc || !audioRef.current || musicStarted) return;

  const musicVolume = templateKey === "cyrillic-svg-silk" ? 0.32 : 0.45;

  audioRef.current.muted = false;
  audioRef.current.volume = musicVolume;

  audioRef.current
    .play()
    .then(() => {
      setMusicStarted(true);
    })
    .catch((error) => {
      console.error("Muzika nije pokrenuta:", error);
    });
};
  useEffect(() => {
    let wasPlayingBeforeHidden = false;

    const pauseMusic = () => {
      if (audioRef.current && !audioRef.current.paused) {
        wasPlayingBeforeHidden = true;
        audioRef.current.pause();
      }
    };

    const resumeMusic = () => {
      if (!wasPlayingBeforeHidden) return;
      if (!audioRef.current) return;

      audioRef.current.muted = false;

      audioRef.current
        .play()
        .then(() => {
          setMusicStarted(true);
          wasPlayingBeforeHidden = false;
        })
        .catch((error) => {
          console.error("Muzika nije ponovo pokrenuta:", error);
        });
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseMusic();
      } else {
        resumeMusic();
      }
    };

    window.addEventListener("pagehide", pauseMusic);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (introTimeoutRef.current) {
        clearTimeout(introTimeoutRef.current);
      }

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }

      window.removeEventListener("pagehide", pauseMusic);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!invitation) return;

    if (invitation.type === "birthday") {
  document.title = `${invitation.brideName} | Pozivnica`;
} else if (invitation.type === "save-the-date") {
  document.title = `${invitation.brideName} & ${invitation.groomName} | Save the Date`;
} else {
  document.title = `${invitation.brideName} & ${invitation.groomName} | Pozivnica`;
}

    setIsIntroOpen(false);
    setShowInvitation(false);
    setMusicStarted(false);
    setEnvelopeRevealed(false);
    setLanguage(invitation.details?.defaultLanguage || "sr");

    if (introTimeoutRef.current) {
      clearTimeout(introTimeoutRef.current);
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.muted = false;
    }
  }, [invitation]);

  useEffect(() => {
    if (!invitation) return;

    const templateKey = invitation.template || "envelope";

    // Samo Angel template — ostali ostaju po starom
    if (templateKey !== "angel") return;

    // Ako nema muzike ili je već pokrenuta, ne dodajemo listenere
    if (!invitation.musicSrc || musicStarted) return;

    const events = ["click", "touchstart", "wheel"];

    const handleFirstInteraction = () => {
      playInvitationMusic();

      events.forEach((eventName) => {
        document.removeEventListener(eventName, handleFirstInteraction);
      });
    };

    events.forEach((eventName) => {
      document.addEventListener(eventName, handleFirstInteraction, {
        passive: true,
      });
    });

    return () => {
      events.forEach((eventName) => {
        document.removeEventListener(eventName, handleFirstInteraction);
      });
    };
  }, [invitation, musicStarted]);


  if (!invitation) {
    return <div className="wedding-page">Pozivnica nije pronađena.</div>;
  }

  

  const localizedInvitation = getLocalizedInvitation(invitation, language);
  
const audioNode = musicSrc ? (
  <audio ref={audioRef} loop preload="none">
    <source src={musicSrc} type="audio/mpeg" />
  </audio>
) : null;

/* ===============================
   SAVE THE DATE
================================ */

if (templateKey === "save-the-date-petals") {
  return (
    <div className="wedding-page save-the-date-page"
      onClickCapture={playInvitationMusic}
    >
      {audioNode}

      <SaveTheDatePetals
        key={slug}
        slug={slug}
        brideName={localizedInvitation.brideName}
        groomName={localizedInvitation.groomName}
        weddingDate={localizedInvitation.weddingDate}
        venue={localizedInvitation.venue}
        script={localizedInvitation.script || "latin"}
        details={localizedInvitation.details}
      />
    </div>
  );
}

if (templateKey === "save-the-date-envelope") {
  return (
    <div className="wedding-page save-the-date-page"
    onClickCapture={playInvitationMusic}
    >
      {audioNode}

      <SaveTheDateEnvelope
        key={slug}
        slug={slug}
        brideName={localizedInvitation.brideName}
        groomName={localizedInvitation.groomName}
        weddingDate={localizedInvitation.weddingDate}
        venue={localizedInvitation.venue}
        script={localizedInvitation.script || "latin"}
        details={localizedInvitation.details}
      />
    </div>
  );
}
if (templateKey === "save-the-date-film") {
  return (
    <div className="wedding-page save-the-date-page"
    onClickCapture={playInvitationMusic}
    >
      {audioNode}

      <SaveTheDateFilm
        key={slug}
        brideName={localizedInvitation.brideName}
        groomName={localizedInvitation.groomName}
        weddingDate={localizedInvitation.weddingDate}
        venue={localizedInvitation.venue}
        script={localizedInvitation.script || "latin"}
        details={localizedInvitation.details}
      />
    </div>
  );
}

if (templateKey === "save-the-date-photo-slot") {
  return (
    <div className="wedding-page save-the-date-page">
      {audioNode}

      <SaveTheDatePhotoSlot
        key={slug}
        brideName={localizedInvitation.brideName}
        groomName={localizedInvitation.groomName}
        weddingDate={localizedInvitation.weddingDate}
        venue={localizedInvitation.venue}
        script={localizedInvitation.script || "latin"}
        details={localizedInvitation.details}
        onStartMusic={playInvitationMusic}
      />
    </div>
  );
}

if (templateKey === "save-the-date-oval-video") {
  return (
    <div className="wedding-page save-the-date-page" onClickCapture={playInvitationMusic}>
      {audioNode}
      <SaveTheDateOvalVideo
        key={slug}
        brideName={localizedInvitation.brideName}
        groomName={localizedInvitation.groomName}
        weddingDate={localizedInvitation.weddingDate}
        venue={localizedInvitation.venue}
        script={localizedInvitation.script || "latin"}
        details={localizedInvitation.details}
      />
    </div>
  );
}

if (templateKey === "save-the-date-calla-lace") {
  return (
    <div
      className="wedding-page save-the-date-page save-the-date-calla-lace-page"
      onClickCapture={playInvitationMusic}
    >
      {audioNode}

      <SaveTheDateCallaLace
        key={slug}
        brideName={localizedInvitation.brideName}
        groomName={localizedInvitation.groomName}
        weddingDate={localizedInvitation.weddingDate}
        venue={localizedInvitation.venue}
        script={localizedInvitation.script || "latin"}
        details={localizedInvitation.details}
      />
    </div>
  );
}

if (templateKey === "save-the-date-envelope-video") {
  return (
    <div className="wedding-page save-the-date-page">
      {audioNode}

      <SaveTheDateEnvelopeVideo
        key={slug}
        slug={slug}
        brideName={localizedInvitation.brideName}
        groomName={localizedInvitation.groomName}
        weddingDate={localizedInvitation.weddingDate}
        venue={localizedInvitation.venue}
        script={localizedInvitation.script || "latin"}
        details={localizedInvitation.details}
        onStartMusic={playInvitationMusic}
      />
    </div>
  );
}
if (templateKey === "save-the-date-cinema") {
  return (
    <div className="wedding-page save-the-date-page save-the-date-cinema-page">
      {audioNode}
      <SaveTheDateCinema
        key={slug}
        brideName={localizedInvitation.brideName}
        groomName={localizedInvitation.groomName}
        weddingDate={localizedInvitation.weddingDate}
        venue={localizedInvitation.venue}
        script={localizedInvitation.script || "latin"}
        details={localizedInvitation.details}
        musicStarted={musicStarted}
        onStartMusic={playInvitationMusic}
      />
    </div>
  );
}
if (templateKey === "save-the-date-photo-album") {
  return (
    <div className="wedding-page save-the-date-page">
      {audioNode}

      <SaveTheDatePhotoAlbum
        key={slug}
        slug={slug}
        brideName={localizedInvitation.brideName}
        groomName={localizedInvitation.groomName}
        weddingDate={localizedInvitation.weddingDate}
        venue={localizedInvitation.venue}
        details={localizedInvitation.details}
        onStartMusic={playInvitationMusic}
      />
    </div>
  );
}
/* ===============================
   STANDARD TEMPLATES
================================ */

const template =
  TEMPLATE_COMPONENTS[templateKey] || TEMPLATE_COMPONENTS.envelope;

const IntroComponent = template.Intro;
const InvitationComponent = template.Invitation;

  // Samo ovaj slug koristi posebno dugme za pokretanje muzike.
const usesManualIntroMusic =
  invitation.slug === "nina-milan" ||
  invitation.slug === "lara-1" ||
  invitation.slug === "relja";

  const handleIntroOpen = () => {
    setIsIntroOpen(true);

    // Kod nina-milan muzika se pokreće isključivo posebnim dugmetom.
    if (!usesManualIntroMusic) {
      playInvitationMusic();
    }

    if (introTimeoutRef.current) {
      clearTimeout(introTimeoutRef.current);
    }

    introTimeoutRef.current = setTimeout(() => {
      setShowInvitation(true);
    }, 1600);
  };

  const handleIntroEnter = () => {
    if (introTimeoutRef.current) {
      clearTimeout(introTimeoutRef.current);
    }

    // Kod nina-milan klik na pozivnicu ne pokreće muziku.
    if (!usesManualIntroMusic) {
      playInvitationMusic();
    }

    setShowInvitation(true);
  };

  const canSwitchLanguage =
    invitation.details?.showLanguageSwitcher &&
    invitation.details?.translations &&
    Object.keys(invitation.details.translations).length > 0;

  const languageLabels = invitation.details?.languageLabels || {
    sr: "SR",
    en: "EN",
  };

  const languages = invitation.details?.languages || [
    "sr",
    ...Object.keys(invitation.details?.translations || {}),
  ];

  
const jovanaOliverLanguageToggle =
  invitation.slug === "jovana-oliver" && canSwitchLanguage ? (
    <div
      role="group"
      aria-label="Jezik / Sprache"
      style={{
        position: "fixed",
        top: "max(14px, env(safe-area-inset-top))",
        right: 14,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: 3,
        padding: 4,
        borderRadius: 30,
        border: "1px solid rgba(244,232,200,0.55)",
        background: "rgba(32,38,29,0.80)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        boxShadow: "0 8px 24px rgba(0,0,0,0.16)",
      }}
    >
      {languages.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          aria-label={
            lang === "de" ? "Deutsch" : "Srpski (ijekavica)"
          }
          style={{
            border: "none",
            cursor: "pointer",
            minWidth: 43,
            minHeight: 38,
            padding: "7px 10px",
            borderRadius: 25,
            fontWeight: 700,
            letterSpacing: "0.08em",
            fontSize: 12,
            color: language === lang ? "#2F352A" : "#FFFDF7",
            background:
              language === lang ? "#F4E8C8" : "transparent",
          }}
        >
          {languageLabels[lang] || lang.toUpperCase()}
        </button>
      ))}
    </div>
  ) : null;


  const introProps = {
    brideName: localizedInvitation.brideName,
    groomName: localizedInvitation.groomName,
    childName: localizedInvitation.childName,
    backgroundImage: localizedInvitation.backgroundImage,
    weddingDate: localizedInvitation.weddingDate,
    weddingTime: localizedInvitation.weddingTime,
    venue: localizedInvitation.venue,
    introText: localizedInvitation.introText,
    videoSrc: localizedInvitation.videoSrc,
    image: localizedInvitation.image,
    imageSrc: localizedInvitation.image,
    image1: localizedInvitation.image1,
    image2: localizedInvitation.image2,
    image3: localizedInvitation.image3,
    onEnter: handleIntroEnter,
    onStartMusic: playInvitationMusic,
    musicStarted,
    hasMusic: Boolean(invitation.musicSrc),
    isOpen: isIntroOpen,
    onOpen: handleIntroOpen,
    slug: localizedInvitation.slug,
    introPreviewImage: localizedInvitation.introPreviewImage,
    fontMode: localizedInvitation.fontMode,
    details: localizedInvitation.details,
    script: localizedInvitation.script,
    babyImage: localizedInvitation.babyImage,
    partyGender: localizedInvitation.partyGender,
    introNamesSvg: localizedInvitation.introNamesSvg,
sliderImages: localizedInvitation.details?.sliderImages || [],
    // LANGUAGE SWITCHER — prosleđuje se intro template-u
    language,
    onLanguageChange: setLanguage,
    showLanguageSwitcher: canSwitchLanguage,
    languages,
    languageLabels,
  };

  const invitationProps = {
    brideName: localizedInvitation.brideName,
    groomName: localizedInvitation.groomName,
    childName: localizedInvitation.childName,
    weddingDate: localizedInvitation.weddingDate,
    weddingTime: localizedInvitation.weddingTime,
    venue: localizedInvitation.venue,
    details: localizedInvitation.details,
    backgroundImage: localizedInvitation.backgroundImage,
    image: localizedInvitation.image,
    imageSrc: localizedInvitation.image,
    videoSrc: localizedInvitation.videoSrc,
    rsvpVideoSrc: localizedInvitation.rsvpVideoSrc,
    slug: localizedInvitation.slug,
    type: localizedInvitation.type,
    image1: localizedInvitation.image1,
    image2: localizedInvitation.image2,
    image3: localizedInvitation.image3,
    script: localizedInvitation.script,

    // Korisno kasnije ako želiš da i invitation card koristi jezik
    language,
  };

  const angelMusicText =
    language === "en"
      ? musicStarted
        ? "Music playing"
        : "Play music"
      : musicStarted
        ? "Muzika svira"
        : "Pusti muziku";

  const angelMusicButton =
    templateKey === "angel" && invitation.musicSrc ? (
      <button
        type="button"
        className={`angel-music-floating-btn ${
          musicStarted ? "is-playing" : ""
        }`}
        onClick={playInvitationMusic}
        aria-label={angelMusicText}
      >
        <span>♪</span>
        {angelMusicText}
      </button>
    ) : null;

    if (templateKey === "amore-editorial") {
  const amore = localizedInvitation.details?.amore || {};

  return (
    <div className="wedding-page wedding-page--amore">
      {audioNode}

      <div
        className={
          "amr-card-layer" +
          (showInvitation ? " amr-is-interactive" : "")
        }
        aria-hidden={!showInvitation}
   inert={!showInvitation}
      >
   <InvitationComponent
  key={slug}
  {...invitationProps}
  introReady={showInvitation}
  introOpening={envelopeRevealed || showInvitation}
/>
      </div>

      {!showInvitation && (
        <IntroComponent
          key={slug}
          {...introProps}
          slug={amore.envelopeAssetSlug || slug}
          openHint={
            amore.openHint ||
            (localizedInvitation.script === "cyrillic"
              ? "Додирните да отворите писмо"
              : "Dodirnite da otvorite pismo")
          }
          onStartMusic={playInvitationMusic}
          onReveal={() => setEnvelopeRevealed(true)}
          onEnter={handleIntroEnter}
        />
      )}
    </div>
  );
}


  // DENTELLE — pravi InvitationCard je ispod četiri krila.
  if (templateKey === "dentelle-lace") {
    return (
      <div className="wedding-page wedding-page--dentelle">
        {audioNode}

        <div
          className={
            "dentelle-card-layer" +
            (envelopeRevealed ? " is-revealed" : "") +
            (showInvitation ? " is-interactive" : "")
          }
          aria-hidden={!showInvitation}
          inert={!showInvitation}
        >
          <InvitationComponent
            {...invitationProps}
            introReady={showInvitation}
          />
        </div>

        {!showInvitation && (
          <IntroComponent
            key={slug}
            {...introProps}
            onStartMusic={playInvitationMusic}
            onReveal={() => setEnvelopeRevealed(true)}
            onEnter={handleIntroEnter}
          />
        )}
      </div>
    );
  }

if (templateKey === "fleur-de-soie") {
  return (
    <div className="wedding-page">
      {audioNode}
      <FleurDeSoieStage
        key={slug}
        Intro={IntroComponent}
        Invitation={InvitationComponent}
        introProps={introProps}
        invitationProps={{
          ...invitationProps,
          rsvpDeadline: localizedInvitation.rsvpDeadline,
        }}
        audioRef={audioRef}
        hasMusic={Boolean(musicSrc)}
      />
    </div>
  );
}

if (templateKey === "bordeaux-bloom") {
  return (
    <div className="wedding-page">
      {audioNode}
      {envelopeRevealed && (
        <InvitationComponent {...invitationProps} />
      )}
      {!showInvitation && (
        <IntroComponent
          key={slug}
          {...introProps}
          onReveal={() => setEnvelopeRevealed(true)}
          onEnter={handleIntroEnter}
        />
      )}
    </div>
  );
}

if (templateKey === "newlywed-times") {
  return (
    <div className="wedding-page wedding-page--newlywed">
      {audioNode}
      {envelopeRevealed && (
        <div
          className="nwt-card-layer"
          aria-hidden={!showInvitation}
          inert={!showInvitation}
        >
          <InvitationComponent
            key={slug}
            {...invitationProps}
            introReady={showInvitation}
          />
        </div>
      )}
      {!showInvitation && (
        <IntroComponent
          key={slug}
          {...introProps}
          onReveal={() => setEnvelopeRevealed(true)}
          onEnter={handleIntroEnter}
        />
      )}
    </div>
  );
}

  if (templateKey === "angel" || templateKey === "classic") {
    return (
      <div className="wedding-page">
        {audioNode}
        {angelMusicButton}
        <IntroComponent {...introProps} />
        <InvitationComponent {...invitationProps} />
      </div>
    );
  }

if (
  templateKey === "envelope-flap" ||
  templateKey === "envelope-flap-minimal"
) {
  return (
    <div className="wedding-page">
      {audioNode}

    <InvitationComponent
  {...invitationProps}
  onLanguageChange={setLanguage}
/>

      <IntroComponent
        key={slug}
        {...introProps}
        onStartMusic={playInvitationMusic}
        onReveal={() => setEnvelopeRevealed(true)}
        onEnter={handleIntroEnter}
      />
    </div>
  );
}

if (
  templateKey === "envelope-split" ||
      
    templateKey === "envelope-split-v2" ||
     templateKey === "envelope-split-v2-photo-card" ||
    templateKey === "envelope-split-v2-editorial" ||
    templateKey === "envelope-side-split" ||
    templateKey === "envelope-side-split-v2" ||
templateKey === "italian-envelope-video" ||
templateKey === "italian-minimal"
  ) {
    return (
      <div className="wedding-page">
        {audioNode}

        <div
          className={`envelope-card-layer ${
            envelopeRevealed ? "is-revealed" : ""
          }`}
        >
          <InvitationComponent {...invitationProps} />
        </div>

        <IntroComponent
          {...introProps}
          onStartMusic={playInvitationMusic}
          onEnter={handleIntroEnter}
          onReveal={() => setEnvelopeRevealed(true)}
        />
      </div>
    );
  }
if (templateKey === "photo-zoom-minimal") {
  return (
    <div className="wedding-page wedding-page--photo-zoom">
      {audioNode}

      {!showInvitation ? (
        <IntroComponent key={slug} {...introProps} />
      ) : (
        <div
          ref={photoZoomCardRef}
          className="photo-zoom-card-reveal"
          tabIndex={-1}
          role="region"
          aria-label={
            localizedInvitation.script === "cyrillic"
              ? "Позивница"
              : "Pozivnica"
          }
        >
          <InvitationComponent {...invitationProps} />
        </div>
      )}
    </div>
  );
}

 if (templateKey === "birthday-red-satin") {
    return (
      <div className="wedding-page brs-page brs-motion-ready" key={slug}>
        {audioNode}

        {(envelopeRevealed || showInvitation) && (
          <div
            className="brs-card-layer"
            aria-hidden={!showInvitation}
            inert={!showInvitation}
          >
            <InvitationComponent
              {...invitationProps}
              introReady={showInvitation}
              audioRef={audioRef}
              hasMusic={Boolean(musicSrc)}
            />
          </div>
        )}

        {!showInvitation && (
          <IntroComponent
            {...introProps}
            onReveal={() => setEnvelopeRevealed(true)}
            onEnter={() => setShowInvitation(true)}
          />
        )}
      </div>
    );
  }

  if (templateKey === "portrait-blanc") {
  return (
    <div className="wedding-page wedding-page--portrait-blanc">
      {audioNode}
      <IntroComponent key={slug} {...introProps}>
        <InvitationComponent {...invitationProps} />
      </IntroComponent>
    </div>
  );
}
  if (templateKey === "pismo") {
    return (
      <div className="wedding-page wedding-page--pismo">
        {audioNode}
        <IntroComponent key={slug} {...introProps}>
          <InvitationComponent {...invitationProps} />
        </IntroComponent>
      </div>
    );
  }

    if (templateKey === "biserna") {
    return (
      <div key={slug} className="wedding-page wedding-page--biserna">
        {audioNode}
        <IntroComponent {...introProps} audioRef={audioRef}>
          <InvitationComponent {...invitationProps} />
        </IntroComponent>
      </div>
    );
  }
  
  if (templateKey === "labudovi") {
    return (
      <div className="wedding-page wedding-page--labudovi">
        {audioNode}
        <IntroComponent key={slug} {...introProps}>
          <InvitationComponent {...invitationProps} />
        </IntroComponent>
      </div>
    );
  }
  if (templateKey === "adriatica-destination" && slug === "valerija-marko") {
    return (
      <div className="wedding-page wedding-page--adriatica">
        {audioNode}
        <InvitationComponent
          key={slug}
          {...invitationProps}
          introReady={showInvitation}
          revealOrnament={envelopeRevealed || showInvitation}
          intro={
            !showInvitation && (
              <IntroComponent
                {...introProps}
                overCover
                onReveal={() => setEnvelopeRevealed(true)}
                onEnter={() => setShowInvitation(true)}
              />
            )
          }
        />
      </div>
    );
  }


return (
  <div className="wedding-page">
    {audioNode}

  {!showInvitation && jovanaOliverLanguageToggle}

    {!showInvitation ? (
      <IntroComponent {...introProps} />
    ) : (
      <InvitationComponent {...invitationProps} />
    )}
  </div>
);

}

export default WeddingPage;
