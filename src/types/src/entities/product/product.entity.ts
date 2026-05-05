import { ProductEntity, BusinessEntity, CategoryEntity } from '../../base/entities';

export class ProductGetAllResponseEntity {
  constructor(
    public id: ProductEntity['id'],
    public name: ProductEntity['name'],
    public description: ProductEntity['description'],
    public price: ProductEntity['price'],
    public imageUrl: ProductEntity['imageUrl'],
    public available: ProductEntity['available'],
    public business: {
      id: BusinessEntity['id'];
      name: BusinessEntity['name'];
    },
    public category: {
      id: CategoryEntity['id'];
      name: CategoryEntity['name'];
    } | null,
  ) {}
}

export class ProductGetByIdResponseEntity {
  constructor(
    public id: ProductEntity['id'],
    public name: ProductEntity['name'],
    public description: ProductEntity['description'],
    public price: ProductEntity['price'],
    public imageUrl: ProductEntity['imageUrl'],
    public available: ProductEntity['available'],
    public business: {
      id: BusinessEntity['id'];
      name: BusinessEntity['name'];
    },
    public category: {
      id: CategoryEntity['id'];
      name: CategoryEntity['name'];
    } | null,
  ) {}
}

export class ProductCreateResponseEntity {
  constructor(
    public id: ProductEntity['id'],
    public ok: boolean,
  ) {}
}

export class ProductUpdateResponseEntity {
  constructor(
    public id: ProductEntity['id'],
    public ok: boolean,
  ) {}
}

export class ProductDeleteResponseEntity {
  constructor(
    public id: ProductEntity['id'],
    public ok: boolean,
  ) {}
}
