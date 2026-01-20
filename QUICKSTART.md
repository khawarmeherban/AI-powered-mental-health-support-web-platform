# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Clone/Extract Project
```bash
cd "AI Mental Health Web Platform"
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Setup Firebase

#### Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create Project"
3. Enter project name: "MindCare"
4. Click "Create"

#### Enable Services
1. **Authentication**
   - Go to Authentication > Sign-in method
   - Enable: Email/Password
   - Enable: Anonymous

2. **Firestore Database**
   - Click "Create Database"
   - Start in test mode
   - Choose region (closest to you)

3. **Storage** (Optional)
   - Click "Get Started"
   - Accept defaults

#### Get Credentials
1. Click Settings icon (⚙️) > Project Settings
2. Under "General" tab, copy Firebase config
3. Create `.env.local` file:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Step 4: Run Development Server
```bash
npm run dev
```

The app opens at http://localhost:3000 ✨

### Step 5: Test the App

**Try These Steps:**

1. **Create Account**
   - Click "Create one" on login page
   - Fill in email, password, name
   - Click "Create Account"

2. **Chat with AI**
   - Type a message: "I'm feeling happy today!"
   - See AI response with emotion detection
   - Notice stress level and emotion emoji

3. **Track Mood**
   - Click "📊 Mood" in header
   - Select emotion: Happy, Sad, etc.
   - Set stress level with slider
   - Add activities (Exercise, Music, etc.)
   - Click "Save Mood Entry"

4. **View Dashboard**
   - Click "📈 Dashboard" in header
   - See mood charts and trends
   - View emotion distribution
   - Read wellness tips

5. **Manage Profile**
   - Click "⚙️ Profile" in header
   - View account info
   - Toggle dark mode
   - Export or delete data

## 📁 File Structure

```
src/
├── pages/           # Full page components
├── components/      # Reusable components
├── services/        # Business logic (emotion, chat, database)
├── context/         # Global state (Auth, Chat, Theme)
├── utils/           # Helper functions
└── App.jsx          # Main app
```

## 🎯 Core Features to Try

### 1. Emotion Detection
Try these messages and see detected emotions:
- "I'm so happy and grateful!" → Happy
- "I feel sad and lonely" → Sad
- "I'm worried about everything" → Anxious
- "I'm angry at this situation" → Angry

### 2. Stress Level
- Message with "!!!" or "very": Higher stress
- Happy messages: Lower stress
- Anxious content: Higher stress

### 3. Risk Detection
Try: "I'm feeling hopeless"
→ See emergency resources displayed

### 4. Analytics
- Add 3+ mood entries
- Go to Dashboard
- See charts, trends, statistics

## 🔧 Development Tips

### Edit Emotions
File: `src/services/emotionEngine.js`
- Add/modify emotion keywords
- Adjust stress level formula
- Add new emotions

### Change AI Responses
File: `src/services/chatService.js`
- Modify response templates
- Add supportive messages
- Customize crisis resources

### Update UI/Colors
File: `tailwind.config.js`
- Change calm blue color
- Change mint green color
- Customize fonts

### Add New Pages
1. Create file: `src/pages/NewPage.jsx`
2. Add route in: `src/App.jsx`
3. Add navigation in: `src/components/Header.jsx`

## 📱 Mobile Testing

Test on mobile devices:
```bash
# Get your machine IP
ipconfig getifaddr en0  # Mac
ipconfig             # Windows

# Access from mobile
http://YOUR_IP:3000
```

## 🐛 Troubleshooting

### "Cannot find module"
```bash
npm install
```

### Firebase connection error
- Check `.env.local` exists
- Verify Firebase credentials
- Check internet connection
- Restart dev server

### Emotion not detecting
- Check keywords in `emotionEngine.js`
- Try exact keywords
- Check console for logs

### Data not saving
- Check Firestore in Firebase Console
- Verify security rules
- Check user is authenticated
- Look at browser console errors

## 📊 Database

### View Your Data in Firestore

1. **Users Collection**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project
   - Click Firestore Database
   - Expand "users" collection
   - See your profile

2. **Conversations Collection**
   - Expand "conversations"
   - See all chats with messages

3. **Moods Collection**
   - Expand "moods"
   - See mood entries with timestamps

## 🎨 Customization Ideas

### 1. Change App Name
```javascript
// src/App.jsx, src/components/Header.jsx, index.html
"MindCare" → "Your App Name"
```

### 2. Change Colors
```javascript
// tailwind.config.js
calm-500: '#0ea5e9' → Your color
```

### 3. Add Company Logo
```javascript
// src/components/Header.jsx
<div className="text-2xl">💙</div> → <img src="logo.png" />
```

### 4. Modify Emotions
```javascript
// src/services/emotionEngine.js
emotions: ['Happy', 'Sad', 'Angry', 'Anxious', 'Neutral']
→ Add your own emotions
```

## 🚀 Next Steps

### Before Going Live
- [ ] Read SECURITY_ETHICS.md
- [ ] Review TECHNICAL.md
- [ ] Follow DEPLOYMENT.md
- [ ] Test all features thoroughly
- [ ] Set up crisis resources
- [ ] Get legal review

### Deployment
```bash
npm run build
npm run preview
# Then deploy to Firebase, Vercel, or Netlify
```

### Improvements
- [ ] Add real AI API (OpenAI, etc.)
- [ ] Add voice input
- [ ] Add video features
- [ ] Add notifications
- [ ] Add multi-language

## 💡 Pro Tips

1. **Use Dark Mode**
   - Click 🌙 in header
   - Better for eyes at night

2. **Export Your Data**
   - Profile → Export Data
   - Get JSON of all info

3. **Test Anonymous Login**
   - No email needed
   - Try guest features
   - Can't save data between sessions

4. **Check Browser Console**
   - F12 or Right-click → Inspect
   - See logs and errors
   - Help debug issues

5. **Monitor Performance**
   - DevTools → Network tab
   - See API calls
   - Check response times

## 🆘 Need Help?

### Resources
- Check README.md for full docs
- Review TECHNICAL.md for architecture
- Check DEPLOYMENT.md for hosting
- Read SECURITY_ETHICS.md for guidelines

### Common Issues
1. **Firebase not connecting**: Check .env.local
2. **Emotion not detecting**: Review emotionEngine.js
3. **Data not saving**: Check Firestore rules and auth
4. **Mobile not working**: Test on simulator or device

## 🎉 You're Ready!

Your AI Mental Health Platform is ready to use!

**Remember:**
- 💙 Mental health matters
- 🆘 This is not professional therapy
- 📞 Crisis resources: Call 988
- 🔒 Privacy is paramount

**Start supporting mental wellness today!**

---

**Questions?** Check the documentation files or review the code comments.

**Happy coding! 🚀**
