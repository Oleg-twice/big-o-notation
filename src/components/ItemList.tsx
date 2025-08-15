
import React from 'react';
import { Item } from './Item';
import { useUsers } from '../hooks/useUsers';

export const ItemList: React.FC = () => {
    const {usersId, usersMap} = useUsers();
 
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
            {usersId.map((id) => (
                <Item key={id} user={usersMap[id]} allUsers={usersMap} />
            ))}
        </div>
    );
};
