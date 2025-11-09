# Sudoku Game - React Native Expo

A cross-platform Sudoku game application built with React Native and Expo. Play Sudoku on iOS, Android, and Web with an intuitive interface and powerful features.

## 🎮 Features

- **Cross-Platform**: Runs on iOS, Android, and Web from a single codebase
- **Interactive Grid**: Easy-to-use 9x9 Sudoku grid with touch/click input
- **Puzzle Generation**: Generate new puzzles with customizable difficulty levels (easy, medium, hard)
- **Validation**: Real-time conflict detection and puzzle validation
- **Auto-Solver**: Solve any valid Sudoku puzzle instantly
- **Modern UI**: Clean, responsive design with React Native and Expo Router

## 📱 Screenshots

### Home Screen
![Home Screen](docs/screenshot-home.png)

### Game Screen
![Game Screen](docs/screenshot-game.png)

## 🛠️ Tech Stack

- **Framework**: React Native 0.81.5
- **Runtime**: Expo ~54.0
- **Navigation**: Expo Router 6.0
- **Language**: TypeScript 5.9
- **State Management**: React Hooks
- **UI Components**: React Native Core Components
- **Web Support**: React Native Web 0.19

## 📋 Prerequisites

- Node.js 20.19.4 or higher
- npm or yarn
- Expo CLI
- iOS Simulator (Mac only) or Android Emulator (optional)

## 🚀 Getting Started

### Installation

1. Clone the repository:
```bash
git clone https://github.com/wingman007/sudoku-expo.git
cd sudoku-expo
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
```

3. Configure the backend API URL (optional):
   - Edit `app/constants.ts` to set your backend API URL
   - Default: `http://localhost:8080` (web), `http://10.0.2.2:8080` (Android emulator)

### Running the App

#### Web
```bash
npm run web
# or
npx expo start --web
```

#### iOS
```bash
npm run ios
# or
npx expo start --ios
```

#### Android
```bash
npm run android
# or
npx expo start --android
```

#### Development Mode
```bash
npm start
# or
npx expo start
```

Then scan the QR code with:
- **iOS**: Camera app
- **Android**: Expo Go app

## 🏗️ Project Structure

```
sudoku-expo/
├── app/                    # Application screens and routes
│   ├── _layout.tsx        # Root layout with navigation
│   ├── index.tsx          # Home screen
│   ├── play.tsx           # Game screen
│   └── constants.ts       # App configuration
├── components/            # Reusable React components
│   └── SudokuGrid.tsx    # Interactive Sudoku grid component
├── lib/                   # Utility functions and API client
│   └── api.ts            # Backend API integration
├── assets/               # Images and static resources
├── app.json             # Expo configuration
├── babel.config.js      # Babel configuration
├── package.json         # Dependencies and scripts
└── tsconfig.json        # TypeScript configuration
```

## 🔧 Configuration

### Environment Variables

You can set the backend API URL via environment variable:

```bash
export API_BASE=http://your-backend-url.com
npx expo start
```

Or modify `app/constants.ts` directly.

## 🌐 Backend API

This app requires a backend API for full functionality. The expected endpoints are:

- `GET /api/health` - Health check
- `GET /api/sudoku/generate?difficulty={level}` - Generate puzzle
- `POST /api/sudoku/validate` - Validate puzzle
- `POST /api/sudoku/solve` - Solve puzzle

Backend repository: [sudoku-api](https://github.com/wingman007/sudoku-api)

## 📦 Dependencies

### Core Dependencies
- `expo` - Universal platform framework
- `react` & `react-native` - Core framework
- `expo-router` - File-based routing
- `react-native-web` - Web platform support
- `typescript` - Type safety

### Additional Libraries
- `expo-constants` - App configuration
- `expo-linking` - Deep linking support
- `react-native-safe-area-context` - Safe area handling
- `react-native-screens` - Native navigation

## 🧪 Testing

The app can be tested on:
- Web browsers (Chrome, Firefox, Safari)
- iOS Simulator (Mac required)
- Android Emulator
- Physical devices via Expo Go

## 📱 Building for Production

### Web
```bash
npx expo export --platform web
```

### Android APK
```bash
eas build --platform android
```

### iOS IPA
```bash
eas build --platform ios
```

*Note: Building native apps requires [EAS Build](https://docs.expo.dev/build/introduction/) setup*

## 🐛 Known Issues

- Node.js 20.19.4+ is recommended for best compatibility
- Use `--legacy-peer-deps` flag when installing dependencies
- Backend API must be running for full functionality

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

wingman007 - [@wingman007](https://github.com/wingman007)

## 🙏 Acknowledgments

- React Native and Expo teams for the amazing framework
- Spring Boot Sudoku API backend
- Community contributors

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: your.email@example.com

---

**Built with ❤️ using React Native and Expo**

