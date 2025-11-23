import { http } from "./http";
import type {
  Contragent,
  NomenclatureItem,
  OrderPayload,
  Organization,
  Paybox,
  PriceType,
  ServerResponse,
  Warehouse,
} from "./types";

function unwrap<T>(response: ServerResponse<T>): T {
  return response.result ?? ([] as any);
}

export async function getPayboxes(token: string): Promise<Paybox[]> {
  const res = await http<ServerResponse<Paybox[]>>(`/payboxes/?token=${token}`);
  return unwrap(res);
}

export async function getOrganizations(token: string): Promise<Organization[]> {
  const res = await http<ServerResponse<Organization[]>>(
    `/organizations/?token=${token}`
  );
  return unwrap(res);
}

export async function getWarehouses(token: string): Promise<Warehouse[]> {
  const res = await http<ServerResponse<Warehouse[]>>(
    `/warehouses/?token=${token}`
  );
  return unwrap(res);
}

export async function getPriceTypes(token: string): Promise<PriceType[]> {
  const res = await http<ServerResponse<PriceType[]>>(
    `/price_types/?token=${token}`
  );
  return unwrap(res);
}

export async function getContragents(token: string): Promise<Contragent[]> {
  const res = await http<ServerResponse<Contragent[]>>(
    `/contragents/?token=${token}`
  );
  return unwrap(res);
}

export async function getAllNomenclature(
  token: string
): Promise<NomenclatureItem[]> {
  const res = await http<ServerResponse<NomenclatureItem[]>>(
    `/nomenclature/?token=${token}`
  );
  return unwrap(res);
}

export async function getNomenclatureByName(
  token: string,
  name: string
): Promise<NomenclatureItem[]> {
  const res = await http<ServerResponse<NomenclatureItem[]>>(
    `/nomenclature/?name=${name}&token=${token}`
  );
  return unwrap(res);
}

// ------------------------
//  POST запрос
// ------------------------

export function postOrder(
  token: string,
  payload: Partial<OrderPayload>
): Promise<unknown> {
  return http(`/docs_sales/?token=${token}`, {
    method: "POST",
    body: JSON.stringify([payload]),
  });
}

export async function postDelivery(
  token: string,
  id: number
): Promise<NomenclatureItem[]> {
  const res = await http<ServerResponse<NomenclatureItem[]>>(
    `/docs_sales/${id}/delivery_info/?&token=${token}`,
    {
      method: "POST",
      body: JSON.stringify({}),
    }
  );
  return unwrap(res);
}
