import { Router } from "express";
import prisma from "./lib/db.js";

const router = Router();

const selectTweetSelect = {
  id: true,
  text: true,
  author: {
    select: {
      handle: true,
      name: true,
      avatar: true,
    },
  },
  likes: {
    select: {
      user: {
        select: {
          handle: true,
          name: true,
        },
      },
    },
  },
  timestamp: true,
};

export const selectTweet = {
  ...selectTweetSelect,
  comments: {
    select: {
      ...selectTweetSelect,
    },
  },
};

router.get("/", async (req, res) => {
  const tweets = await prisma.tweet.findMany({
    select: selectTweet,
    where: {
      parentTweetId: null, // Only fetch top-level tweets
    },
    orderBy: {
      timestamp: "desc",
    },
  });

  // Flatten the likes array for each tweet
  const tweetsLikesFlattened = tweets.map((tweet) => ({
    ...tweet,
    comments: tweet.comments.map((comment) => ({
      ...comment,
      likes: comment.likes.map((like) => like.user),
    })),
    likes: tweet.likes.map((like) => like.user),
  }));

  res.json(tweetsLikesFlattened);
});

export default router;
