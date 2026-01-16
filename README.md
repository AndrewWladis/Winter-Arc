# Winter Arc ❄️

A beautiful dark-themed Progressive Web App (PWA) for tracking daily calorie intake with a winter snow effect.

## Features

- ✅ Add food items with calorie counts and timestamps
- ✅ View total calories and item count for the day
- ✅ Remove individual food items
- ✅ Clear all items for the day
- ✅ Data persistence using localStorage
- ✅ Offline functionality with service worker
- ✅ Installable as a PWA
- ✅ Responsive design for mobile and desktop
- ✅ Beautiful dark theme with winter aesthetic
- ✅ Animated snow effect

## Getting Started

1. Open `index.html` in a web browser
2. For full PWA functionality, serve via a local web server:
   ```bash
   # Using Python 3
   python3 -m http.server 8000
   
   # Using Node.js (with http-server)
   npx http-server -p 8000
   ```
3. Visit `http://localhost:8000` in your browser
4. Install the PWA by clicking the install prompt in your browser

## Usage

1. Enter a food name and its calorie count
2. Click "Add Food" to add it to your daily log
3. View your total calories and item count at the top
4. Remove individual items or clear all items for the day

## PWA Features

- **Offline Support**: Works without internet connection after first load
- **Installable**: Can be installed on your device's home screen
- **App-like Experience**: Runs in standalone mode when installed

## Browser Support

Works in all modern browsers that support:
- Service Workers
- localStorage
- PWA manifest

## Notes

- Data is stored locally in your browser's localStorage
- Each day's data is tracked separately
- The app automatically detects the current date
- Food items are timestamped when added
- Beautiful dark theme optimized for low-light viewing