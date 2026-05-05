import { BusinessEntity } from '../../base/entities';

export class BusinessGetAllResponseEntity {
  constructor(
    public id: BusinessEntity['id'],
    public name: BusinessEntity['name'],
    public slug: BusinessEntity['slug'],
    public address: BusinessEntity['address'],
    public phone: BusinessEntity['phone'],
  ) {}
}

export class BusinessGetByIdResponseEntity {
  constructor(
    public id: BusinessEntity['id'],
    public name: BusinessEntity['name'],
    public slug: BusinessEntity['slug'],
    public address: BusinessEntity['address'],
    public phone: BusinessEntity['phone'],
  ) {}
}

export class BusinessCreateResponseEntity {
  constructor(
    public id: BusinessEntity['id'],
    public ok: boolean,
  ) {}
}

export class BusinessUpdateResponseEntity {
  constructor(
    public id: BusinessEntity['id'],
    public ok: boolean,
  ) {}
}

export class BusinessDeleteResponseEntity {
  constructor(
    public id: BusinessEntity['id'],
    public ok: boolean,
  ) {}
}
