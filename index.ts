type _EnumNames<Input extends Record<any, any>> = Extract<keyof Input, string> | `${Extract<keyof Input, number>}`;

type _NameToKey<Name> = Name extends `${infer Num extends number}` ? Num : Name;

type _EnumValues<Input extends Record<any, any>> = Input[_NameToKey<_EnumNames<Input>>];

type _NameType<Input extends Record<any, any>> =
  Exclude<keyof Input, symbol> | _EnumNames<Input> | _NameToKey<_EnumNames<Input>>;

type CreateHashNames<Input extends Record<any, any>> = { [key in _EnumNames<Input>]: key };

type DeepMutableArray<T> = Array<DeepMutable<T>>;

export type DeepMutableObject<T> = {
  -readonly [P in keyof T]-?: DeepMutable<T[P]>;
};

type DeepMutable<T> = T extends (...args: any[]) => any
  ? T
  : T extends string
    ? string
    : T extends number
      ? number
      : T extends boolean
        ? boolean
        : T extends readonly unknown[]
          ? DeepMutableArray<T[number]>
          : T extends object
            ? DeepMutableObject<T>
            : T;

export default class EnumObject<InputObj extends Record<any, any> = Record<any, any>> {
  public readonly name: CreateHashNames<InputObj> = Object.create(null) as CreateHashNames<InputObj>;
  private readonly keys: Array<_EnumNames<InputObj>>;
  private readonly options?: { order?: Array<_EnumNames<InputObj>> };

  constructor(
    public readonly prop: InputObj,
    options?: { order?: Array<_EnumNames<InputObj>> },
  ) {
    this.keys = Object.keys(prop) as Array<_EnumNames<InputObj>>;
    this.keys.forEach((name) => {
      (this.name as Record<string, _EnumNames<InputObj>>)[name] = name;
    });

    if (options?.order) {
      const order = options.order.map((name) => String(name)) as Array<_EnumNames<InputObj>>;
      const keySet = new Set<string>(this.keys);
      if (
        order.length !== this.keys.length ||
        new Set(order).size !== order.length ||
        order.some((name) => !keySet.has(name))
      ) {
        throw new Error(`Invalid order: expected a permutation of [${this.keys.join(', ')}]`);
      }
      this.options = { ...options, order };
    }
  }

  createAsIs<const Name extends _NameType<InputObj>>(
    name: Name,
    value: InputObj[_NameToKey<Name>],
  ): InputObj[_NameToKey<Name>] {
    if (!Object.hasOwn(this.prop, name)) {
      throw new Error(`Not found key: "${name}"`);
    }
    return value;
  }

  createByGeneralizedTemplate<Name extends _NameType<InputObj>>(
    name: Name,
    value: DeepMutable<InputObj>[_NameToKey<Name>],
  ): DeepMutable<InputObj>[_NameToKey<Name>] {
    if (!Object.hasOwn(this.prop, name)) {
      throw new Error(`Not found key: "${name}"`);
    }
    return value;
  }

  forEach(handler: (name: _EnumNames<InputObj>, value: _EnumValues<InputObj>) => void) {
    const keys = this.options?.order ?? this.keys;
    const prop = this.prop as Record<string, InputObj[keyof InputObj]>;
    keys.forEach((name) => {
      const value = prop[name] as _EnumValues<InputObj>;
      handler(name, value);
    });
  }

  get<Name extends _NameType<InputObj>>(name: Name): InputObj[_NameToKey<Name>] {
    if (!Object.hasOwn(this.prop, name)) {
      throw new Error(`Not found key: "${name}"`);
    }
    return this.prop[name as keyof InputObj] as InputObj[_NameToKey<Name>];
  }

  getNames(): Array<_EnumNames<InputObj>> {
    return [...this.keys];
  }

  getValues(): Array<_EnumValues<InputObj>> {
    return Object.values(this.prop) as Array<_EnumValues<InputObj>>;
  }

  *[Symbol.iterator](): Generator<[_EnumNames<InputObj>, _EnumValues<InputObj>], void, unknown> {
    const keys = this.options?.order ?? this.keys;
    const prop = this.prop as Record<string, InputObj[keyof InputObj]>;
    for (let i = 0, l = keys.length; i < l; i++) {
      const name = keys[i];
      const value = prop[name] as _EnumValues<InputObj>;
      yield [name, value];
    }
  }
}

export type EnumValues<Input extends EnumObject> = Input['prop'][_NameToKey<_EnumNames<Input['prop']>>];
export type EnumNames<Input extends EnumObject> = _EnumNames<Input['prop']>;
export type GetEnumValueByName<
  Input extends EnumObject,
  Name extends EnumNames<Input>,
> = Input['prop'][_NameToKey<Name>];
