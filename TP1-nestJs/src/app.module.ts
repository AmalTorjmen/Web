
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from './config/database.config';
import { TodoModule } from './todo/todo.module';
import { TestUuidModule } from './test-uuid/test-uuid.module';

@Module({
  imports: [
  
    TodoModule,
    TestUuidModule,
    TypeOrmModule.forRoot(databaseConfig), // Configuration de la connexion à la base de données
  ],
})
export class AppModule {}