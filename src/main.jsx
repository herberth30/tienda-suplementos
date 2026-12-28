import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";
import { StoreProvider } from "./context/StoreContext";
import { CartProvider } from "./context/CartContext";
import "./index.css";

function RouteToaster() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return (
      <Toaster
        position="bottom-right"
        theme="light"
        richColors
        toastOptions={{
          style: {
            background: "#FFFFFF",
            border: "1px solid #E5E7EB",
            color: "#111827",
            borderRadius: "10px",
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 4px 10px -4px rgba(0, 0, 0, 0.04)",
            fontFamily: "Inter, system-ui, -apple-system, sans-serif",
            fontSize: "13.5px",
          },
        }}
      />
    );
  }

  return (
    <Toaster
      position="bottom-right"
      theme="dark"
      toastOptions={{
        style: {
          background: "#141414",
          border: "1px solid #C9A227",
          color: "#F5F5F5",
          borderRadius: "2px",
          fontFamily: "Inter, system-ui, sans-serif",
        },
      }}
    />
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <StoreProvider>
          <CartProvider>
            <App />
            <RouteToaster />
          </CartProvider>
        </StoreProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
