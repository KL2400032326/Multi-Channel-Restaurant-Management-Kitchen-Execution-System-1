import { useAuth } from '../context/AuthContext';

function Profile() {
  const { user } = useAuth();

  if (!user) {
    return <div className="page-block"><div className="empty-box">Please log in to view your profile.</div></div>;
  }

  return (
    <div className="page-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Profile</p>
          <h1>{user.name}</h1>
        </div>
      </div>

      <div className="profile-card">
        <div className="detail-row"><span>User ID</span><strong>{user.userId}</strong></div>
        <div className="detail-row"><span>Name</span><strong>{user.name}</strong></div>
        <div className="detail-row"><span>Email</span><strong>{user.email}</strong></div>
        <div className="detail-row"><span>Role</span><strong>{user.role}</strong></div>
      </div>
    </div>
  );
}

export default Profile;
