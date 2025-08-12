import Tweet from './Tweet.jsx';

export default function Thread({
  id,
  author,
  comments,
  text,
  timestamp,
  likes 
}) {
  console.log(comments);
    return (
      <>
        <Tweet 
          id={id}
          author={author}
          text={text}
          timestamp={timestamp}
          likes={likes} 
        />
        <div style={{ marginLeft: 48 }}>
          {comments.map((comment) => (
            <Tweet
              id={comment.id} 
              author={comment.author}
              text={comment.text} 
              timestamp={comment.timestamp}
              likes={comment.likes}
            />
          ))}
        </div>
      </>
    );
  }