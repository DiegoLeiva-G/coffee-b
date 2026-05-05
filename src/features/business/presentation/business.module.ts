import { Module } from '@nestjs/common';
import { BusinessController } from './business.controller';
import { BusinessDatasourceImpl, BusinessRepositoryImpl } from '../infrastructure';

@Module({
  controllers: [BusinessController],
  providers: [
    {
      provide: BusinessRepositoryImpl,
      useClass: BusinessDatasourceImpl,
    },
  ],
})
export class BusinessModule {}
