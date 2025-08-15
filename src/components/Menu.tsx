// components/Menu.tsx
import React from 'react';
import { Link } from 'react-router-dom';

const styles = {
    nav: {
        display: 'flex',
        gap: '16px',
        padding: '12px',
        backgroundColor: '#eee',
        marginBottom: '24px',
    },
};

export const Menu: React.FC = () => {
    return (
        <nav style={styles.nav}>
            <Link to="/">Home</Link>
            <Link to="/friends">Friends</Link>
        </nav>
    );
};
