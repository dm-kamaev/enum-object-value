import EnumObject from '../index';

describe('[EnumObject]', () => {
  const userRoleEnum = new EnumObject({
    ROOT: { value: 'root', permission: ['create:admin', 'create', 'remove', 'read'] },
    ADMIN: { value: 'admin', permission: ['create', 'remove', 'read'] },
    EMPLOYEE: { value: 'employee', permission: ['read'] },
  } as const);

  it('should create an instance of EnumObject', () => {
    expect(userRoleEnum).toBeInstanceOf(EnumObject);
    expect(userRoleEnum.name).toBeDefined();
    expect(userRoleEnum.prop).toBeDefined();
    expect(userRoleEnum.forEach).toBeDefined();
    expect(userRoleEnum.get).toBeDefined();
    expect(userRoleEnum.get).toBeDefined();
    expect(userRoleEnum.getValues).toBeDefined();
  });

  it('should get the correct value by name', () => {
    const result = userRoleEnum.get('ROOT');
    expect(result).toEqual({
      value: 'root',
      permission: ['create:admin', 'create', 'remove', 'read'],
    });
  });

  it('forEach', () => {
    const keys: string[] = [];
    const values: Array<{ value: string; permission: readonly string[] }> = [];
    userRoleEnum.forEach((k, v) => {
      keys.push(k);
      values.push(v);
    });

    expect(keys).toEqual(['ROOT', 'ADMIN', 'EMPLOYEE']);
    expect(values).toEqual([
      { value: 'root', permission: ['create:admin', 'create', 'remove', 'read'] },
      { value: 'admin', permission: ['create', 'remove', 'read'] },
      { value: 'employee', permission: ['read'] },
    ]);
  });

  it('for of', () => {
    const keys: string[] = [];
    const values: Array<{ value: string; permission: readonly string[] }> = [];

    for (const [name, { value, permission }] of userRoleEnum) {
      keys.push(name);
      values.push({ value, permission });
    }

    expect(keys).toEqual(['ROOT', 'ADMIN', 'EMPLOYEE']);
    expect(values).toEqual([
      { value: 'root', permission: ['create:admin', 'create', 'remove', 'read'] },
      { value: 'admin', permission: ['create', 'remove', 'read'] },
      { value: 'employee', permission: ['read'] },
    ]);
  });

  it('getNames', () => {
    const keys = userRoleEnum.getNames();
    expect(keys).toEqual(['ROOT', 'ADMIN', 'EMPLOYEE']);
  });

  it('getValues', () => {
    const values = userRoleEnum.getValues();
    expect(values).toEqual([
      { value: 'root', permission: ['create:admin', 'create', 'remove', 'read'] },
      { value: 'admin', permission: ['create', 'remove', 'read'] },
      { value: 'employee', permission: ['read'] },
    ]);
  });

  it('get not exist key', () => {
    expect(() => userRoleEnum.get('address' as any)).toThrow(Error);
    expect(() => userRoleEnum.get('toString' as any)).toThrow(Error);
  });

  it('createAsIs', () => {
    const admin = userRoleEnum.createAsIs('ADMIN', { value: 'admin', permission: ['create', 'remove', 'read'] });

    expect(admin.value).toBe('admin');
    expect(admin.permission).toEqual(['create', 'remove', 'read']);
  });

  // it('createByTemplate', () => {
  //   const admin = userRoleEnum.createByTemplate('ADMIN', {
  //     value: 'admin',
  //     permission: ['create', 'remove', 'read', 'someth'],
  //   });
  //   expect(admin.value).toBe('admin');
  //   expect(admin.permission).toEqual(['create', 'remove', 'read']);
  // });

  it('createByGeneralizedTemplate', () => {
    const admin = userRoleEnum.createByGeneralizedTemplate('ADMIN', {
      value: 'admin1',
      permission: ['something', 'create', 'remove', 'read'],
    });
    expect(admin.value).toBe('admin1');
    expect(admin.permission).toEqual(['something', 'create', 'remove', 'read']);
  });
});

describe('[EnumObject: change sort]', () => {
  const userRoleEnum = new EnumObject(
    {
      ROOT: { value: 'root', permission: ['create:admin', 'create', 'remove', 'read'] },
      ADMIN: { value: 'admin', permission: ['create', 'remove', 'read'] },
      EMPLOYEE: { value: 'employee', permission: ['read'] },
    } as const,
    { order: ['EMPLOYEE', 'ADMIN', 'ROOT'] },
  );

  it('forEach', () => {
    const keys: string[] = [];
    const values: Array<{ value: string; permission: readonly string[] }> = [];
    userRoleEnum.forEach((k, v) => {
      keys.push(k);
      values.push(v);
    });

    expect(keys).toEqual(['EMPLOYEE', 'ADMIN', 'ROOT']);
    expect(values).toEqual([
      { value: 'employee', permission: ['read'] },
      { value: 'admin', permission: ['create', 'remove', 'read'] },
      { value: 'root', permission: ['create:admin', 'create', 'remove', 'read'] },
    ]);
  });

  it('for of', () => {
    const keys: string[] = [];
    const values: Array<{ value: string; permission: readonly string[] }> = [];

    for (const [name, { value, permission }] of userRoleEnum) {
      keys.push(name);
      values.push({ value, permission });
    }

    expect(keys).toEqual(['EMPLOYEE', 'ADMIN', 'ROOT']);
    expect(values).toEqual([
      { value: 'employee', permission: ['read'] },
      { value: 'admin', permission: ['create', 'remove', 'read'] },
      { value: 'root', permission: ['create:admin', 'create', 'remove', 'read'] },
    ]);
  });
});

describe('[EnumObject: edge cases]', () => {
  it('createByGeneralizedTemplate keeps function values callable', () => {
    const fnEnum = new EnumObject({ DOUBLE: (x: number) => x * 2 } as const);
    const dbl = fnEnum.createByGeneralizedTemplate('DOUBLE', (x: number) => x * 2);

    expect(dbl(21)).toBe(42);
  });

  it('createByGeneralizedTemplate widens primitive values', () => {
    const primEnum = new EnumObject({ A: 'a', N: 1, F: true } as const);

    expect(primEnum.createByGeneralizedTemplate('A', 'z')).toBe('z');
    expect(primEnum.createByGeneralizedTemplate('N', 2)).toBe(2);
    expect(primEnum.createByGeneralizedTemplate('F', false)).toBe(false);
  });

  it('rejects partial, duplicate and unknown order', () => {
    expect(() => new EnumObject({ A: 1, B: 2 } as const, { order: ['B'] })).toThrow();
    expect(() => new EnumObject({ A: 1, B: 2 } as const, { order: ['A', 'A'] })).toThrow();
    expect(() => new EnumObject({ A: 1, B: 2 } as const, { order: ['A', 'C' as any] })).toThrow();
  });

  it('copies order so later mutation does not change iteration', () => {
    const order: Array<'A' | 'B'> = ['A', 'B'];
    const e = new EnumObject({ A: 1, B: 2 } as const, { order });
    order.push('A');

    const names: string[] = [];
    e.forEach((name) => names.push(name));

    expect(names).toEqual(['A', 'B']);
  });

  it('treats numeric keys as string names', () => {
    const numericEnum = new EnumObject({ 1: 'one' } as const);
    const names: Array<'1'> = numericEnum.getNames();

    expect(names).toEqual(['1']);
    expect(numericEnum.name['1']).toBe('1');
    expect(numericEnum.get('1')).toBe('one');
    expect(numericEnum.get(1)).toBe('one');

    const quotedNumericEnum = new EnumObject({ '1': 'one' } as const);
    expect(quotedNumericEnum.get('1')).toBe('one');
    expect(quotedNumericEnum.get(1)).toBe('one');
  });

  it('normalizes numeric order entries to strings', () => {
    const e = new EnumObject({ 1: 'one', 2: 'two' } as const, { order: [2, 1] as any });
    const names: string[] = [];
    e.forEach((name) => names.push(name));

    expect(e.getNames()).toEqual(['1', '2']);
    expect(names).toEqual(['2', '1']);
    expect([...e].map(([name]) => name)).toEqual(['2', '1']);
    expect(() => new EnumObject({ 1: 'one' } as const, { order: [1, '1'] as any })).toThrow();
  });

  it('createByGeneralizedTemplate returns mutable fields', () => {
    const e = new EnumObject({ ADMIN: { value: 'admin', permission: ['read'] } } as const);
    const admin = e.createByGeneralizedTemplate('ADMIN', { value: 'other', permission: ['write'] });
    admin.value = 'changed';
    admin.permission.push('more');

    expect(admin).toEqual({ value: 'changed', permission: ['write', 'more'] });
  });

  it('does not break on __proto__ key', () => {
    const input: Record<string, number> = JSON.parse('{"__proto__": 1, "A": 2}');
    const e = new EnumObject(input);

    expect(e.get('__proto__')).toBe(1);
    expect(e.name['__proto__']).toBe('__proto__');
  });

  it('ignores symbol keys in the public name API', () => {
    const sym = Symbol('X');
    const symEnum = new EnumObject({ [sym]: 'x' } as const);

    expect(symEnum.getNames()).toEqual([]);
    expect(symEnum.getValues()).toEqual([]);
    expect(symEnum.get(sym as never)).toBe('x');
  });

  it('createAsIs validates the name', () => {
    const e = new EnumObject({ A: { x: 1 } } as const);

    expect(() => e.createAsIs('UNKNOWN' as any, { x: 2 })).toThrow();
  });
});
