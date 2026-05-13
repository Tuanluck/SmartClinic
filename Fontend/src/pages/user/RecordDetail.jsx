import React from "react";
import { useParams, Link } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import { recordApi } from "../../api/record.api";
import { prescriptionApi } from "../../api/prescription.api";
import { toast } from "../../components/common/Toaster.jsx";
import Button from "../../components/common/Button";

export default function RecordDetail() {
  const { id } = useParams();
  const [loading, setLoading] = React.useState(true);
  const [record, setRecord] = React.useState(null);
  const [prescription, setPrescription] = React.useState(null);

  React.useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await recordApi.detail(id);
        setRecord(res.data?.record ?? res.data);
      } catch (e) {
        toast(e?.response?.data?.message || "Không tải được chi tiết bệnh án", "error");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const loadPrescription = async () => {
    try {
      const res = await prescriptionApi.detail(id); // some backends use record_id; user API shows /prescriptions/detail/:id
      setPrescription(res.data?.prescription ?? res.data);
    } catch {
      // optional
    }
  };

  if (loading) return <MainLayout><Loader /></MainLayout>;
  if (!record) return <MainLayout><EmptyState title="Record not found" /></MainLayout>;

  return (
    <MainLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-lg font-semibold text-slate-900">Record #{record.id}</div>
            <div className="mt-2 text-sm text-slate-700"><span className="font-semibold">Diagnosis:</span> {record.diagnosis || "—"}</div>
            <div className="mt-2 text-sm text-slate-700"><span className="font-semibold">Symptoms:</span> {record.symptoms || record.notes || "—"}</div>
            <div className="mt-2 text-sm text-slate-700"><span className="font-semibold">Treatment:</span> {record.treatment || "—"}</div>
          </div>
          <Link to="/user/records">
            <Button variant="outline">Back</Button>
          </Link>
        </div>

        <div className="mt-5 border-t border-slate-200 pt-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-base font-semibold text-slate-900">Prescription</div>
              <div className="text-sm text-slate-600">Nếu backend có trả prescription detail theo id.</div>
            </div>
            <Button variant="outline" onClick={loadPrescription}>Load</Button>
          </div>

          {prescription ? (
            <pre className="mt-3 overflow-auto rounded-2xl bg-slate-900 p-4 text-xs text-white">
{JSON.stringify(prescription, null, 2)}
            </pre>
          ) : (
            <div className="mt-3 text-sm text-slate-600">Chưa tải đơn thuốc (optional).</div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
