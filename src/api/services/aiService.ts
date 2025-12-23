
import { apiRequest } from '../Request';
import { API_ENDPOINTS } from '../config';
import { ChatMessage, ChatRequest } from '../types';

export class AiService {
  async sendMessage(request: ChatRequest) {
    return apiRequest.post<{ message: string; id: string }>(
      API_ENDPOINTS.ai.chat,
      request
    );
  }

  async getHelp(topic: string, context?: string) {
    return apiRequest.post<{ help: string }>(
      API_ENDPOINTS.ai.help,
      { topic, context }
    );
  }
}

export const aiService = new AiService();
