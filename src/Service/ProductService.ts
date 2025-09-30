import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ProductService {
    constructor(private prisma: PrismaService) { }

    async getProducts(page: number = 1, limit: number = 20) {
        const skip = (page - 1) * limit;
        const [items, total] = await Promise.all([
            this.prisma.tikiProduct.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            this.prisma.tikiProduct.count()
        ]);
        console.log(`[BE] page: ${page}, limit: ${limit}, total: ${total}, totalPages: ${Math.ceil(total / limit)}`);
        return {
            data: items,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        };
    }

    async searchProducts(params: {
        page?: number;
        limit?: number;
        keyword?: string;
        minPrice?: number;
        maxPrice?: number;
        minDiscount?: number;
        minRating?: number;
    }) {
        const {
            page = 1,
            limit = 20,
            keyword,
            minPrice,
            maxPrice,
            minDiscount: rawMinDiscount,
            minRating,
        } = params;

        const minDiscount =
            rawMinDiscount !== undefined && !isNaN(Number(rawMinDiscount))
                ? Number(rawMinDiscount)
                : undefined;
        const skip = (page - 1) * limit;

        //create obj where động
        const where: any = {};

        if (keyword) {
            where.name = { contains: keyword, mode: 'insensitive' };
        }
        // Price filter
        if (minPrice !== undefined || maxPrice !== undefined) {
            where.price = {};
            if (minPrice !== undefined && !isNaN(minPrice)) where.price.gte = minPrice;
            if (maxPrice !== undefined && !isNaN(maxPrice)) where.price.lte = maxPrice;
        }

        // Discount filter
        if (typeof minDiscount === 'number') {
            where.discount = { gte: minDiscount };
        }

        // Rating filter
        if (minRating !== undefined && !isNaN(minRating)) {
            where.rating_average = { gte: minRating };
        }

        const [items, total] = await Promise.all([
            this.prisma.tikiProduct.findMany({
                skip,
                take: limit,
                where,
                orderBy: { createdAt: 'desc' }
            }),
            this.prisma.tikiProduct.count({ where })
        ]);
        console.log(`[BE] page: ${page}, limit: ${limit}, total: ${total}, totalPages: ${Math.ceil(total / limit)}`);
        return {
            data: items,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        };
    }

}
