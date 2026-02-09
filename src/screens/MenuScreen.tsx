import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  Pressable,
  Share,
  Animated,
  Easing,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { JOKE_CATEGORIES, type JokeCategoryId } from '../data/jokesData';
import { loadRatings, setRating, type JokeRatingsMap } from '../storage/jokeRatingsStorage';

type Step = 'home' | 'question' | 'result';

const BG = require('../assets/bg.png');
const LOGO = require('../assets/logo.png');
const JOKER4 = require('../assets/joker4.png');
const BTN = require('../assets/btn_container.png');

const ICON_BACK = require('../assets/icon_back.png');
const ICON_SHARE = require('../assets/icon_share.png');

const STAR_ON = require('../assets/star_on.png');
const STAR_OFF = require('../assets/star_off.png');

const ARROW_L = require('../assets/arrow_left.png');
const ARROW_R = require('../assets/arrow_right.png');

export default function MenuScreen() {
  const insets = useSafeAreaInsets();
  const { width: W, height: H } = useWindowDimensions();

  const isTiny = H < 680 || W < 360; 
  const isSmallH = H < 740;

  const [step, setStep] = useState<Step>('home');

  const [selectedCategory, setSelectedCategory] = useState<JokeCategoryId>('classic');
  const [pendingCategory, setPendingCategory] = useState<JokeCategoryId | null>(null);

  const [jokeIndex, setJokeIndex] = useState(0);
  const [ratings, setRatings] = useState<JokeRatingsMap>({});

  const screenIn = useRef(new Animated.Value(0)).current;

  const stepFade = useRef(new Animated.Value(1)).current;
  const stepY = useRef(new Animated.Value(0)).current;

  const titleIn = useRef(new Animated.Value(0)).current;
  const optionsIn = useRef(new Animated.Value(0)).current;
  const btnIn = useRef(new Animated.Value(0)).current;

  const cardIn = useRef(new Animated.Value(0)).current;
  const starPop = useRef(new Animated.Value(1)).current;

  const startScreenIn = useCallback(() => {
    screenIn.setValue(0);
    Animated.timing(screenIn, {
      toValue: 1,
      duration: 520,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [screenIn]);

  const animateStep = useCallback(() => {
    stepFade.setValue(0);
    stepY.setValue(12);

    Animated.parallel([
      Animated.timing(stepFade, { toValue: 1, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(stepY, { toValue: 0, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start();
  }, [stepFade, stepY]);

  const runQuestionIn = useCallback(() => {
    titleIn.setValue(0);
    optionsIn.setValue(0);
    btnIn.setValue(0);

    Animated.sequence([
      Animated.timing(titleIn, { toValue: 1, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(optionsIn, { toValue: 1, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(btnIn, { toValue: 1, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start();
  }, [btnIn, optionsIn, titleIn]);

  const runResultIn = useCallback(() => {
    cardIn.setValue(0);
    Animated.timing(cardIn, { toValue: 1, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [cardIn]);

  const popStars = useCallback(() => {
    starPop.stopAnimation();
    starPop.setValue(0.92);
    Animated.timing(starPop, { toValue: 1, duration: 220, easing: Easing.out(Easing.back(1.8)), useNativeDriver: true }).start();
  }, [starPop]);

  useFocusEffect(
    useCallback(() => {
      setStep('home');
      setSelectedCategory('classic');
      setPendingCategory(null);
      setJokeIndex(0);

      startScreenIn();
      animateStep();
    }, [animateStep, startScreenIn])
  );

  useEffect(() => {
    (async () => {
      const map = await loadRatings();
      setRatings(map);
    })();
  }, []);

  useEffect(() => {
    animateStep();
    if (step === 'question') requestAnimationFrame(runQuestionIn);
    if (step === 'result') requestAnimationFrame(runResultIn);
  }, [step, animateStep, runQuestionIn, runResultIn]);

  const category = useMemo(
    () => JOKE_CATEGORIES.find((c) => c.id === selectedCategory) ?? JOKE_CATEGORIES[0],
    [selectedCategory]
  );

  const currentJoke = category.jokes[jokeIndex];
  const currentStars = currentJoke ? ratings[currentJoke.id] ?? 0 : 0;

  const goBack = () => {
    if (step === 'question') {
      setStep('home');
      return;
    }
    if (step === 'result') {
      setStep('question');
      return;
    }
  };

  const pickCategory = (id: JokeCategoryId) => {
    setPendingCategory(id);
  };

  const nextFromQuestion = () => {
    if (!pendingCategory) return;
    setSelectedCategory(pendingCategory);
    setJokeIndex(0);
    setStep('result');
  };

  const prevJoke = () => setJokeIndex((v) => (v - 1 + category.jokes.length) % category.jokes.length);
  const nextJoke = () => setJokeIndex((v) => (v + 1) % category.jokes.length);

  const rate = async (stars: number) => {
    if (!currentJoke) return;
    popStars();
    const nextMap = await setRating(currentJoke.id, stars);
    setRatings(nextMap);
  };

  const doShare = async () => {
    if (!currentJoke) return;
    await Share.share({ message: currentJoke.text });
  };

  const topPad = Math.max(8, insets.top * 0.1);

  const logoW = Math.min(190, Math.max(140, W * 0.48));
  const logoH = Math.round(logoW * 0.52);

  const buttonW = Math.min(290, Math.max(230, W * 0.72));
  const buttonH = isTiny ? 54 : 62;

  const jokerH = Math.min(460, Math.max(300, H * (isTiny ? 0.42 : 0.5)));

  const qTitleSize = isTiny ? 18 : 20;

  const cardMinH = isTiny ? 190 : 220;
  const arrowH = cardMinH + (isTiny ? 12 : 30);

  const questionBtnLift = 80;
  const shareBtnLift = 80;

  const sidePad = isTiny ? 14 : 18;
  const optionH = isTiny ? 46 : 52;
  const screenOpacity = screenIn;
  const screenTranslateY = screenIn.interpolate({ inputRange: [0, 1], outputRange: [18, 0] });
  const screenScale = screenIn.interpolate({ inputRange: [0, 1], outputRange: [0.985, 1] });

  const qTitleOpacity = titleIn;
  const qTitleY = titleIn.interpolate({ inputRange: [0, 1], outputRange: [10, 0] });

  const optOpacity = optionsIn;
  const optY = optionsIn.interpolate({ inputRange: [0, 1], outputRange: [14, 0] });

  const btnOpacity = btnIn;
  const btnY = btnIn.interpolate({ inputRange: [0, 1], outputRange: [18, 0] });

  const cardOpacity = cardIn;
  const cardY = cardIn.interpolate({ inputRange: [0, 1], outputRange: [14, 0] });
  const cardScale = cardIn.interpolate({ inputRange: [0, 1], outputRange: [0.99, 1] });

  const nextDisabled = !pendingCategory;

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={styles.safe}>
        <Animated.View
          style={{
            flex: 1,
            transform: [{ translateY: screenTranslateY }, { scale: screenScale }],
            opacity: screenOpacity,
          }}
        >
          <View style={[styles.topRow, { paddingTop: topPad, paddingHorizontal: sidePad }]}>
            {step !== 'home' ? (
              <Pressable onPress={goBack} hitSlop={10} style={styles.backBtn}>
                <Image source={ICON_BACK} style={styles.backIcon} />
              </Pressable>
            ) : (
              <View style={styles.backBtn} />
            )}
          </View>

          <Animated.View style={{ flex: 1, opacity: stepFade, transform: [{ translateY: stepY }] }}>
         
            {step === 'home' && (
              <View style={[styles.homeWrap, { paddingBottom: isSmallH ? 12 : 18, paddingHorizontal: 16 }]}>
                <Image
                  source={LOGO}
                  style={{ width: logoW, height: logoH, marginTop: isSmallH ? 8 : 14 }}
                  resizeMode="contain"
                />

                <Pressable
                  onPress={() => {
                    setPendingCategory(null);
                    setStep('question');
                  }}
                  style={styles.centerBtnHit}
                >
                  <ImageBackground
                    source={BTN}
                    style={{ width: buttonW, height: buttonH, alignItems: 'center', justifyContent: 'center' }}
                    resizeMode="stretch"
                  >
                    <Text style={[styles.centerBtnText, { fontSize: isTiny ? 15 : 16 }]}>Find jokes</Text>
                  </ImageBackground>
                </Pressable>

                <Image source={JOKER4} style={{ width: '92%', height: jokerH }} resizeMode="contain" />
              </View>
            )}

            {step === 'question' && (
              <View style={[styles.qWrap, { paddingHorizontal: sidePad, paddingBottom: 18 }]}>
                <Animated.Text
                  style={[
                    styles.qTitle,
                    {
                      fontSize: qTitleSize,
                      lineHeight: qTitleSize + 6,
                      marginTop: isSmallH ? 18 : 26,
                      opacity: qTitleOpacity,
                      transform: [{ translateY: qTitleY }],
                    },
                  ]}
                >
                  What makes you laugh the{'\n'}most?
                </Animated.Text>

                <Animated.View style={{ width: '100%', opacity: optOpacity, transform: [{ translateY: optY }] }}>
                  <View style={[styles.options, { marginTop: isSmallH ? 14 : 18, gap: isTiny ? 10 : 14 }]}>
                    {JOKE_CATEGORIES.map((c, idx) => (
                      <OptionRow
                        key={c.id}
                        index={idx}
                        height={optionH}
                        tiny={isTiny}
                        text={c.questionOption}
                        selected={pendingCategory === c.id}
                        onPress={() => pickCategory(c.id)}
                      />
                    ))}
                  </View>
                </Animated.View>

                <Animated.View
                  style={{
                    marginTop: 'auto',
                    marginBottom: questionBtnLift,
                    opacity: btnOpacity,
                    transform: [{ translateY: btnY }],
                    alignItems: 'center',
                  }}
                >
                  <Pressable onPress={nextFromQuestion} disabled={nextDisabled}>
                    <ImageBackground
                      source={BTN}
                      style={{
                        width: buttonW,
                        height: buttonH,
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: nextDisabled ? 0.55 : 1,
                      }}
                      resizeMode="stretch"
                    >
                      <Text style={[styles.bottomBtnText, { fontSize: isTiny ? 15 : 16 }]}>Next</Text>
                    </ImageBackground>
                  </Pressable>
                </Animated.View>
              </View>
            )}

            {step === 'result' && (
              <View style={[styles.rWrap, { paddingHorizontal: sidePad, paddingBottom: 18 }]}>
                <Text
                  style={[
                    styles.rTitle,
                    {
                      marginTop: isSmallH ? 16 : 24,
                      fontSize: isTiny ? 17 : 18,
                      lineHeight: isTiny ? 22 : 24,
                    },
                  ]}
                >
                  Here are some jokes you{'\n'}might like.
                </Text>

                <Animated.View style={{ transform: [{ scale: starPop }] }}>
                  <View style={[styles.starsRow, { marginTop: isSmallH ? 14 : 20, gap: isTiny ? 8 : 10 }]}>
                    {Array.from({ length: 5 }).map((_, i) => {
                      const v = i + 1;
                      const on = v <= currentStars;
                      return (
                        <Pressable
                          key={v}
                          onPress={() => rate(v)}
                          hitSlop={10}
                          style={({ pressed }) => [{ transform: [{ scale: pressed ? 0.94 : 1 }] }]}
                        >
                          <Image
                            source={on ? STAR_ON : STAR_OFF}
                            style={{ width: isTiny ? 24 : 26, height: isTiny ? 24 : 26, resizeMode: 'contain' }}
                          />
                        </Pressable>
                      );
                    })}
                  </View>
                </Animated.View>

                <Animated.View style={{ width: '100%', opacity: cardOpacity, transform: [{ translateY: cardY }, { scale: cardScale }] }}>
                  <View style={styles.jokeRow}>
                    <Pressable onPress={prevJoke} hitSlop={10} style={[styles.arrowHit, { height: arrowH }]}>
                      <Image source={ARROW_L} style={styles.arrow} />
                    </Pressable>

                    <View
                      style={[
                        styles.jokeCard,
                        { minHeight: cardMinH, paddingVertical: isTiny ? 18 : 22, paddingHorizontal: isTiny ? 14 : 16 },
                      ]}
                    >
                      <View style={styles.innerBorder} />
                      <Text style={[styles.jokeText, { fontSize: isTiny ? 14 : 15, lineHeight: isTiny ? 20 : 22 }]}>
                        {currentJoke?.text ?? ''}
                      </Text>
                      <View style={styles.footerOrn}>
                        <View style={styles.footerLine} />
                        <View style={styles.footerDot} />
                        <View style={styles.footerLine} />
                      </View>
                    </View>

                    <Pressable onPress={nextJoke} hitSlop={10} style={[styles.arrowHit, { height: arrowH }]}>
                      <Image source={ARROW_R} style={styles.arrow} />
                    </Pressable>
                  </View>
                </Animated.View>

                <View style={{ marginTop: 'auto', marginBottom: shareBtnLift, alignItems: 'center' }}>
                  <Pressable onPress={doShare}>
                    <ImageBackground
                      source={BTN}
                      style={{
                        width: buttonW,
                        height: buttonH,
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'row',
                        gap: 10,
                      }}
                      resizeMode="stretch"
                    >
                      <Text style={[styles.shareBtnText, { fontSize: isTiny ? 15 : 16 }]}>Share</Text>
                      <Image
                        source={ICON_SHARE}
                        style={{ width: isTiny ? 18 : 20, height: isTiny ? 18 : 20, resizeMode: 'contain' }}
                      />
                    </ImageBackground>
                  </Pressable>
                </View>
              </View>
            )}
          </Animated.View>
        </Animated.View>
      </SafeAreaView>
    </ImageBackground>
  );
}

function OptionRow({
  index,
  height,
  tiny,
  text,
  selected,
  onPress,
}: {
  index: number;
  height: number;
  tiny: boolean;
  text: string;
  selected: boolean;
  onPress: () => void;
}) {
  const a = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    a.setValue(0);
    Animated.timing(a, {
      toValue: 1,
      duration: 320,
      delay: 60 + index * 70,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [a, index]);

  const opacity = a;
  const y = a.interpolate({ inputRange: [0, 1], outputRange: [10, 0] });
  const scale = a.interpolate({ inputRange: [0, 1], outputRange: [0.995, 1] });

  return (
    <Animated.View style={{ opacity, transform: [{ translateY: y }, { scale }] }}>
      <Pressable
        onPress={onPress}
        style={[
          styles.optionBtn,
          selected ? styles.optionBtnSelected : null,
          {
            height,
            paddingHorizontal: tiny ? 12 : 14,
          },
        ]}
      >
        <Text style={[styles.optionText, { fontSize: tiny ? 13 : 14 }]} numberOfLines={2}>
          {text}
        </Text>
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
  },
  backBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backIcon: { width: 26, height: 26, resizeMode: 'contain' },

  homeWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  centerBtnHit: { marginTop: 14 },
  centerBtnText: { color: '#E24A0F', fontWeight: '900' },

  qWrap: {
    flex: 1,
    alignItems: 'center',
  },
  qTitle: {
    color: '#fff',
    fontWeight: '900',
    textAlign: 'center',
  },
  options: {
    width: '100%',
  },
  optionBtn: {
    borderRadius: 4,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.55)',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.10)',
  },
  optionBtnSelected: {
    borderColor: 'rgba(242,179,0,0.9)',
    backgroundColor: 'rgba(242,179,0,0.10)',
  },
  optionText: { color: '#fff', fontWeight: '800', textAlign: 'center' },

  bottomBtnText: { color: '#E24A0F', fontWeight: '900' },

  rWrap: {
    flex: 1,
    alignItems: 'center',
  },
  rTitle: {
    color: '#fff',
    fontWeight: '900',
    textAlign: 'center',
  },

  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  jokeRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  arrowHit: { width: 44, alignItems: 'center', justifyContent: 'center' },
  arrow: { width: 18, height: 18, resizeMode: 'contain' },

  jokeCard: {
    flex: 1,
    marginHorizontal: 10,
    borderWidth: 3,
    borderColor: '#F2B300',
    borderRadius: 2,
    backgroundColor: 'rgba(0,0,0,0.06)',
    justifyContent: 'center',
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.16, shadowRadius: 10, shadowOffset: { width: 0, height: 8 } },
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
  jokeText: {
    color: '#FFD08A',
    fontWeight: '800',
    textAlign: 'center',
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

  shareBtnText: { color: '#E24A0F', fontWeight: '900' },
});
