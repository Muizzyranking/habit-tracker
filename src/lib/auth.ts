import { v4 as uuidv4 } from "uuid";
import type { Session, User } from "@/types/auth";
import { STORAGE_KEYS } from "./constants";
import { storageGet, storageRemove, storageSet } from "./storage";

export function getUsers(): User[] {
  return storageGet<User[]>(STORAGE_KEYS.USERS) ?? [];
}

export function saveUsers(users: User[]): void {
  storageSet(STORAGE_KEYS.USERS, users);
}

export function getSession(): Session | null {
  return storageGet<Session>(STORAGE_KEYS.SESSION);
}

export function saveSession(session: Session): void {
  storageSet(STORAGE_KEYS.SESSION, session);
}

export function clearSession(): void {
  storageRemove(STORAGE_KEYS.SESSION);
}

export type SignupResult =
  | { success: true; session: Session }
  | { success: false; error: string };

export function signup(email: string, password: string): SignupResult {
  const users = getUsers();
  const existing = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (existing) return { success: false, error: "User already exists" };
  const newUser: User = {
    id: uuidv4(),
    email,
    password,
    createdAt: new Date().toISOString(),
  };
  saveUsers([...users, newUser]);
  const session: Session = { userId: newUser.id, email: newUser.email };
  saveSession(session);
  return { success: true, session };
}

export type LoginResult =
  | { success: true; session: Session }
  | { success: false; error: string };

export function login(email: string, password: string): LoginResult {
  const users = getUsers();
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() &&
      u.password === password
  );
  if (!user) return { success: false, error: "Invalid email or password" };
  const session: Session = { userId: user.id, email: user.email };
  saveSession(session);
  return { success: true, session };
}

export function logout(): void {
  clearSession();
}
