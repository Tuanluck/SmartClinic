import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { medicalApi } from "../../api/medical.api";
import { toast } from "../../components/common/Toaster.jsx";

export default function MedicalProfile() {
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [form, setForm] = React.useState({
    medical_history: "",
    allergies: "",
    medications: "",
    notes: "",
  });

  React.useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await medicalApi.my();
        const data = res.data?.profile ?? res.data ?? {};
        setForm({
          medical_history: data.medical_history || "",
          allergies: data.allergies || "",
          medications: data.medications || "",
          notes: data.notes || "",
        });
      } catch (e) {
        toast(e?.response?.data?.message || "Không tải được hồ sơ y tế", "error");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      await medicalApi.update(form);
      toast("Đã cập nhật hồ sơ y tế", "success");
    } catch (e) {
      toast(e?.response?.data?.message || "Cập nhật thất bại", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <MainLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-lg font-semibold text-slate-900">Medical Profile</div>
        <div className="text-sm text-slate-600">Thông tin tiền sử, dị ứng, thuốc đang dùng…</div>

        {loading ? (
          <div className="mt-4"><Loader /></div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3">
            <Input
              label="Medical history"
              value={form.medical_history}
              onChange={(e) => setForm((p) => ({ ...p, medical_history: e.target.value }))}
              placeholder="e.g. asthma, surgery 2020..."
            />
            <Input
              label="Allergies"
              value={form.allergies}
              onChange={(e) => setForm((p) => ({ ...p, allergies: e.target.value }))}
              placeholder="e.g. penicillin..."
            />
            <Input
              label="Medications"
              value={form.medications}
              onChange={(e) => setForm((p) => ({ ...p, medications: e.target.value }))}
              placeholder="e.g. metformin..."
            />
            <Input
              label="Notes"
              value={form.notes}
              onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
              placeholder="Other notes..."
            />

            <div className="mt-2 flex justify-end">
              <Button onClick={save} disabled={saving}>
                {saving ? "Saving..." : "Save"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
