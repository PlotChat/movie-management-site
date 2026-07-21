import { Route, Routes } from "react-router";
import { Header } from "./components/global/Header";
import { Footer } from "./components/global/Footer";
import Login from "./features/authenticate/Login";
import MoviesPage from "./pages/MoviesPage";
import ManagePage from "./pages/ManagePage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import { ProtectedRoute } from "./components/global/ProtectedRoute";
import Homepage from "./pages/Homepage";

const AppRoutes = () => {
	return (
		<Routes>
			<Route path="/" element={<Homepage />} />
			<Route path="/login" element={<Login />} />
			<Route path="/movies" element={<MoviesPage />} />
			<Route path="/movies/:id" element={<MovieDetailsPage />} />
			<Route 
				path="/manage/*" 
				element={
					<ProtectedRoute requiredRole="MANAGER">
						<ManagePage />
					</ProtectedRoute>
				} 
			/>
			{/* Fallback route */}
			<Route path="*" element={<MoviesPage />} />
		</Routes>
	);
};

const App = () => {
	return (
		<div>
			<Header></Header>
			<AppRoutes></AppRoutes>
			<Footer></Footer>
		</div>
	)
}

export default App;
