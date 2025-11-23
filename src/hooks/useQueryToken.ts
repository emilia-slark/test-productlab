import { useQueries } from "@tanstack/react-query";
import {
  getContragents,
  getOrganizations,
  getPayboxes,
  getPriceTypes,
  getWarehouses,
} from "../api/endpoints";

export const useQueryToken = (token: string) => {
  const queries = useQueries({
    queries: [
      {
        queryKey: ["contragents", token],
        queryFn: () => getContragents(token),
        enabled: false,
      },
      {
        queryKey: ["price_types", token],
        queryFn: () => getPriceTypes(token),
        enabled: false,
      },
      {
        queryKey: ["warehouses", token],
        queryFn: () => getWarehouses(token),
        enabled: false,
      },
      {
        queryKey: ["organizations", token],
        queryFn: () => getOrganizations(token),
        enabled: false,
      },
      {
        queryKey: ["payboxes", token],
        queryFn: () => getPayboxes(token),
        enabled: false,
      },
      // {
      //   queryKey: ["nomenclature", token],
      //   queryFn: () => getNomenclature(token),
      //   enabled: false,
      // },
    ],
  });

  const load = async () => {
    if (!token) return { success: false, error: "NO_TOKEN" };

    const results = await Promise.all(queries.map((q) => q.refetch()));
    const allSuccessful = results.every(
      (r) => r.status === "success" && r.data
    );

    if (!allSuccessful) {
      const firstError = results.find((r) => r.error)?.error;

      return {
        success: false,
        error: firstError || "UNKNOWN_ERROR",
      };
    }

    return {
      success: true,
      data: {
        contragents: results[0].data,
        priceTypes: results[1].data,
        warehouses: results[2].data,
        organizations: results[3].data,
        payboxes: results[4].data,
        // nomenclature: results[5].data,
      },
    };
  };

  const isLoading = queries.some((q) => q.isFetching);

  return {
    load,
    isLoading,
  };
};
