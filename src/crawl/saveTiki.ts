import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class SaveProductService {
    private readonly logger = new Logger(SaveProductService.name);

    constructor(private prisma: PrismaService) { }

    async saveTikiProducts(items: any[]) {
        const results: any[] = [];
        for (const item of items) {

            const product = await this.prisma.tikiProduct.upsert({
                where: { sku: item.sku },
                update: {
                  name: item.name,
                  price: item.price ?? 0,
                  price_original: item.price_original ?? 0,
                  discount: item.discount ?? 0,
                  discount_rate: item.discount_rate ?? 0,
                  sold: item.sold ?? 0,
                  rating_average: item.rating_average ?? 0,
                  image: item.image ?? '',
                },
                create: {
                  sku: item.sku,
                  name: item.name,
                  price: item.price ?? 0,
                  price_original: item.price_original ?? 0,
                  discount: item.discount ?? 0,
                  discount_rate: item.discount_rate ?? 0,
                  sold: item.sold ?? 0,
                  rating_average: item.rating_average ?? 0,
                  image: item.image ?? '',
                },
              });              

            results.push(product);
        }

        this.logger.log(`Saved ${results.length} products`);
        return results;
    }
}
