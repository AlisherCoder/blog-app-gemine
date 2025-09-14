import { GoogleGenerativeAI } from '@google/generative-ai';
import { Injectable } from '@nestjs/common';
import { BitoAPI } from 'bito-api';

@Injectable()
export class GeminiService {
  private genAi: GoogleGenerativeAI;
  private model: any;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log(apiKey);
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY muhit o'zgaruvchisi topilmadi.");
    }

    this.genAi = new GoogleGenerativeAI(apiKey);
    this.model = this.genAi.getGenerativeModel({ model: 'gemini-1.5-flash-latest' });
  }

  async generateText(prompt: string): Promise<string> {
    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return text;
    } catch (error) {
      console.error('Gemini API xatosi:', error);
      throw new Error('Matn generatsiyasi amalga oshmadi.');
    }
  }

  async startChat(history: Array<{ role: string; parts: string[] }> = []) {
    const chat = this.model.startChat({
      history: history,
      generationConfig: {
        maxOutputTokens: 100,
      },
    });
    return chat;
  }

  async getOrgs() {
    try {
      const bito = new BitoAPI('alisher:b969a621352b5f7ad81ab6365e576b4c');
      const { data } = await bito.paymentMethod.getAll({});

      return data;
    } catch (error) {
      console.log(error);
    }
  }

  async getCategoryById() {
    try {
      const bito = new BitoAPI('alisher:b969a621352b5f7ad81ab6365e576b4c');
      const data = await bito.category.getById('68120679e17a50e8d0b21a88');

      return data;
    } catch (error) {}
  }
}
