import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Controller('test')
export class TestController {
    constructor(private prisma: PrismaService) { }

    @Get()
    async testDb() {
        const plants = await this.prisma.plant.findMany();
        return { message: 'DB connected!', totalPlants: plants.length };
    }
}
