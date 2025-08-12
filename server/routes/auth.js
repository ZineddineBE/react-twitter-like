import { faker } from "@faker-js/faker";
import { Router } from "express";
import prisma from "./lib/db.js";
import { sign } from "./lib/auth.js";

const router = Router();

router.post("/login", async (req, res) => {
  const { handle, password } = req.body;

  const user = await prisma.user.findUnique({
    where: {
      handle,
    },
  });

  if (!user || user.password !== password) {
    res.status(401).json({ message: "Invalid credentials" });
    return;
  }

  const userCopied = { ...user };
  delete userCopied.password;

  res.status(200).json({
    user: userCopied,
    token: sign(userCopied),
  });
});

router.post("/register", async (req, res) => {
  const { handle, password } = req.body;

  const user = await prisma.user.create({
    data: {
      handle,
      name: faker.person.fullName(),
      password,
      avatar: faker.image.avatar(),
    },
    omit: {
      password: true,
    },
  });

  res.status(201).json({
    user,
    token: sign(user),
  });
});

export default router;
