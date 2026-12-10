import emailjs from "@emailjs/browser";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEnquiry = ({ name, email }) => Boolean(name?.trim()) && EMAIL_PATTERN.test(email?.trim() || "");

/*
 * Sends an enquiry through EmailJS with the same template fields the site
 * used before (name, reply_to, subject, message), so the existing template
 * keeps working. Keys come from VITE_EMAILJS_* environment variables.
 */
export const sendEnquiry = ({ name, email, topics = [], business, website, message }) => {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    return Promise.reject(new Error("EmailJS is not configured"));
  }

  const body = [
    business && `Business: ${business}`,
    website && `Website: ${website}`,
    message,
  ]
    .filter(Boolean)
    .join("\n\n");

  return emailjs.send(
    serviceId,
    templateId,
    {
      name: name.trim(),
      reply_to: email.trim(),
      subject: topics.length ? topics.join(", ") : "Website enquiry",
      message: body || "(no message)",
    },
    { publicKey }
  );
};
