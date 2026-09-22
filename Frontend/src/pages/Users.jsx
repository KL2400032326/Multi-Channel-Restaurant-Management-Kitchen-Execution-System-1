import { useEffect, useState } from 'react';
import { userApi } from '../api/userApi';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await userApi.getAllUsers();
        setUsers(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error('User fetch failed:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="page-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Users</p>
          <h1>User management</h1>
        </div>
      </div>

      {loading ? (
        <div className="loading-box">Loading users...</div>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id || user.userId}>
                  <td>{user.id || user.userId}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Users;
