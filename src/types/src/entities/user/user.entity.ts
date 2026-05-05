import { UserEntity, BusinessEntity } from '../../base/entities';

export class UserGetAllResponseEntity {
  constructor(
    public id: UserEntity['id'],
    public name: UserEntity['name'],
    public email: UserEntity['email'],
    public role: UserEntity['role'],
    public business: {
      id: BusinessEntity['id'];
      name: BusinessEntity['name'];
    },
  ) {}
}

export class UserGetByIdResponseEntity {
  constructor(
    public id: UserEntity['id'],
    public name: UserEntity['name'],
    public email: UserEntity['email'],
    public role: UserEntity['role'],
    public business: {
      id: BusinessEntity['id'];
      name: BusinessEntity['name'];
    },
  ) {}
}

export class UserCreateResponseEntity {
  constructor(
    public id: UserEntity['id'],
    public ok: boolean,
  ) {}
}

export class UserUpdateResponseEntity {
  constructor(
    public id: UserEntity['id'],
    public ok: boolean,
  ) {}
}

export class UserDeleteResponseEntity {
  constructor(
    public id: UserEntity['id'],
    public ok: boolean,
  ) {}
}
