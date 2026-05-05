import { Module } from '@nestjs/common';
import { CategoryController } from './category.controller';
import { CategoryDatasourceImpl, CategoryRepositoryImpl } from '../infrastructure';

@Module({
  controllers: [CategoryController],
  providers: [
    {
      provide: CategoryRepositoryImpl,
      useClass: CategoryDatasourceImpl,
    },
  ],
})
export class CategoryModule {}
