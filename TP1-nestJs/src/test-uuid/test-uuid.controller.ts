import { Controller, Get } from '@nestjs/common';
import { TestUuidService } from './test-uuid.service';

@Controller('test-uuid')
export class TestUuidController {
  constructor(
    private readonly testUuidService: TestUuidService,
  ) {}

  @Get()
  testUuid(): string {
    return this.testUuidService.test();
  }
}