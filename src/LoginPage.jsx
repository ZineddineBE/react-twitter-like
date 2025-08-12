import { useState } from 'react';
import { Link, useNavigate } from "react-router";
import useAuth from './context/useAuth';


export default function LoginPage() {
    const [handle, setHandle] = useState("");
    const [password, setPassword] = useState("");
    const { setToken, setUser } = useAuth();
    const navigate = useNavigate();
    
    const handleSubmit = (e) => {
        e.preventDefault();
        const url = "https://api.twitter.maxencehammen.com/auth/login";
        const init = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                handle: handle,
                password: password
            })
        };
        fetch(url, init)
			.then((res) => {
                if(!res.ok) {
                    throw new Error("Failed to fetch!");
                }
                return res.json();
            })
			.then((json) => {
                setToken(json.token);
                setUser(json.user);
            })
			.then(() => navigate(`/user/${handle}`));
    };

    return (
		<main>
			<h1>Login page</h1>
			<form onSubmit={handleSubmit}>
				<div>
					<label htmlFor="username">Nom d'utilisateur :</label>
					<input
						type="text"
						id="username"
						name="username"
						value={handle}
						onChange={(e) => setHandle(e.target.value)}
					/>
				</div>
				<div>
					<label htmlFor="password">Mot de passe :</label>
					<input
						type="password"
						id="password"
						name="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>
				</div>
				<button type="submit">Login</button>
			</form>
			<Link to="/auth/register">
				Don't have an account? Register here
			</Link>
		</main>
	);
}