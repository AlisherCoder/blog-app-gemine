import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { GeminiService } from './gemini/gemini.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly geminiService: GeminiService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('generate-word')
  async sendMessage(@Query('prompt') prompt: string): Promise<{ word: string }> {
    if (!prompt) {
      prompt = "Inglizcha tasodifiy bitta so'z yaratib ber.";
    }
    console.log(prompt);
    const generatedText = await this.geminiService.generateText(prompt);
    return { word: generatedText.trim() };
  }

  @Get('chat-with-gemini')
  async chatWithGemini(@Query('message') message: string): Promise<{ reply: string }> {
    if (!message) {
      return { reply: 'Menga biror narsa yozing.' };
    }

    const chat = await this.geminiService.startChat();
    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();
    return { reply: text.trim() };
  }

  @Get('organizations')
  async getOrganizations() {
    return this.geminiService.getOrgs();
  }

  @Get('category')
  async getCategories() {
    return this.geminiService.getCategoryById();
  }
}
