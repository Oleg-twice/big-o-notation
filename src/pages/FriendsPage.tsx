import React from 'react';
import { ItemList } from '../components/ItemList';
import { Layout } from '../wrappers/Layout';

export const FriendsPage: React.FC = () => {
    return (
        <Layout>
            <h1>Friends</h1>
            <ItemList />
        </Layout>
    );
};
