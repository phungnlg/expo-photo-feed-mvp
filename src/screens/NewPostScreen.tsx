import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Image,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useFeedStore } from '../stores/feedStore';
import { useAuthStore } from '../stores/authStore';

export function NewPostScreen({
  navigation,
}: {
  navigation: { navigate: (name: string) => void };
}): React.ReactElement {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [busy, setBusy] = useState(false);
  const createPost = useFeedStore((s) => s.createPost);
  const user = useAuthStore((s) => s.user);

  const pickImage = async (): Promise<void> => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const submit = async (): Promise<void> => {
    if (!imageUri) {
      Alert.alert('Pick an image', 'Tap the box to choose a photo.');
      return;
    }
    if (!user) return;
    setBusy(true);
    try {
      await createPost({
        authorId: user.id,
        imageUri,
        caption: caption.trim(),
      });
      setImageUri(null);
      setCaption('');
      navigation.navigate('Feed');
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.fill}
      >
        <View style={styles.content}>
          <Text style={styles.title}>New Post</Text>

          <Pressable style={styles.dropzone} onPress={pickImage}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.preview} />
            ) : (
              <Text style={styles.dropzoneText}>Tap to choose a photo</Text>
            )}
          </Pressable>

          <TextInput
            value={caption}
            onChangeText={setCaption}
            placeholder="Write a caption..."
            multiline
            style={styles.caption}
            placeholderTextColor="#9CA3AF"
          />

          <Pressable
            style={[styles.button, busy && styles.buttonDisabled]}
            onPress={submit}
            disabled={busy}
          >
            <Text style={styles.buttonText}>{busy ? '...' : 'Share'}</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F9FAFB' },
  fill: { flex: 1 },
  content: { flex: 1, padding: 16 },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  dropzone: {
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  dropzoneText: { color: '#6B7280', fontSize: 14 },
  preview: { width: '100%', height: '100%' },
  caption: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#111827',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginTop: 12,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#10B981',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
