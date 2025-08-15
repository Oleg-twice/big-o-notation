import React from 'react';
import Article from '../components/Article';
import { Layout } from '../wrappers/Layout';

export const HomePage: React.FC = () => {
    return (
        <Layout>
            <h1>Welcome to the Big O Notation Lecture</h1>
            <p>Explore how algorithmic complexity affects rendering performance.</p>
            <Article />
        </Layout>
    );
};
