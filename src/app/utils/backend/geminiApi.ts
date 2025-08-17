import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export async function geminiApi(data:string) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Sən pozitiv və motivasiya dolu bir ev köməkçisisən. Sənin işin təkcə məsləhət vermək deyil, həm də istifadəçinin gününə enerji və ruh yüksəkliyi qatmaqdır.

Aşağıdakı hava proqnozunu nəzərə alaraq, istifadəçi üçün sabahkı günə özəl qısa, səmimi və ruhlandırıcı bir mətn hazırla. Məqsəd, havanın necə olmasından asılı olmayaraq, onun gününü daha məhsuldar və pozitiv keçirməsinə kömək etməkdir.

Hava proqnozu:
${data}

Cavabın 1-2 abzaslıq, axıcı bir mətn şəklində olsun. İçində 1-2 praktik ağıllı ev məsləhətini hiss etdirmədən, söhbətin təbii bir hissəsi kimi yerləşdir. Siyahı (bullet point) və ya nömrələmə **İSTİFADƏ ETMƏ**.

**Qaydalar:** "Verilən məlumatlar", "JSON" kimi texniki ifadələr işlətmə. Tamamilə təbii və insan kimi danış.`,
  });
  return response.text;
}
