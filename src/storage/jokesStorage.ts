import AsyncStorage from '@react-native-async-storage/async-storage';

export type JokeItem = {
  id: string;
  text: string;
  createdAt: number;
};

const KEY = 'my_jokes_v1';

export async function loadJokes(): Promise<JokeItem[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveJokes(items: JokeItem[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
}
