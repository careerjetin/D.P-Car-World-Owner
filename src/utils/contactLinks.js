export const buildLeadMessage = ({
  source,
  enquiryType,
  vehicleName,
  vehiclePrice,
  budget,
  timeline,
  name,
  phone,
  message,
}) => {
  const lines = [
    "Hello DP Car World Team,",
    "",
    `Inquiry Source: ${source || "Website"}`,
    enquiryType ? `Enquiry Type: ${enquiryType}` : "",
    vehicleName ? `Vehicle: ${vehicleName}` : "",
    vehiclePrice ? `Budget/Price: ${vehiclePrice}` : "",
    budget ? `Budget Range: ${budget}` : "",
    timeline ? `Buying Timeline: ${timeline}` : "",
    name ? `Name: ${name}` : "",
    phone ? `Phone: ${phone}` : "",
    message ? `Message: ${message}` : "",
    "",
    "Please contact me with complete details.",
  ].filter(Boolean);

  return lines.join("\n");
};

export const buildWhatsAppUrl = (phone, text) => `https://wa.me/91${phone}?text=${encodeURIComponent(text)}`;

export const buildMailToUrl = (email, subject, body) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
