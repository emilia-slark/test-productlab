import { useMutation } from "@tanstack/react-query";
import { postDelivery } from "../api/endpoints";
import { notification } from "antd";

export const useMutationDelivery = (token: string) => {
  const { mutateAsync, isPending, isSuccess, data } = useMutation({
    mutationFn: (id: number) => postDelivery(token, id),
    onSuccess: () => {
      notification.success({
        placement: "bottomRight",
        title: "Уточнение адреса выполнено успешно!",
      });
    },
  });

  return { mutateAsync, isPending, isSuccess, data };
};
