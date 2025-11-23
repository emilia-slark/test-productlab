import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./components/App/index.tsx";
import {
  QueryClientProvider,
  QueryClient,
  QueryCache,
} from "@tanstack/react-query";
import { notification } from "antd";

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: () => {
      notification.error({
        placement: "bottomRight",
        title: "Что-то пошло не так :(",
      });
    },
  }),
});

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <StrictMode>
      <App />
    </StrictMode>
  </QueryClientProvider>
);
