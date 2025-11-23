import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { Select, Spin } from "antd";
import debounce from "lodash/debounce";
import { getNomenclatureByName } from "../../api/endpoints";
import type { NomenclatureItem } from "../../api/types";

interface DebouneQuerySelectProps {
  token: string;
  value?: NomenclatureItem[];
  onChange?: (value: NomenclatureItem[]) => void;
}

export function DebouneQuerySelect({
  token,
  value,
  onChange,
}: DebouneQuerySelectProps) {
  const [search, setSearch] = useState("");

  const debouncedSetSearch = useMemo(
    () =>
      debounce((val: string) => {
        if (val.length >= 2 || val.length === 0) {
          setSearch(val);
        }
      }, 500),
    []
  );

  const { data, isFetching } = useQuery({
    queryKey: ["nomenclature", search],
    queryFn: async () => getNomenclatureByName(token, search),
    placeholderData: keepPreviousData,
    enabled: search.length >= 2 || search.length === 0,
  });

  const options = data?.map((item) => ({
    value: item.id,
    label: item.name,
    data: item,
  }));

  const selectValue = value?.map((item) => ({
    value: item.id,
    label: item.name,
  }));

  return (
    <Select
      mode="multiple"
      allowClear
      showSearch={{ filterOption: false, onSearch: debouncedSetSearch }}
      placeholder="Выберите товары"
      notFoundContent={
        isFetching ? <Spin size="small" /> : "Нет результатов поиска :("
      }
      options={options}
      value={selectValue}
      labelInValue
      onChange={(_, optionArg) => {
        const selected: NomenclatureItem[] = (
          Array.isArray(optionArg) ? optionArg : [optionArg]
        )
          .map((o) => o?.data)
          .filter(Boolean) as NomenclatureItem[];
        onChange?.(selected);
      }}
    />
  );
}
