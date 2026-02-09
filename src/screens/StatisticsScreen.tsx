import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Pressable,
  Image,
  ScrollView,
  Share,
  Animated,
  Easing,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import { loadRatings, type JokeRatingsMap } from '../storage/jokeRatingsStorage';
import { JOKE_CATEGORIES } from '../data/jokesData';

const BG = require('../assets/bg.png');

const ICON_BACK = require('../assets/icon_back.png');
const BTN = require('../assets/btn_container.png');
const ICON_SHARE = require('../assets/icon_share.png');

const STAR_ON = require('../assets/star_on.png');
const STAR_OFF = require('../assets/star_off.png');

const JOKER3 = require('../assets/joker3.png');

type Mode = 'list' | 'detail';

type JokeItem = {
  id: string;
  text: string;
  stars: number;
};

export default function StatisticsScreen() {
  const insets = useSafeAreaInsets();
  const { width: W, height: H } = useWindowDimensions();

  const isTiny = H < 680 || W < 360; 
  const isSmall = H < 740 || W < 390;
  const isShort = H < 720;

  const [mode, setMode] = useState<Mode>('list');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [ratings, setRatings] = useState<JokeRatingsMap>({});
  const screenIn = useRef(new Animated.Value(0)).current;
  const headerIn = useRef(new Animated.Value(0)).current;

  const contentFade = useRef(new Animated.Value(1)).current;
  const contentY = useRef(new Animated.Value(0)).current;

  const glow = useRef(new Animated.Value(0)).current;
  const listIn = useRef(new Animated.Value(0)).current;
  const spark = useRef(new Animated.Value(0)).current;
  const emptyIn = useRef(new Animated.Value(0)).current;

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
        duration: 460,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [headerIn, screenIn]);

  const runContentIn = useCallback(() => {
    contentFade.setValue(0);
    contentY.setValue(12);
    Animated.parallel([
      Animated.timing(contentFade, {
        toValue: 1,
        duration: 260,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(contentY, {
        toValue: 0,
        duration: 260,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [contentFade, contentY]);

  const runGlow = useCallback(() => {
    glow.stopAnimation();
    glow.setValue(0);
    Animated.loop(
      Animated.sequence([
        Animated.timing(glow, {
          toValue: 1,
          duration: 1600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(glow, {
          toValue: 0,
          duration: 1600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [glow]);

  const runListIn = useCallback(() => {
    listIn.stopAnimation();
    listIn.setValue(0);
    Animated.timing(listIn, {
      toValue: 1,
      duration: 520,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [listIn]);

  const runSpark = useCallback(() => {
    spark.stopAnimation();
    spark.setValue(0);
    Animated.sequence([
      Animated.timing(spark, {
        toValue: 1,
        duration: 220,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(spark, {
        toValue: 0,
        duration: 520,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();
  }, [spark]);

  const runEmptyIn = useCallback(() => {
    emptyIn.stopAnimation();
    emptyIn.setValue(0);
    Animated.spring(emptyIn, {
      toValue: 1,
      speed: 14,
      bounciness: 7,
      useNativeDriver: true,
    }).start();
  }, [emptyIn]);

  const load = useCallback(async () => {
    const map = await loadRatings();
    setRatings(map);
  }, []);

  useFocusEffect(
    useCallback(() => {
      setMode('list');
      setSelectedId(null);

      runScreenIn();
      runContentIn();
      runGlow();
      runListIn();

      load();
      const t = setInterval(load, 900);

      return () => {
        clearInterval(t);
        glow.stopAnimation();
        listIn.stopAnimation();
        spark.stopAnimation();
        emptyIn.stopAnimation();
      };
    }, [load, runContentIn, runGlow, runListIn, runScreenIn, glow, listIn, spark, emptyIn, runEmptyIn])
  );

  const jokesRated: JokeItem[] = useMemo(() => {
    const all: { id: string; text: string }[] = [];
    for (const c of JOKE_CATEGORIES) for (const j of c.jokes) all.push({ id: j.id, text: j.text });

    const out = all
      .map((j) => ({ ...j, stars: Number(ratings[j.id] ?? 0) }))
      .filter((x) => x.stars > 0);

    out.sort((a, b) => b.stars - a.stars);
    return out;
  }, [ratings]);

  const selected = useMemo(() => {
    const found = jokesRated.find((x) => x.id === selectedId);
    return found ?? (jokesRated[0] ?? null);
  }, [jokesRated, selectedId]);

  const openDetail = (id: string) => {
    setSelectedId(id);
    setMode('detail');
    runSpark();
    requestAnimationFrame(runContentIn);
  };

  const back = () => {
    setMode('list');
    setSelectedId(null);
    runListIn();
    requestAnimationFrame(runContentIn);
  };

  const doShare = async () => {
    if (!selected) return;
    await Share.share({ message: selected.text });
  };

  const topPad = Math.max(10, insets.top * 0.1);

  const titleSize = isTiny ? 18 : 20;

  const sidePad = isTiny ? 14 : 18;
  const cardW = Math.min(404, Math.max(300, W - sidePad * 2));

  const listGap = isTiny ? 12 : 16;

  const tileMinH = isTiny ? 155 : 180;
  const tileMaxH = isShort ? 210 : 240;
  const tileH = Math.min(tileMaxH, Math.max(tileMinH, H * (isTiny ? 0.2 : 0.22)));

  const listPadBottom = (insets.bottom || 0) + (isTiny ? 130 : 160);
  const detailPadBottom = (insets.bottom || 0) + (isTiny ? 130 : 160);

  const starTopSize = isTiny ? 18 : 22;
  const starHeaderSize = isTiny ? 20 : 24;

  const btnW = Math.min(320, Math.max(240, W * 0.74));
  const btnH = isTiny ? 52 : 62;

  const detailCardH = Math.min(isSmall ? 250 : 300, Math.max(isTiny ? 220 : 240, H * 0.34));

  const jokerW = Math.min(cardW, isTiny ? 320 : 360);
  const jokerH = Math.min(isTiny ? 220 : 280, Math.max(isTiny ? 180 : 210, H * 0.3));

  const TAB_BAR_HEIGHT = Platform.OS === 'ios' ? 66 : 64;
  const TAB_BAR_GAP = 60; 
  const LIFT = 80; 

  const shareBottom = (insets.bottom || 0) + TAB_BAR_HEIGHT + TAB_BAR_GAP + LIFT;

  const screenOpacity = screenIn;
  const screenTranslateY = screenIn.interpolate({ inputRange: [0, 1], outputRange: [18, 0] });
  const screenScale = screenIn.interpolate({ inputRange: [0, 1], outputRange: [0.99, 1] });

  const headerOpacity = headerIn;
  const headerY = headerIn.interpolate({ inputRange: [0, 1], outputRange: [10, 0] });

  const glowOpacity = glow.interpolate({ inputRange: [0, 1], outputRange: [0.14, 0.28] });
  const glowScale = glow.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1.05] });

  const sparkOpacity = spark.interpolate({ inputRange: [0, 1], outputRange: [0, 0.22] });
  const sparkScale = spark.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1.06] });

  const emptyOpacity = emptyIn;
  const emptyY = emptyIn.interpolate({ inputRange: [0, 1], outputRange: [12, 0] });
  const emptyScale = emptyIn.interpolate({ inputRange: [0, 1], outputRange: [0.97, 1] });

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={styles.safe}>
        <Animated.View
          style={{
            flex: 1,
            opacity: screenOpacity,
            transform: [{ translateY: screenTranslateY }, { scale: screenScale }],
          }}
        >
          <View style={[styles.topRow, { paddingTop: topPad, paddingHorizontal: sidePad }]}>
            <View style={styles.slot}>
              {mode === 'detail' ? (
                <Pressable onPress={back} hitSlop={10} style={styles.backBtn}>
                  <Image source={ICON_BACK} style={styles.backIcon} />
                </Pressable>
              ) : (
                <View style={styles.backBtn} />
              )}
            </View>

            <Animated.Text
              style={[
                styles.headerTitle,
                {
                  fontSize: titleSize,
                  opacity: headerOpacity,
                  transform: [{ translateY: headerY }],
                },
              ]}
            >
              Statistics
            </Animated.Text>

            <View style={[styles.slot, { alignItems: 'flex-end' }]} />
          </View>

          <Animated.View style={{ flex: 1, opacity: contentFade, transform: [{ translateY: contentY }] }}>
            {mode === 'list' ? (
              <View style={[styles.listWrap, { paddingHorizontal: sidePad }]}>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{
                    paddingTop: isTiny ? 10 : 14,
                    paddingBottom: listPadBottom,
                    alignItems: 'center',
                  }}
                >
                  <View style={{ width: cardW }}>
                    <View style={styles.ornRow}>
                      <View style={styles.ornLine} />
                      <View style={styles.ornDot} />
                      <View style={styles.ornLine} />
                    </View>

                    {jokesRated.length === 0 ? (
                      <Animated.View
                        style={[
                          styles.emptyCard,
                          {
                            width: cardW,
                            opacity: emptyOpacity,
                            transform: [{ translateY: emptyY }, { scale: emptyScale }],
                          },
                        ]}
                        onLayout={runEmptyIn}
                      >
                        <Image source={JOKER3} style={{ width: jokerW, height: jokerH }} resizeMode="contain" />

                        <Text style={[styles.emptyTitle, { fontSize: isTiny ? 16 : 18, marginTop: 8 }]}>
                          No ratings yet
                        </Text>
                        <Text style={[styles.emptySub, { fontSize: isTiny ? 13 : 14 }]}>
                          Rate jokes in Menu — they will appear here.
                        </Text>
                      </Animated.View>
                    ) : (
                      jokesRated.map((j, idx) => (
                        <AnimatedStatRow key={j.id} idx={idx} listIn={listIn} gap={idx === jokesRated.length - 1 ? 0 : listGap}>
                          <Pressable onPress={() => openDetail(j.id)}>
                            <StatJokeCard
                              width={cardW}
                              height={tileH}
                              text={j.text}
                              stars={j.stars}
                              starSize={starTopSize}
                              compact
                            />
                          </Pressable>
                        </AnimatedStatRow>
                      ))
                    )}
                  </View>
                </ScrollView>
              </View>
            ) : (
              <View style={[styles.detailWrap, { paddingHorizontal: sidePad }]}>
                {selected ? (
                  <>
                    <View style={{ width: cardW, alignItems: 'center' }}>
                      <StarsRow value={selected.stars} size={starHeaderSize} />

                      <View style={{ height: isTiny ? 8 : 12 }} />

                      <Animated.View
                        pointerEvents="none"
                        style={[
                          styles.sparkBlob,
                          {
                            width: cardW * 0.88,
                            height: cardW * 0.88,
                            opacity: sparkOpacity,
                            transform: [{ scale: sparkScale }],
                          },
                        ]}
                      />

                      <Animated.View
                        pointerEvents="none"
                        style={[
                          styles.glowBlob,
                          {
                            width: cardW * 0.82,
                            height: cardW * 0.82,
                            opacity: glowOpacity,
                            transform: [{ scale: glowScale }],
                          },
                        ]}
                      />

                      <StatJokeCard width={cardW} height={detailCardH} text={selected.text} stars={selected.stars} starSize={starTopSize} />
                    </View>

                    <Pressable
                      onPress={doShare}
                      style={[
                        styles.shareBtnHit,
                        {
                          left: 0,
                          right: 0,
                          alignItems: 'center',
                          bottom: shareBottom,
                        },
                      ]}
                    >
                      <ImageBackground source={BTN} style={[styles.shareBtnBg, { width: btnW, height: btnH }]} resizeMode="stretch">
                        <Text style={[styles.shareText, { fontSize: isTiny ? 15 : 16 }]}>Share</Text>
                        <Image source={ICON_SHARE} style={styles.shareIcon} />
                      </ImageBackground>
                    </Pressable>

                    <View style={{ height: detailPadBottom }} />
                  </>
                ) : (
                  <View style={[styles.emptyCard, { width: cardW }]}>
                    <Text style={[styles.emptyTitle, { fontSize: isTiny ? 16 : 18 }]}>No ratings yet</Text>
                    <Text style={[styles.emptySub, { fontSize: isTiny ? 13 : 14 }]}>Rate jokes in Menu — they will appear here.</Text>
                  </View>
                )}
              </View>
            )}
          </Animated.View>
        </Animated.View>
      </SafeAreaView>
    </ImageBackground>
  );
}

function AnimatedStatRow({
  idx,
  listIn,
  gap,
  children,
}: {
  idx: number;
  listIn: Animated.Value;
  gap: number;
  children: React.ReactNode;
}) {
  const start = Math.min(0.92, idx * 0.06);
  const end = Math.min(1, start + 0.32);

  const opacity = listIn.interpolate({ inputRange: [start, end], outputRange: [0, 1], extrapolate: 'clamp' });
  const y = listIn.interpolate({ inputRange: [start, end], outputRange: [10, 0], extrapolate: 'clamp' });
  const scale = listIn.interpolate({ inputRange: [start, end], outputRange: [0.995, 1], extrapolate: 'clamp' });

  return (
    <Animated.View style={{ marginBottom: gap, opacity, transform: [{ translateY: y }, { scale }] }}>
      {children}
    </Animated.View>
  );
}

function StarsRow({ value, size }: { value: number; size: number }) {
  return (
    <View style={styles.starsRow}>
      {Array.from({ length: 5 }).map((_, i) => {
        const v = i + 1;
        const on = v <= value;
        return <Image key={v} source={on ? STAR_ON : STAR_OFF} style={{ width: size, height: size, resizeMode: 'contain' }} />;
      })}
    </View>
  );
}

function StatJokeCard(props: {
  width: number;
  height: number;
  text: string;
  stars: number;
  starSize: number;
  compact?: boolean;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => Animated.timing(scale, { toValue: 0.985, duration: 110, useNativeDriver: true }).start();
  const pressOut = () => Animated.timing(scale, { toValue: 1, duration: 140, useNativeDriver: true }).start();

  const padV = props.compact ? 16 : 22;
  const padH = props.compact ? 14 : 16;

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable onPressIn={pressIn} onPressOut={pressOut}>
        <View style={[styles.card, { width: props.width, minHeight: props.height, paddingVertical: padV, paddingHorizontal: padH }]}>
          <View style={styles.innerBorder} />
          <View style={styles.cornerShine} />

          <View style={styles.cardStarsTop}>
            {Array.from({ length: 5 }).map((_, i) => {
              const v = i + 1;
              const on = v <= props.stars;
              return (
                <Image
                  key={v}
                  source={on ? STAR_ON : STAR_OFF}
                  style={{ width: props.starSize, height: props.starSize, resizeMode: 'contain' }}
                />
              );
            })}
          </View>

          <Text style={styles.jokeText}>{props.text}</Text>

          <View style={styles.footerOrn}>
            <View style={styles.footerLine} />
            <View style={styles.footerDot} />
            <View style={styles.footerLine} />
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1 },

  topRow: {
    height: 54,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  slot: { width: 54, alignItems: 'flex-start', justifyContent: 'center' },
  backBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'flex-start' },
  backIcon: { width: 26, height: 26, resizeMode: 'contain' },
  headerTitle: { flex: 1, textAlign: 'center', color: '#fff', fontWeight: '900' },

  listWrap: { flex: 1 },

  ornRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'center',
    marginBottom: 12,
    opacity: 0.9,
  },
  ornLine: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.18)' },
  ornDot: { width: 6, height: 6, borderRadius: 99, backgroundColor: 'rgba(242,179,0,0.7)' },

  starsRow: { flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center' },

  card: {
    borderWidth: 3,
    borderColor: '#F2B300',
    borderRadius: 2,
    backgroundColor: 'rgba(0,0,0,0.06)',
    justifyContent: 'center',
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 12, shadowOffset: { width: 0, height: 8 } },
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
  cardStarsTop: {
    position: 'absolute',
    top: 14,
    left: 14,
    flexDirection: 'row',
    gap: 10,
  },
  jokeText: {
    color: '#FFD08A',
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 22,
    paddingTop: 18,
    paddingHorizontal: 4,
  },

  footerOrn: {
    position: 'absolute',
    bottom: 12,
    left: 18,
    right: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'center',
    opacity: 0.55,
  },
  footerLine: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.18)' },
  footerDot: { width: 5, height: 5, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.25)' },

  detailWrap: {
    flex: 1,
    paddingBottom: 18,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative', 
  },

  glowBlob: {
    position: 'absolute',
    top: 120,
    borderRadius: 999,
    backgroundColor: 'rgba(242,179,0,1)',
  },
  sparkBlob: {
    position: 'absolute',
    top: 120,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 208, 138, 1)',
  },

  shareBtnHit: { position: 'absolute' },
  shareBtnBg: { alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10 },
  shareText: { color: '#E24A0F', fontWeight: '900' },
  shareIcon: { width: 20, height: 20, resizeMode: 'contain' },

  emptyCard: {
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
    backgroundColor: 'rgba(0,0,0,0.12)',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  emptyTitle: { color: '#fff', fontWeight: '900', textAlign: 'center' },
  emptySub: {
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '700',
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 18,
  },
});
