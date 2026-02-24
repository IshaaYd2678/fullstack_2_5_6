import React, { lazy, Suspense, useState } from 'react';
import './App.css';

const User = lazy(() => import('./User'));

// Simulate expensive computation
const calculateStats = (users) => {
  let total = 0;
  for (let i = 0; i < users.length; i++) {
    total += users[i].id;
  }
  return total;
};

function App() {
  const [load, setLoad] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterActive, setFilterActive] = useState(false);
  
  // Generate large dataset to demonstrate performance issues
  const users = Array.from({ length: 1000 }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    active: i % 2 === 0
  }));

  // Expensive computation that runs on every render
  const stats = calculateStats(users);

  // Handler that gets recreated on every render
  const handleLoadUser = () => {
    setLoad(true);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterToggle = () => {
    setFilterActive(!filterActive);
  };

  return (
    <div className="app-container">
      <header>
        <h1>User Dashboard</h1>
        <p>Total User Stats: {stats}</p>
      </header>

      <div className="controls">
        <input 
          type="text" 
          placeholder="Search users..." 
          value={searchTerm}
          onChange={handleSearch}
        />
        <button onClick={handleFilterToggle}>
          {filterActive ? 'Show All' : 'Show Active Only'}
        </button>
        <button onClick={handleLoadUser}>
          Load User Details
        </button>
      </div>

      {load && (
        <Suspense fallback={<h3>loading...</h3>}>
          <User 
            users={users} 
            searchTerm={searchTerm}
            filterActive={filterActive}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
