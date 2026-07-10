import { promises as fs } from "fs";
import path from "path";

const postsFile = path.join(process.cwd(), "data", "posts.json");

export async function readPosts() {
  const file = await fs.readFile(postsFile, "utf-8");
  return JSON.parse(file);
}

export async function readMyPosts() {
  const file = await fs.readFile(postsFile, "utf-8");
  const posts = JSON.parse(file);

  return posts.filter((post: any) => post.creator === "You");
}

export async function createMoment(moment: any) {
  const postsFileData = await fs.readFile(postsFile, "utf-8");

  const posts = JSON.parse(postsFileData);

  posts.push({
    id: moment.id,
    title: moment.title,
    creator: moment.creator ?? "You",
    game: moment.game ?? "Mancity vs RealMadrid",

    hype: moment.hype ?? 0,
    hyped: false,

    epicClaims: moment.epicClaims ?? 0,
    epicClaimed: false,

    views: moment.views ?? 0,

    image: moment.thumbnail,
    categories: moment.categories ?? [],
  });

  await Promise.all([
    fs.writeFile(postsFile, JSON.stringify(posts, null, 2), "utf-8"),
  ]);

  return moment;
}

export async function deleteMoment(id: string) {
  const postsFileData = await fs.readFile(postsFile, "utf-8");

  const posts = JSON.parse(postsFileData);

  const updatedPosts = posts.filter((post: any) => post.id !== id);

  await Promise.all([
    fs.writeFile(postsFile, JSON.stringify(updatedPosts, null, 2), "utf-8"),
  ]);
}

export async function updateMomentReaction(
  id: string,
  action: "hype" | "epicClaim" | "view",
  add?: boolean,
) {
  const posts = await readPosts();

  const index = posts.findIndex((post: any) => post.id === id);

  if (index === -1) {
    throw new Error("Moment not found");
  }

  const moment = posts[index];

  switch (action) {
    case "hype":
      moment.hyped = add;
      moment.hype = Math.max(0, Number(moment.hype) + (add ? 1 : -1));
      break;

    case "epicClaim":
      moment.epicClaimed = add;
      moment.epicClaims = Math.max(
        0,
        Number(moment.epicClaims) + (add ? 1 : -1),
      );
      break;

    case "view":
      if (!moment.viewed) {
        moment.viewed = true;
        moment.views = Number(moment.views || 0) + 1;
      }
      break;
  }

  await fs.writeFile(postsFile, JSON.stringify(posts, null, 2), "utf8");

  return moment;
}
