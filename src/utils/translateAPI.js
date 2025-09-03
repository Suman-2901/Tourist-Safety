// src/utils/translateAPI.js
export const batchTranslate = async (texts, language = "en", apiKey = "") => {
  if (!texts.length) return {};
  try {
    const res = await fetch("http://localhost:5005/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        q: texts,
        source: "auto",
        target: language,
        format: "text",
        api_key: apiKey,
      }),
    });

    const data = await res.json();
    if (Array.isArray(data.translatedText)) {
      const result = {};
      texts.forEach((text, idx) => {
        result[text] = data.translatedText[idx];
      });
      return result;
    }
    return {};
  } catch (err) {
    console.error("Translation failed:", err);
    return {};
  }
};
