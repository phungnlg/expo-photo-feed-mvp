export interface User {
  id: string;
  email: string;
  username: string;
  avatarUri?: string;
  createdAt: number;
}

export interface Post {
  id: string;
  authorId: string;
  imageUri: string;
  caption: string;
  /** User ids that liked this post. */
  likedBy: string[];
  createdAt: number;
}
