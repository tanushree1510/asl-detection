# Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to `http://localhost:5173`

## Detailed Setup

### Database Setup

The project is pre-configured with Supabase. The database tables will need to be created using the SQL migration file.

#### Option 1: Using Supabase Dashboard
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Execute the migration from `supabase/migrations/` directory

#### Option 2: Manual Table Creation
Run the following SQL in your Supabase SQL Editor:

```sql
-- Create predictions table
CREATE TABLE IF NOT EXISTS predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  predicted_class text NOT NULL,
  confidence numeric NOT NULL,
  image_data text,
  created_at timestamptz DEFAULT now()
);

-- Create user_sessions table
CREATE TABLE IF NOT EXISTS user_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text UNIQUE NOT NULL,
  first_seen timestamptz DEFAULT now(),
  last_seen timestamptz DEFAULT now(),
  prediction_count integer DEFAULT 0
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_predictions_session_id ON predictions(session_id);
CREATE INDEX IF NOT EXISTS idx_predictions_created_at ON predictions(created_at);
CREATE INDEX IF NOT EXISTS idx_predictions_class ON predictions(predicted_class);
CREATE INDEX IF NOT EXISTS idx_sessions_session_id ON user_sessions(session_id);

-- Enable RLS
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;

-- Create policies for public access
CREATE POLICY "Allow public read access to predictions"
  ON predictions FOR SELECT TO anon USING (true);

CREATE POLICY "Allow public insert to predictions"
  ON predictions FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Allow public read access to sessions"
  ON user_sessions FOR SELECT TO anon USING (true);

CREATE POLICY "Allow public insert to sessions"
  ON user_sessions FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Allow public update to sessions"
  ON user_sessions FOR UPDATE TO anon USING (true) WITH CHECK (true);
```

### Environment Variables

The `.env` file is already configured with:
```env
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

These are automatically loaded by Vite and accessed via `import.meta.env`.

### Camera Permissions

For camera functionality:
- **Development**: Works on `localhost` without HTTPS
- **Production**: Requires HTTPS for getUserMedia API
- Grant camera permissions when prompted by the browser

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

### Project Structure

```
project/
├── src/
│   ├── components/       # React components
│   ├── lib/             # Utility functions and services
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── .env                 # Environment variables
├── package.json         # Dependencies
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── tsconfig.json        # TypeScript configuration
```

## Building for Production

### 1. Create Production Build
```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### 2. Test Production Build Locally
```bash
npm run preview
```

### 3. Deploy

Deploy the `dist/` folder to any static hosting service:
- **Vercel**: Connect your repo and deploy
- **Netlify**: Drag and drop `dist/` folder
- **GitHub Pages**: Push `dist/` to gh-pages branch
- **AWS S3**: Upload `dist/` contents to S3 bucket
- **Cloudflare Pages**: Connect repo and deploy

### Environment Variables in Production

Ensure these environment variables are set in your hosting platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Troubleshooting

### Camera Not Working
- Ensure you're on HTTPS (production) or localhost (development)
- Check browser permissions for camera access
- Try a different browser
- Restart the browser if permissions were recently granted

### Database Connection Issues
- Verify `.env` file has correct Supabase credentials
- Check Supabase dashboard for project status
- Ensure database tables are created
- Verify RLS policies are configured

### Build Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear build cache: `rm -rf dist`
- Update dependencies: `npm update`
- Check Node.js version (18+ required)

### Type Errors
- Run type checking: `npm run typecheck`
- Ensure all dependencies are installed
- Check TypeScript configuration in `tsconfig.json`

## Testing

### Manual Testing Checklist
- [ ] Upload image functionality works
- [ ] Camera capture works and permissions are requested
- [ ] Predictions display with correct confidence scores
- [ ] Session ID is generated and persists
- [ ] Statistics update after each prediction
- [ ] Prediction history is maintained
- [ ] ASL reference modal opens and displays all signs
- [ ] Responsive design works on mobile/tablet
- [ ] Local storage persists across page refreshes

### Browser Testing
Test on:
- [ ] Chrome/Edge (desktop & mobile)
- [ ] Firefox (desktop & mobile)
- [ ] Safari (desktop & mobile)

## Model Integration Guide

To integrate a real ML model:

### 1. Train Your Model
```python
# Use TensorFlow/PyTorch to train on ASL dataset
# Export model in TensorFlow.js format
```

### 2. Convert Model
```bash
tensorflowjs_converter --input_format=keras \
  model.h5 \
  ./public/model/
```

### 3. Update `aslModel.ts`
```typescript
import * as tf from '@tensorflow/tfjs';

let model: tf.LayersModel;

export async function loadModel() {
  model = await tf.loadLayersModel('/model/model.json');
}

export async function predictASLSign(imageData: string): Promise<PredictionResult> {
  const img = await preprocessImageForModel(imageData);
  const predictions = await model.predict(img);
  // Process predictions and return results
}
```

### 4. Install TensorFlow.js
```bash
npm install @tensorflow/tfjs
```

## Performance Optimization

### Bundle Size
- Lazy load components with `React.lazy()`
- Use dynamic imports for heavy libraries
- Optimize images before uploading

### Runtime Performance
- Implement image caching
- Debounce prediction requests
- Use Web Workers for heavy processing

## Security Considerations

- Never commit API keys to version control
- Use environment variables for all secrets
- Implement rate limiting for predictions
- Sanitize user inputs
- Keep dependencies updated

## Support

For issues or questions:
1. Check this documentation
2. Review the README.md
3. Check browser console for errors
4. Open an issue on GitHub

## Next Steps

1. Set up the database tables
2. Test the application locally
3. Integrate a real ML model (optional)
4. Deploy to production
5. Monitor performance and errors
