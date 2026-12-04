import { Module } from '@nestjs/common';
import { CommonModule } from '../common/common.module';
import { TestUuidController } from './test-uuid.controller';
import { TestUuidService } from './test-uuid.service';

@Module({
  imports: [CommonModule],
  controllers: [TestUuidController],
  providers: [TestUuidService],
})
export class TestUuidModule {}