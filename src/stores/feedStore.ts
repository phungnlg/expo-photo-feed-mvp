import { create } from 'zustand';
import type { Post } from '../models';
import * as backend from '../services/backend';

interface FeedState {
  posts: Post[];
  loading: boolean;
  hydrate: () => Promise<void>;
  refresh: () => Promise<void>;
  createPost: (input: {
    authorId: string;
    imageUri: string;
    caption: string;
  }) => Promise<void>;
  toggleLike: (postId: string, userId: string) => Promise<void>;
}

export const useFeedStore = create<FeedState>((set, get) => ({
  posts: [],
  loading: false,
  hydrate: async () => {
    set({ loading: true });
    const posts = await backend.listPosts();
    set({ posts, loading: false });
  },
  refresh: async () => {
    const posts = await backend.listPosts();
    set({ posts });
  },
  createPost: async (input) => {
    const post = await backend.createPost(input);
    set({ posts: [post, ...get().posts] });
  },
  toggleLike: async (postId, userId) => {
    // Optimistic update
    const before = get().posts;
    const optimistic = before.map((p) => {
      if (p.id !== postId) return p;
      const liked = p.likedBy.includes(userId);
      return {
        ...p,
        likedBy: liked
          ? p.likedBy.filter((id) => id !== userId)
          : [...p.likedBy, userId],
      };
    });
    set({ posts: optimistic });
    try {
      const updated = await backend.toggleLike({ postId, userId });
      set({
        posts: get().posts.map((p) => (p.id === postId ? updated : p)),
      });
    } catch (e) {
      // Roll back on failure
      set({ posts: before });
      throw e;
    }
  },
}));
