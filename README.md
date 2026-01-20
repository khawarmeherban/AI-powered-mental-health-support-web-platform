# AI Mental Health Web Platform - Setup Guide

## 🚀 Quick Start

This is a complete AI-powered mental health support web platform built with React.js, Firebase, and emotion detection.

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account (free tier is sufficient)

### Installation

1. **Clone or navigate to the project directory**
```bash
cd "AI Mental Health Web Platform"
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup Firebase**

   a. Go to [Firebase Console](https://console.firebase.google.com/)
   
   b. Create a new project or select an existing one
   
   c. Enable the following services:
      - Authentication (Email/Password & Anonymous)
      - Firestore Database
      - Storage (optional)
   
   d. Get your Firebase config credentials from Project Settings
   
   e. Create `.env.local` file in the root directory:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

4. **Start the development server**
```bash
npm run dev
```

The application will open at http://localhost:3000

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.jsx
│   ├── ChatMessage.jsx
│   ├── LoadingSpinner.jsx
│   ├── ErrorAlert.jsx
│   └── SuccessAlert.jsx
├── pages/              # Page components
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── ChatPage.jsx
│   ├── MoodPage.jsx
│   ├── DashboardPage.jsx
│   └── ProfilePage.jsx
├── context/            # React Context providers
│   ├── AuthContext.jsx
│   ├── ChatContext.jsx
│   └── ThemeContext.jsx
├── services/           # Business logic and API calls
│   ├── firebase.js
│   ├── emotionEngine.js
│   ├── chatService.js
│   └── firestoreService.js
├── utils/              # Utility functions
│   ├── dateUtils.js
│   ├── colorUtils.js
│   └── validationUtils.js
├── App.jsx            # Main app component with routing
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## ✨ Core Features

### 1. **Authentication**
- Email/Password registration and login
- Anonymous guest login
- Secure session management with Firebase Auth
- Protected routes

### 2. **AI Chat Interface**
- Real-time chat with AI responses
- Empathetic, supportive language
- Emotion detection from user input
- Stress level calculation

### 3. **Emotion Detection Engine**
- Detects: Happy, Sad, Angry, Anxious, Neutral
- Assigns stress levels (0-100)
- Rule-based analysis with keyword matching
- Risk detection for crisis phrases

### 4. **Mood Tracking**
- Log daily mood entries
- Track stress levels
- Record activities
- Add personal notes
- 7, 14, 30, 60, 90-day views

### 5. **Analytics Dashboard**
- Mood history visualization
- Stress level trends
- Emotion distribution pie charts
- Daily mood averages
- Wellness recommendations

### 6. **Safety & Crisis Support**
- Automatic detection of high-risk phrases
- Emergency resources display
- Crisis helpline information
- Gentle, supportive guidance

### 7. **Privacy & Data Management**
- End-to-end data security
- Data export functionality
- Complete data deletion on request
- Privacy settings management
- No third-party data sharing

### 8. **User Preferences**
- Dark/Light mode toggle
- Customizable settings
- User profile management
- Account information

## 🔒 Privacy & Security

- All data is encrypted in transit and at rest
- Firebase security rules restrict data access
- Users can export their data anytime
- Users can delete all data permanently
- No cookies or tracking
- GDPR and privacy-compliant

## 🚨 Crisis Resources

If you or someone you know is in crisis:

- **National Suicide Prevention Lifeline**: 988 (US)
- **Crisis Text Line**: Text HOME to 741741
- **International Association for Suicide Prevention**: https://www.iasp.info/resources/Crisis_Centres/

## ⚠️ Important Disclaimers

**MindCare is NOT:**
- A replacement for professional mental health care
- Qualified to provide medical diagnosis
- A crisis intervention service
- Licensed therapy

**MindCare IS:**
- An emotional support companion
- A mood tracking tool
- A wellness awareness platform
- A resource for mental health awareness

Always seek professional help when needed. This platform is designed to complement, not replace, professional mental health services.

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your Firebase credentials.

## 📦 Dependencies

- **React 18.2.0** - UI framework
- **React Router 6.15.0** - Client routing
- **Firebase 10.4.0** - Backend services
- **Recharts 2.10.0** - Data visualization
- **Tailwind CSS 3.3.0** - Styling
- **Vite 4.5.0** - Build tool

## 🎨 Design System

**Colors:**
- Primary: Calm Blue (#0ea5e9)
- Secondary: Mint Green (#22c55e)
- Accent colors for different emotions
- Dark mode support

**Typography:**
- Clean, readable fonts
- Accessible font sizes
- High contrast ratios

**Layout:**
- Mobile-first responsive design
- Maximum width constraints for readability
- Generous whitespace

## 🤝 Contributing

This is a template project for AI mental health support. Feel free to extend and customize:

1. Add more sophisticated AI models
2. Integrate with professional resources
3. Add multi-language support
4. Implement video call features
5. Add peer support communities

## 📄 License

This project is provided as-is for educational and development purposes.

## 📞 Support

For issues, questions, or suggestions:
1. Check the documentation
2. Review the code comments
3. Consult Firebase docs
4. Open an issue (if using version control)

## 🙏 Acknowledgments

Built with care for mental health awareness. Remember: You are not alone. Help is available.

---

**💙 MindCare - Your mental health matters**

*If you're struggling, reach out to a professional. Crisis resources are available 24/7.*
