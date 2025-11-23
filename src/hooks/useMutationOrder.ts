import { useMutation } from "@tanstack/react-query";
import { postOrder } from "../api/endpoints";
import type { OrderPayload } from "../api/types";
import { notification } from "antd";

interface OrderResponse {
  id: number;
}

export const useMutationOrder = (token: string) => {
  const { mutate, mutateAsync, isPending, isSuccess, data } = useMutation<
    OrderResponse[],
    Error,
    OrderPayload
  >({
    mutationFn: (payload: OrderPayload) =>
      postOrder(token, payload) as Promise<OrderResponse[]>,
    onSuccess: () => {
      notification.success({
        placement: "bottomRight",
        title: "Заказ успешно создан!",
      });
    },
  });

  return { mutate, mutateAsync, isPending, isSuccess, data };
};
