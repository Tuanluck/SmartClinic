import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import { prescriptionApi } from "../../api/prescription.api";
import { toast } from "../../components/common/Toaster.jsx";
import { Link } from "react-router-dom";
import { formatDateTime } from "../../utils/format";

export default function Prescriptions() {
  const [loading, setLoading] = React.useState(true);
  const [items, setItems] = React.useState([]);

  React.useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await prescriptionApi.my();
        const list = res.data?.prescriptions ?? res.data ?? [];
        setItems(Array.isArray(list) ? list : []);
      } catch (e) {
        toast(e?.response?.data?.message || "Không tải được đơn thuốc", "error");
        setItems([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <MainLayout>
      <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="text-lg font-semibold text-slate-900">Prescriptions</div>
        <div className="text-sm text-slate-600">Danh sách đơn thuốc của bạn.</div>
      </div>

      {loading ? (
        <Loader />
      ) : items.length ? (
        <div className="grid grid-cols-1 gap-3">
          {items.map((p) => (
            <Link key={p.id} to={`/user/prescriptions/${p.id}`} className="rounded-2xl border border-slate-200 bg-white p-4 hover:shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-slate-900">Prescription #{p.id}</div>
                  <div className="mt-1 text-xs text-slate-600">Created: {formatDateTime(p.created_at || p.createdAt)}</div>
                  <div className="mt-2 text-sm text-slate-700">Instructions: {p.instructions || "—"}</div>
                </div>
                <div className="text-xs font-semibold text-slate-500">View →</div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState title="No prescriptions" description="Chưa có đơn thuốc." />
      )}
    </MainLayout>
  );
}
