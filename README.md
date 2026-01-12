# Nutrisense - AI-Powered Nutrition Analysis App

Nutrisense is a mobile-first web application that uses Google's Gemini AI to analyze food photos and provide detailed nutritional information. Users can take photos of their meals, get instant AI-powered nutrition analysis, track their daily nutrition goals, and chat with an AI nutrition assistant.

## Features

### 🍔 Food Photo Analysis
- **AI-Powered Recognition**: Upload or take photos of food for instant analysis
- **Detailed Nutrition Data**: Get calories, protein, carbs, fat, and portion sizes
- **Confidence Scoring**: See how accurate the AI analysis is
- **Multiple Food Items**: Analyze complex meals with multiple ingredients

### 📊 Nutrition Tracking
- **Daily Progress**: Track calories, protein, carbs, and fat intake
- **Goal Setting**: Set personalized daily nutrition targets
- **Progress Visualization**: See your progress with beautiful charts and cards
- **Meal History**: View all previously analyzed meals

### 🤖 AI Nutrition Assistant
- **Chat Interface**: Ask questions about nutrition and meal planning
- **Personalized Advice**: Get recommendations based on your eating patterns
- **Quick Questions**: Pre-built questions for common nutrition queries
- **Context-Aware**: AI considers your recent meals when providing advice

### 📱 Mobile-First Design
- **Responsive Layout**: Optimized for mobile devices
- **Touch-Friendly**: Large buttons and easy navigation
- **Camera Integration**: Direct photo capture from device camera
- **Offline Capable**: Works without internet for basic features

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Radix UI** for accessible components
- **TanStack Query** for data fetching and caching
- **Wouter** for lightweight routing

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **Multer** for file uploads
- **In-memory storage** with PostgreSQL schema (ready for database)
- **Drizzle ORM** for database operations

### AI & APIs
- **Google Gemini AI** for food recognition and chat
- **Gemini Vision** for image analysis
- **Nutritionix API** (optional) for additional nutrition data

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nutrisense
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   # Optional: Add Nutritionix API credentials
   NUTRITIONIX_APP_ID=your_nutritionix_app_id
   NUTRITIONIX_API_KEY=your_nutritionix_api_key
   ```

4. **Get your Gemini API key**
   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Sign in with your Google account
   - Create a new API key
   - Copy the key to your `.env` file

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open the app**
   Navigate to `http://localhost:5000` in your browser

## Usage

### Taking Food Photos
1. Click the "Take Photo" button on the home screen
2. Select an image from your gallery or take a new photo
3. Wait for the AI analysis to complete
4. Review the nutritional breakdown and identified foods

### Tracking Progress
- View your daily nutrition progress on the home screen
- Check detailed meal history in the History tab
- Set custom nutrition goals based on your needs

### Chatting with AI
1. Navigate to the Chat tab
2. Ask questions about nutrition, meal planning, or health
3. Use quick questions for common queries
4. Get personalized advice based on your eating patterns

## Building for Production

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

The app will be available at `http://localhost:5000`

## Project Structure

```
nutrisense/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Route components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions
│   │   └── index.css      # Global styles
│   └── index.html         # HTML template
├── server/                # Backend Express application
│   ├── services/          # External API integrations
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Data storage layer
│   └── index.ts           # Server entry point
├── shared/                # Shared TypeScript types
│   └── schema.ts          # Database schema and types
└── uploads/               # Temporary file storage
```

## API Endpoints

### Meals
- `POST /api/meals/analyze` - Analyze food image
- `GET /api/meals` - Get user meals
- `GET /api/meals/:id` - Get specific meal details

### Nutrition
- `GET /api/nutrition/daily` - Get daily nutrition summary
- `PUT /api/nutrition/goals` - Update nutrition goals

### Chat
- `POST /api/chat` - Send message to AI assistant
- `GET /api/chat` - Get chat history

### Food Search
- `GET /api/foods/search` - Search food items
- `POST /api/nutrition/text` - Get nutrition from text query

## Database Schema

The app uses an in-memory storage system that implements a full PostgreSQL schema:

- **meals** - Stores analyzed meals with nutrition data
- **food_items** - Individual food items within meals
- **chat_messages** - AI chat conversation history
- **nutrition_goals** - User's daily nutrition targets

## Deployment

### Replit (Recommended)
1. Import the project to Replit
2. Add your `GEMINI_API_KEY` to Replit Secrets
3. Click "Run" to start the application

### Other Platforms
The app can be deployed to any Node.js hosting platform:
- Vercel
- Netlify
- Railway
- Render
- Heroku

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key for AI features | Yes |
| `NUTRITIONIX_APP_ID` | Nutritionix API app ID | No |
| `NUTRITIONIX_API_KEY` | Nutritionix API key | No |
| `DATABASE_URL` | PostgreSQL database URL | No |
| `PORT` | Server port (default: 5000) | No |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please open an issue on the GitHub repository or contact the development team.

## Future Enhancements

- [ ] User authentication and profiles
- [ ] Meal planning and recipe suggestions
- [ ] Nutritional goal recommendations
- [ ] Social features and meal sharing
- [ ] Integration with fitness trackers
- [ ] Barcode scanning for packaged foods
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] PWA capabilities for offline use
- [ ] Export nutrition data to CSV/PDF

---

Built with ❤️ using modern web technologies and AI