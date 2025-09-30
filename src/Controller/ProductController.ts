import { Controller, Get, Query } from '@nestjs/common';
import { ProductService } from '../Service/ProductService';

@Controller('products')
export class ProductController {
    constructor(private readonly ProductService: ProductService) { }

    @Get()
    async getProducts(
        @Query('page') page = '1',
        @Query('limit') limit = '20'
    ) {
        // console.log('lấy data')
        return this.ProductService.getProducts(Number(page), Number(limit));
    }

    @Get('search')
    async searchProducts(
        @Query('page') page = '1',
        @Query('limit') limit = '20',
        @Query('keyword') keyword?: string,
        @Query('minPrice') minPrice?: string,
        @Query('maxPrice') maxPrice?: string,
        @Query('minDiscount') minDiscount?: string,
        @Query('maxDiscount') maxDiscount?: string,
        @Query('minRating') minRating?: string,
    ) {
        return this.ProductService.searchProducts({
            page: Number(page),
            limit: Number(limit),
            keyword,
            minPrice: minPrice ? Number(minPrice) : undefined,
            maxPrice: maxPrice ? Number(maxPrice) : undefined,
            minDiscount: minDiscount ? Number(minDiscount) : undefined,
            minRating: minRating ? Number(minRating) : undefined,
        });
    }
}
