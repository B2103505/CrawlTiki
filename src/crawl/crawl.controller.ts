import { Controller, Get } from '@nestjs/common';
import { CrawlService } from './crawl.service'
import { SaveProductService } from './saveTiki';

@Controller('tiki')
export class CrawlController {
    constructor(
        private crawlService: CrawlService,
        private productService: SaveProductService,
    ) { }

    @Get('crawl-and-save')
    async crawlAndSave() {
        const items = await this.crawlService.getTikiProducts('plant', 20);
        const saved = await this.productService.saveTikiProducts(items);
        return { savedCount: saved.length };
    }

    @Get('flash-sale')
    async FlashSale() {
        const items = await this.crawlService.getTikiFlashSale(15, 24);
        const saved = await this.productService.saveTikiProducts(items);
        return { savedCount: saved.length };
    }

}
