import { TicketData } from '@/types';
import { config } from '@/config';

declare global {
  interface Window {
    ZAFClient: any;
  }
}

export class ZendeskClient {
  private client: any;

  constructor() {
    if (typeof window !== 'undefined' && window.ZAFClient) {
      this.client = window.ZAFClient.init();
    } else {
      console.warn('ZAFClient not available - running in development mode');
    }
  }

  async getTicketData(): Promise<TicketData | null> {
    if (!this.client) {
      // Return mock data for development
      return {
        requester: { email: config.zendesk.mockTicketEmail },
        subject: 'Test Ticket - Development Mode',
        description: 'This is a test ticket for development purposes. The app is running outside of Zendesk.'
      };
    }

    try {
      const ticket = await this.client.get('ticket');
      return {
        requester: { email: ticket.requester.email },
        subject: ticket.subject,
        description: ticket.description
      };
    } catch (error) {
      console.error('Error getting ticket data:', error);
      throw error;
    }
  }

  async getContext(): Promise<any> {
    if (!this.client) {
      return { user: { id: 1 } };
    }

    try {
      return await this.client.context();
    } catch (error) {
      console.error('Error getting context:', error);
      throw error;
    }
  }

  isAvailable(): boolean {
    return !!this.client;
  }
}

export const zendeskClient = new ZendeskClient();
