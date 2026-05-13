import React from "react";
import { useParams, Link } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import { prescriptionApi } from "../../api/prescription.api";
import { toast } from "../../components/common/Toaster.jsx";
import Button from "../../components/common/Button";

export default function PrescriptionDetail() {
  const { id } = useParams();
  const [loading, setLoading] = React.useState(true);
  const [data, setData] = React.useState(null);

  React.useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await prescriptionApi.detail(id);
        setData(res.data?.prescription ?? res.data);
      } catch (e) {
        toast(e?.response?.data?.message || "Không tải được chi tiết đơn thuốc", "error");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <MainLayout><Loader /></MainLayout>;
  if (!data) return <MainLayout><EmptyState title="Prescription not found" /></MainLayout>;

  return (
    <MainLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-lg font-semibold text-slate-900">Prescription #{data.id}</div>
            <div className="mt-2 text-sm text-slate-700"><span className="font-semibold">Instructions:</span> {data.instructions || "—"}</div>
          </div>
          <Link to="/user/prescriptions"><Button variant="outline">Back</Button></Link>
        </div>

        <div className="mt-4 rounded-2xl bg-slate-900 p-4 text-xs text-white overflow-auto">
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      </div>
    </MainLayout>
  );
}
