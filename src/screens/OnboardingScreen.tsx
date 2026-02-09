import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  Pressable,
  Animated,
  Easing,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const BG = require('../assets/bg2.png');
const LOGO = require('../assets/logo.png');

const JOKERS = [
  require('../assets/joker1.png'),
  require('../assets/joker2.png'),
  require('../assets/joker3.png'),
  require('../assets/joker4.png'),
];

const BTN_CONTAINER = require('../assets/btn_container.png');

type Page = {
  title: string;
  body: string;
  button: string;
  jokerIndex: number;
};

const PAGES: Page[] = [
  {
    title: 'Welcome to RoyalJokees-Humor Club',
    body:
      "Ah-ha! You’ve entered my royal\ndomain of jokes.\nHere, laughter is serious business\n—and smiles are mandatory.",
    button: 'Enter the Club',
    jokerIndex: 0,
  },
  {
    title: 'Humor Made Just for You',
    body:
      "Answer a few quick questions, and I’ll pick\njokes that perfectly match your taste.\nNo boring stuff — only jokes worthy of\nroyalty.",
    button: 'Find My Jokes',
    jokerIndex: 1,
  },
  {
    title: 'Judge Like a King',
    body:
      "Like a joke? Rate it.\nLove it? Save it.\nI keep track of your favorites — because\ngreat humor deserves respect.",
    button: 'Sounds Fun',
    jokerIndex: 2,
  },
  {
    title: "Let’s Make You Smile",
    body:
      "Need a mood boost?\nStories, jokes, stats — everything\nto keep your smile alive.\nReady? Let the fun begin!",
    button: 'Start Laughing',
    jokerIndex: 3,
  },
];

export default function OnboardingScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { width: W, height: H } = useWindowDimensions();

  const isTiny = H < 680 || W < 360;
  const isSmall = H < 740 || W < 390;

  const [index, setIndex] = useState(0);
  const page = useMemo(() => PAGES[index], [index]);
  const screenIn = useRef(new Animated.Value(0)).current;

  const fade = useRef(new Animated.Value(1)).current;
  const slide = useRef(new Animated.Value(0)).current;

  const logoY = useRef(new Animated.Value(0)).current;
  const textY = useRef(new Animated.Value(0)).current;
  const jokerY = useRef(new Animated.Value(0)).current;
  const btnY = useRef(new Animated.Value(0)).current;

  const logoScale = useRef(new Animated.Value(1)).current;
  const jokerScale = useRef(new Animated.Value(1)).current;

  const dots = useRef(new Animated.Value(0)).current;

  const runScreenIn = () => {
    screenIn.setValue(0);
    dots.stopAnimation();
    dots.setValue(0);

    Animated.timing(screenIn, {
      toValue: 1,
      duration: 520,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(dots, { toValue: 1, duration: 1400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(dots, { toValue: 0, duration: 1400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    ).start();
  };

  const runPageIn = () => {
    fade.setValue(0);
    slide.setValue(10);

    logoY.setValue(10);
    textY.setValue(14);
    jokerY.setValue(16);
    btnY.setValue(18);

    logoScale.setValue(0.98);
    jokerScale.setValue(0.985);

    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(slide, { toValue: 0, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),

      Animated.timing(logoY, { toValue: 0, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(textY, { toValue: 0, duration: 340, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(jokerY, { toValue: 0, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(btnY, { toValue: 0, duration: 380, easing: Easing.out(Easing.cubic), useNativeDriver: true }),

      Animated.timing(logoScale, { toValue: 1, duration: 360, easing: Easing.out(Easing.back(1.4)), useNativeDriver: true }),
      Animated.timing(jokerScale, { toValue: 1, duration: 420, easing: Easing.out(Easing.back(1.1)), useNativeDriver: true }),
    ]).start();
  };

  const runPageOut = (onDone: () => void) => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 0, duration: 170, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
      Animated.timing(slide, { toValue: -8, duration: 170, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
    ]).start(onDone);
  };

  const mounted = useRef(false);
  if (!mounted.current) {
    mounted.current = true;
    requestAnimationFrame(() => {
      runScreenIn();
      runPageIn();
    });
  }

  const next = () => {
    if (index < PAGES.length - 1) {
      runPageOut(() => {
        setIndex((v) => v + 1);
        requestAnimationFrame(runPageIn);
      });
      return;
    }
    navigation.replace('Main');
  };

  const topPad = Math.max(10, insets.top * 0.15);

  const logoW = isTiny ? 126 : 150;
  const logoH = isTiny ? 58 : 68;

  const titleSize = isTiny ? 16 : isSmall ? 17 : 18;
  const bodySize = isTiny ? 12.8 : 14;

  const jokerH = Math.min(isTiny ? 310 : 380, Math.max(isTiny ? 250 : 280, H * (isTiny ? 0.40 : 0.44)));
  const jokerW = Math.min(W * 0.92, 420);

  const btnW = Math.min(280, Math.max(230, W * 0.72));
  const btnH = isTiny ? 52 : 56;

  const bottomPad = Math.max(14, (insets.bottom || 0) + (isTiny ? 10 : 12));

  const screenOpacity = screenIn;
  const screenY = screenIn.interpolate({ inputRange: [0, 1], outputRange: [12, 0] });
  const screenScale = screenIn.interpolate({ inputRange: [0, 1], outputRange: [0.99, 1] });

  const dotOpacity = dots.interpolate({ inputRange: [0, 1], outputRange: [0.25, 0.55] });
  const dotScale = dots.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1.06] });

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={styles.safe}>
        <Animated.View
          style={[
            styles.wrap,
            {
              paddingTop: topPad,
              paddingBottom: bottomPad,
              opacity: screenOpacity,
              transform: [{ translateY: screenY }, { scale: screenScale }],
            },
          ]}
        >
          <Animated.View style={{ transform: [{ translateY: logoY }, { scale: logoScale }] }}>
            <Image source={LOGO} style={{ width: logoW, height: logoH, marginTop: 6 }} resizeMode="contain" />
          </Animated.View>
          <Animated.View
            pointerEvents="none"
            style={[
              styles.ornRow,
              {
                opacity: dotOpacity,
                transform: [{ scale: dotScale }],
                marginTop: isTiny ? 8 : 10,
              },
            ]}
          >
            <View style={styles.ornLine} />
            <View style={styles.ornDot} />
            <View style={styles.ornLine} />
          </Animated.View>

          <Animated.View style={{ width: '100%', opacity: fade, transform: [{ translateY: slide }] }}>
            <Animated.View style={[styles.textBlock, { transform: [{ translateY: textY }] }]}>
              <Text style={[styles.title, { fontSize: titleSize }]}>{page.title}</Text>
              <Text style={[styles.body, { fontSize: bodySize, lineHeight: isTiny ? 18 : 20 }]}>{page.body}</Text>
            </Animated.View>

            <Animated.View style={{ alignItems: 'center', transform: [{ translateY: jokerY }, { scale: jokerScale }] }}>
              <Image
                source={JOKERS[page.jokerIndex]}
                style={{ width: jokerW, height: jokerH, marginTop: isTiny ? 4 : 6 }}
                resizeMode="contain"
              />
            </Animated.View>

            <Animated.View style={{ alignItems: 'center', transform: [{ translateY: btnY }] }}>
              <Pressable onPress={next} style={{ width: '100%', alignItems: 'center', marginTop: isTiny ? 4 : 6 }}>
                <ImageBackground
                  source={BTN_CONTAINER}
                  style={[styles.btnBg, { width: btnW, height: btnH }]}
                  resizeMode="stretch"
                >
                  <Text style={[styles.btnText, { fontSize: isTiny ? 15 : 16 }]}>{page.button}</Text>
                </ImageBackground>
              </Pressable>

              <View style={[styles.dotsRow, { marginTop: isTiny ? 10 : 12 }]}>
                {PAGES.map((_, i) => {
                  const active = i === index;
                  return (
                    <View
                      key={i}
                      style={[
                        styles.dot,
                        {
                          opacity: active ? 1 : 0.35,
                          transform: [{ scale: active ? 1.05 : 1 }],
                        },
                      ]}
                    />
                  );
                })}
              </View>
            </Animated.View>
          </Animated.View>
        </Animated.View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1 },

  wrap: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  ornRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'center',
  },
  ornLine: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.22)' },
  ornDot: { width: 6, height: 6, borderRadius: 99, backgroundColor: 'rgba(242,179,0,0.75)' },

  textBlock: {
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
    paddingHorizontal: 18,
  },
  title: {
    color: '#2B0A0A',
    fontWeight: '900',
    textAlign: 'center',
  },
  body: {
    marginTop: 10,
    color: '#2B0A0A',
    fontWeight: '700',
    textAlign: 'center',
  },

  btnBg: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#E24A0F',
    fontWeight: '900',
  },

  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 99,
    backgroundColor: '#2B0A0A',
  },
});
