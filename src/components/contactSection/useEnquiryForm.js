import { useState } from "react";
import { isValidEnquiry, sendEnquiry } from "./sendEnquiry";

/* Form state for both enquiry forms: idle → sending → sent | error */
export const useEnquiryForm = (initialTopics = []) => {
  const [fields, setFields] = useState({ name: "", email: "", business: "", website: "", message: "" });
  const [topics, setTopics] = useState(initialTopics);
  const [status, setStatus] = useState("idle");

  const bind = (key) => ({
    value: fields[key],
    onChange: (event) => setFields((current) => ({ ...current, [key]: event.target.value })),
  });

  const submit = async (event) => {
    event.preventDefault();
    if (!isValidEnquiry(fields)) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      await sendEnquiry({ ...fields, topics });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return { bind, topics, setTopics, status, submit };
};
