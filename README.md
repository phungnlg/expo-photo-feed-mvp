# expo-photo-feed-mvp

Expo + React Native + TypeScript + Zustand POC for an Instagram-style social media MVP. Maps to a typical "build a simple social media app (RN + Firebase) MVP" brief: auth, profile, photo posts, home feed, likes.

## Features

- Email/password auth (mock backend; one-line swap to Firebase Auth)
- User profile (username + avatar)
- Create photo posts via `expo-image-picker` (camera or library)
- Home feed sorted by newest, with author + caption + like count
- Like / unlike with optimistic update
- Profile screen showing user's own posts in grid
- Offline-first persistence via `AsyncStorage` (replace with Firestore + Storage in production)

## Stack

- Expo SDK 54
- React Native 0.81
- TypeScript (strict)
- Zustand
- React Navigation (bottom tabs)
- expo-image-picker
- AsyncStorage

## Run

```bash
npm install
npm run ios    # or: npm run android
```

## Production swap

The `services/backend.ts` file is the only seam. Replace its mock implementation with:

- `firebase/auth` for `signIn` / `signUp` / `signOut`
- `firestore` for users + posts collections
- `storage` for image uploads (return download URL)

Everything else (stores, screens, components) is backend-agnostic.

## Structure

```
src/
  models/         # User, Post, Comment types
  services/       # backend (mockable; swap for Firebase)
  stores/         # Zustand: auth, feed
  screens/        # SignIn, Feed, NewPost, Profile
  navigation/     # Auth + tab navigators
  components/     # PostCard, Avatar
```
