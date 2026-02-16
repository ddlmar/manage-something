export abstract class BaseCRUD<T> {
  abstract create(data: Omit<T, "id">): Promise<T>;
  abstract read(id: number): Promise<T>;
  abstract update(id: number, data: Partial<T>): Promise<T>;
  abstract delete(id: number): Promise<T>;
}
