import { Inject, Injectable } from '@nestjs/common';
import { UUID_PROVIDER } from '../common/uuid.provider';

@Injectable()
export class TestUuidService {
  constructor(
    @Inject(UUID_PROVIDER.provide)
    private readonly generateUuid: () => string,
  ) {}

  test(): string {
    const uuid = this.generateUuid();
    console.log('UUID généré :', uuid);
    return uuid;
  }
}