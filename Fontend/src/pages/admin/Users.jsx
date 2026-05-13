import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";
import { adminApi } from "../../api/admin.api";
import { toast } from "../../components/common/Toaster.jsx";

export default function Users() {
  const [loading, setLoading] = React.useState(true);
  const [items, setItems] = React.useState([]);

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.users();
      const list = res.data?.users ?? res.data ?? [];
      setItems(Array.isArray(list) ? list : []);
    } catch (e) {
      toast(e?.response?.data?.message || "Không tải được users", "error");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => { load(); }, [load]);

  const del = async (id) => {
    if (!confirm("Xóa user này?")) return;
    try {
      await adminApi.deleteUser(id);
      toast("Đã xóa user", "success");
      load();
    } catch (e) {
      toast(e?.response?.data?.message || "Xóa thất bại", "error");
    }
  };

  return (
    <MainLayout>
      <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="text-lg font-semibold text-slate-900">Users</div>
        <div className="text-sm text-slate-600">Danh sách user (admin).</div>
      </div>

      {loading ? (
        <Loader />
      ) : items.length ? (
        <div className="overflow-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((u) => (
                <tr key={u.id} className="border-b border-slate-100">
                  <td className="px-4 py-3">{u.id}</td>
                  <td className="px-4 py-3">{u.name || "—"}</td>
                  <td className="px-4 py-3">{u.email}</td>
                  <td className="px-4 py-3">{u.role}</td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="danger" onClick={() => del(u.id)}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState title="No users" />
      )}
    </MainLayout>
  );
}
