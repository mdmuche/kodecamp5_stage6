import { Injectable } from '@nestjs/common';
import { Article } from './articles.interface';
import { CreateArticleDto } from './dto/create-article.dto';

@Injectable()
export class ArticlesService {
  private articles: Article[] = [];
  private idCounter = 1;

  create(createArticleDto: CreateArticleDto): Article {
    const newArticle: Article = {
      id: this.idCounter++,
      title: createArticleDto.title,
      content: createArticleDto.content,
      author: createArticleDto.author,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.articles.push(newArticle);
    return newArticle;
  }

  findAll(): Article[] {
    return this.articles;
  }
}
