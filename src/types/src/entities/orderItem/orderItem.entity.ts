import { OrderItemEntity, ProductEntity } from '../../base/entities';

export class OrderItemGetAllResponseEntity {
  constructor(
    public id: OrderItemEntity['id'],
    public productName: OrderItemEntity['productName'],
    public unitPrice: OrderItemEntity['unitPrice'],
    public quantity: OrderItemEntity['quantity'],
    public total: OrderItemEntity['total'],
    public product: {
      id: ProductEntity['id'];
      name: ProductEntity['name'];
    },
  ) {}
}

export class OrderItemGetByIdResponseEntity {
  constructor(
    public id: OrderItemEntity['id'],
    public productName: OrderItemEntity['productName'],
    public unitPrice: OrderItemEntity['unitPrice'],
    public quantity: OrderItemEntity['quantity'],
    public total: OrderItemEntity['total'],
  ) {}
}

export class OrderItemCreateResponseEntity {
  constructor(
    public id: OrderItemEntity['id'],
    public ok: boolean,
  ) {}
}

export class OrderItemUpdateResponseEntity {
  constructor(
    public id: OrderItemEntity['id'],
    public ok: boolean,
  ) {}
}

export class OrderItemDeleteResponseEntity {
  constructor(
    public id: OrderItemEntity['id'],
    public ok: boolean,
  ) {}
}
