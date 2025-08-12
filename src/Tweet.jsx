import { Link } from "react-router";
import TweetLikes from "./TweetLikes.jsx";

export default function Tweet({ id, author, text, timestamp, likes }) {
    return (
      <div>
        <Link to={`/user/${author?.handle}`}>
          <img src={author?.avatar} height={40} width={40} />
          <span>{author?.name}</span>
          <span>@{author?.handle}</span>
        </Link>
        <span>{timestamp}</span>
        <p>{text}</p>
        <TweetLikes tweetId={id} likes={likes}/>
      </div>
    );
  }