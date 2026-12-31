import EnumObject, { EnumNames } from 'enum-object-value';

const enumObject = new EnumObject({ A: 'a' } as const);
const name: EnumNames<typeof enumObject> = 'A';

console.log(enumObject.get(name));
