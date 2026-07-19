import { Route, Routes } from "react-router";
import { Header } from "./components/global/Header"
import { Footer } from "./components/global/Footer"
import Homepage from "./pages/Homepage";

const AppRoutes = () => {
	return (
		<Routes>
			<Route path="/*" element={<Homepage></Homepage>}></Route>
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
