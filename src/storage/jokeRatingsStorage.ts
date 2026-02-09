import AsyncStorage from '@react-native-async-storage/async-storage';

export type JokeRatingsMap = Record<string, number>;

const KEY = 'joke_ratings_v1';

export async function loadRatings(): Promise<JokeRatingsMap> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export async function setRating(jokeId: string, stars: number): Promise<JokeRatingsMap> {
  const current = await loadRatings();
  const next: JokeRatingsMap = { ...current, [jokeId]: stars };
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
