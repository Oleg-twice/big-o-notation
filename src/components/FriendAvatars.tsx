/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';
import { type User } from '../utils/generateUsers';

interface Props {
    friends: User[];
}

const styles = {
    overlay: {
        position: 'fixed' as const,
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    modal: {
        backgroundColor: '#fff',
        padding: 24,
        borderRadius: 8,
        maxWidth: 600,
        width: '90%',
        maxHeight: '80vh',
        overflowY: 'auto',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, 60px)',
        gap: 12,
        marginTop: 16,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: '50%',
        objectFit: 'cover' as const,
    },
    closeBtn: {
        marginTop: 16,
        padding: '8px 16px',
        cursor: 'pointer',
    },
};

export const FriendAvatars: React.FC<Props> = ({ friends }) => {
    const [showModal, setShowModal] = useState(false);

    const handleOpen = () => setShowModal(true);
    const handleClose = () => setShowModal(false);

    const visibleFriends = friends.slice(0, 3);

    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {visibleFriends.map((friend) => (
                    <img
                        key={friend?.id + friend?.name}
                        src={friend?.avatar}
                        alt={friend?.name}
                        style={{ width: 40, height: 40, borderRadius: '50%' }}
                    />
                ))}

                {friends.length > 3 && (
                    <>
                        <span>...</span>
                        <button onClick={handleOpen}>Show more friends</button>
                    </>
                )}
            </div>

            {showModal && (
                <div style={styles.overlay} onClick={handleClose}>
                    <div style={styles.modal as any} onClick={(e) => e.stopPropagation()}>
                        <h3>All Friends</h3>
                        <div style={styles.grid}>
                            {friends.map((friend) => (
                                <img
                                    key={friend?.id + friend?.name}
                                    src={friend?.avatar}
                                    alt={friend?.name}
                                    title={friend?.name}
                                    style={styles.avatar}
                                />
                            ))}
                        </div>
                        <button onClick={handleClose} style={styles.closeBtn}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};
