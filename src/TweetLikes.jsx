import useAuth from "./context/useAuth";

export default function TweetLikes({tweetId, likes}) {

    const { user, token } = useAuth();
    let isLiked;

    if(!user){
        isLiked = false;
    } else{
        isLiked = likes.find((like) => likes.handle === user.handle);
    }

    
    
    
    const handleClick = () => {
        console.log(isLiked);
        const url = `https://api.twitter.maxencehammen.com/tweets/${tweetId}/like`;
		const init = {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`,
			},
		};
		fetch(url, init).then((res) => {
			if (!res.ok) {
				throw new Error("Failed to fetch");
			}
		});
        
        
    }

    return (
        <>
            <p>Nombre de likes : {likes?.length}</p>
            <button onClick={handleClick}>
                {isLiked ? "Unlike" : "Like"}
            </button>
        </>
    )
}