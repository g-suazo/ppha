import { useEffect } from "react";

const TAWK_SCRIPT_ID = "tawk-to-chat";
const TAWK_WIDGET_SRC =
  "https://embed.tawk.to/6a062fac2df0a01c36f9e075/1jok2keo7";

export default function TawkChat() {
  useEffect(() => {
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    if (document.getElementById(TAWK_SCRIPT_ID)) return undefined;

    const script = document.createElement("script");
    script.id = TAWK_SCRIPT_ID;
    script.async = true;
    script.src = TAWK_WIDGET_SRC;
    script.charset = "UTF-8";
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return null;
}
