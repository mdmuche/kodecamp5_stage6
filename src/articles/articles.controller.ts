import { Body, Controller, Get, Post } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import type { Article } from './articles.interface';

@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post()
  create(@Body() createArticleDto: CreateArticleDto): Article {
    return this.articlesService.create(createArticleDto);
  }

  @Get()
  findAll(): Article[] {
    return this.articlesService.findAll();
  }
}
