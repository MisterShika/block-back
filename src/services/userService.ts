import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function registerUser(
  username: string,
  email: string,
  password: string,
) {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedUsername = username.trim();

  if (!emailRegex.test(normalizedEmail)) {
    throw new Error("Invalid email format");
  }

  if (!normalizedUsername) {
    throw new Error("Username is required");
  }

  // Check both in one query instead of two round trips
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email: normalizedEmail }, { username: normalizedUsername }],
    },
  });

  if (existingUser) {
    if (existingUser.email === normalizedEmail) {
      throw new Error("Email already in use");
    }
    throw new Error("Username already taken");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      username: normalizedUsername,
      email: normalizedEmail,
      passwordHash,
      accountType: "standard",
    },
  });

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    accountType: user.accountType,
  };
}

// export async function loginUser(email: string, password: string) {
//   const users = await getUsers(); // Change later to fetch from database
//   const user = users.find(
//     (u) => u.email === email && u.password === password
//   );

//   if (!user) {
//     throw new Error("Invalid credentials");
//   }

//   const token = jwt.sign(
//     { id: user.id},
//     process.env.JWT_SECRET || "dev-secret",
//     { expiresIn: "1h" }
//   );

//   return { token };
// }

// export async function getMe(userId: number) {
//   const user = await getUserById(userId); 
//   return user;
// }

// //Temp database
// const tempUsers = [
//   { id: 1, name: "Kyle", email: "kyle@example.com", password: "password123", accountType: "standard" },
//   { id: 2, name: "Alice", email: "alice@example.com", password: "password456", accountType: "premium" }
// ];

// //Temp get single
// export async function getUserById(id: number) {
//   const user = tempUsers.find((u) => u.id === id);
//   return user && { id: user.id, name: user.name, email: user.email, accountType: user.accountType };
// }

// //Temp getall
// export async function getUsers() {
//   return tempUsers;
// }

