import React, { useMemo, useRef, useState, useCallback } from 'react';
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
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

const BG = require('../assets/bg.png');
const ICON_BACK = require('../assets/icon_back.png');
const ICON_SHARE = require('../assets/icon_share.png');

type Story = {
  id: string;
  title: string;
  preview: string;
  full: string;
};

const STORIES: Story[] = [
  {
    id: 's01',
    title: 'The Morning That Refused to Cooperate',
    preview: "The morning didn’t start badly.\nIt started empty.",
    full:
      "The morning didn’t start badly.\nIt started empty.\n\n" +
      "The alarm rang, but my body didn’t react. It was as if all motivation had stayed somewhere in a dream I couldn’t remember. I lay there longer than I should have, staring at the ceiling, already tired of a day that hadn’t even begun.\n\n" +
      "When I finally stood up, everything felt slightly off. The floor was colder than usual. The light was too bright. Even the silence felt loud.\nI moved slowly, not because I wanted to, but because my mind refused to rush.\n\n" +
      "Coffee didn’t help. It rarely does on days like this.\nI checked my phone, hoping for something — a message, a distraction, a reason to feel different. Nothing important was waiting.\n\n" +
      "On the way out, I thought about calling the day a loss. About giving up before it could disappoint me further.\nBut I didn’t.\n\n" +
      "The strange thing about that day was that it never got better — and yet, it stopped feeling unbearable.\nI adjusted. I lowered my expectations. I did less, and somehow that helped.\n\n" +
      "That evening, I realized something simple but important:\nNot every day is meant to shine.\nSome days are just meant to pass — and that’s okay.",
  },
  {
    id: 's02',
    title: 'The Quiet Kind of Progress',
    preview: "For a long time, I felt stuck.\nNot dramatically stuck.",
    full:
      "For a long time, I felt stuck.\nNot dramatically stuck. Just quietly, frustratingly still.\n\n" +
      "From the outside, nothing seemed to change. Same routine. Same worries. Same doubts repeating themselves like background noise.\nI kept asking myself when I would finally feel different.\n\n" +
      "One evening, I found an old note I had written to myself months earlier.\nIt was full of fear. Overthinking. Doubt. Questions with no answers.\n\n" +
      "Reading it felt strange.\nNot because the problems were gone — but because they didn’t feel as heavy anymore.\n\n" +
      "That’s when I realized: progress doesn’t always show up as success.\nSometimes it shows up as calm.\nAs resilience.\nAs the ability to breathe through things that once felt overwhelming.\n\n" +
      "Quiet progress is still progress.\nEven if nobody applauds it.",
  },
  {
    id: 's03',
    title: 'The Day I Let the Noise Fade',
    preview: 'That day, everything demanded attention.\nNotifications. News. Opinions.',
    full:
      "That day, everything demanded attention.\nNotifications. News. Opinions. Expectations.\n\n" +
      "My head felt crowded, like a room filled with too many voices speaking at once.\nSo I did something unusual — I turned things off.\n\n" +
      "No music. No scrolling. No constant input.\nAt first, the silence felt uncomfortable, almost wrong. My mind tried to fill it with worries.\n\n" +
      "But slowly, the noise faded.\nThoughts came and went without sticking. Breathing felt deeper. Time slowed down.\n\n" +
      "I didn’t find answers in that silence.\nBut I found space.\n\n" +
      "And sometimes, space is more valuable than answers.",
  },
  {
    id: 's04',
    title: 'The Strength of an Ordinary Day',
    preview: 'Nothing special happened that day.\nNo success. No breakthrough.',
    full:
      "Nothing special happened that day.\nNo success. No breakthrough. No excitement.\n\n" +
      "I woke up, did what needed to be done, and felt tired by the evening.\nIt would be easy to call the day meaningless.\n\n" +
      "But later, I thought about all the days that had nearly broken me.\nAnd compared to those, this ordinary day felt strong.\n\n" +
      "Stability doesn’t look impressive.\nBut it holds everything together.\n\n" +
      "Some days don’t move your life forward dramatically.\nThey keep it from falling apart — and that matters.",
  },
  {
    id: 's05',
    title: 'The Moment I Stopped Rushing Myself',
    preview: 'I was always in a hurry.\nHurrying to improve. To achieve.',
    full:
      "I was always in a hurry.\nHurrying to improve. To achieve. To become someone better.\n\n" +
      "One day, I noticed how exhausted that made me.\nHow every moment felt like preparation for a future that never quite arrived.\n\n" +
      "So I slowed down.\nNot forever — just enough to breathe.\n\n" +
      "And in that pause, I realized something unexpected:\nI wasn’t behind.\nI was just human, moving at a human pace.\n\n" +
      "Life felt lighter after that.\nNot because everything changed — but because I stopped racing against myself.",
  },
  {
    id: 's06',
    title: 'The Day I Didn’t Fix Anything',
    preview: 'That day, I woke up with a familiar pressure.\nA feeling to fix everything.',
    full:
      "That day, I woke up with a familiar pressure in my chest — the feeling that something in my life needed to be fixed immediately.\nA problem. A habit. A version of myself.\n\n" +
      "I made a list in my head: things to improve, things to change, mistakes to correct.\nThe list grew longer, heavier.\n\n" +
      "Halfway through the day, I realized how exhausted I was from constantly trying to be “better.”\nSo I stopped fixing.\n\n" +
      "I didn’t solve my problems.\nI didn’t make progress.\nI didn’t push myself.\n\n" +
      "Instead, I allowed the day to exist without effort.\nAnd surprisingly, nothing fell apart.\n\n" +
      "That day taught me something gentle but powerful:\nNot every day needs improvement.\nSome days just need acceptance.",
  },
  {
    id: 's07',
    title: 'The Walk Without a Destination',
    preview: 'I went for a walk without a goal.\nNo steps to count. No place to reach.',
    full:
      "I went for a walk without a goal.\nNo steps to count. No place to reach. No reason to rush.\n\n" +
      "At first, it felt pointless.\nI kept checking the time, wondering when the walk would “matter.”\n\n" +
      "Then I noticed small things — the sound of my steps, the air on my face, the way my thoughts slowly untangled.\nFor the first time in a while, I wasn’t heading toward anything.\n\n" +
      "When I got back, nothing had changed externally.\nBut inside, everything felt less tight.\n\n" +
      "Not every journey needs a destination.\nSometimes moving is enough.",
  },
  {
    id: 's08',
    title: 'The Thought I Needed to Hear',
    preview: 'I was stuck in my head.\nThe past felt loud.',
    full:
      "I was stuck in my head, replaying conversations and decisions I couldn’t change.\nThe past felt loud.\n\n" +
      "Then a simple thought crossed my mind:\n“You didn’t know then what you know now.”\n\n" +
      "It stopped me.\nI repeated it quietly, letting it sink in.\n\n" +
      "So much of our self-criticism is unfair.\nWe judge past versions of ourselves with present knowledge.\n\n" +
      "That thought didn’t erase regret — but it softened it.\nAnd softness makes healing possible.",
  },
  {
    id: 's09',
    title: 'The Evening That Didn’t Demand Anything',
    preview: 'That evening, nothing asked anything from me.\nNo urgent messages.',
    full:
      "That evening, nothing asked anything from me.\nNo urgent messages. No expectations. No responsibilities beyond being present.\n\n" +
      "I sat with a warm drink and watched the sky change colors.\nI didn’t document it.\nI didn’t share it.\n\n" +
      "I just existed in that moment.\n\n" +
      "It reminded me that peace doesn’t need to be earned.\nSometimes it simply appears when we stop chasing it.",
  },
  {
    id: 's10',
    title: 'The Version of Me That Survived',
    preview: 'I used to think strength looked loud.\nLike success. Like certainty.',
    full:
      "I used to think strength looked loud and confident.\nLike success. Like certainty.\n\n" +
      "But looking back, the strongest version of me was quieter.\nThe one who showed up tired.\nThe one who stayed when things felt uncertain.\n\n" +
      "Survival isn’t glamorous.\nBut it builds depth.\n\n" +
      "And depth lasts longer than motivation ever will.",
  },
  {
    id: 's11',
    title: 'The Day I Let the Feeling Stay',
    preview: 'That day, I tried something new.\nI didn’t fight the feeling.',
    full:
      "That day, I tried something new.\nI didn’t fight the feeling.\n\n" +
      "Usually, when sadness or anxiety appears, I rush to distract myself.\nMusic. Work. Screens. Anything to make it disappear.\n\n" +
      "But that day, I let it stay.\n\n" +
      "I noticed how the feeling moved — rising, falling, changing shape.\nIt wasn’t as solid as I thought.\nIt didn’t consume me.\n\n" +
      "Letting the feeling exist didn’t make it stronger.\nIt made it shorter.\n\n" +
      "Sometimes emotions don’t need solutions.\nThey need space.",
  },
  {
    id: 's12',
    title: 'The Reminder Hidden in Boredom',
    preview: 'I was bored.\nNot dramatically bored — just quiet boredom.',
    full:
      "I was bored.\nNot dramatically bored — just that quiet, empty boredom where nothing feels interesting.\n\n" +
      "At first, I tried to escape it.\nThen I stopped.\n\n" +
      "In that boredom, my mind began to wander freely.\nIdeas appeared. Memories surfaced. Thoughts connected.\n\n" +
      "I realized boredom isn’t the enemy.\nIt’s the doorway.\n\n" +
      "Creativity, rest, and clarity often begin where stimulation ends.",
  },
  {
    id: 's13',
    title: 'The Conversation I Replayed Less',
    preview: 'I used to replay conversations endlessly.\nEvery word. Every pause.',
    full:
      "I used to replay conversations endlessly.\nEvery word. Every pause. Every imagined mistake.\n\n" +
      "One day, I asked myself a simple question:\n“Would I judge someone else this harshly?”\n\n" +
      "The answer was no.\n\n" +
      "That realization didn’t stop the thoughts instantly — but it weakened them.\nI learned to let conversations fade instead of preserving them.\n\n" +
      "Peace arrived slowly, but it stayed longer.",
  },
  {
    id: 's14',
    title: 'The Night I Trusted Tomorrow',
    preview: 'That night, my mind tried to plan everything.\nEvery outcome. Every fear.',
    full:
      "That night, my mind tried to plan everything.\nEvery outcome. Every fear. Every “what if.”\n\n" +
      "Instead of solving it all, I whispered to myself:\n“Tomorrow can handle itself.”\n\n" +
      "I didn’t fully believe it.\nBut I wanted to.\n\n" +
      "Sleep came easier after that.\nNot because I had answers — but because I let go of control.",
  },
  {
    id: 's15',
    title: 'The Version of Life I Stopped Comparing',
    preview: 'Comparison used to be automatic.\nTheir success. Their pace.',
    full:
      "Comparison used to be automatic.\nTheir success. Their pace. Their confidence.\n\n" +
      "One day, I noticed how comparison always stole something from me — never gave.\n\n" +
      "I started asking a different question:\n“Is my life enough for me?”\n\n" +
      "The answer wasn’t perfect.\nBut it was honest.\n\n" +
      "And honesty brought relief.",
  },
  {
    id: 's16',
    title: 'The Day I Stopped Waiting for Motivation',
    preview: 'For a long time, I waited to feel ready.\nMotivation rarely arrived.',
    full:
      "For a long time, I waited to feel ready.\nReady to start. Ready to try. Ready to move forward.\n\n" +
      "Motivation felt like something that should arrive first — like permission.\nBut it rarely did.\n\n" +
      "One day, tired of waiting, I moved without it.\nJust a small step. Nothing impressive.\n\n" +
      "And something unexpected happened:\nMotivation followed action, not the other way around.\n\n" +
      "I learned that waiting can keep you stuck.\nMovement — even gentle — creates energy.",
  },
  {
    id: 's17',
    title: 'The Moment I Noticed I Was Calmer',
    preview: "It wasn’t a big realization.\nI just noticed things bothered me less.",
    full:
      "It wasn’t a big realization.\nThere was no dramatic moment.\n\n" +
      "I just noticed one day that things bothered me less.\nThe noise. The opinions. The pressure.\n\n" +
      "I hadn’t changed my life completely.\nI had changed how tightly I held it.\n\n" +
      "Calmness didn’t arrive suddenly.\nIt grew quietly, while I wasn’t watching.",
  },
  {
    id: 's18',
    title: 'The Evening I Chose Kindness',
    preview: 'That evening, I was harsh with myself.\nThen I imagined speaking like to a friend.',
    full:
      "That evening, I was harsh with myself.\nEvery thought felt critical. Demanding.\n\n" +
      "Then I imagined speaking to myself the way I would speak to a friend.\nSlower. Softer. Kinder.\n\n" +
      "The tone inside my head changed.\n\n" +
      "Nothing outside improved.\nBut inside, I felt safer.\n\n" +
      "Kindness isn’t weakness.\nIt’s support.",
  },
  {
    id: 's19',
    title: 'The Strength of Showing Up Tired',
    preview: 'That day, I showed up tired.\nNo energy. No excitement.',
    full:
      "That day, I showed up tired.\nNo energy. No excitement. Just presence.\n\n" +
      "I used to think showing up only counted when you were at your best.\nBut that day proved otherwise.\n\n" +
      "Being there, even tired, even uncertain, was enough.\n\n" +
      "Consistency doesn’t require perfection.\nIt requires honesty.",
  },
  {
    id: 's20',
    title: 'The Quiet Ending I Needed',
    preview: 'The day ended without achievement or applause.\nJust silence.',
    full:
      "The day ended without achievement or applause.\nJust silence.\n\n" +
      "I lay in bed, thinking about everything I didn’t do.\nThen I thought about everything I survived.\n\n" +
      "And that felt like something.\n\n" +
      "Not every ending needs a lesson.\nSome endings just need rest.",
  },
];

type Mode = 'list' | 'detail';

export default function StoriesScreen() {
  const insets = useSafeAreaInsets();
  const { width: W, height: H } = useWindowDimensions();

  const isTiny = H < 680 || W < 360;
  const isSmallH = H < 740;

  const [mode, setMode] = useState<Mode>('list');
  const [openedId, setOpenedId] = useState<string>('s01');

  useFocusEffect(
    useCallback(() => {
      setMode('list');
      setOpenedId('s01');
    }, [])
  );

  const opened = useMemo(() => STORIES.find(s => s.id === openedId) ?? STORIES[0], [openedId]);

  const screenIn = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(1)).current;
  const y = useRef(new Animated.Value(0)).current;

  const runScreenIn = useCallback(() => {
    screenIn.setValue(0);
    Animated.timing(screenIn, { toValue: 1, duration: 520, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [screenIn]);

  const runContentIn = useCallback(() => {
    fade.setValue(0);
    y.setValue(10);
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(y, { toValue: 0, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start();
  }, [fade, y]);

  useFocusEffect(
    useCallback(() => {
      runScreenIn();
      runContentIn();
    }, [runContentIn, runScreenIn])
  );

  const openDetail = (id: string) => {
    setOpenedId(id);
    setMode('detail');
    requestAnimationFrame(runContentIn);
  };

  const back = () => {
    setMode('list');
    requestAnimationFrame(runContentIn);
  };

  const doShare = async () => {
    await Share.share({ message: `${opened.title}\n\n${opened.full}` });
  };


  const topPad = Math.max(10, insets.top * 0.1);
  const cardW = Math.min(380, Math.max(300, W - 36));
  const tileH = Math.min(isTiny ? 140 : 160, Math.max(isTiny ? 128 : 148, H * 0.16));
  const gap = isTiny ? 12 : 14;
  const titleSize = isTiny ? 19 : 20;

  const tabBarH = isTiny ? 74 : 84; 
  const detailTopGap = isTiny ? 8 : 12;
  const detailOuterBottom = (insets.bottom || 0) + tabBarH + (isTiny ? 8 : 12);
  const detailMaxH = Math.max(
    220,
    H - (topPad + 54 + detailTopGap + detailOuterBottom)
  );

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={styles.safe}>
        <Animated.View
          style={{
            flex: 1,
            opacity: screenIn,
            transform: [
              { translateY: screenIn.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) },
              { scale: screenIn.interpolate({ inputRange: [0, 1], outputRange: [0.99, 1] }) },
            ],
          }}
        >
          <View style={[styles.topRow, { paddingTop: topPad }]}>
            <View style={styles.slot}>
              {mode === 'detail' ? (
                <Pressable onPress={back} hitSlop={10} style={styles.backBtn}>
                  <Image source={ICON_BACK} style={styles.backIcon} />
                </Pressable>
              ) : (
                <View style={styles.backBtn} />
              )}
            </View>

            <Text style={[styles.headerTitle, { fontSize: titleSize }]}>Stories</Text>

            <View style={[styles.slot, { alignItems: 'flex-end' }]}>
              {mode === 'detail' ? (
                <Pressable onPress={doShare} hitSlop={10} style={styles.shareBtn}>
                  <Image source={ICON_SHARE} style={styles.shareIcon} />
                </Pressable>
              ) : (
                <View style={styles.shareBtn} />
              )}
            </View>
          </View>

          <Animated.View style={{ flex: 1, opacity: fade, transform: [{ translateY: y }] }}>
            {mode === 'list' ? (
              <View style={styles.listWrap}>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{
                    paddingTop: isSmallH ? 14 : 18,
                    paddingBottom: (insets.bottom || 0) + tabBarH + 24,
                    alignItems: 'center',
                  }}
                >
                  <View style={{ width: cardW }}>
                    {STORIES.map((s, idx) => (
                      <StoryTile
                        key={s.id}
                        title={s.title}
                        preview={s.preview}
                        height={tileH}
                        marginBottom={idx === STORIES.length - 1 ? 0 : gap}
                        onPress={() => openDetail(s.id)}
                      />
                    ))}
                  </View>
                </ScrollView>
              </View>
            ) : (
              <View style={[styles.detailWrap, { paddingTop: detailTopGap, paddingBottom: detailOuterBottom }]}>
          
                <View style={[styles.detailCard, { width: cardW, padding: isTiny ? 12 : 14, maxHeight: detailMaxH }]}>
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                      paddingBottom: (insets.bottom || 0) + 24, 
                    }}
                  >
                    <Text style={[styles.detailTitle, { fontSize: isTiny ? 17 : 18 }]}>{opened.title}</Text>
                    <Text style={[styles.detailText, { fontSize: isTiny ? 13.5 : 14, lineHeight: isTiny ? 19 : 20 }]}>
                      {opened.full}
                    </Text>
                  </ScrollView>
                </View>
              </View>
            )}
          </Animated.View>
        </Animated.View>
      </SafeAreaView>
    </ImageBackground>
  );
}

function StoryTile(props: {
  title: string;
  preview: string;
  height: number;
  marginBottom: number;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => Animated.timing(scale, { toValue: 0.985, duration: 120, useNativeDriver: true }).start();
  const pressOut = () => Animated.timing(scale, { toValue: 1, duration: 140, useNativeDriver: true }).start();

  return (
    <Animated.View style={{ transform: [{ scale }], marginBottom: props.marginBottom }}>
      <Pressable onPress={props.onPress} onPressIn={pressIn} onPressOut={pressOut}>
        <View style={[styles.tile, { height: props.height }]}>
          <View style={styles.tileTopLine} />
          <Text numberOfLines={2} style={styles.tileTitle}>
            {props.title}
          </Text>
          <Text numberOfLines={3} style={styles.tilePreview}>
            {props.preview}
          </Text>
          <View style={styles.tileGlow} />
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
    paddingHorizontal: 14,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  slot: { width: 54, alignItems: 'flex-start', justifyContent: 'center' },

  backBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'flex-start' },
  backIcon: { width: 26, height: 26, resizeMode: 'contain' },

  shareBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'flex-end' },
  shareIcon: { width: 22, height: 22, resizeMode: 'contain' },

  headerTitle: { flex: 1, textAlign: 'center', color: '#fff', fontWeight: '900' },

  listWrap: { flex: 1, paddingHorizontal: 18 },

  tile: {
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.55)',
    borderRadius: 6,
    padding: 14,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.10)',
    overflow: 'hidden',
  },
  tileTopLine: {
    position: 'absolute',
    top: 10,
    left: 12,
    right: 12,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  tileTitle: { color: '#fff', fontWeight: '900', fontSize: 14, textAlign: 'left', marginBottom: 10 },
  tilePreview: { color: 'rgba(255,255,255,0.92)', fontWeight: '700', fontSize: 13, lineHeight: 18 },
  tileGlow: {
    position: 'absolute',
    right: -40,
    top: -30,
    width: 140,
    height: 140,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 208, 138, 0.08)',
  },

  detailWrap: { flex: 1, alignItems: 'center', paddingHorizontal: 18 },
  detailCard: {
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.55)',
    borderRadius: 6,
    backgroundColor: 'rgba(0,0,0,0.10)',
  },
  detailTitle: { color: '#fff', fontWeight: '900', textAlign: 'center', marginBottom: 14 },
  detailText: { color: 'rgba(255,255,255,0.92)', fontWeight: '600' },
});
