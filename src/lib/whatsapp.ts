import type { Locale } from "@/lib/i18n/config";

const DEFAULT_WHATSAPP_NUMBER = "918010084418";

export function buildWhatsAppUrl(
  message: string,
  phoneE164NoPlus = DEFAULT_WHATSAPP_NUMBER
): string {
  const cleanDigits = phoneE164NoPlus.replace(/\D/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function getProductEnquiryWhatsAppUrl(params: {
  locale: Locale;
  productName: string;
  sku: string;
  purity: string;
  weightRange: string;
  phoneNumber?: string;
}): string {
  const { locale, productName, sku, purity, weightRange, phoneNumber } = params;
  const message =
    locale === "mr"
      ? `नमस्कार णमो गोल्ड & डायमंड, मला "${productName}" (${sku} | ${purity} | वजन: ${weightRange}) या दागिन्याबद्दल माहिती हवी आहे.`
      : `Hello Namo Gold & Diamond, I would like to enquire about "${productName}" (${sku} | ${purity} | Weight: ${weightRange}).`;
  return buildWhatsAppUrl(message, phoneNumber);
}

export function getGeneralWhatsAppUrl(
  locale: Locale,
  phoneNumber?: string
): string {
  const message =
    locale === "mr"
      ? "नमस्कार णमो गोल्ड & डायमंड, मला काल्डा कॉर्नर शोरूम आणि दागिन्यांच्या कलेक्शनबद्दल माहिती हवी आहे."
      : "Hello Namo Gold & Diamond, I would like to know more about your collections and Kalda Corner showroom.";
  return buildWhatsAppUrl(message, phoneNumber);
}

export function getCareerWhatsAppUrl(params: {
  locale: Locale;
  roleTitle: string;
  phoneNumber?: string;
}): string {
  const { locale, roleTitle, phoneNumber } = params;
  const message =
    locale === "mr"
      ? `नमस्कार णमो गोल्ड & डायमंड, मला "${roleTitle}" या पदासाठी (थेट मुलाखत / करिअर) अर्ज करायचा आहे.`
      : `Hello Namo Gold & Diamond, I would like to apply for the "${roleTitle}" position.`;
  return buildWhatsAppUrl(message, phoneNumber);
}
