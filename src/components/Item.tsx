// components/Item.tsx
import React from 'react';
import { type User } from '../utils/generateUsers';
import { FriendAvatars } from './FriendAvatars';

type Props = {
    user: User;
    allUsers: Record<string, User>;
};

const styles = {
    card: {
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '12px',
        display: 'flex',
        flexDirection: 'column' as const,
        width: '300px',
        backgroundColor: '#f9f9f9',
    },
    avatar: {
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        objectFit: 'cover' as const,
        marginBottom: '8px',
    },
    friends: {
        display: 'flex',
        gap: '8px',
        marginTop: '12px',
        overflow: 'hidden'
    },
    artSection: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    }
};

export const Item: React.FC<Props> = ({ user }) => {
    const friends = user.usersFriends || [];

    return (
        <div style={styles.card}>
            <img src={user.avatar} alt={user.name} style={styles.avatar} />
            <div><strong>{user.name}</strong>, {user.age} y.o.</div>
            <div>{user.address}</div>
            <div>{user.phonenumber}</div>

            <FriendAvatars friends={friends as User[]} />
            <div style={styles.artSection}>
                <div>My art:</div>
                <img style={styles.avatar} src={user?.artImage} />
            </div>
        </div>
    );
};
