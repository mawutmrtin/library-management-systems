import { PartialType } from '@nestjs/mapped-types';
import { CreateBookDto } from './create-book.dto.js';
import { BooksController } from '../book.controller.js';
export class UpdateBookDto extends PartialType(CreateBookDto) {}
