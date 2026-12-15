export type DragonBodyType =
  | 'eastern-serpentine'
  | 'western-winged'
  | 'feathered-serpent'
  | 'nordic-lindworm'
  | 'multi-headed'
  | 'naga-hooded'
  | 'leviathan-sea'
  | 'alpine-wyrm';

export type PowerElement = 'water-storm' | 'fire-heat' | 'wind-lightning' | 'earth-venom';

export type WeightCategory = 'light' | 'medium' | 'heavy' | 'colossal';

export type CountryCode =
  | 'VN'
  | 'CN'
  | 'GB'
  | 'JP'
  | 'MX'
  | 'NO'
  | 'RU'
  | 'KR'
  | 'IN'
  | 'DE'
  | 'IL'
  | 'TH';

export interface DragonSpec {
  id: string;
  catalogCode: string;
  nameVi: string;
  nativeName: string;
  country: string;
  countryCode: CountryCode;
  regionLabel: string;
  eraOrTradition: string;
  /* 1. Kiểu dáng */
  bodyType: DragonBodyType;
  styleLabel: string;
  styleSummary: string;
  styleDetails: string;
  limbsAndWings: string;
  headAndCrest: string;
  /* 2. Trọng lượng & Cân nặng */
  weightMinTons: number;
  weightMaxTons: number;
  weightAvgKg: number;
  weightDisplay: string;
  weightKgDisplay: string;
  weightCategory: WeightCategory;
  /* 3. Kích cỡ */
  lengthM: string;
  lengthNumericM: number;
  wingspanM: string;
  heightM: string;
  sizeDisplay: string;
  /* 4. Sức mạnh */
  powerElement: PowerElement;
  powerElementLabel: string;
  powerHeadline: string;
  powerDetails: string;
  primaryAbility: string;
  defenseTrait: string;
  loreRank: string;
  imageUrl?: string;
}
