# 🚀 Quick Start Guide

## Running the Phone Number Tracker

### Option 1: Two Terminal Windows (Recommended)

**Terminal 1 - Backend API:**
```bash
cd phone-tracker
npm run server
```
✅ Backend running on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd phone-tracker
npm start
```
✅ Frontend running on http://localhost:3000

### Option 2: Background Process

```bash
cd phone-tracker
npm run server &
npm start
```

## Testing the Application

1. **Open your browser** to http://localhost:3000
2. **Enter a phone number** with country code (e.g., +14155552671)
3. **Click "Validate Number"**
4. **View the results** with detailed information
5. **Check the tracking history** on the right side
6. **Toggle dark mode** using the moon/sun icon in the top right

## Example Phone Numbers to Test

- **US**: +14155552671
- **UK**: +447911123456
- **India**: +919876543210
- **Germany**: +4915123456789
- **France**: +33612345678
- **Australia**: +61412345678

## API Testing (Optional)

Test the backend API directly:

```bash
# Health check
curl http://localhost:5000/api/health

# Validate a number
curl -X POST http://localhost:5000/api/validate \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "+14155552671"}'

# Get history
curl http://localhost:5000/api/history

# Clear history
curl -X DELETE http://localhost:5000/api/history
```

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use:

**Backend:**
```bash
PORT=5001 npm run server
```

**Frontend:**
```bash
PORT=3001 npm start
```

### CORS Issues
Make sure the backend is running before starting the frontend.

### Dependencies Missing
```bash
npm install
```

## Building for Production

```bash
npm run build
```

The optimized build will be in the `build/` folder.

## Stopping the Servers

- Press `Ctrl+C` in each terminal window
- Or if running in background: `killall node`

---

**Enjoy tracking phone numbers! 📱**
