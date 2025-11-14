const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { parsePhoneNumber, isValidPhoneNumber, getCountries, getCountryCallingCode } = require('libphonenumber-js');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const trackingHistory = [];

app.post('/api/validate', (req, res) => {
  try {
    const { phoneNumber, country } = req.body;

    if (!phoneNumber) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    const isValid = isValidPhoneNumber(phoneNumber, country);

    if (!isValid) {
      return res.json({
        valid: false,
        message: 'Invalid phone number format'
      });
    }

    const parsed = parsePhoneNumber(phoneNumber, country);

    const result = {
      valid: true,
      number: parsed.number,
      nationalNumber: parsed.nationalNumber,
      countryCallingCode: parsed.countryCallingCode,
      country: parsed.country,
      type: parsed.getType(),
      international: parsed.formatInternational(),
      national: parsed.formatNational(),
      uri: parsed.getURI(),
      possibleCountries: parsed.getPossibleCountries(),
      timestamp: new Date().toISOString()
    };

    trackingHistory.unshift({
      id: Date.now(),
      ...result
    });

    if (trackingHistory.length > 100) {
      trackingHistory.pop();
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({
      valid: false,
      error: error.message
    });
  }
});

app.get('/api/history', (req, res) => {
  res.json(trackingHistory);
});

app.delete('/api/history', (req, res) => {
  trackingHistory.length = 0;
  res.json({ message: 'History cleared' });
});

app.get('/api/countries', (req, res) => {
  try {
    const countries = getCountries();
    const countryData = countries.map(code => {
      try {
        return {
          code,
          callingCode: getCountryCallingCode(code)
        };
      } catch (e) {
        return null;
      }
    }).filter(Boolean);

    res.json(countryData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Phone Tracker API running on port ${PORT}`);
});
