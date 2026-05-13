import { Toaster } from "./components/common/Toaster.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";

export default function App() {
  return (
    <>
      <AppRoutes />
      <Toaster />
    </>
  );
}
