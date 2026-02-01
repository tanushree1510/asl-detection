# ASL Detection System

An advanced American Sign Language (ASL) detection web application built with React, TypeScript, Vite, and Supabase. This system can detect all 29 ASL signs including A-Z letters and special commands (SPACE, DELETE, NOTHING).

## Features

- **Real-time Detection**: Upload images or use your camera to detect ASL signs
- **29 Sign Recognition**: Detects all A-Z letters plus SPACE, DELETE, and NOTHING
- **Confidence Scores**: Shows prediction confidence with top-5 predictions
- **Session Tracking**: Automatic session management with unique IDs
- **Statistics Dashboard**: Real-time analytics of predictions
- **Prediction History**: Tracks and displays recent detections
- **ASL Reference Guide**: Built-in reference for all 29 signs
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Local Storage**: Predictions stored locally for persistence

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **Image Processing**: HTML5 Canvas API
- **Camera Access**: WebRTC Media API

## Project Structure

```
src/
├── components/
│   ├── Camera.tsx              # Camera capture component
│   ├── PredictionCard.tsx      # Display prediction results
│   ├── Statistics.tsx          # Session statistics dashboard
│   └── ASLReference.tsx        # ASL alphabet reference guide
├── lib/
│   ├── supabase.ts            # Supabase client configuration
│   ├── aslModel.ts            # ML prediction logic
│   └── sessionManager.ts      # Session ID management
├── App.tsx                     # Main application component
└── main.tsx                    # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Modern web browser with camera access

### Installation

1. Clone the repository or extract the project files

2. Install dependencies:
```bash
npm install
```

3. Environment variables are pre-configured in `.env`:
   - `VITE_SUPABASE_URL`: Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Supabase anonymous key

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Usage

### Upload Image
1. Click "Upload Image" button
2. Select an ASL sign image from your device
3. View the prediction results with confidence scores

### Use Camera
1. Click "Use Camera" button
2. Grant camera permissions when prompted
3. Position your hand to show an ASL sign
4. Click "Capture" to take a photo
5. View the prediction results

### View ASL Reference
- Click "View ASL Reference" to see all 29 supported signs
- Reference shows A-Z letters and special commands

### Session Statistics
- Automatic tracking of all predictions
- View total predictions, average confidence, most detected sign
- See recent detections with timestamps
- Statistics persist across page refreshes

## Database Schema

The application uses Supabase with the following schema:

### `predictions` table
- `id` (uuid): Unique prediction identifier
- `session_id` (text): Browser session identifier
- `predicted_class` (text): Detected ASL sign
- `confidence` (numeric): Prediction confidence (0-1)
- `image_data` (text): Optional base64 image data
- `created_at` (timestamptz): Prediction timestamp

### `user_sessions` table
- `id` (uuid): Unique session record identifier
- `session_id` (text): Browser session identifier
- `first_seen` (timestamptz): First activity timestamp
- `last_seen` (timestamptz): Most recent activity timestamp
- `prediction_count` (integer): Total predictions made

## Model Information

The current implementation uses a simulated prediction model for demonstration purposes. In a production environment, you would:

1. Train a CNN model using the ASL dataset with TensorFlow/PyTorch
2. Convert the model to TensorFlow.js or ONNX format
3. Load the model in the browser for client-side inference
4. Or deploy the model as a serverless function for server-side inference

### ASL Classes
The system recognizes 29 classes:
- **Letters**: A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z
- **Special**: SPACE, DELETE, NOTHING

## Security Features

- Row Level Security (RLS) enabled on all tables
- Public read/write access for anonymous users
- Session-based tracking without authentication requirements
- No sensitive data storage

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Camera access requires HTTPS in production (development localhost works with HTTP).

## Performance

- Fast image preprocessing with Canvas API
- Local storage for instant access to prediction history
- Optimized bundle size with Vite
- Responsive design for all screen sizes

## Future Enhancements

- [ ] Real ML model integration with TensorFlow.js
- [ ] Real-time video prediction (frame-by-frame)
- [ ] Multi-hand detection and tracking
- [ ] Export prediction history as CSV/JSON
- [ ] Dark mode support
- [ ] Multi-language interface
- [ ] Model training pipeline documentation
- [ ] Cloud backup of predictions to Supabase
- [ ] User accounts and authentication
- [ ] Social sharing of predictions

## License

This project is for educational and demonstration purposes.

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## Support

For questions or issues, please open an issue in the repository.
