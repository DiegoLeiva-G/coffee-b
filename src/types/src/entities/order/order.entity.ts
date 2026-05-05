import { OrderEntity, UserEntity, BusinessEntity } from '../../base/entities';

export class OrderGetAllResponseEntity {
  constructor(
    public id: OrderEntity['id'],
    public orderNumber: OrderEntity['orderNumber'],
    public customerName: OrderEntity['customerName'],
    public status: OrderEntity['status'],
    public paymentStatus: OrderEntity['paymentStatus'],
    public total: OrderEntity['total'],
    public business: {
      id: BusinessEntity['id'];
      name: BusinessEntity['name'];
    },
    public createdBy: {
      id: UserEntity['id'];
      name: UserEntity['name'];
    },
  ) {}
}

export class OrderGetByIdResponseEntity {
  constructor(
    public id: OrderEntity['id'],
    public orderNumber: OrderEntity['orderNumber'],
    public customerName: OrderEntity['customerName'],
    public observation: OrderEntity['observation'],
    public status: OrderEntity['status'],
    public paymentStatus: OrderEntity['paymentStatus'],
    public paymentMethod: OrderEntity['paymentMethod'],
    public subtotal: OrderEntity['subtotal'],
    public discount: OrderEntity['discount'],
    public total: OrderEntity['total'],
  ) {}
}

export class OrderCreateResponseEntity {
  constructor(
    public id: OrderEntity['id'],
    public ok: boolean,
  ) {}
}

export class OrderUpdateResponseEntity {
  constructor(
    public id: OrderEntity['id'],
    public ok: boolean,
  ) {}
}

export class OrderDeleteResponseEntity {
  constructor(
    public id: OrderEntity['id'],
    public ok: boolean,
  ) {}
}
