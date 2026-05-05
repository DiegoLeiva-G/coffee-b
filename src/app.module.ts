import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { ScheduleModule } from '@nestjs/schedule';
import { BusinessModule, CategoryModule } from './features';

@Module({
  imports: [ScheduleModule.forRoot(), PrismaModule, BusinessModule, CategoryModule],
})
export class AppModule {}
