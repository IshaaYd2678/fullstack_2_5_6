function User({ users, searchTerm, filterActive }) {
  // This component re-renders every time parent re-renders
  // even when props haven't changed
  
  console.log('User component rendered');

  // Filter users based on search and active status
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = !filterActive || user.active;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="user-list">
      <h2>User List ({filteredUsers.length} users)</h2>
      
      {/* Rendering all items without virtualization causes performance issues */}
      <div className="user-items">
        {filteredUsers.map(user => (
          <div key={user.id} className="user-card">
            <img 
              src={`https://via.placeholder.com/150?text=User${user.id}`}
              alt={user.name}
              loading="eager"
            />
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <span className={user.active ? 'badge-active' : 'badge-inactive'}>
              {user.active ? 'Active' : 'Inactive'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default User;
