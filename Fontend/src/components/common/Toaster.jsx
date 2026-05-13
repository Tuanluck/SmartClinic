import React from "react";

const ToastContext = React.createContext(null);

export function Toaster() {
  const [toasts, setToasts] = React.useState([]);
  const remove = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  React.useEffect(() => {
    const handler = (e) => {
      const { type, message } = e.detail || {};
      const id = Math.random().toString(16).slice(2);
      setToasts((t) => [...t, { id, type: type || "info", message: message || "" }]);
      setTimeout(() => remove(id), 3500);
    };
    window.addEventListener("app:toast", handler);
    return () => window.removeEventListener("app:toast", handler);
  }, []);

  return (
    <div className="fixed right-4 top-4 z-50 flex w-[92vw] max-w-sm flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={[
            "rounded-2xl border p-3 shadow-sm backdrop-blur",
            t.type === "success" && "border-green-200 bg-green-50",
            t.type === "error" && "border-red-200 bg-red-50",
            t.type === "warning" && "border-yellow-200 bg-yellow-50",
            (!["success", "error", "warning"].includes(t.type)) && "border-slate-200 bg-white/90",
          ].filter(Boolean).join(" ")}
        >
          <div className="text-sm text-slate-800">{t.message}</div>
        </div>
      ))}
    </div>
  );
}

export function toast(message, type = "info") {
  window.dispatchEvent(new CustomEvent("app:toast", { detail: { message, type } }));
}

export const useToast = () => React.useContext(ToastContext);
