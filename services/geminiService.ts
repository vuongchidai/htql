import { GoogleGenAI } from "@google/genai";
import { School, DocumentType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAiResponse = async (
  prompt: string,
  contextData: School[]
): Promise<string> => {
  try {
    const dataContextString = JSON.stringify(contextData.slice(0, 50)); 

    const systemInstruction = `
      Bạn là Trợ lý Ảo cấp cao của Sở Giáo Dục.
      Nhiệm vụ: Hỗ trợ cán bộ quản lý phân tích dữ liệu và soạn thảo văn bản.
      Dữ liệu trường học hiện tại: ${dataContextString}
      
      Yêu cầu:
      - Trả lời ngắn gọn, súc tích, chuyên nghiệp.
      - Văn phong hành chính nhà nước Việt Nam.
      - Nếu được yêu cầu phân tích số liệu, hãy dùng dữ liệu được cung cấp.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.3,
      },
    });

    return response.text || "Xin lỗi, tôi không thể xử lý yêu cầu lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Lỗi kết nối AI. Vui lòng thử lại sau.";
  }
};

export const draftDocument = async (
  type: DocumentType,
  topic: string,
  userContext: string = ""
): Promise<string> => {
  try {
    const systemInstruction = `
      Bạn là chuyên viên soạn thảo văn bản hành chính của Sở Giáo Dục.
      Nhiệm vụ: Soạn thảo văn bản hành chính chuẩn theo thể thức văn bản nhà nước Việt Nam.
      
      Loại văn bản: ${type}
      
      Yêu cầu:
      - Có đầy đủ Quốc hiệu, Tiêu ngữ, Số hiệu, Ngày tháng, Nơi nhận.
      - Ngôn ngữ trang trọng, chính xác.
      - Trình bày rõ ràng các mục.
    `;

    const prompt = `Hãy soạn thảo nội dung cho: ${topic}. \nThông tin bổ sung: ${userContext}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.4,
      },
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini Draft Error:", error);
    return "Không thể soạn thảo văn bản lúc này.";
  }
}