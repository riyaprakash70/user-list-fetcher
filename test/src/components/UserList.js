import React, { useState } from 'react';
import useFetch from '../hooks/useFetch';
import './UserList.css';
import { motion } from 'framer-motion';

const UserList = () => {
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = data?.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <motion.div
        className="user-list-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="title">👥 Our Amazing Users</h2>

        <input
          type="text"
          placeholder="🔍 Search users..."
          className="search-input"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />

        {loading && (
          <div className="loader-wrapper">
            <div className="loader"></div>
            <p>Loading users...</p>
          </div>
        )}

        {error && <p className="error">❌ Error: {error}</p>}

        {!loading && !error && (
          <ul className="user-list">
            {filteredUsers.length > 0 ? (
              filteredUsers.map(user => (
                <motion.li
                  key={user.id}
                  className="user-card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: user.id * 0.05 }}
                >
                  <div className="avatar-circle">{user.name.charAt(0)}</div>
                  <div className="user-info">
                    <span className="user-name">{user.name}</span>
                    <span className="user-id">User ID: #{user.id}</span>
                  </div>
                </motion.li>
              ))
            ) : (
              <p className="no-users">No users match your search.</p>
            )}
          </ul>
        )}
      </motion.div>
    </div>
  );
};

export default UserList;
