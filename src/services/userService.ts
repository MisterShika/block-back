import jwt from "jsonwebtoken";

export async function loginUser(email: string, password: string) {
  const users = await getUsers(); // Change later to fetch from database
  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    { id: user.id},
    process.env.JWT_SECRET || "dev-secret",
    { expiresIn: "1h" }
  );

  return { token };
}

export async function getMe(userId: number) {
  const user = await getUserById(userId); 
  return user;
}

//Temp database
const tempUsers = [
  { id: 1, name: "Kyle", email: "Kyle@example.com", password: "password123", accountType: "standard" },
  { id: 2, name: "Alice", email: "Alice@example.com", password: "password456", accountType: "premium" }
];

//Temp get single
export async function getUserById(id: number) {
  const user = tempUsers.find((u) => u.id === id);
  return user && { id: user.id, name: user.name, email: user.email, accountType: user.accountType };
}

//Temp getall
export async function getUsers() {
  return tempUsers;
}