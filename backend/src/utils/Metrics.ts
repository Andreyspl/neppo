import { register, Counter, Histogram, Gauge } from 'prom-client';

export class Metrics {
  static readonly httpRequestsTotal = new Counter({
    name: 'http_requests_total',
    help: 'Total number of HTTP requests',
    labelNames: ['method', 'route', 'status_code']
  });

  static readonly httpRequestDuration = new Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duration of HTTP requests in seconds',
    labelNames: ['method', 'route'],
    buckets: [0.1, 0.5, 1, 2, 5]
  });

  static readonly chatMessagesTotal = new Counter({
    name: 'chat_messages_total',
    help: 'Total number of chat messages processed',
    labelNames: ['state', 'success']
  });

  static readonly activeSessions = new Gauge({
    name: 'active_chat_sessions',
    help: 'Number of active chat sessions'
  });

  static readonly apiRequestsTotal = new Counter({
    name: 'external_api_requests_total',
    help: 'Total number of external API requests',
    labelNames: ['service', 'status']
  });

  static readonly apiRequestDuration = new Histogram({
    name: 'external_api_request_duration_seconds',
    help: 'Duration of external API requests in seconds',
    labelNames: ['service'],
    buckets: [0.1, 0.5, 1, 2, 5, 10]
  });

  static getRegistry() {
    return register;
  }

  static incrementHttpRequests(method: string, route: string, statusCode: number): void {
    this.httpRequestsTotal.inc({ method, route, status_code: statusCode });
  }

  static observeHttpDuration(method: string, route: string, duration: number): void {
    this.httpRequestDuration.observe({ method, route }, duration);
  }

  static incrementChatMessages(state: string, success: boolean): void {
    this.chatMessagesTotal.inc({ state, success: success.toString() });
  }

  static setActiveSessions(count: number): void {
    this.activeSessions.set(count);
  }

  static incrementApiRequests(service: string, status: string): void {
    this.apiRequestsTotal.inc({ service, status });
  }

  static observeApiDuration(service: string, duration: number): void {
    this.apiRequestDuration.observe({ service }, duration);
  }
}