import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { adminApi } from "../../api/admin.api";
import { toast } from "../../components/common/Toaster.jsx";

export default function Specialties() {
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [items, setItems] = React.useState([]);
  const [name, setName] = React.useState("");
  const [description, setDescription] = React.useState("");

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.specialties();
      const list = res.data?.specialties ?? res.data ?? [];
      setItems(Array.isArray(list) ? list : []);
    } catch (e) {
      toast(e?.response?.data?.message || "Không tải được specialties", "error");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => { load(); }, [load]);

  const create = async () => {
    setSaving(true);
    try {
      await adminApi.createSpecialty({ name, description });
      toast("Đã tạo chuyên khoa", "success");
      setName("");
      setDescription("");
      load();
    } catch (e) {
      toast(e?.response?.data?.message || "Tạo chuyên khoa thất bại", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <MainLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-lg font-semibold text-slate-900">Specialties</div>
        <div className="text-sm text-slate-600">Tạo và xem danh sách chuyên khoa.</div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Cardiology" />
          <Input label="Description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description..." />
        </div>
        <div className="mt-3 flex justify-end">
          <Button onClick={create} disabled={saving || !name}>
            {saving ? "Creating..." : "Create"}
          </Button>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-4">
          <div className="text-base font-semibold text-slate-900">List</div>

          {loading ? (
            <div className="mt-3"><Loader /></div>
          ) : items.length ? (
            <div className="mt-3 grid grid-cols-1 gap-2">
              {items.map((s) => (
                <div key={s.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-sm font-semibold text-slate-900">{s.name}</div>
                  <div className="mt-1 text-sm text-slate-700">{s.description || "—"}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-3"><EmptyState title="No specialties" /></div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
