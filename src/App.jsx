import React, { useState, useCallback, useMemo } from 'react';
import UserList from './UserList';

const App = () => {
  // Инициализация списка пользователей
  const initialUserList = useMemo(() => [
    { id: 1, name: 'Murilo Benicio' },
    { id: 2, name: 'Carolina Dieckmann' },
    { id: 3, name: 'Tony Ramos' },
    { id: 4, name: 'Susana Vieira' },
    { id: 5, name: 'Fabio Assunsjon' },
    { id: 6, name: 'Maria Fernanda' },
    { id: 7, name: 'Paolla Oliveira' },
    { id: 8, name: 'Giovanna Antonelli' },
    { id: 9, name: 'Debora Falabella' },
    { id: 10, name: 'Alexandre Nero' },
    
  ], []);

  const [filter, setFilter] = useState('');

  // Мемоизированная функция фильтрации
  const filterUsers = useCallback((users, filterText) => {
    console.log('Filter function called');
    if (!filterText.trim()) return users;
    
    return users.filter(user =>
      user.name.toLowerCase().includes(filterText.toLowerCase())
    );
  }, []);

  // Мемоизированный отфильтрованный список
  const filteredUsers = useMemo(() => {
    console.log('Recalculating filtered list');
    return filterUsers(initialUserList, filter);
  }, [filter, filterUsers, initialUserList]);

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>User List Filter</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="filterInput" style={{ display: 'block', marginBottom: '8px' }}>
          Filter by name:
        </label>
        <input
          id="filterInput"
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Type to filter..."
          style={{
            width: '100%',
            padding: '8px',
            boxSizing: 'border-box'
          }}
        />
        <div style={{ marginTop: '4px', fontSize: '12px', color: '#666' }}>
          {filteredUsers.length} users found
        </div>
      </div>
      
      <UserList users={filteredUsers} />
    </div>
  );
};

export default App;