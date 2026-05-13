import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { adminApi } from "../../api/admin.api";
import { toast } from "../../components/common/Toaster.jsx";

export default function AdminDoctors() {
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [specialties, setSpecialties] = React.useState([]);

  const [form, setForm] = React.useState({
    name: "",
    email: "",
    password: "", // optional (blank -> auto 123456)
    specialty_id: "",
    description: "",
    years_experience: "",
    work_time: "",
  });

  const loadSpecialties = async () => {
    setLoading(true);
    try {
      const res = await adminApi.specialties();
      setSpecialties(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      toast(e?.response?.data?.message || "Không tải specialties", "error");
      setSpecialties([]);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    loadSpecialties();
  }, []);

  const create = async () => {
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password.trim() || undefined,
        specialty_id: Number(form.specialty_id),
        description: form.description || null,
        years_experience: form.years_experience !== "" ? Number(form.years_experience) : null,
        work_time: form.work_time || null,
      };

      const res = await adminApi.createDoctor(payload);

      const genPwd = res.data?.generated_password;
      toast(
        genPwd
          ? `Tạo bác sĩ thành công! Mật khẩu mặc định: ${genPwd}`
          : "Tạo bác sĩ thành công!",
        "success"
      );

      setForm({
        name: "",
        email: "",
        password: "",
        specialty_id: "",
        description: "",
        years_experience: "",
        work_time: "",
      });
    } catch (e) {
      toast(e?.response?.data?.message || "Tạo doctor thất bại", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <MainLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-lg font-semibold text-slate-900">Admin - Thêm bác sĩ</div>
        <div className="text-sm text-slate-600">
          API: <span className="font-mono">POST /api/admin/doctors</span> (tạo user + doctor 1 bước)
        </div>

        {loading ? (
          <div className="mt-4"><Loader /></div>
        ) : (
          <>
            {!specialties.length ? (
              <div className="mt-4">
                <EmptyState
                  title="Chưa có chuyên khoa"
                  description="Hãy tạo specialties trước (admin) để dropdown có dữ liệu."
                />
              </div>
            ) : null}

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Input
                label="Họ tên bác sĩ"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="VD: Nguyễn Văn A"
              />

              <Input
                label="Email đăng nhập"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="VD: a@gmail.com"
              />

              <Input
                label="Mật khẩu (bỏ trống = 123456)"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                placeholder="VD: doctor@123 (optional)"
                type="password"
              />

              <label className="block">
                <div className="mb-1 text-sm font-medium text-slate-700">Chuyên khoa</div>
                <select
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                  value={form.specialty_id}
                  onChange={(e) => setForm((p) => ({ ...p, specialty_id: e.target.value }))}
                >
                  <option value="">Chọn chuyên khoa...</option>
                  {specialties.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </label>

              <Input
                label="Số năm kinh nghiệm"
                value={form.years_experience}
                onChange={(e) => setForm((p) => ({ ...p, years_experience: e.target.value }))}
                placeholder="VD: 5"
              />

              <Input
                label="Thời gian làm việc"
                value={form.work_time}
                onChange={(e) => setForm((p) => ({ ...p, work_time: e.target.value }))}
                placeholder="VD: Mon-Fri 08:00-17:00"
              />

              <div className="sm:col-span-2">
                <Input
                  label="Mô tả"
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Giới thiệu ngắn..."
                />
              </div>
            </div>

            <div className="mt-3 flex justify-end">
              <Button
                onClick={create}
                disabled={
                  saving ||
                  !form.name.trim() ||
                  !form.email.trim() ||
                  !form.specialty_id
                }
              >
                {saving ? "Creating..." : "Create doctor"}
              </Button>
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
}
