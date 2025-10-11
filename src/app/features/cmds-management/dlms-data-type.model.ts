// dlms-data-type.ts
export const DlmsDataType = {
  NullData: 'NullData',
  Array: 'Array',
  Structure: 'Structure',
  Boolean: 'Boolean',
  BitString: 'BitString',
  DoubleLong: 'DoubleLong',
  DoubleLongUnsigned: 'DoubleLongUnsigned',
  Float32: 'Float32',
  Float64: 'Float64',
  OctetString: 'OctetString',
  VisibleString: 'VisibleString',
  UTF8String: 'UTF8String',
  BCD: 'BCD',
  Integer: 'Integer',
  Long: 'Long',
  Unsigned: 'Unsigned',
  LongUnsigned: 'LongUnsigned',
  CompactArray: 'CompactArray',
  Long64: 'Long64',
  Long64Unsigned: 'Long64Unsigned',
  Enum: 'Enum',
  DateTime: 'DateTime',
  Date: 'Date',
  Time: 'Time'
} as const;

// TypeScript type derived automatically from the object above
export type DlmsDataType = typeof DlmsDataType[keyof typeof DlmsDataType];

export const dlmsAllTypes = Object.values(DlmsDataType);
