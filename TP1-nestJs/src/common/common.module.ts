import { Module } from '@nestjs/common';
//import { CommonService } from './common.service';
import { UUID_PROVIDER } from './uuid.provider';

@Module({
  providers: [UUID_PROVIDER], // composants que NestJS doit gérer et peut injecter dans d'autres composants
  exports: [UUID_PROVIDER], // composants que d'autres modules peuvent utiliser (importer)
})
export class CommonModule {}
