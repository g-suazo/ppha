import { useMemo } from "react";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function useFormProgress(formData) {
  return useMemo(() => {
    const fields = {
      username: Boolean(formData.username.trim()),
      phone: Boolean(formData.phone.trim()),
      email: emailPattern.test(formData.email.trim()),
      password: formData.password.length >= 8,
      confirmPassword:
        Boolean(formData.confirmPassword) &&
        formData.confirmPassword === formData.password,
      websiteOption: Boolean(formData.websiteOption),
      activePlayers: Number(formData.activePlayers) >= 1,
      termsAccepted: formData.termsAccepted,
      privacyAccepted: formData.privacyAccepted,
    };

    const completedFields = Object.values(fields).filter(Boolean).length;

    return {
      completedFields,
      fields,
      percentage: Math.round((completedFields / Object.keys(fields).length) * 100),
      totalFields: Object.keys(fields).length,
    };
  }, [formData]);
}
