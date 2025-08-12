import { useState } from "react";
import { useNavigate } from "react-router";
import useAuth from "./context/useAuth";

export default function NewTweetPage(){

    const [text, setText] = useState("");
    const navigate = useNavigate();
    const { token } = useAuth();

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = "https://api.twitter.maxencehammen.com/tweets";
		const init = {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
			},
			body: JSON.stringify({text}),
		};
		fetch(url, init)
			.then(() => navigate("/"));
    }

    return (
        <form onSubmit={handleSubmit}>
            <textarea value={text} onChange={(e) => setText(e.target.value)}/>
            <button type="submit">Send</button>
        </form>
    )
}