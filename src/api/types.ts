export type ServerResponse<T> = {
  count: number;
  result?: T;
};

export type CreateOrderPayload = OrderPayload[];

export interface OrderPayload {
  dated: number;
  operation: string;
  contragent: Contragent["id"];
  organization: Organization["id"];
  loyality_card_id: number;
  warehouse: Warehouse["id"];
  paybox: Paybox["id"];
  tax_included: boolean;
  tax_active: boolean;
  settings: {};
  paid_rubles: string;
  paid_lt: number;
  status: boolean;
  goods: Partial<NomenclatureItem>[];
  priority: 0;
  sum: string;
}

export interface Paybox {
  balance: number;
  balance_date: number;
  created_at: number;
  external_id: number | null;
  id: number;
  name: string;
  organization_id: number | null;
  start_balance: 0;
  update_start_balance: number;
  update_start_balance_date: number;
  updated_at: number;
}

export interface Organization {
  created_at: number;
  full_name: string;
  id: string;
  inn: string | null;
  kpp: string | null;
  ogrn: string | null;
  okpo: string | null;
  okved: string | null;
  okved2: string | null;
  org_type: string;
  prefix: string | null;
  registration_date: number;
  short_name: string;
  tax_percent: number;
  tax_type: string | null;
  type: string;
  updated_at: number;
  work_name: null;
}

export interface Warehouse {
  address: string | null;
  created_at: number;
  description: string | null;
  id: number;
  is_public: boolean;
  latitude: number | null;
  longitude: number | null;
  name: string;
  parent: number;
  phone: string | null;
  status: boolean;
  type: string | null;
  updated_at: number;
}

export interface PriceType {
  created_at: number;
  id: number;
  name: string;
  updated_at: number;
}

export interface Contragent {
  additional_phones: string[] | null;
  birth_date: number | null;
  cashbox: number;
  contragent_type: string | null;
  created_at: number;
  data: unknown | null;
  description: string | null;
  email: string | null;
  external_id: string | null;
  gender: string | null;
  id: number;
  inn: string;
  is_deleted: boolean;
  is_phone_formatted: boolean;
  name: string;
  phone: string;
  phone_code: string;
  type: string | null;
  updated_at: number;
}

export interface NomenclatureItem {
  attributes: string | string[] | null;
  balances: number | null;
  barcodes: string[];
  cashback_type: string;
  cashback_value: string | null;
  category: string | null;
  chatting_percent: string | null;
  code: string;
  created_at: number;
  description_long: string;
  discount: number;
  description_short: string | null;
  external_id: string | null;
  group_id: string | null;
  group_name: string | null;
  id: number;
  is_main: string | null;
  manufacturer: string | null;
  name: string;
  photos: string | string[] | null;
  prices: string | null;
  seo_description: string | null;
  seo_keywords: string | string[] | null;
  seo_title: string | string[] | null;
  tags: string[] | null;
  type: string;
  unit: number | null;
  unit_name: string | null;
  updated_at: number;
  nomenclature: number;
  sum_discounted: number;
}