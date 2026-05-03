import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import type { Post, User } from '../models';
import { Avatar } from './Avatar';
import * as backend from '../services/backend';

interface Props {
  post: Post;
  currentUserId: string;
  onToggleLike: (postId: string) => void;
}

export function PostCard({
  post,
  currentUserId,
  onToggleLike,
}: Props): React.ReactElement {
  const [author, setAuthor] = useState<User | null>(null);

  useEffect(() => {
    let mounted = true;
    backend.getUserById(post.authorId).then((u) => {
      if (mounted) setAuthor(u);
    });
    return () => {
      mounted = false;
    };
  }, [post.authorId]);

  const liked = post.likedBy.includes(currentUserId);
  const likeCount = post.likedBy.length;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Avatar
          username={author?.username ?? '?'}
          uri={author?.avatarUri}
          size={36}
        />
        <Text style={styles.username}>{author?.username ?? '...'}</Text>
      </View>

      <Image source={{ uri: post.imageUri }} style={styles.image} />

      <View style={styles.actions}>
        <Pressable onPress={() => onToggleLike(post.id)} style={styles.likeBtn}>
          <Text style={[styles.heart, liked && styles.heartActive]}>
            {liked ? '♥' : '♡'}
          </Text>
        </Pressable>
        <Text style={styles.count}>
          {likeCount} {likeCount === 1 ? 'like' : 'likes'}
        </Text>
      </View>

      {post.caption ? (
        <Text style={styles.caption}>
          <Text style={styles.captionUser}>{author?.username ?? ''} </Text>
          {post.caption}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  username: {
    marginLeft: 10,
    fontWeight: '700',
    fontSize: 14,
    color: '#111827',
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#F3F4F6',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  likeBtn: { padding: 4 },
  heart: {
    fontSize: 28,
    color: '#374151',
    lineHeight: 30,
  },
  heartActive: {
    color: '#EF4444',
  },
  count: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  caption: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    fontSize: 14,
    color: '#111827',
    lineHeight: 20,
  },
  captionUser: { fontWeight: '700' },
});
