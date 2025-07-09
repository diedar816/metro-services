import { Module } from '@nestjs/common';
import { EmailsController } from './emails.controller';
import { EmailsService } from './emails.service';
import { ElectoEmailService } from './electo-email.service';

@Module({
  controllers: [EmailsController],
  providers: [EmailsService, ElectoEmailService],
  exports: [EmailsService, ElectoEmailService]
})
export class EmailsModule {}
