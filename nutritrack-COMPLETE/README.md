# 🥗 NutriTrack - Smart Nutrition Tracking

> A modern, responsive web application for tracking nutrition and achieving fitness goals

![License](https://img.shields.io/badge/license-MIT-green)
![Firebase](https://img.shields.io/badge/Firebase-8.10.1-orange)
![Status](https://img.shields.io/badge/status-active-success)

## ✨ Features

- 🔍 **Smart Food Search** - Access 400,000+ foods via USDA FoodData API
- 🎯 **Custom Goals** - Set personalized calorie and macro targets
- 📊 **Real-time Tracking** - Live progress bars and nutrition analytics
- 📱 **Mobile Responsive** - Works perfectly on all devices
- 🔐 **Secure Authentication** - Firebase Auth with user-specific data
- 🎨 **Modern UI** - Clean green/white theme with smooth animations
- ⚡ **Fast & Lightweight** - Pure vanilla JavaScript, no frameworks

## 🚀 Quick Start

### Prerequisites

- Modern web browser
- Firebase account (free)
- USDA Food API key (free)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/nutritrack.git
cd nutritrack
```

2. **Set up configuration**
```bash
# Copy the template
cp js/config.template.js js/config.js

# Edit config.js and add your credentials
# - Firebase config
# - USDA API key
```

3. **Set up Firebase**
- Create a Firebase project at https://console.firebase.google.com
- Enable Email/Password authentication
- Create Firestore database
- Apply rules from `FIRESTORE_RULES.md`
- Create index (see `INDEX_FIX_INSTRUCTIONS.md`)

4. **Run locally**
```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx http-server -p 8000
```

5. **Open in browser**
```
http://localhost:8000
```

## 🔑 Getting API Keys

### Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project or select existing
3. Go to Project Settings → General
4. Scroll to "Your apps" → Web app
5. Copy the configuration object
6. Paste into `js/config.js`

### USDA Food API Key

1. Visit [USDA FoodData Central](https://fdc.nal.usda.gov/api-key-signup.html)
2. Fill out the signup form
3. Check your email for the API key
4. Add to `js/config.js`

## 📁 Project Structure

```
nutritrack/
├── index.html              # Landing page
├── dashboard.html          # Main application
├── login.html              # Login page
├── signup.html             # Signup page
├── features.html           # Features showcase
├── contact.html            # Contact information
├── css/
│   ├── main.css            # Global styles
│   ├── landing.css         # Landing page styles
│   ├── dashboard.css       # Dashboard styles
│   └── auth.css            # Auth pages styles
├── js/
│   ├── config.template.js  # Configuration template
│   ├── config.js           # Your config (gitignored)
│   ├── auth.js             # Authentication logic
│   ├── meals.js            # Meal tracking
│   └── common.js           # Shared utilities
└── docs/
    ├── COMPLETE_DEPLOYMENT_GUIDE.md
    ├── FIRESTORE_RULES.md
    └── INDEX_FIX_INSTRUCTIONS.md
```

## 🛠️ Configuration

### Firestore Rules

Apply these rules in Firebase Console → Firestore → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /meals/{mealId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### Firestore Index

Create a composite index for the meals collection:
- Collection: `meals`
- Fields: `userId` (Ascending), `date` (Ascending), `createdAt` (Descending)

See `INDEX_FIX_INSTRUCTIONS.md` for detailed steps.

## 🌐 Deployment

### Firebase Hosting (Recommended)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Other Options

- **Netlify**: Drag & drop the folder
- **Vercel**: `npx vercel`
- **GitHub Pages**: Enable in repository settings

See `COMPLETE_DEPLOYMENT_GUIDE.md` for detailed instructions.

## 🎯 Usage

1. **Sign Up** - Create a new account
2. **Set Goals** - Click "Set Goals" to customize your targets
3. **Search Food** - Use the search bar to find foods
4. **Add Meals** - Click on foods to add them
5. **Track Progress** - Watch your progress bars update
6. **Delete Meals** - Remove meals with the delete button

## 🧪 Testing

Run tests locally:

```bash
# Start local server
python -m http.server 8000

# Open in browser and test:
# - Signup flow
# - Login flow
# - Search functionality
# - Add/delete meals
# - Set goals
# - Mobile responsiveness
```

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🔒 Security

- API keys are protected via `.gitignore`
- Never commit `js/config.js` to version control
- Use the provided `config.template.js` as reference
- See `SECURITY.md` for more details

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [USDA FoodData Central](https://fdc.nal.usda.gov/) for nutrition data
- [Firebase](https://firebase.google.com/) for authentication and database
- [Font Awesome](https://fontawesome.com/) for icons

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/yourusername/nutritrack](https://github.com/yourusername/nutritrack)

---

**Made with ❤️ for healthier living**
