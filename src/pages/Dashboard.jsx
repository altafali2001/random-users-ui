import { useEffect, useState } from "react";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/randomusers"
      );
      const data = await res.json();
      setUsers(data?.data?.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Random Users</h1>

        <button
          onClick={fetchUsers}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          {loading ? "Loading..." : "Fetch Users"}
        </button>
      </div>

      {/* Stats */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex justify-between">
        <p><b>Total Users:</b> {users.length}</p>
        <p><b>Source:</b> FreeAPI</p>
        <p><b>Status:</b> {loading ? "Fetching..." : "Idle"}</p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
          >
            <div className="flex items-center gap-4 mb-3">
              <img
                src={user.image}
                className="w-16 h-16 rounded-full border"
              />

              <div>
                <h2 className="font-semibold text-lg">
                  {user.firstName} {user.lastName}
                </h2>
                <p className="text-blue-500 text-sm">
                  @{user.username}
                </p>
              </div>
            </div>

            <div className="text-sm space-y-1">
              <p>📧 {user.email}</p>
              <p>📞 {user.phone}</p>
              <p className="text-gray-600">
                📍 {user.address?.city}, {user.address?.state}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}