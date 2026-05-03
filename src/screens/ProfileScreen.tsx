import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { useAuthStore } from '../stores/authStore';
import { useFeedStore } from '../stores/feedStore';
import { Avatar } from '../components/Avatar';

export function ProfileScreen(): React.ReactElement {
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const posts = useFeedStore((s) => s.posts);

  const myPosts = useMemo(
    () => posts.filter((p) => p.authorId === user?.id),
    [posts, user?.id],
  );

  if (!user) return <View />;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Avatar username={user.username} uri={user.avatarUri} size={72} />
        <Text style={styles.username}>{user.username}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{myPosts.length}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>
              {myPosts.reduce((acc, p) => acc + p.likedBy.length, 0)}
            </Text>
            <Text style={styles.statLabel}>Likes</Text>
          </View>
        </View>
        <Pressable style={styles.signOut} onPress={signOut}>
          <Text style={styles.signOutText}>Sign out</Text>
        </Pressable>
      </View>

      <FlatList
        data={myPosts}
        keyExtractor={(item) => item.id}
        numColumns={3}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <Image source={{ uri: item.imageUri }} style={styles.thumb} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No posts yet.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { alignItems: 'center', padding: 24 },
  username: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginTop: 12,
  },
  email: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  statsRow: { flexDirection: 'row', marginTop: 16, gap: 32 },
  stat: { alignItems: 'center', marginHorizontal: 16 },
  statValue: { fontSize: 18, fontWeight: '700', color: '#111827' },
  statLabel: { fontSize: 12, color: '#6B7280' },
  signOut: {
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#FEE2E2',
  },
  signOutText: { color: '#B91C1C', fontWeight: '700' },
  grid: { padding: 4 },
  row: { gap: 4 },
  thumb: {
    flex: 1,
    aspectRatio: 1,
    margin: 2,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
  },
  empty: { textAlign: 'center', color: '#6B7280', padding: 24 },
});
