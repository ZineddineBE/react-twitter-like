import { Routes, Route } from "react-router";
import Feed from "./Feed.jsx";
import UserPage from "./UserPage.jsx";
import RegisterPage from "./RegisterPage.jsx";
import LoginPage from "./LoginPage.jsx";
import NewTweetPage from "./NewTweetPage.jsx";


export default function AppRoutes() {
    return (
		<Routes>
			<Route index element={<Feed />} />
			<Route path="/user/:handle" element={<UserPage />} />
			<Route path="/auth/register" element={<RegisterPage />} />
			<Route path="/auth/login" element={<LoginPage />} />
			<Route path="/new-tweet" element={<NewTweetPage />} />
		</Routes>
	);
}

