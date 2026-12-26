// Client-supplied MyZone gym photos (Dec 2026), served locally from
// /public/photos. These are the only photos the client wants on the site.
// Converted from the originals to web-sized WebP (longest edge max 1600px,
// never upscaled, q80, EXIF orientation applied, metadata stripped).
//
// Imported statically (not as string paths) so Next.js derives intrinsic
// width/height (kills CLS guesswork) and auto-generates a blurDataURL -
// enabling placeholder="blur" with no manual base64.
import type { StaticImageData } from "next/image";
import kladkovyStroj from "@/public/photos/kladkovy-stroj.webp";
import koupelna from "@/public/photos/koupelna.webp";
import legPress from "@/public/photos/leg-press.webp";
import odpocivarna from "@/public/photos/odpocivarna.webp";
import posilovna from "@/public/photos/posilovna.webp";
import posilovnaBezeckyPas from "@/public/photos/posilovna-bezecky-pas.webp";
import sprcha from "@/public/photos/sprcha.webp";

export const gymPhotos: readonly StaticImageData[] = [
  posilovna,
  kladkovyStroj,
  legPress,
  odpocivarna,
  koupelna,
  sprcha,
];

// Facility cards in components/sections/Vybaveni.tsx, in order:
//   0 Silový trénink  - main room with squat rack
//   1 Kladky & stroje - cable / lat pulldown station
//   2 Kardio & mobilita - treadmill, cropped from the main room photo (card
//     and photo are both 4:3, so object-position alone could not reframe it)
//   3 Volné váhy      - weight plates & barbell next to the leg press
export const facilityPhotos: readonly StaticImageData[] = [
  posilovna,
  kladkovyStroj,
  posilovnaBezeckyPas,
  legPress,
];
