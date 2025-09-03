import { useEffect, useState } from "react";
import { translations } from "./i18n";

export function useTranslation(language) {
  const [labels, setLabels] = useState(translations.English); // default English
  const [loading, setLoading] = useState(true);
  const [cache, setCache] = useState({}); // store direct translations

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    // Case 1: English
    if (language === "en") {
      if (isMounted) {
        setLabels(translations.English);
        setLoading(false);
      }
      return;
    }

    // Case 2: Predefined dictionary exists
    if (translations[language]) {
      if (isMounted) {
        setLabels(translations[language]);
        setLoading(false);
      }
      return;
    }

    // Case 3: Fetch translation for whole i18n dict
    const fetchTranslations = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5005/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            q: Object.values(translations.English),
            source: "en",
            target: language,
            format: "text",
          }),
        });

        const data = await res.json();
        if (Array.isArray(data.translatedText)) {
          const mapped = Object.keys(translations.English).reduce((acc, key, i) => {
            acc[key] = data.translatedText[i];
            return acc;
          }, {});
          if (isMounted) {
            setLabels(mapped);
            setLoading(false);
          }
        } else {
          if (isMounted) {
            setLabels(translations.English);
            setLoading(false);
          }
        }
      } catch (err) {
        console.error("Translation failed:", err);
        if (isMounted) {
          setLabels(translations.English);
          setLoading(false);
        }
      }
    };

    fetchTranslations();

    return () => {
      isMounted = false;
    };
  }, [language]);

  // ✅ Translate function (raw text or label)
  const translate = async (text) => {
    // If already in i18n dictionary
    if (labels[text]) return labels[text];

    // If already cached
    if (cache[text]) return cache[text];

    // If language is English → return original
    if (language === "en") return text;

    // Otherwise fetch single translation
    try {
      const res = await fetch("http://127.0.0.1:5005/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          q: [text],
          source: "en",
          target: language,
          format: "text",
        }),
      });

      const data = await res.json();
      if (Array.isArray(data.translatedText)) {
        const translated = data.translatedText[0];
        setCache((prev) => ({ ...prev, [text]: translated })); // cache it
        return translated;
      }
    } catch (err) {
      console.error("Direct translation failed:", err);
    }

    return text; // fallback
  };

  return { labels, loading, translate };
}
