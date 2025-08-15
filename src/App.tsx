import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import { FriendsPage } from './pages/FriendsPage';
import { HomePage } from './pages/HomePage';

function App() {


	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/friends" element={<FriendsPage />} />
			</Routes>
		</BrowserRouter>
	)
}

export default App
