import { useEffect, useRef, useState } from "react";
import { Button, Input, Space, Spin } from "antd";
import { useQueryToken } from "../../hooks/useQueryToken";
import styles from "./styles.module.css";
import { OrderForm } from "../OrderForm";

export const App = () => {
  const initRef = useRef(true);
  const [token, setToken] = useState<string>();
  const [loaded, setLoaded] = useState(false);
  const { load, isLoading } = useQueryToken(token!);

  useEffect(() => {
    if (!initRef.current) return;
    return () => {
      initRef.current = false;
    };
  }, []);

  const handleAuth = async () => {
    const result = await load();

    if (result.success) setLoaded(true);
  };

  return (
    <main className={styles.webapp}>
      <Space.Compact style={{ width: "100%" }}>
        <Input
          placeholder="Введите token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
        <Button
          type="primary"
          disabled={loaded || isLoading || !token?.length}
          onClick={handleAuth}
        >
          {isLoading ? <Spin size="small" /> : loaded ? "Успешно" : "Войти"}
        </Button>
      </Space.Compact>
      {loaded && <OrderForm token={token!} />}
    </main>
  );
};
