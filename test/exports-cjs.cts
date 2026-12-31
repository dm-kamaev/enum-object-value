import EnumObject from 'enum-object-value';

const enumObject = new EnumObject({ A: 'a' } as const);

console.log(enumObject.get('A'));
