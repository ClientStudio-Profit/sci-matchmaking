import { ADMIN_USERS } from "../../store/auth.store";

export default function AdminListPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-5">
      <h2 className="text-xl font-bold text-gray-900">Daftar Admin</h2>
      <div className="overflow-x-auto bg-white rounded-2xl border border-gray-100">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50">
            <tr><th className="p-4">Nama</th><th className="p-4">Username</th><th className="p-4">Role</th></tr>
          </thead>
          <tbody>
            {ADMIN_USERS.map((admin) => (
              <tr key={admin.username} className="border-t border-gray-100">
                <td className="p-4">{admin.name}</td>
                <td className="p-4">{admin.username}</td>
                <td className="p-4">{admin.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
