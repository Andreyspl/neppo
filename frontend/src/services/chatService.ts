import axios from 'axios';
import { io, Socket } from 'socket.io-client';
import { ApiResponse, ChatResponse } from '../types/chat';

class ChatService {
  private socket: Socket | null = null;
  private apiClient = axios.create({
    baseURL: (import.meta.env?.VITE_API_URL as string) || 'http://localhost:3001',
    timeout: 10000
  });

  constructor() {
    this.setupInterceptors();
  }

  connect(): Socket {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io((import.meta.env?.VITE_API_URL as string) || 'http://localhost:3001');
    return this.socket;
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  async sendMessage(userId: string, message: string): Promise<ChatResponse> {
    try {
      const response = await this.apiClient.post<ApiResponse>('/api/chat/message', {
        userId,
        message
      });

      if (!response.data.success || !response.data.data) {
        throw new Error(response.data.error || 'Failed to send message');
      }

      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Network error');
      }
      throw error;
    }
  }

  async getSession(userId: string) {
    try {
      const response = await this.apiClient.get(`/api/chat/session/${userId}`);
      return response.data.data;
    } catch (error) {
      console.error('Failed to get session:', error);
      return null;
    }
  }

  async resetSession(userId: string): Promise<void> {
    try {
      await this.apiClient.delete(`/api/chat/session/${userId}`);
    } catch (error) {
      console.error('Failed to reset session:', error);
      throw error;
    }
  }

  private setupInterceptors(): void {
    this.apiClient.interceptors.request.use(
      config => {
        console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      error => {
        console.error('API Request Error:', error);
        return Promise.reject(error);
      }
    );

    this.apiClient.interceptors.response.use(
      response => {
        console.log(`API Response: ${response.status} ${response.config.url}`);
        return response;
      },
      error => {
        console.error('API Response Error:', error.response?.status, error.config?.url);
        return Promise.reject(error);
      }
    );
  }
}

export const chatService = new ChatService();