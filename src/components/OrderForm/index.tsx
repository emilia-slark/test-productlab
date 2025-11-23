import { useQueryClient } from "@tanstack/react-query";
import type {
  Contragent,
  Organization,
  Paybox,
  PriceType,
  Warehouse,
  NomenclatureItem,
} from "../../api/types";
import { Button, Select } from "antd";
import { Form } from "antd";
import styles from "./styles.module.css";
import { DebouneQuerySelect } from "../DebounceSelect";
import { useEffect, useRef, useState } from "react";
import { useMutationOrder } from "../../hooks/useMutationOrder";
import { useMutationDelivery } from "../../hooks/useMutationDelivery";

interface OrderFormProps {
  token: string;
}

interface FormValue {
  organization: Organization["id"];
  contragent: Contragent["id"];
  warehouse: Warehouse["id"];
  paybox: Paybox["id"];
  price_type: PriceType["id"];
  goods: NomenclatureItem[];
}

const validation = {
  required: true,
  message: "Поле обязательно к заполнению",
} as const;

export const OrderForm = ({ token }: OrderFormProps) => {
  const client = useQueryClient();
  const contragents = client.getQueryData<Contragent[]>(["contragents", token]);
  const priceTypes = client.getQueryData<PriceType[]>(["price_types", token]);
  const warehouses = client.getQueryData<Warehouse[]>(["warehouses", token]);
  const organizations = client.getQueryData<Organization[]>([
    "organizations",
    token,
  ]);
  const payboxes = client.getQueryData<Paybox[]>(["payboxes", token]);
  const [form] = Form.useForm<FormValue>();
  const [submittable, setSubmittable] = useState(false);
  const {
    mutateAsync: postOrderAsync,
    isPending,
    isSuccess,
  } = useMutationOrder(token);
  const { mutateAsync: postDelivery } = useMutationDelivery(token);
  const deliveryFlag = useRef(false);

  const values = Form.useWatch([], form);
  const handleSubmit = async (values: FormValue) => {
    try {
      await postOrderAsync(
        {
          ...values,
          goods: values.goods.map((item) => ({
            price: item.unit || 0,
            quantity: 1,
            unit: item.unit,
            discount: 0,
            sum_discounted: 0,
            nomenclature: item.id,
          })),
          dated: Math.floor(Date.now() / 1000),
          priority: 0,
          operation: "Заказ",
          tax_included: true,
          tax_active: true,
          settings: {},
          loyality_card_id: 71047,
          status: true,
          paid_rubles: values.goods
            .reduce((acc, item) => acc + item.unit!, 0)
            .toString(),
          paid_lt: 0,
          sum: values.goods
            .reduce((acc, item) => acc + item.unit!, 0)
            .toString(),
        },
        {
          onSuccess: (result) => {
            if (deliveryFlag.current && result && result.length > 0) {
              const orderId = result[0].id;
              postDelivery(orderId);
            }
          },
        }
      );
    } catch (error) {
      console.error(error);
    } finally {
      deliveryFlag.current = false;
    }
  };

  useEffect(() => {
    if (isSuccess) form.resetFields();
  }, [isSuccess, form]);

  useEffect(() => {
    form
      .validateFields({ validateOnly: true })
      .then(() => setSubmittable(true))
      .catch(() => setSubmittable(false));
  }, [form, values]);

  return (
    <Form
      disabled={isPending}
      layout="vertical"
      form={form}
      className={styles.orderForm}
      onFinish={handleSubmit}
    >
      <h2>Оформление заказа</h2>
      <Form.Item
        name="organization"
        rules={[{ ...validation }]}
        validateTrigger="onBlur"
      >
        <Select
          options={organizations?.map((org) => ({
            value: org.id,
            label: org.short_name || org.full_name,
          }))}
          placeholder="Выберите организацию"
        />
      </Form.Item>
      <Form.Item
        name="contragent"
        rules={[{ ...validation }]}
        validateTrigger="onBlur"
      >
        <Select
          showSearch={{
            filterOption: (input, option) =>
              option && "searchLabel" in option
                ? option.searchLabel.toLowerCase().includes(input.toLowerCase())
                : false,
          }}
          placeholder="Выберите контрагента (поиск по номеру телефона)"
          notFoundContent={"Нет результатов поиска :("}
          options={contragents?.map((agent) => ({
            value: agent.id,
            label: (
              <div style={{ display: "flex" }}>
                <code style={{ fontWeight: "bold", flex: "0 0 30%" }}>
                  {agent.phone}
                </code>
                &emsp;{agent.name}
              </div>
            ),
            searchLabel: agent.phone,
          }))}
        />
      </Form.Item>
      <Form.Item
        name="warehouse"
        rules={[{ ...validation }]}
        validateTrigger="onBlur"
      >
        <Select
          options={warehouses?.map((wrhouse) => ({
            value: wrhouse.id,
            label: wrhouse.name,
          }))}
          placeholder="Выберите склад отгрузки"
        />
      </Form.Item>
      <Form.Item
        name="paybox"
        rules={[{ ...validation }]}
        validateTrigger="onBlur"
      >
        <Select
          options={payboxes?.map((paybox) => ({
            value: paybox.id,
            label: paybox.name,
          }))}
          placeholder="Выберите счет поступления"
        />
      </Form.Item>
      <Form.Item
        name="price_type"
        rules={[{ ...validation }]}
        validateTrigger="onBlur"
      >
        <Select
          options={priceTypes?.map((prType) => ({
            value: prType.id,
            label: prType.name,
          }))}
          placeholder="Выберите валюту"
        />
      </Form.Item>
      <Form.Item
        name="goods"
        rules={[
          {
            required: true,
            message: "Пожалуйста, выберите хотя бы один товар",
            validator: (_, value) => {
              if (value && Array.isArray(value) && value.length > 0) {
                return Promise.resolve();
              }
              return Promise.reject(new Error("Выберите хотя бы один товар"));
            },
          },
        ]}
        validateTrigger="onBlur"
      >
        <DebouneQuerySelect token={token} />
      </Form.Item>
      <nav>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>Количество товаров: {values?.goods?.length ?? 0}</span>

          <div style={{ display: "flex", gap: "20px" }}>
            <Button
              disabled={!submittable}
              onClick={() => {
                deliveryFlag.current = true;
                form.submit();
              }}
            >
              Создать и провести
            </Button>
            <Button htmlType="submit" type="primary" disabled={!submittable}>
              Создать продажу
            </Button>
          </div>
        </div>
      </nav>
    </Form>
  );
};
