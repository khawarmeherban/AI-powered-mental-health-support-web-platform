// AI Chat Response Generator
// Provides empathetic, supportive responses based on user input and detected emotions

import { detectEmotion, getSupportiveMessage } from './emotionEngine.js';

const safetyMessages = {
  high: `
    I notice you might be going through something really difficult. While I'm here to listen and provide emotional support, I want to emphasize that what you're experiencing is serious.
    
    🆘 **Please reach out to professional help:**
    • National Suicide Prevention Lifeline: 988 (call/text)
    • Crisis Text Line: Text HOME to 741741
    • International Association for Suicide Prevention: https://www.iasp.info/resources/Crisis_Centres/
    
    You deserve professional support. Trained counselors are available 24/7 and want to help.
  `,
  medium: `
    I hear that you're struggling, and I want you to know that's completely okay. While I can offer emotional support, please consider connecting with a mental health professional who can provide comprehensive care.
    
    💙 Resources available anytime:
    • BetterHelp: https://www.betterhelp.com/
    • Psychology Today Therapist Finder: https://www.psychologytoday.com/us/basics/therapy
    • SAMHSA National Helpline: 1-800-662-4357 (free, confidential, 24/7)
  `
};

const responseTemplates = {
  happy: [
    "That's wonderful! 🌟 What made you feel this way? I'd love to hear more about it.",
    "Your joy is contagious! 😊 Tell me what's bringing you this happiness.",
    "This is beautiful! What are you grateful for right now? 💫"
  ],
  sad: [
    "I'm so sorry you're feeling this way. Can you tell me what's weighing on your heart? 💙",
    "It's okay to feel sad. Sometimes we just need to let it out. I'm listening. 🌙",
    "Let's talk about what's making you feel this way. I'm here for you. 💙"
  ],
  angry: [
    "I can sense your frustration. That's completely valid. What happened? 💪",
    "It sounds like something really bothered you. Let's talk about it. I'm here to listen.",
    "Anger often tells us something important. What's at the core of how you're feeling?"
  ],
  anxious: [
    "Anxiety can feel overwhelming. Let's take a moment - what's worrying you the most? 🤝",
    "I hear you. Anxiety is tough. Can you tell me what's on your mind? We can work through this. 🌱",
    "It's okay to feel anxious. Let's identify what's triggering this feeling. 🧘"
  ],
  neutral: [
    "I'm here to listen. What would you like to talk about today? 👋",
    "Tell me what's on your mind. No judgment, just genuine support. 💭",
    "What's happening in your life right now? I'd like to understand. 🤗"
  ]
};

const encouragingResponses = [
  "You're doing great by reaching out and talking about your feelings.",
  "That takes courage to share. I appreciate your openness. 💪",
  "Thank you for trusting me with your feelings. That matters a lot.",
  "You're stronger than you think. Let's work through this together.",
  "It's really healthy that you're processing these emotions.",
  "You're taking positive steps by acknowledging how you feel."
];

const self_careResponses = [
  "Remember to take care of yourself. Have you had water today? 💧",
  "Self-care is important. Consider taking a short walk or doing something you enjoy.",
  "You deserve rest and kindness. Be gentle with yourself today. 🌿",
  "Sometimes the best thing we can do is slow down. Give yourself permission to rest.",
  "Your well-being matters. What's one thing you can do for yourself today?"
];

/**
 * Generates empathetic AI response based on user input
 * @param {string} userMessage - The user's input
 * @returns {object} - { response, emotion, stressLevel, riskDetected }
 */
export const generateAIResponse = (userMessage) => {
  if (!userMessage || userMessage.trim().length === 0) {
    return {
      response: "I'm here to listen. Could you share a bit more about what's on your mind? 💙",
      emotion: 'Neutral',
      stressLevel: 50,
      riskDetected: false
    };
  }

  // Detect emotion and stress
  const analysis = detectEmotion(userMessage);
  const { emotion, stressLevel, riskFlags } = analysis;

  // Check for risk factors
  const riskDetected = riskFlags.length > 0;

  // Generate base response
  let response = '';

  if (riskDetected && stressLevel > 70) {
    // High risk response
    response = safetyMessages.high;
  } else if (riskDetected) {
    // Medium risk response
    response = safetyMessages.medium;
  } else {
    // Generate empathetic response based on emotion
    const emotionKey = emotion.toLowerCase();
    const templates = responseTemplates[emotionKey] || responseTemplates.neutral;
    response = templates[Math.floor(Math.random() * templates.length)];

    // Add encouragement
    if (stressLevel > 60) {
      response += '\n\n' + encouragingResponses[Math.floor(Math.random() * encouragingResponses.length)];
    }

    // Add self-care suggestion
    if (Math.random() > 0.5) {
      response += '\n\n' + self_careResponses[Math.floor(Math.random() * self_careResponses.length)];
    }
  }

  return {
    response,
    emotion,
    stressLevel,
    riskDetected,
    riskFlags
  };
};

/**
 * Gets a supportive greeting message
 */
export const getGreetingMessage = () => {
  const greetings = [
    "Welcome back! I'm here to listen and support you. How are you feeling today? 💙",
    "Hi there! It's great to see you. What's on your mind? 🌟",
    "Welcome! I'm your mental health companion. Let's chat about how you're doing. 🤝",
    "I'm glad you're here. Let's have a supportive conversation. How can I help? 💫"
  ];
  return greetings[Math.floor(Math.random() * greetings.length)];
};

/**
 * Gets emergency resources
 */
export const getEmergencyResources = () => {
  return {
    suicide_prevention: {
      name: 'National Suicide Prevention Lifeline',
      number: '988',
      methods: ['Call', 'Text', 'Chat'],
      url: 'https://suicidepreventionlifeline.org/'
    },
    crisis_text: {
      name: 'Crisis Text Line',
      shortcode: 'Text HOME to 741741',
      url: 'https://www.crisistextline.org/'
    },
    international: {
      name: 'International Association for Suicide Prevention',
      url: 'https://www.iasp.info/resources/Crisis_Centres/'
    },
    samhsa: {
      name: 'SAMHSA National Helpline',
      number: '1-800-662-4357',
      description: 'Free, confidential, 24/7',
      url: 'https://www.samhsa.gov/find-help/national-helpline'
    }
  };
};
