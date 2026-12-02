import { Module } from '@nestjs/common';
import { BooksService } from './book.service.js';
import { BooksController } from './book.controller.js';
import { PrismaService } from '../prisma/prisma.js';

@Module({
  controllers: [BooksController],
  providers: [BooksService, PrismaService],
  exports: [BooksService],
})
export class BooksModule {}
