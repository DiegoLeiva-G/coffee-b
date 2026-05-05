import { CategoryEntity, BusinessEntity } from '../../base/entities';

export class CategoryGetAllResponseEntity {
  constructor(
    public id: CategoryEntity['id'],
    public name: CategoryEntity['name'],
    public sortOrder: CategoryEntity['sortOrder'],
    public business: {
      id: BusinessEntity['id'];
      name: BusinessEntity['name'];
    },
  ) {}
}

export class CategoryGetByIdResponseEntity {
  constructor(
    public id: CategoryEntity['id'],
    public name: CategoryEntity['name'],
    public sortOrder: CategoryEntity['sortOrder'],
    public business: {
      id: BusinessEntity['id'];
      name: BusinessEntity['name'];
    },
  ) {}
}

export class CategoryCreateResponseEntity {
  constructor(
    public id: CategoryEntity['id'],
    public ok: boolean,
  ) {}
}

export class CategoryUpdateResponseEntity {
  constructor(
    public id: CategoryEntity['id'],
    public ok: boolean,
  ) {}
}

export class CategoryDeleteResponseEntity {
  constructor(
    public id: CategoryEntity['id'],
    public ok: boolean,
  ) {}
}
