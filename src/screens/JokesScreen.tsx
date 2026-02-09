import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Pressable,
  TextInput,
  Image,
  ScrollView,
  useWindowDimensions,
  Animated,
  Easing,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import { loadJokes, saveJokes, type JokeItem } from '../storage/jokesStorage';

const BG = require('../assets/bg.png');
const BTN = require('../assets/btn_container.png');
const ICON_BACK = require('../assets/icon_back.png');
const JOKER4 = require('../assets/joker4.png');

type Step = 'list' | 'add';

type Key =
  | 'Q' | 'W' | 'E' | 'R' | 'T' | 'Y' | 'U' | 'I' | 'O' | 'P'
  | 'A' | 'S' | 'D' | 'F' | 'G' | 'H' | 'J' | 'K' | 'L'
  | 'Z' | 'X' | 'C' | 'V' | 'B' | 'N' | 'M'
  | 'SPACE' | 'BKSP' | 'ENTER';

function uid() {
  return `${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

const ROWS: Key[][] = [
  ['Q','W','E','R','T','Y','U','I','O','P'],
  ['A','S','D','F','G','H','J','K','L'],
  ['Z','X','C','V','B','N','M','BKSP'],
  ['SPACE','ENTER'],
];

export default function MyJokesScreen() {
  const insets = useSafeAreaInsets();
  const { width: W, height: H } = useWindowDimensions();

  const isTiny = H <= 680 || W <= 360;
  const isSmall = H <= 740 || W <= 390;

  const [step, setStep] = useState<Step>('list');
  const [items, setItems] = useState<JokeItem[]>([]);
  const [text, setText] = useState('');

  const inputRef = useRef<TextInput>(null);
  const canSave = useMemo(() => text.trim().length >= 3, [text]);

  const screenIn = useRef(new Animated.Value(0)).current;
  const contentFade = useRef(new Animated.Value(1)).current;
  const contentY = useRef(new Animated.Value(0)).current;
  const headerIn = useRef(new Animated.Value(0)).current;

  const heroFloat = useRef(new Animated.Value(0)).current;
  const glow = useRef(new Animated.Value(0)).current;

  const keyPulse = useRef(new Animated.Value(1)).current;
  const keyFlash = useRef(new Animated.Value(0)).current;

  const topPad = Math.max(8, insets.top * 0.08);
  const sidePad = isTiny ? 12 : 14;

  const cardW = Math.min(420, Math.max(300, W - sidePad * 2));
  const btnW = Math.min(320, Math.max(240, W * 0.74));
  const btnH = isTiny ? 54 : 62;
  const tabBarH = isTiny ? 74 : 84;
  const inputMinH = isTiny ? 68 : 86;

  const jokerH = Math.min(isTiny ? 270 : 360, Math.max(220, H * 0.42));

  const listBottomPad = (insets.bottom || 0) + 110;
  const addBottomPad = (insets.bottom || 0) + tabBarH + (isTiny ? 10 : 14);

  const kbPad = isTiny ? 8 : 10;
  const kbGap = isTiny ? 6 : 10;
  const rowGap = isTiny ? 6 : 8;

  const runScreenIn = useCallback(() => {
    screenIn.setValue(0);
    headerIn.setValue(0);

    Animated.parallel([
      Animated.timing(screenIn, {
        toValue: 1,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(headerIn, {
        toValue: 1,
        duration: 480,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [headerIn, screenIn]);

  const runContentIn = useCallback(() => {
    contentFade.setValue(0);
    contentY.setValue(12);

    Animated.parallel([
      Animated.timing(contentFade, { toValue: 1, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(contentY, { toValue: 0, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start();
  }, [contentFade, contentY]);

  const startHeroFloat = useCallback(() => {
    heroFloat.stopAnimation();
    heroFloat.setValue(0);

    Animated.loop(
      Animated.sequence([
        Animated.timing(heroFloat, { toValue: 1, duration: 1700, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(heroFloat, { toValue: 0, duration: 1700, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    ).start();
  }, [heroFloat]);

  const startGlow = useCallback(() => {
    glow.stopAnimation();
    glow.setValue(0);

    Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 1, duration: 1400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0, duration: 1400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    ).start();
  }, [glow]);

  const pulseKey = () => {
    keyPulse.stopAnimation();
    keyPulse.setValue(0.985);
    Animated.timing(keyPulse, { toValue: 1, duration: 140, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();

    keyFlash.stopAnimation();
    keyFlash.setValue(1);
    Animated.timing(keyFlash, { toValue: 0, duration: 180, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
  };

  const load = useCallback(async () => {
    const saved = await loadJokes();
    setItems(saved);
    setStep('list');
    setText('');
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
      runScreenIn();
      runContentIn();
      startHeroFloat();
      return () => {
        heroFloat.stopAnimation();
        glow.stopAnimation();
      };
    }, [load, runContentIn, runScreenIn, startHeroFloat, heroFloat, glow])
  );

  const openAdd = () => {
    setText('');
    setStep('add');
    runContentIn();
    startGlow();
    requestAnimationFrame(() => inputRef.current?.focus?.());
  };

  const backToList = () => {
    setText('');
    setStep('list');
    runContentIn();
    startHeroFloat();
  };

  const tapKey = (k: Key) => {
    pulseKey();
    setText(prev => {
      if (k === 'SPACE') return prev + ' ';
      if (k === 'BKSP') return prev.slice(0, -1);
      if (k === 'ENTER') return prev + '\n';
      return prev + k;
    });
  };

  const add = async () => {
    if (!canSave) return;

    const newItem: JokeItem = { id: uid(), text: text.trim(), createdAt: Date.now() };
    const next = [newItem, ...items];

    setItems(next);
    await saveJokes(next);

    setText('');
    setStep('list');
    runContentIn();
    startHeroFloat();
  };

  const remove = async (id: string) => {
    const next = items.filter(x => x.id !== id);
    setItems(next);
    await saveJokes(next);
  };

  const screenOpacity = screenIn;
  const screenTranslateY = screenIn.interpolate({ inputRange: [0, 1], outputRange: [18, 0] });
  const screenScale = screenIn.interpolate({ inputRange: [0, 1], outputRange: [0.99, 1] });

  const headerOpacity = headerIn;
  const headerY = headerIn.interpolate({ inputRange: [0, 1], outputRange: [10, 0] });

  const heroY = heroFloat.interpolate({ inputRange: [0, 1], outputRange: [0, -8] });
  const heroScale = heroFloat.interpolate({ inputRange: [0, 1], outputRange: [1, 1.015] });

  const glowOpacity = glow.interpolate({ inputRange: [0, 1], outputRange: [0.10, 0.18] });
  const glowScale = glow.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1.05] });

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={[styles.safe, { paddingHorizontal: sidePad }]}>
        <Animated.View
          style={{
            flex: 1,
            opacity: screenOpacity,
            transform: [{ translateY: screenTranslateY }, { scale: screenScale }],
          }}
        >
          <View style={[styles.header, { paddingTop: topPad }]}>
            {step === 'add' ? (
              <Pressable onPress={backToList} hitSlop={10} style={styles.backHit}>
                <Image source={ICON_BACK} style={styles.back} />
              </Pressable>
            ) : (
              <View style={styles.backHit} />
            )}

            <Animated.Text
              style={[
                styles.title,
                {
                  fontSize: isTiny ? 20 : 22,
                  opacity: headerOpacity,
                  transform: [{ translateY: headerY }],
                },
              ]}
            >
              My Jokes
            </Animated.Text>

            <View style={styles.backHit} />
          </View>

          <Animated.View style={{ flex: 1, opacity: contentFade, transform: [{ translateY: contentY }] }}>
            {step === 'list' && (
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: listBottomPad, alignItems: 'center' }}
              >
                <View style={{ width: cardW, alignItems: 'center', marginTop: 8 }}>
                  {items.length === 0 && (
                    <Animated.View style={{ transform: [{ translateY: heroY }, { scale: heroScale }] }}>
                      <Image source={JOKER4} style={{ width: cardW, height: jokerH }} resizeMode="contain" />
                    </Animated.View>
                  )}

                  <Pressable onPress={openAdd} style={{ marginTop: 14 }}>
                    <ImageBackground source={BTN} style={[styles.btn, { width: btnW, height: btnH }]} resizeMode="stretch">
                      <Text style={[styles.btnText, { fontSize: isTiny ? 15 : 16 }]}>Add a joke</Text>
                    </ImageBackground>
                  </Pressable>

                  <View style={{ width: '100%', marginTop: 16 }}>
                    {items.length === 0 ? (
                      <View style={styles.emptyBox}>
                        <Text style={[styles.emptyText, { fontSize: isTiny ? 13.5 : 14.5 }]}>No jokes yet 🙂</Text>
                      </View>
                    ) : (
                      items.map(it => (
                        <View key={it.id} style={styles.itemCard}>
                          <View style={styles.itemInnerBorder} />
                          <View style={styles.cornerShine} />
                          <Text style={[styles.itemText, { fontSize: isSmall ? 14.2 : 14.8 }]}>{it.text}</Text>
                          <Pressable onPress={() => remove(it.id)} hitSlop={10} style={styles.deleteBtn}>
                            <Text style={styles.deleteText}>Delete</Text>
                          </Pressable>
                        </View>
                      ))
                    )}
                  </View>
                </View>
              </ScrollView>
            )}

            {step === 'add' && (
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  alignItems: 'center',
                  paddingBottom: addBottomPad,
                }}
              >
                <View style={{ width: cardW, alignItems: 'center' }}>
                  <Animated.View
                    pointerEvents="none"
                    style={[
                      styles.glowBlob,
                      {
                        width: cardW * 0.85,
                        height: cardW * 0.85,
                        opacity: glowOpacity,
                        transform: [{ scale: glowScale }],
                        top: isTiny ? 6 : 0,
                      },
                    ]}
                  />

                  <View style={[styles.card, { width: cardW, paddingBottom: isTiny ? 10 : 12 }]}>
                    <View style={styles.innerBorder} />
                    <View style={styles.cornerShine} />

                    <View style={[styles.ornRow, { marginBottom: isTiny ? 8 : 10 }]}>
                      <View style={styles.ornLine} />
                      <View style={styles.ornDot} />
                      <View style={styles.ornLine} />
                    </View>

                    <Text style={[styles.cardTitle, { fontSize: isTiny ? 17 : 19, marginBottom: isTiny ? 10 : 12 }]}>
                      Write your joke
                    </Text>

                    <Pressable onPress={() => inputRef.current?.focus?.()} style={[styles.inputWrap, { minHeight: inputMinH }]}>
                      <TextInput
                        ref={inputRef}
                        value={text}
                        onChangeText={setText}
                        placeholder="Type here..."
                        placeholderTextColor="rgba(255,255,255,0.45)"
                        multiline
                        showSoftInputOnFocus={false}
                        style={[styles.input, { minHeight: inputMinH - 10, fontSize: isSmall ? 15 : 16 }]}
                      />
                      {!!text.trim() && (
                        <View style={styles.charPill}>
                          <Text style={styles.charPillText}>{text.trim().length}</Text>
                        </View>
                      )}
                    </Pressable>

                    <Animated.View
                      style={[
                        styles.keyboardBox,
                        {
                          transform: [{ scale: keyPulse }],
                          padding: kbPad,
                          gap: kbGap,
                        },
                      ]}
                    >
                      <Animated.View pointerEvents="none" style={[styles.keyFlash, { opacity: keyFlash }]} />

                      <View style={[styles.kRow, { gap: rowGap }]}>
                        {ROWS[0].map(k => (
                          <KeyBtn key={String(k)} label={String(k)} onPress={() => tapKey(k)} isTiny={isTiny} />
                        ))}
                      </View>

                      <View style={[styles.kRow, { gap: rowGap }]}>
                        {ROWS[1].map(k => (
                          <KeyBtn key={String(k)} label={String(k)} onPress={() => tapKey(k)} isTiny={isTiny} />
                        ))}
                      </View>

                      <View style={[styles.kRow, { gap: rowGap }]}>
                        {ROWS[2].map(k => {
                          if (k === 'BKSP') return <KeyBtn key="BKSP" wide label="⌫" onPress={() => tapKey('BKSP')} isTiny={isTiny} />;
                          return <KeyBtn key={String(k)} label={String(k)} onPress={() => tapKey(k)} isTiny={isTiny} />;
                        })}
                      </View>

                      <View style={[styles.kRow, { gap: rowGap }]}>
                        <KeyBtn wide2 label="Space" onPress={() => tapKey('SPACE')} isTiny={isTiny} />
                        <KeyBtn wide label="↵" onPress={() => tapKey('ENTER')} isTiny={isTiny} />
                      </View>
                    </Animated.View>

                    <Pressable disabled={!canSave} onPress={add} style={{ marginTop: isTiny ? 12 : 14, alignSelf: 'center' }}>
                      <ImageBackground
                        source={BTN}
                        style={[styles.btn, { width: btnW, height: btnH, opacity: canSave ? 1 : 0.55 }]}
                        resizeMode="stretch"
                      >
                        <Text style={[styles.btnText, { fontSize: isTiny ? 15 : 16 }]}>Save</Text>
                      </ImageBackground>
                    </Pressable>

                    <Text style={[styles.hint, { fontSize: isTiny ? 12.5 : 13.5, marginTop: isTiny ? 8 : 10 }]}>
                      After saving, you will return to the list automatically.
                    </Text>
                  </View>
                </View>
              </ScrollView>
            )}
          </Animated.View>
        </Animated.View>
      </SafeAreaView>
    </ImageBackground>
  );
}

function KeyBtn({
  label,
  onPress,
  wide,
  wide2,
  isTiny,
}: {
  label: string;
  onPress: () => void;
  wide?: boolean;
  wide2?: boolean;
  isTiny: boolean;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const onIn = () => Animated.timing(scale, { toValue: 0.96, duration: 80, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
  const onOut = () => Animated.timing(scale, { toValue: 1, duration: 110, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();

  const keyH = isTiny ? 34 : 38;
  const font = isTiny ? 13 : 14;

  return (
    <Animated.View style={{ flex: wide2 ? 5 : wide ? 1.6 : 1, transform: [{ scale }] }}>
      <Pressable onPressIn={onIn} onPressOut={onOut} onPress={onPress} style={[styles.key, { height: keyH }]}>
        <Text style={[styles.keyText, { fontSize: font }]}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1 },

  header: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginBottom: 10,
  },
  backHit: { width: 44, height: 44, justifyContent: 'center', alignItems: 'flex-start' },
  back: { width: 24, height: 24, resizeMode: 'contain' },
  title: { color: '#fff', fontWeight: '900', textAlign: 'center', flex: 1 },

  btn: { alignItems: 'center', justifyContent: 'center' },
  btnText: { color: '#E24A0F', fontWeight: '900' },

  emptyBox: {
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.25)',
    backgroundColor: 'rgba(0,0,0,0.10)',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  emptyText: { color: 'rgba(255,255,255,0.78)', fontWeight: '700', textAlign: 'center' },

  card: {
    borderWidth: 3,
    borderColor: '#F2B300',
    backgroundColor: 'rgba(0,0,0,0.06)',
    padding: 14,
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 6,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.16, shadowRadius: 12, shadowOffset: { width: 0, height: 8 } },
      android: { elevation: 2 },
    }),
  },
  innerBorder: {
    position: 'absolute',
    left: 10,
    right: 10,
    top: 10,
    bottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  cornerShine: {
    position: 'absolute',
    right: -60,
    top: -60,
    width: 170,
    height: 170,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 208, 138, 0.10)',
  },

  ornRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'center',
    marginBottom: 10,
    opacity: 0.9,
  },
  ornLine: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.18)' },
  ornDot: { width: 6, height: 6, borderRadius: 99, backgroundColor: 'rgba(242,179,0,0.7)' },

  cardTitle: { color: '#fff', fontWeight: '900', textAlign: 'center' },

  inputWrap: {
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.25)',
    backgroundColor: 'rgba(0,0,0,0.10)',
    borderRadius: 10,
    padding: 10,
    overflow: 'hidden',
  },
  input: {
    color: '#fff',
    fontWeight: '800',
    lineHeight: 20,
    textAlignVertical: 'top',
  },
  charPill: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  charPillText: { color: 'rgba(255,255,255,0.85)', fontWeight: '900', fontSize: 12 },

  keyboardBox: {
    marginTop: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.18)',
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.14)',
    overflow: 'hidden',
  },
  keyFlash: {
    position: 'absolute',
    left: -40,
    top: -40,
    width: 150,
    height: 150,
    borderRadius: 999,
    backgroundColor: 'rgba(242,179,0,0.14)',
  },
  kRow: { flexDirection: 'row', justifyContent: 'center' },

  key: {
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyText: { color: '#fff', fontWeight: '900' },

  glowBlob: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(242,179,0,1)',
  },

  hint: { color: 'rgba(255,255,255,0.7)', textAlign: 'center', fontWeight: '700' },

  itemCard: {
    borderWidth: 3,
    borderColor: '#F2B300',
    backgroundColor: 'rgba(0,0,0,0.06)',
    padding: 14,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 14,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.14, shadowRadius: 10, shadowOffset: { width: 0, height: 6 } },
      android: { elevation: 1 },
    }),
  },
  itemInnerBorder: {
    position: 'absolute',
    left: 10,
    right: 10,
    top: 10,
    bottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  itemText: { color: '#FFD08A', fontWeight: '800', lineHeight: 21, textAlign: 'center' },
  deleteBtn: { alignSelf: 'center', marginTop: 12 },
  deleteText: { color: '#FF6B6B', fontWeight: '900' },
});
