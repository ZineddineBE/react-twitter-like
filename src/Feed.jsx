import { useEffect, useState } from 'react';
import Thread from './Thread.jsx';

export default function Feed() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://api.twitter.maxencehammen.com/feed")
			.then((res) => res.json())
			.then((json) => setData(json))
			.catch((err) => setError(err))
			.finally(() => setLoading(false));
    }, []);

    if(loading){
        return <p>Loading...</p>
    }

    if (error) {
		return <p>{error.message}</p>;
	}

    return (
		<main>
			{data.map((thread) => (
				<Thread
                    id={thread.id}
					author={thread.author}
					comments={thread.comments}
					text={thread.text}
					timestamp={thread.timestamp}
					likes={thread.likes}
				/>
			))}
		</main>
	);
}

