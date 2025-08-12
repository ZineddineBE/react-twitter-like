import { Router } from "express";
import prisma from "./lib/db.js";
import { selectTweet } from "./feed.js";

const router = Router();

router.get("/", async (req, res) => {
  const users = await prisma.user.findMany({
    omit: {
      password: true, // Exclude password from the response
    },
  });
  res.json(users);
});

router.get("/:handle", async (req, res) => {
  const { handle } = req.params;
  const user = await prisma.user.findUnique({
    where: { handle },
    include: {
      tweets: {
        select: selectTweet,
        where: {
          parentTweetId: null, // Only include top-level tweets
        },
        orderBy: {
          timestamp: "desc",
        },
      },
    },
    omit: {
      password: true, // Exclude password from the response
    },
  });
  if (!user) {
    const error = new Error(`User with handle ${handle} not found`);
    error.status = 404;
    throw error;
  }

  const userLikesFlattened = {
    ...user,
    tweets: user.tweets.map((tweet) => ({
      ...tweet,
      likes: tweet.likes.map((like) => ({
        ...like.user,
      })),
      comments: tweet.comments.map((comment) => ({
        ...comment,
        likes: comment.likes.map((like) => like.user),
      })),
    })),
  };

  res.json(userLikesFlattened);
});

export default router;
