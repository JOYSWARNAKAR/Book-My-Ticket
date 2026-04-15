import { hashPassword, verifyPassword } from '../utils/auth.js';

const users = [];

export async function registerUser(username, password) {
  const existing = users.find((user) => user.username === username);
  if (existing) {
    throw new Error('User already exists');
  }

  const hashedPassword = await hashPassword(password);
  users.push({ username, password: hashedPassword });
  return { message: 'User registered successfully' };
}

export async function authenticateUser(username, password) {
  const user = users.find((item) => item.username === username);
  if (!user) {
    throw new Error('Invalid credentials');
  }
  
  const isPasswordValid = await verifyPassword(password, user.password);
  if (!isPasswordValid) {
    throw new Error('Invalid credentials');
  }
  
  return user;
}

export function getUsers() {
  return users;
}
