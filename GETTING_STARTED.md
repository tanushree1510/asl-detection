# Getting Started with ASL Detection System

Welcome! This guide will help you get the ASL Detection System up and running in minutes.

## What You'll Need

Before starting, make sure you have:
- [ ] **Node.js 18 or higher** - [Download here](https://nodejs.org/)
- [ ] **npm** (comes with Node.js) or **yarn**
- [ ] A modern web browser (Chrome, Firefox, Safari, or Edge)
- [ ] A code editor (VS Code recommended)
- [ ] 5-10 minutes of time

## Step-by-Step Installation

### Step 1: Extract the Project

If you downloaded the archive file:
```bash
# For .tar.gz file
tar -xzf asl-detection-system.tar.gz
cd project

# Or if you have a .zip file
unzip asl-detection-system.zip
cd project
```

### Step 2: Install Dependencies

Open a terminal in the project folder and run:
```bash
npm install
```

This will install all required packages. It may take 1-2 minutes.

**What's being installed:**
- React and React DOM
- TypeScript compiler
- Vite build tool
- Tailwind CSS
- Supabase client
- Lucide React icons
- Development tools (ESLint, etc.)

### Step 3: Start the Development Server

Once installation is complete, start the app:
```bash
npm run dev
```

You should see output like:
```
VITE v5.4.8  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h to show help
```

### Step 4: Open in Browser

Open your web browser and go to:
```
http://localhost:5173
```

You should see the ASL Detection System homepage!

## First-Time Setup

### Understanding the Interface

When you first open the app, you'll see:

1. **Header Section**
   - Title: "ASL Detection System"
   - Description of what the app does
   - Your unique Session ID (last 8 characters shown)

2. **Upload Section** (Left side)
   - **Upload Image**: Click to select an ASL sign image
   - **Use Camera**: Opens camera capture interface
   - **View ASL Reference**: Shows all 29 supported signs

3. **Results Section** (Right side)
   - Appears after you make a prediction
   - Shows the detected sign and confidence
   - Displays top 5 alternative predictions

4. **Statistics Dashboard** (Bottom)
   - Appears after your first prediction
   - Shows session analytics and history

### Try Your First Detection

**Option 1: Upload an Image**
1. Click the "Upload Image" button
2. Select any image with a hand sign
3. Wait ~1 second for processing
4. View your results!

**Option 2: Use Your Camera**
1. Click "Use Camera" button
2. Grant camera permissions when prompted
3. Position your hand in the frame
4. Click "Capture" to take a photo
5. View your results!

**Option 3: View the Reference**
1. Click "View ASL Reference"
2. See all 29 supported signs (A-Z + 3 special)
3. Close the modal when done

## Understanding Your Results

After making a prediction, you'll see:

### Prediction Card
```
┌─────────────────────────────────────┐
│  [Image]  Prediction Result         │
│           Detected Sign             │
│           A                         │
│           Confidence: 94.2%         │
│                                     │
│  Top 5 Predictions                  │
│  A  ██████████████████ 94.2%       │
│  S  ████░░░░░░░░░░░░░░ 23.4%       │
│  E  ███░░░░░░░░░░░░░░░ 15.8%       │
│  T  ██░░░░░░░░░░░░░░░░ 12.1%       │
│  D  █░░░░░░░░░░░░░░░░░  8.7%       │
└─────────────────────────────────────┘
```

### Statistics Dashboard
```
┌─────────────────────────────────────┐
│  Session Statistics                 │
│                                     │
│  Total: 10  Avg: 87.5%              │
│  Top Sign: A  Last Hour: 5          │
│                                     │
│  Recent Detections                  │
│  A - 94.2% - 2:30 PM               │
│  B - 89.1% - 2:28 PM               │
│  ...                                │
└─────────────────────────────────────┘
```

## Common Questions

### Q: Do I need to create an account?
**A:** No! The app works without authentication. Your session is tracked automatically.

### Q: Where is my data stored?
**A:** All predictions are stored in your browser's localStorage. They persist across page refreshes but are local to your device.

### Q: Can I use this offline?
**A:** The app requires an internet connection for the initial load. After that, basic functionality works offline, but database features require connectivity.

### Q: How accurate are the predictions?
**A:** Currently, the app uses a simulated model for demonstration. Real accuracy depends on integrating a trained TensorFlow.js model.

### Q: Can I export my prediction history?
**A:** Not yet, but this feature is planned! For now, data is stored locally.

### Q: Does this work on mobile?
**A:** Yes! The app is fully responsive and works on phones and tablets.

### Q: How do I grant camera permissions?
**A:** When you click "Use Camera," your browser will prompt you. Click "Allow." If you denied permissions, you'll need to reset them in your browser settings.

## Next Steps

### Explore the Features
- [ ] Make 5-10 predictions to see statistics populate
- [ ] Try both upload and camera methods
- [ ] Browse the ASL reference guide
- [ ] Check the recent detections history

### Customize the App
- [ ] Edit `src/App.tsx` to change the UI
- [ ] Modify `tailwind.config.js` for styling
- [ ] Update `src/lib/aslModel.ts` for model logic

### Deploy to Production
- [ ] Read `DEPLOYMENT.md` for deployment guides
- [ ] Choose a hosting platform (Vercel recommended)
- [ ] Set up environment variables
- [ ] Deploy and share your URL!

## Troubleshooting

### Development Server Won't Start

**Problem:** Error when running `npm run dev`

**Solutions:**
1. Check Node.js version: `node --version` (should be 18+)
2. Delete `node_modules` and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```
3. Check for port conflicts (default is 5173)
4. Try running with: `npm run dev -- --port 3000`

### Camera Not Working

**Problem:** Camera doesn't open or shows error

**Solutions:**
1. Ensure you're on `localhost` (HTTPS not required in dev)
2. Check browser permissions (Settings → Privacy → Camera)
3. Close other apps using the camera
4. Try a different browser
5. Restart the browser after granting permissions

### Build Errors

**Problem:** TypeScript or build errors

**Solutions:**
1. Run type check: `npm run typecheck`
2. Check all files saved
3. Restart VS Code/editor
4. Clear build cache: `rm -rf dist`
5. Review error messages carefully

### Page Shows "Start prompting" Text

**Problem:** Old placeholder text still showing

**Solutions:**
1. Hard refresh browser: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
2. Clear browser cache
3. Check that `src/App.tsx` was updated correctly
4. Restart dev server: Stop (Ctrl+C) and run `npm run dev` again

## Available Commands

Here are all the commands you can use:

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Check code quality
npm run typecheck    # Check TypeScript types

# Installation
npm install          # Install dependencies
npm update           # Update dependencies
npm outdated         # Check for outdated packages

# Cleaning
rm -rf node_modules  # Remove dependencies
rm -rf dist          # Remove build output
rm -rf .vite         # Remove Vite cache
```

## Learning Resources

### Project Documentation
- `README.md` - Main documentation and features
- `SETUP.md` - Detailed setup and configuration
- `DEPLOYMENT.md` - How to deploy to production
- `FEATURES.md` - Complete feature documentation
- `PROJECT_OVERVIEW.md` - Architecture and structure

### External Resources
- [React Documentation](https://react.dev) - Learn React
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - Learn TypeScript
- [Vite Guide](https://vitejs.dev/guide/) - Learn Vite
- [Tailwind CSS Docs](https://tailwindcss.com/docs) - Learn Tailwind
- [Supabase Docs](https://supabase.com/docs) - Learn Supabase

## Getting Help

If you run into issues:

1. **Check the documentation** - Most common issues are covered
2. **Read error messages** - They usually tell you what's wrong
3. **Search online** - Many errors have Stack Overflow solutions
4. **Check browser console** - Open DevTools (F12) to see errors
5. **Create an issue** - If it's a bug, report it on GitHub

## What's Next?

Now that you're up and running:

### For Users
- Start detecting ASL signs!
- Track your progress in statistics
- Learn the ASL alphabet with the reference guide
- Share your results with friends

### For Developers
- Explore the codebase in `src/`
- Read `FEATURES.md` to understand all features
- Integrate a real ML model (see `SETUP.md`)
- Deploy your own version (see `DEPLOYMENT.md`)
- Contribute improvements!

### For Learners
- Study the React components
- Understand the state management
- Learn how TypeScript improves code quality
- Explore the Tailwind CSS styling
- See how Supabase integrates

## Important Notes

### About the ML Model
The current implementation uses a **simulated** prediction model. This means:
- Predictions are random (for demonstration)
- Confidence scores are simulated
- You can still use the full app functionality
- The architecture is ready for a real model

To integrate a real model:
1. Train a CNN on the ASL dataset
2. Convert to TensorFlow.js format
3. Update `src/lib/aslModel.ts`
4. See `SETUP.md` for detailed instructions

### About Data Storage
- Predictions stored in browser localStorage
- Maximum 100 predictions kept
- Supabase integration ready but inactive
- Enable cloud sync by uncommenting code in `src/App.tsx`

### About Privacy
- No personal data collected
- Session IDs are non-identifying
- Images processed locally in browser
- Nothing sent to servers (unless you enable Supabase)

## Quick Reference Card

```
┌─────────────────────────────────────────────────────┐
│  ASL DETECTION SYSTEM - QUICK REFERENCE             │
├─────────────────────────────────────────────────────┤
│  START SERVER                                       │
│  $ npm run dev                                      │
│                                                     │
│  OPEN APP                                           │
│  http://localhost:5173                              │
│                                                     │
│  MAKE PREDICTION                                    │
│  1. Click "Upload Image" or "Use Camera"           │
│  2. Select/capture an ASL sign image                │
│  3. View results with confidence scores             │
│                                                     │
│  VIEW REFERENCE                                     │
│  Click "View ASL Reference" button                  │
│                                                     │
│  CHECK STATISTICS                                   │
│  Scroll down after making predictions               │
│                                                     │
│  BUILD FOR PRODUCTION                               │
│  $ npm run build                                    │
│  $ npm run preview                                  │
│                                                     │
│  GET HELP                                           │
│  Read: README.md, SETUP.md, FEATURES.md            │
└─────────────────────────────────────────────────────┘
```

## Success Checklist

Before moving on, make sure:

- [x] Node.js 18+ installed
- [x] Project dependencies installed (`npm install`)
- [x] Dev server running (`npm run dev`)
- [x] App opens in browser (localhost:5173)
- [x] Made at least one test prediction
- [x] Camera or upload working
- [x] Statistics dashboard showing
- [x] ASL reference guide accessible

If all checked, you're ready to go! Enjoy using the ASL Detection System!

---

**Welcome to the ASL Detection System!**

We hope you enjoy using this application. Whether you're learning ASL, building on this project, or just exploring, we've designed this to be powerful yet easy to use.

Happy coding! 🚀
