# 📱 Phone Number Tracker

A modern, full-stack web application for validating and tracking phone numbers worldwide. Built with React, Tailwind CSS, and Express.js.

![Phone Number Tracker](https://img.shields.io/badge/React-19.2.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38bdf8)
![Express](https://img.shields.io/badge/Express-5.1.0-green)

## ✨ Features

- 🌍 **Global Coverage** - Validate phone numbers from any country worldwide
- ⚡ **Instant Validation** - Real-time validation with detailed information
- 📊 **Track History** - Keep track of all validated phone numbers
- 🌙 **Dark Mode** - Beautiful dark theme support
- 📱 **Responsive Design** - Works perfectly on all devices
- 🎨 **Modern UI** - Clean, gradient-based design with Tailwind CSS

## 🚀 What It Does

The Phone Number Tracker allows you to:

1. **Validate Phone Numbers** - Enter any phone number with country code
2. **Get Detailed Information**:
   - International format
   - National format
   - Country and country code
   - Phone type (Mobile, Fixed Line, etc.)
   - URI format
3. **Track History** - View all previously validated numbers
4. **Dark/Light Mode** - Toggle between themes

## 🛠️ Tech Stack

### Frontend
- **React 19.2.0** - Modern UI library
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **Axios** - HTTP client for API calls

### Backend
- **Express.js 5.1.0** - Fast, minimalist web framework
- **libphonenumber-js** - Phone number parsing and validation
- **CORS** - Cross-origin resource sharing

## 📦 Installation

1. **Clone or navigate to the project directory**:
```bash
cd phone-tracker
```

2. **Install dependencies** (already done):
```bash
npm install
```

## 🎯 Usage

### Running the Application

You need to run both the backend API and frontend development server:

#### 1. Start the Backend API (Terminal 1)
```bash
npm run server
```
The API will run on `http://localhost:5000`

#### 2. Start the Frontend (Terminal 2)
```bash
npm start
```
The app will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 🔌 API Endpoints

### POST `/api/validate`
Validate a phone number

**Request Body:**
```json
{
  "phoneNumber": "+14155552671",
  "country": "US"  // Optional
}
```

**Response:**
```json
{
  "valid": true,
  "number": "+14155552671",
  "nationalNumber": "4155552671",
  "countryCallingCode": "1",
  "country": "US",
  "type": "FIXED_LINE_OR_MOBILE",
  "international": "+1 415 555 2671",
  "national": "(415) 555-2671",
  "uri": "tel:+14155552671",
  "possibleCountries": ["US"],
  "timestamp": "2025-11-14T18:56:46.761Z"
}
```

### GET `/api/history`
Get validation history

**Response:**
```json
[
  {
    "id": 1731609469761,
    "valid": true,
    "number": "+14155552671",
    ...
  }
]
```

### DELETE `/api/history`
Clear validation history

### GET `/api/health`
Health check endpoint

### GET `/api/countries`
Get list of supported countries with calling codes

## 📱 Phone Number Format

Enter phone numbers with country code:
- US: `+1 (555) 123-4567` or `+15551234567`
- UK: `+44 7911 123456` or `+447911123456`
- India: `+91 98765 43210` or `+919876543210`

## 🎨 Features in Detail

### Phone Number Validation
- Validates format and structure
- Identifies country and region
- Determines phone type (mobile, fixed line, etc.)
- Formats numbers in international and national formats

### Tracking History
- Stores up to 100 validated numbers
- Shows timestamp for each validation
- Displays country and type badges
- Clear history option

### Dark Mode
- Smooth transitions between themes
- Optimized contrast for readability
- Persistent across sessions (can be enhanced)

## 🧪 Testing

The application has been tested with:
- ✅ US phone numbers
- ✅ UK phone numbers
- ✅ International formats
- ✅ Invalid numbers
- ✅ Dark mode functionality
- ✅ Responsive design
- ✅ API endpoints
- ✅ Production build

## 📂 Project Structure

```
phone-tracker/
├── public/              # Static files
├── server/              # Backend API
│   └── index.js        # Express server
├── src/                 # Frontend source
│   ├── App.js          # Main React component
│   ├── index.js        # Entry point
│   └── index.css       # Tailwind styles
├── build/              # Production build
├── package.json        # Dependencies
├── tailwind.config.js  # Tailwind configuration
└── README.md          # This file
```

## 🌟 Key Features Implemented

1. **Full-Stack Architecture** - Separate frontend and backend
2. **RESTful API** - Clean API design with proper endpoints
3. **Modern UI/UX** - Beautiful gradients and animations
4. **Responsive Design** - Mobile-first approach
5. **Error Handling** - Graceful error messages
6. **Type Detection** - Identifies phone type (mobile, landline, etc.)
7. **International Support** - Works with any country code
8. **History Management** - Track and clear validation history

## 🔧 Configuration

### Backend Port
Default: `5000`
Change in `server/index.js`:
```javascript
const PORT = process.env.PORT || 5000;
```

### Frontend Port
Default: `3000`
Change when starting:
```bash
PORT=3001 npm start
```

## 📝 Example Usage

1. Open the application at `http://localhost:3000`
2. Enter a phone number: `+14155552671`
3. Click "Validate Number"
4. View detailed information about the number
5. Check the tracking history on the right
6. Toggle dark mode with the moon/sun icon

## 🎯 Future Enhancements

Potential features to add:
- Database integration for persistent history
- User authentication
- Bulk validation
- Export history to CSV
- SMS verification
- Carrier lookup API integration
- Number portability check
- Spam/fraud detection

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and use this project for your needs!

## 📧 Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ using React, Tailwind CSS, and Express.js**
