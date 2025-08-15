import React from 'react';
import { Menu } from '../components/Menu';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div>
            <Menu />
            <main>{children}</main>
        </div>
    );
};
