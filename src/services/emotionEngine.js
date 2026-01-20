// Emotion detection engine using rule-based analysis
// Detects emotions: Happy, Sad, Angry, Anxious, Neutral
// Calculates stress level 0-100

const emotionKeywords = {
  happy: [
    'happy', 'glad', 'joy', 'joyful', 'excited', 'love', 'great', 'awesome',
    'wonderful', 'amazing', 'fantastic', 'brilliant', 'excellent', 'perfect',
    'good', 'smile', 'laughing', 'cheerful', 'hopeful', 'grateful', 'blessed'
  ],
  sad: [
    'sad', 'down', 'upset', 'depressed', 'lonely', 'unhappy', 'miserable',
    'broken', 'hurt', 'heartbroken', 'blue', 'gloomy', 'despair', 'lost',
    'grieving', 'disappointed', 'mourn', 'tears', 'crying', 'pain', 'suffering'
  ],
  angry: [
    'angry', 'furious', 'rage', 'mad', 'hate', 'irritated', 'frustrated',
    'annoyed', 'bitter', 'resentful', 'upset', 'aggressive', 'hostile',
    'explosive', 'angry', 'livid', 'seething', 'enraged', 'indignant'
  ],
  anxious: [
    'anxious', 'worried', 'nervous', 'scared', 'afraid', 'panicked', 'stressed',
    'tense', 'overwhelmed', 'terrified', 'uneasy', 'restless', 'dread',
    'apprehensive', 'jittery', 'panic', 'fear', 'anxiety', 'fidgety'
  ]
};

const riskKeywords = [
  'suicide', 'self harm', 'kill myself', 'hurt myself', 'cut myself',
  'no point', 'worthless', 'burden', 'better off dead', 'end it',
  'hopeless', 'give up', 'no reason to live', 'overdose', 'ending my life',
  'jump', 'noose', 'drowning', 'poisoning', 'nobody cares', 'alone forever'
];

/**
 * Analyzes user text for emotions and stress level
 * @param {string} userText - The user's input text
 * @returns {object} - { emotion, stressLevel, riskFlags }
 */
export const detectEmotion = (userText) => {
  if (!userText || typeof userText !== 'string') {
    return {
      emotion: 'Neutral',
      stressLevel: 50,
      riskFlags: []
    };
  }

  const text = userText.toLowerCase();
  const emotionScores = {
    happy: 0,
    sad: 0,
    angry: 0,
    anxious: 0
  };

  // Count keyword matches for each emotion
  Object.keys(emotionKeywords).forEach(emotion => {
    emotionKeywords[emotion].forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      const matches = text.match(regex);
      emotionScores[emotion] += matches ? matches.length : 0;
    });
  });

  // Determine dominant emotion
  let dominantEmotion = 'Neutral';
  let maxScore = 0;

  Object.keys(emotionScores).forEach(emotion => {
    if (emotionScores[emotion] > maxScore) {
      maxScore = emotionScores[emotion];
      dominantEmotion = emotion.charAt(0).toUpperCase() + emotion.slice(1);
    }
  });

  // Calculate stress level (0-100)
  const stressLevel = calculateStressLevel(text, emotionScores, dominantEmotion);

  // Check for risk flags
  const riskFlags = detectRiskFactors(text);

  return {
    emotion: dominantEmotion,
    stressLevel,
    riskFlags,
    scores: emotionScores
  };
};

/**
 * Calculates stress level based on emotions and content
 */
const calculateStressLevel = (text, emotionScores, dominantEmotion) => {
  let stressLevel = 50; // baseline

  // Adjust based on emotion
  if (dominantEmotion === 'Anxious') stressLevel += 25;
  if (dominantEmotion === 'Angry') stressLevel += 20;
  if (dominantEmotion === 'Sad') stressLevel += 15;
  if (dominantEmotion === 'Happy') stressLevel -= 20;

  // Check for intensity markers
  const intensityMarkers = ['!!!', 'so', 'very', 'really', 'extremely', 'never', 'always'];
  intensityMarkers.forEach(marker => {
    const count = (text.match(new RegExp(marker, 'gi')) || []).length;
    stressLevel += Math.min(count * 2, 10);
  });

  // Check for negative particles
  const negativeWords = ['not', 'no', 'never', 'impossible', 'can\'t'];
  const negativeCount = negativeWords.reduce((count, word) => {
    return count + (text.match(new RegExp(`\\b${word}\\b`, 'gi')) || []).length;
  }, 0);
  stressLevel += Math.min(negativeCount * 1.5, 8);

  // Cap between 0-100
  return Math.max(0, Math.min(100, stressLevel));
};

/**
 * Detects potential risk factors in text
 */
const detectRiskFactors = (text) => {
  const risks = [];

  riskKeywords.forEach(keyword => {
    const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
    if (regex.test(text)) {
      risks.push(keyword.toUpperCase());
    }
  });

  return risks;
};

/**
 * Gets emoji representation of emotion
 */
export const getEmotionEmoji = (emotion) => {
  const emojiMap = {
    'Happy': '😊',
    'Sad': '😢',
    'Angry': '😠',
    'Anxious': '😰',
    'Neutral': '😐'
  };
  return emojiMap[emotion] || '😐';
};

/**
 * Gets color for emotion
 */
export const getEmotionColor = (emotion) => {
  const colorMap = {
    'Happy': '#22c55e',
    'Sad': '#3b82f6',
    'Angry': '#ef4444',
    'Anxious': '#f59e0b',
    'Neutral': '#6b7280'
  };
  return colorMap[emotion] || '#6b7280';
};

/**
 * Gets supportive message based on emotion
 */
export const getSupportiveMessage = (emotion, stressLevel) => {
  const messages = {
    'Happy': [
      "I'm so glad you're feeling good! Keep spreading that positive energy! 🌟",
      "Your happiness is wonderful to see! Cherish this moment! 💫",
      "This is amazing! You're doing great! Keep smiling! ✨"
    ],
    'Sad': [
      "I can feel that you're going through a tough time. It's okay to feel sad. 💙",
      "You're not alone. Many people feel this way sometimes. I'm here to listen. 💙",
      "Sadness is a natural part of life. Be gentle with yourself. 🌙"
    ],
    'Angry': [
      "I understand you're frustrated right now. Take a deep breath. It's okay to feel angry. 🌬️",
      "Your feelings are valid. Let's take a moment to understand what's bothering you.",
      "Anger can teach us something important. Let's explore what's happening. 💪"
    ],
    'Anxious': [
      "Anxiety can feel overwhelming, but you're not alone. Let's work through this together. 🤝",
      "Take a moment to breathe. You've handled difficult moments before, and you can do this. 🌱",
      "It's okay to feel anxious. Let's focus on what you can control right now. 🧘"
    ],
    'Neutral': [
      "Hi there! I'm here to listen and support you. How are you really feeling? 👋",
      "Tell me what's on your mind. I'm here to help. 💭",
      "What brings you here today? I'm ready to support you. 🤗"
    ]
  };

  const messageList = messages[emotion] || messages['Neutral'];
  return messageList[Math.floor(Math.random() * messageList.length)];
};
