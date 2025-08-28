import { Injectable } from '@nestjs/common';

@Injectable()
export class MessageFormatterService {
  public formatMessage(message: string): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] Formatted Message: ${message}`;
  }
}
