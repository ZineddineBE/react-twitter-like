import { Router } from "express";
import prisma from "./lib/db.js";
import { getAuthenticatedUser } from "./lib/auth.js";

const router = Router();

router.post("/", async (req, res) => {
  const { text } = req.body;

  const user = await getAuthenticatedUser(req);

  if (!user) {
    const error = new Error("Not authenticated");
    error.status = 401;
    throw error;
  }

  const tweet = await prisma.tweet.create({
    data: {
      text,
      authorHandle: user.handle,
    },
  });
  res.status(201).json(tweet);
});

router.post("/:id/like", async (req, res) => {
  const user = await getAuthenticatedUser(req);

  if (!user) {
    const error = new Error("Not authenticated");
    error.status = 401;
    throw error;
  }

  await prisma.like.create({
    data: {
      tweetId: parseInt(req.params.id, 10),
      userHandle: user.handle,
    },
  });

  res.sendStatus(204);
});

router.post("/:id/unlike", async (req, res) => {
  const user = await getAuthenticatedUser(req);

  if (!user) {
    const error = new Error("Not authenticated");
    error.status = 401;
    throw error;
  }

  await prisma.like.delete({
    where: {
      userHandle_tweetId: {
        userHandle: user.handle,
        tweetId: parseInt(req.params.id, 10),
      },
    },
  });

  res.sendStatus(204);
});

export default router;
