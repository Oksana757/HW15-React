import React from 'react';

const UserList = React.memo(({ users }) => {
  console.log('UserList rendered');
  
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
});

export default UserList;