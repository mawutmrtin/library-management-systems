import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { BooksController } from '../book.controller.js';
export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  author: string;

  @IsString()
  @IsNotEmpty()
  isbn: string;

  @IsInt()
  @Min(1)
  totalCopies: number;

  @IsInt()
  genreId: number;
}
