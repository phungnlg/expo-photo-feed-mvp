import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Post, User } from '../models';

/**
 * Mock backend. Production swap target: Firebase Auth + Firestore + Storage.
 *
 * Each function below maps 1:1 to a Firebase call; only this file changes
 * when wiring real Firebase. Stores and screens stay untouched.
 */

const USERS_KEY = 'pfm:users';
const POSTS_KEY = 'pfm:posts';
const SESSION_KEY = 'pfm:session';

interface UserRecord extends User {
  passwordHash: string;
}

function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Trivial reversible hash for the mock. Replace with Firebase Auth. */
function hash(s: string): string {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return String(h);
}

async function loadUsers(): Promise<UserRecord[]> {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  return raw ? (JSON.parse(raw) as UserRecord[]) : [];
}

async function saveUsers(users: UserRecord[]): Promise<void> {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export async function signUp(input: {
  email: string;
  password: string;
  username: string;
}): Promise<User> {
  const users = await loadUsers();
  if (users.some((u) => u.email === input.email)) {
    throw new Error('An account with that email already exists.');
  }
  const user: UserRecord = {
    id: newId(),
    email: input.email,
    username: input.username,
    createdAt: Date.now(),
    passwordHash: hash(input.password),
  };
  users.push(user);
  await saveUsers(users);
  await AsyncStorage.setItem(SESSION_KEY, user.id);
  const { passwordHash: _ph, ...publicUser } = user;
  return publicUser;
}

export async function signIn(input: {
  email: string;
  password: string;
}): Promise<User> {
  const users = await loadUsers();
  const user = users.find(
    (u) => u.email === input.email && u.passwordHash === hash(input.password),
  );
  if (!user) throw new Error('Invalid email or password.');
  await AsyncStorage.setItem(SESSION_KEY, user.id);
  const { passwordHash: _ph, ...publicUser } = user;
  return publicUser;
}

export async function signOut(): Promise<void> {
  await AsyncStorage.removeItem(SESSION_KEY);
}

export async function currentUser(): Promise<User | null> {
  const id = await AsyncStorage.getItem(SESSION_KEY);
  if (!id) return null;
  const users = await loadUsers();
  const user = users.find((u) => u.id === id);
  if (!user) return null;
  const { passwordHash: _ph, ...publicUser } = user;
  return publicUser;
}

export async function getUserById(id: string): Promise<User | null> {
  const users = await loadUsers();
  const user = users.find((u) => u.id === id);
  if (!user) return null;
  const { passwordHash: _ph, ...publicUser } = user;
  return publicUser;
}

export async function listPosts(): Promise<Post[]> {
  const raw = await AsyncStorage.getItem(POSTS_KEY);
  const posts = raw ? (JSON.parse(raw) as Post[]) : [];
  return posts.sort((a, b) => b.createdAt - a.createdAt);
}

export async function createPost(input: {
  authorId: string;
  imageUri: string;
  caption: string;
}): Promise<Post> {
  const raw = await AsyncStorage.getItem(POSTS_KEY);
  const posts: Post[] = raw ? JSON.parse(raw) : [];
  const post: Post = {
    id: newId(),
    authorId: input.authorId,
    imageUri: input.imageUri,
    caption: input.caption,
    likedBy: [],
    createdAt: Date.now(),
  };
  posts.push(post);
  await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  return post;
}

export async function toggleLike(input: {
  postId: string;
  userId: string;
}): Promise<Post> {
  const raw = await AsyncStorage.getItem(POSTS_KEY);
  const posts: Post[] = raw ? JSON.parse(raw) : [];
  const idx = posts.findIndex((p) => p.id === input.postId);
  if (idx === -1) throw new Error('Post not found.');
  const post = posts[idx];
  const liked = post.likedBy.includes(input.userId);
  post.likedBy = liked
    ? post.likedBy.filter((id) => id !== input.userId)
    : [...post.likedBy, input.userId];
  posts[idx] = post;
  await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  return post;
}
