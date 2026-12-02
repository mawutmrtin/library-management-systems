import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { BooksModule } from './book/book.module.js';

@Module({
  imports: [PrismaModule, AuthModule, BooksModule],
})
export class AppModule {}