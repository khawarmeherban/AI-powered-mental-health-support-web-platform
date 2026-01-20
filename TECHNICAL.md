# MindCare - Technical Documentation

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + Vite)                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         Pages: Login, Chat, Mood, Dashboard         │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Context: Auth, Chat, Theme                         │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Services: Emotion, Chat, Firestore               │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│              Firebase Backend (Cloud Services)              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Authentication: Email/Password, Anonymous          │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Firestore: users, conversations, moods             │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Storage: Optional file uploads                      │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Data Models

### User Collection
```javascript
{
  uid: "user_id",
  email: "user@example.com",
  displayName: "User Name",
  createdAt: Timestamp,
  lastLogin: Timestamp,
  preferences: {
    darkMode: boolean,
    notifications: boolean,
    dataConsent: boolean
  },
  privacySettings: {
    shareAnalytics: boolean,
    allowContactResearch: boolean,
    deleteDataOnRequest: boolean
  }
}
```

### Conversations Collection
```javascript
{
  userId: "user_id",
  messages: [
    {
      id: number,
      type: "user|ai",
      text: string,
      emotion: string,
      stressLevel: number,
      riskDetected: boolean,
      timestamp: string
    }
  ],
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Moods Collection
```javascript
{
  userId: "user_id",
  emotion: "Happy|Sad|Angry|Anxious|Neutral",
  stressLevel: 0-100,
  notes: string,
  activities: [string],
  date: "YYYY-MM-DD",
  timestamp: Timestamp
}
```

## Emotion Detection Algorithm

### Keyword-Based Classification
1. Extract user text
2. Count emotion keyword matches (case-insensitive)
3. Identify dominant emotion by highest score
4. Calculate stress level based on:
   - Emotion type
   - Intensity markers (!!!, very, really, etc.)
   - Negative particles (not, never, impossible)
5. Check for risk keywords

### Emotions Detected
- **Happy**: joy, love, great, awesome, blessed, grateful
- **Sad**: sad, depressed, lonely, heartbroken, pain, suffering
- **Angry**: angry, furious, rage, hate, resentment, hostile
- **Anxious**: anxious, worried, nervous, panicked, overwhelmed
- **Neutral**: Default when no strong emotion detected

### Stress Level Calculation
- Base: 50%
- Happy: -20%
- Sad: +15%
- Angry: +20%
- Anxious: +25%
- Intensity markers: +2% each
- Negative words: +1.5% each
- Final: Clamped 0-100%

## Authentication Flow

```
┌─────────────┐
│   User      │
└──────┬──────┘
       │
       ├─ Register: Email + Password
       │          → Firebase Auth
       │          → Create Firestore User
       │          → Redirect to Chat
       │
       ├─ Login: Email + Password
       │       → Firebase Auth
       │       → Fetch User Profile
       │       → Redirect to Chat
       │
       └─ Anonymous: No credentials
                   → Firebase Anonymous Auth
                   → Temporary session
                   → Can still use full features
```

## Component Hierarchy

```
App
├── AuthProvider
│   └── ChatProvider
│       └── ThemeProvider
│           ├── LoginPage
│           ├── RegisterPage
│           ├── ChatPage
│           │   ├── Header
│           │   ├── ChatMessage[]
│           │   └── MessageInput
│           ├── MoodPage
│           │   └── Header
│           ├── DashboardPage
│           │   ├── Header
│           │   ├── StatsCards
│           │   └── Charts
│           └── ProfilePage
│               └── Header
```

## State Management

### Global State (Context)

**AuthContext:**
- user: Firebase User object
- userProfile: Firestore user document
- loading: Boolean
- error: String
- isAuthenticated: Boolean
- Methods: register, login, loginAnonymously, logout

**ChatContext:**
- messages: Array<Message>
- loading: Boolean
- error: String
- Methods: sendMessage, startNewConversation

**ThemeContext:**
- isDarkMode: Boolean
- Methods: toggleTheme

### Local State
Used sparingly for form inputs and UI state (modals, alerts)

## API Integration

### Firebase Auth
```javascript
// Sign up
createUserWithEmailAndPassword(auth, email, password)

// Sign in
signInWithEmailAndPassword(auth, email, password)

// Anonymous
signInAnonymously(auth)

// Sign out
signOut(auth)

// Listen to auth state
onAuthStateChanged(auth, callback)
```

### Firestore Operations
```javascript
// Create
addDoc(collection(db, 'moods'), moodData)

// Read
getDoc(doc(db, 'users', userId))
getDocs(query(collection(...)))

// Update
updateDoc(doc(...), updates)

// Delete
deleteDoc(doc(...))

// Query
query(collection(...), where(...), orderBy(...), limit(...))
```

## Error Handling

### Error Types
1. **Authentication Errors**
   - Email already in use
   - Invalid credentials
   - Weak password
   - Network errors

2. **Firestore Errors**
   - Permission denied
   - Document not found
   - Network errors

3. **Validation Errors**
   - Invalid email format
   - Message too long
   - Missing required fields

### Error Recovery
- User-friendly error messages
- Automatic retry for network errors
- Graceful degradation
- Suggestion for next steps

## Security Considerations

### Firebase Security Rules
```javascript
// Users can only read/write their own data
match /users/{userId} {
  allow read, write: if request.auth.uid == userId;
}

// Conversations: User-specific access
match /conversations/{document=**} {
  allow create: if request.auth != null;
  allow read, write: if resource.data.userId == request.auth.uid;
}

// Moods: User-specific access
match /moods/{document=**} {
  allow create: if request.auth != null;
  allow read: if resource.data.userId == request.auth.uid;
}
```

### Client-Side Security
- No sensitive data in localStorage (except theme)
- Auth tokens managed by Firebase
- HTTPS only in production
- Content Security Policy headers
- XSS protection via React escaping

## Performance Optimization

### Code Splitting
- Lazy loading of pages with React.lazy()
- Suspense boundaries for smooth transitions

### Data Optimization
- Limit initial mood query to 30 days
- Paginate long conversation lists
- Cache user profile in context

### UI Optimization
- Memoization where needed
- Debounced search inputs
- Virtual scrolling for long lists (future)

## Accessibility (a11y)

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast ratios (WCAG AA)
- Focus states on interactive elements
- Alt text for images/icons

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

## Testing Recommendations

### Unit Tests
```javascript
// Test emotion detection
expect(detectEmotion("I'm so happy!").emotion).toBe("Happy")

// Test validation
expect(validateEmail("test@example.com")).toBe(true)
```

### Integration Tests
```javascript
// Test authentication flow
// Test chat message save/retrieve
// Test mood tracking
```

### E2E Tests
```javascript
// Test complete user journey
// Login → Chat → Mood → Dashboard
```

## Deployment Checklist

- [ ] Set up Firebase project in production
- [ ] Configure security rules
- [ ] Set environment variables
- [ ] Build production bundle
- [ ] Set up CDN/hosting
- [ ] Configure CORS
- [ ] Set up monitoring
- [ ] Test all features
- [ ] Security audit
- [ ] Performance testing
- [ ] User acceptance testing

## Future Enhancements

1. **AI Improvements**
   - Integrate GPT API for more sophisticated responses
   - Machine learning for emotion accuracy
   - Multi-language support

2. **Features**
   - Voice input/output
   - Video chat with counselors
   - Peer support communities
   - Integration with therapists
   - Wearable device data

3. **Analytics**
   - More detailed insights
   - Pattern recognition
   - Predictive analytics
   - Research data (with consent)

4. **Mobile**
   - Native mobile app
   - Offline functionality
   - Push notifications
   - Mobile-specific UI

## Troubleshooting

### Firebase Connection Issues
- Check internet connection
- Verify Firebase credentials in .env.local
- Check Firebase console for service status
- Clear browser cache

### Auth Issues
- Ensure email is unique
- Check password meets requirements
- Try logging out and back in
- Clear localStorage

### Data Not Saving
- Check Firestore quota
- Verify security rules allow access
- Check network in browser DevTools
- Try refreshing page

## Support & Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org)
- [React Router](https://reactrouter.com)

---

**Last Updated:** January 2026
**Version:** 1.0.0
