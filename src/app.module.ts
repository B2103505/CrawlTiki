import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';

import { TestController } from './Controller/TestController';
import { PrismaService } from './prisma.service';
import { CrawlService } from './crawl/crawl.service';
import { CrawlController } from './crawl/crawl.controller';
import { SaveProductService } from './crawl/saveTiki';
import { ProductController } from './Controller/ProductController';
import { ProductService } from './Service/ProductService';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [AppController, TestController, CrawlController, ProductController],
  providers: [AppService, PrismaService, CrawlService, SaveProductService, ProductService],
})
export class AppModule { }
