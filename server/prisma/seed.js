import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient();

// Utility functions to pick a random element from an array, excluding a specific value
function sampleArray(array, n) {
  const result = array.slice(); // shallow copy
  const max = Math.min(Math.max(n, 0), array.length); // clamp n

  for (let i = 0; i < max; i++) {
    const rand = i + Math.floor(Math.random() * (result.length - i));
    [result[i], result[rand]] = [result[rand], result[i]];
  }

  result.length = max;
  return result;
}

function sampleArrayExcept(array, n, except) {
  const filteredArray = array.filter((item) => item !== except);
  return sampleArray(filteredArray, n);
}

async function createUsers(min = 3, max = 10) {
  const usersPromises = Array.from(
    { length: faker.number.int({ min, max }) },
    () => {
      const firstName = faker.person.firstName();
      const lastName = faker.person.lastName();
      return prisma.user.create({
        data: {
          handle: faker.internet.username({
            firstName,
            lastName,
          }),
          name: `${firstName} ${lastName}`,
          avatar: faker.image.avatar(),
          password: "password",
        },
      });
    },
  );
  return Promise.all(usersPromises);
}

async function createTweets(
  users,
  min = 5,
  max = 20,
  minLikes = 0,
  maxLikes = 3,
  minComments = 0,
  maxComments = 3,
) {
  const usersHandles = users.map((user) => user.handle);

  const tweetsData = Array.from(
    { length: faker.number.int({ min, max }) },
    () => {
      const authorHandle = faker.helpers.arrayElement(usersHandles);
      const commenters = sampleArray(
        usersHandles,
        faker.number.int({ min: minComments, max: maxComments }),
      );
      const likers = sampleArrayExcept(
        usersHandles,
        faker.number.int({ min: minLikes, max: maxLikes }),
        authorHandle,
      );

      return {
        authorHandle,
        commenters,
        likers,
      };
    },
  );

  const tweetsPromises = tweetsData.map((tweet) => {
    return prisma.tweet.create({
      data: {
        text: faker.lorem.sentence(),
        author: {
          connect: {
            handle: tweet.authorHandle,
          },
        },
        comments: {
          create: tweet.commenters.map((commenter) => ({
            text: faker.lorem.sentence(),
            author: {
              connect: {
                handle: commenter,
              },
            },
          })),
        },
        likes: {
          create: tweet.likers.map((liker) => ({
            user: {
              connect: {
                handle: liker,
              },
            },
          })),
        },
      },
    });
  });

  return Promise.all(tweetsPromises);
}

async function main() {
  const users = await createUsers();
  await createTweets(users);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
