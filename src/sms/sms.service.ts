import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';
import { SendSmsDto, SendSmsResponseDto } from './dto/send-sms.dto';

// Contador en memoria (solo para pruebas)
const smsCounter: Record<string, number> = {};

@Injectable()
export class SmsService {
  private readonly smsEndpointUrl = 'http://107.20.199.106/restapi/sms/1/text/single';

  async sendSms(body: SendSmsDto, auth: string): Promise<SendSmsResponseDto> {
    this.cleanOldCounters(); // Limpia contadores de días anteriores

    const phoneNumber = body.to[0]; // Asumes que solo hay un destinatario
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const key = `${phoneNumber}:${today}`;

    const count = this.getSmsCountForToday(key);

    if (count >= 5) {
      throw new HttpException(
        'Límite de 5 mensajes por día alcanzado para este número',
        HttpStatus.TOO_MANY_REQUESTS
      );
    }

    try {
      const response = await axios.post(this.smsEndpointUrl, body, {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: auth,
        },
      });

      this.incrementSmsCount(key);

      return response.data;
    } catch (error) {
      console.error('Error al enviar SMS:', error.message);
      throw new HttpException('Error al enviar el SMS', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  private getSmsCountForToday(key: string): number {
    return smsCounter[key] || 0;
  }

  private incrementSmsCount(key: string): void {
    smsCounter[key] = (smsCounter[key] || 0) + 1;
  }

  private cleanOldCounters(): void {
    const today = new Date().toISOString().slice(0, 10);
    for (const key in smsCounter) {
      if (!key.endsWith(today)) {
        delete smsCounter[key];
      }
    }
  }
}