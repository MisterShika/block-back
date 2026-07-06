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
//Temp for database
export async function getUsers() {
    return [
        { id: 1, name: "Kyle", email: "Kyle@example.com", password: "password123" },
        { id: 2, name: "Alice", email: "Alice@example.com", password: "password456" }
    ];
}