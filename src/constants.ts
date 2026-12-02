export const NAME = "Nure Alam Siddiqi";
export const EMAIL = "rony.opq@gmail.com";
export const PHONE_DISPLAY = "+880 1711-335951";
export const PHONE_HREF = "tel:+8801711335951";
export const WHATSAPP_DISPLAY = "+880 1712-417417";
export const WHATSAPP_NUMBER = "8801712417417";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}`;
export const LOCATION = "Noakhali, Bangladesh";

export const EMAIL_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Professional opportunity — Nure Alam Siddiqi"
)}`;

export const RESUME_URL = `${import.meta.env.BASE_URL}nure-alam-siddiqi-cv.pdf`;
export const PROFILE_TITLE = "Nure Alam Siddiqi — MEAL, Media & Strategic Communication";
export const PROFILE_SHARE_TEXT =
  "Development-sector professional with 10+ years of experience across MEAL, programme delivery, humanitarian response and strategic communication.";

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/ronysiddiqi",
  email: EMAIL_HREF,
  whatsapp: WHATSAPP_HREF,
  phone: PHONE_HREF,
} as const;
