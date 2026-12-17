const { GoogleGenAI } = require('@google/genai');
const { gemini_api_key } = require('../config/config');

const generateGategory = async description => {
  try {
    const ai = new GoogleGenAI({ apiKey: gemini_api_key });

    const prompt = `Generate one category for the description: "${description}", I'll use it to categorize expenses for an expense tracker application.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        systemInstruction:
          'Respond in plain text only. Do not use any Markdown formatting such as bold (**), italics (*), headers (#), or bullet points.',
      },
    });
    console.log('Generated data: ', response.data);
    console.log('Generated category: ', response.text);
    return response.text;
  } catch (error) {
    console.log(error);
    return error;
  }
};

module.exports = generateGategory;
