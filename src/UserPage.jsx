import {useEffect, useState} from 'react';
import {useParams} from 'react-router';
import Thread from './Thread.jsx';

export default function UserPage() {

    const { handle } = useParams();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const url = `https://api.twitter.maxencehammen.com/users/${handle}`;
        fetch(url)
        .then((res) => res.json())
        .then((json) => setUser(json));
    }, [handle]);

    return (
            <main>
                <div>
                    <img alt={user?.name} src={user?.avatar} width={48}/>
                    <h1>{user?.name}</h1>
                    <p>@{handle}</p>
                </div>
                <div>
                    {user?.tweets?.map((thread) => (
                        <Thread 
                            id={thread.id}
                            author={thread.author}
                            comments={thread.comments}
                            text={thread.text} 
                            timestamp={thread.timestamp}
                            likes={thread.likes}
                        />
                    ))}
                </div>
            </main>
    );
}