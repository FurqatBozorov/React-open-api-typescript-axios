import { PetApi, StoreApi, UserApi } from "../api/generated";

export const myClientApi = {
  Pets: new PetApi(),
  Stores: new StoreApi(),
  User: new UserApi(),
};
