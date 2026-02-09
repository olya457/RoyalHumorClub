export type JokeCategoryId = 'classic' | 'absurd' | 'smart' | 'daily' | 'royal';

export type JokeItem = {
  id: string;
  text: string;
};

export type JokeCategory = {
  id: JokeCategoryId;
  title: string;
  questionOption: string;
  jokes: JokeItem[];
};

const mk = (prefix: string, i: number) => `${prefix}_${String(i).padStart(2, '0')}`;

export const JOKE_CATEGORIES: JokeCategory[] = [
  {
    id: 'classic',
    title: 'Classic Jokes',
    questionOption: 'A clever classic joke',
    jokes: [
      { id: mk('classic', 1), text: "I asked my dog what’s two minus two.\nHe said nothing.\nStill the smartest answer I’ve heard all day." },
      { id: mk('classic', 2), text: "Why don’t scientists trust atoms?\nBecause no matter how much research you do,\nthey still make up absolutely everything." },
      { id: mk('classic', 3), text: "I told my computer I needed a break.\nNow it keeps freezing just to remind me how life feels." },
      { id: mk('classic', 4), text: "I started reading a book about anti-gravity.\nAt first it was confusing,\nbut now I literally can’t put it down." },
      { id: mk('classic', 5), text: "Why don’t eggs tell jokes?\nBecause if they did,\nthey’d crack under the pressure." },
      { id: mk('classic', 6), text: "I tried to catch fog yesterday.\nI ran, I jumped, I believed in myself…\nMist." },
      { id: mk('classic', 7), text: "Why don’t skeletons fight each other?\nThey have no muscles, no strength,\nand absolutely no guts." },
      { id: mk('classic', 8), text: "I asked my phone for relationship advice.\nIt told me to “turn myself off and on again.”" },
      { id: mk('classic', 9), text: "Why did the math book look depressed?\nBecause every time it opened up,\nthere were more problems inside." },
      { id: mk('classic', 10), text: "I used to play piano by ear.\nThen people told me it looks better\nwhen you use your hands." },
      { id: mk('classic', 11), text: "Parallel lines have so much in common.\nIt’s really sad when you think about it…\nthey’ll never meet." },
      { id: mk('classic', 12), text: "Why did the bicycle fall over by itself?\nBecause life got hard,\nand it was just too tired." },
      { id: mk('classic', 13), text: "I tried being normal once.\nWorst two minutes of my entire life." },
      { id: mk('classic', 14), text: "I told my boss three companies were after me.\nTurns out they were the electric, gas,\nand internet companies." },
      { id: mk('classic', 15), text: "I wanted to lose weight.\nThen I saw food.\nAnd we remembered why we’re friends." },
    ],
  },

  {
    id: 'absurd',
    title: 'Silly & Absurd',
    questionOption: 'Something totally ridiculous',
    jokes: [
      { id: mk('absurd', 1), text: "My brain is like a browser with 27 tabs open.\nNone of them are related,\nand one is playing music I can’t find." },
      { id: mk('absurd', 2), text: "I put my phone on airplane mode.\nStill waiting for the flight attendants and snacks." },
      { id: mk('absurd', 3), text: "I started talking to myself.\nTurns out I’m funny, intelligent,\nand a great listener." },
      { id: mk('absurd', 4), text: "I planned to be productive today.\nThen I sat down\nand that plan felt aggressive." },
      { id: mk('absurd', 5), text: "I didn’t trip.\nThe floor attacked me,\nand I defended myself poorly." },
      { id: mk('absurd', 6), text: "I googled my symptoms.\nAccording to the internet,\nI’ve been dead since 2012." },
      { id: mk('absurd', 7), text: "I’m not lazy.\nI’m just very committed\nto doing nothing efficiently." },
      { id: mk('absurd', 8), text: "I wake up tired.\nGo to bed tired.\nThis is my routine now." },
      { id: mk('absurd', 9), text: "I opened the fridge, closed it,\nthen opened it again just in case\nsomething new appeared." },
      { id: mk('absurd', 10), text: "I tried exercising.\nMy body asked why we were running\nfrom something that doesn’t exist." },
      { id: mk('absurd', 11), text: "I’m on a seafood diet.\nI see food,\nI eat food,\nthen regret nothing." },
      { id: mk('absurd', 12), text: "I put my life together once.\nDidn’t like how it looked,\ntook it apart again." },
      { id: mk('absurd', 13), text: "I don’t have bad luck.\nI have premium unexpected experiences." },
      { id: mk('absurd', 14), text: "My wallet and I are no longer speaking.\nIt says I’m irresponsible.\nI say it’s dramatic." },
      { id: mk('absurd', 15), text: "Reality called.\nI let it go to voicemail." },
    ],
  },

  {
    id: 'smart',
    title: 'Smart Humor',
    questionOption: 'A smart, witty observation',
    jokes: [
      { id: mk('smart', 1), text: "Knowledge is power.\nPower corrupts.\nSo technically, studying less\nis self-care." },
      { id: mk('smart', 2), text: "I don’t overthink.\nI just think very deeply\nabout things that don’t matter." },
      { id: mk('smart', 3), text: "I enjoy long walks.\nEspecially the ones\nthat end at the fridge." },
      { id: mk('smart', 4), text: "I have a degree in common sense.\nSadly, it’s not very common." },
      { id: mk('smart', 5), text: "I tried to be realistic.\nTurns out optimism was doing most of the work." },
      { id: mk('smart', 6), text: "I plan everything in advance.\nThen panic when the plan actually happens." },
      { id: mk('smart', 7), text: "I don’t need motivation.\nI need a deadline\nand mild fear." },
      { id: mk('smart', 8), text: "Intelligence is knowing the answer.\nWisdom is knowing not to say it online." },
      { id: mk('smart', 9), text: "I multitask professionally:\nI procrastinate\nwhile stressing about procrastinating." },
      { id: mk('smart', 10), text: "I tried to focus.\nMy brain suggested literally anything else." },
      { id: mk('smart', 11), text: "I speak fluent sarcasm.\nUnfortunately, not everyone is fluent in listening." },
      { id: mk('smart', 12), text: "I don’t make mistakes.\nI create learning opportunities\nfor future me." },
      { id: mk('smart', 13), text: "My thoughts need a password\nand maybe parental control." },
      { id: mk('smart', 14), text: "I wanted to argue logically.\nThen emotions joined the chat." },
      { id: mk('smart', 15), text: "Overthinking burns calories, right?\nAsking for my mental health." },
    ],
  },

  {
    id: 'daily',
    title: 'Daily Life Jokes',
    questionOption: 'Real-life situations',
    jokes: [
      { id: mk('daily', 1), text: "Mondays shouldn’t exist.\nThey feel like a reminder\nthat happiness is temporary." },
      { id: mk('daily', 2), text: "My alarm clock and I have beef.\nIt wakes me up.\nI hit it.\nWe repeat." },
      { id: mk('daily', 3), text: "I blinked once\nand the weekend was gone." },
      { id: mk('daily', 4), text: "Adulting is just Googling things\nand hoping no one notices." },
      { id: mk('daily', 5), text: "I came. I saw.\nI forgot why I came." },
      { id: mk('daily', 6), text: "I clean my room once a month\nso I can feel superior\nfor five minutes." },
      { id: mk('daily', 7), text: "My to-do list is just a list\nof things I’ll feel guilty about later." },
      { id: mk('daily', 8), text: "I thought today was Friday.\nThat was emotionally devastating." },
      { id: mk('daily', 9), text: "I don’t rise and shine.\nI wake up and negotiate." },
      { id: mk('daily', 10), text: "I have plans tonight.\nThey include pajamas\nand cancelling other plans." },
      { id: mk('daily', 11), text: "My phone battery lasts longer\nthan my motivation." },
      { id: mk('daily', 12), text: "I started saving money.\nThen food showed up\nwith great arguments." },
      { id: mk('daily', 13), text: "I need eight hours of sleep\nand four naps to function." },
      { id: mk('daily', 14), text: "I love mornings.\nSaid no one without coffee." },
      { id: mk('daily', 15), text: "I tried being responsible.\nIt was exhausting." },
    ],
  },

  {
    id: 'royal',
    title: 'Royal / Character Style',
    questionOption: 'Confident, royal-style humor',
    jokes: [
      { id: mk('royal', 1), text: "Welcome to my kingdom.\nHere, bad jokes are banished immediately." },
      { id: mk('royal', 2), text: "I don’t laugh at weak humor.\nI politely judge it\nfrom my golden throne." },
      { id: mk('royal', 3), text: "A good joke is worth more\nthan a bag of gold." },
      { id: mk('royal', 4), text: "Silence in my court\nis considered a crime." },
      { id: mk('royal', 5), text: "I officially knight this joke\nwith five royal stars." },
      { id: mk('royal', 6), text: "Laughter is not optional.\nIt is the law." },
      { id: mk('royal', 7), text: "A bad mood?\nOff with its head!" },
      { id: mk('royal', 8), text: "Even kings need jokes.\nEspecially on bad days." },
      { id: mk('royal', 9), text: "Only jokes worthy of royalty\nenter these halls." },
      { id: mk('royal', 10), text: "Humor is my crown jewel." },
      { id: mk('royal', 11), text: "A day without laughter\nis treason." },
      { id: mk('royal', 12), text: "Bow before premium comedy." },
      { id: mk('royal', 13), text: "My kingdom runs on smiles\nand bad decisions." },
      { id: mk('royal', 14), text: "You may keep this joke.\nIt has royal approval." },
      { id: mk('royal', 15), text: "Welcome, my friend.\nLet the laughing begin." },
    ],
  },
];
