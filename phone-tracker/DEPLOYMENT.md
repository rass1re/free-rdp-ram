# 🚀 Deployment Guide

## Deployment Options for Phone Number Tracker

### Option 1: Vercel (Recommended for Frontend)

#### Frontend Deployment

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Build the project**:
```bash
npm run build
```

3. **Deploy**:
```bash
vercel --prod
```

4. **Configure**:
- Set build command: `npm run build`
- Set output directory: `build`
- Add environment variable: `REACT_APP_API_URL=<your-backend-url>`

#### Backend Deployment

Deploy the backend separately:

1. Create a new directory for backend:
```bash
mkdir phone-tracker-api
cp -r server/* phone-tracker-api/
cp package.json phone-tracker-api/
```

2. Create `vercel.json`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server/index.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server/index.js"
    }
  ]
}
```

3. Deploy:
```bash
vercel --prod
```

### Option 2: Heroku

#### Backend Deployment

1. **Create Procfile**:
```
web: node server/index.js
```

2. **Deploy**:
```bash
heroku create phone-tracker-api
git push heroku main
```

#### Frontend Deployment

1. **Build and deploy**:
```bash
npm run build
heroku create phone-tracker-app
heroku buildpacks:set heroku/nodejs
git push heroku main
```

### Option 3: Netlify (Frontend)

1. **Connect repository** to Netlify
2. **Configure build settings**:
   - Build command: `npm run build`
   - Publish directory: `build`
3. **Add environment variables**:
   - `REACT_APP_API_URL=<your-backend-url>`

### Option 4: DigitalOcean / AWS / Google Cloud

#### Using Docker

1. **Create Dockerfile** (Frontend):
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
RUN npm install -g serve
CMD ["serve", "-s", "build", "-l", "3000"]
EXPOSE 3000
```

2. **Create Dockerfile** (Backend):
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY server ./server
CMD ["node", "server/index.js"]
EXPOSE 5000
```

3. **Build and run**:
```bash
docker build -t phone-tracker-frontend .
docker build -t phone-tracker-backend .
docker run -p 3000:3000 phone-tracker-frontend
docker run -p 5000:5000 phone-tracker-backend
```

### Option 5: Traditional VPS (Ubuntu)

#### Setup

1. **Install Node.js**:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

2. **Install PM2**:
```bash
sudo npm install -g pm2
```

3. **Clone and setup**:
```bash
git clone <your-repo>
cd phone-tracker
npm install
npm run build
```

4. **Start backend with PM2**:
```bash
pm2 start server/index.js --name phone-tracker-api
pm2 save
pm2 startup
```

5. **Serve frontend with Nginx**:
```bash
sudo apt install nginx
sudo cp -r build/* /var/www/html/
```

6. **Configure Nginx** (`/etc/nginx/sites-available/default`):
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        root /var/www/html;
        try_files $uri /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

7. **Restart Nginx**:
```bash
sudo systemctl restart nginx
```

## Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

### Backend (.env)
```
PORT=5000
NODE_ENV=production
```

## Production Checklist

- [ ] Update API URL in frontend
- [ ] Enable HTTPS
- [ ] Set up CORS properly
- [ ] Add rate limiting
- [ ] Set up monitoring
- [ ] Configure logging
- [ ] Add error tracking (Sentry)
- [ ] Set up CI/CD
- [ ] Configure CDN for static assets
- [ ] Add database for persistent history
- [ ] Set up backups
- [ ] Configure domain and DNS
- [ ] Add analytics
- [ ] Optimize images
- [ ] Enable compression
- [ ] Set up caching headers

## Security Considerations

1. **HTTPS**: Always use HTTPS in production
2. **CORS**: Configure CORS to allow only your frontend domain
3. **Rate Limiting**: Add rate limiting to prevent abuse
4. **Input Validation**: Already implemented
5. **Environment Variables**: Never commit sensitive data
6. **Dependencies**: Keep dependencies updated

## Monitoring

### Recommended Tools
- **Uptime**: UptimeRobot, Pingdom
- **Performance**: Google Lighthouse, WebPageTest
- **Errors**: Sentry, Rollbar
- **Analytics**: Google Analytics, Plausible

## Scaling

### Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Deploy multiple backend instances
- Use Redis for session storage

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Add caching layer

## Cost Estimates

### Free Tier Options
- **Vercel**: Free for personal projects
- **Netlify**: Free for personal projects
- **Heroku**: Free tier available (with limitations)
- **Railway**: Free tier available

### Paid Options
- **DigitalOcean**: $5-10/month
- **AWS**: $10-20/month (with free tier)
- **Google Cloud**: $10-20/month (with free tier)

## Support

For deployment issues:
1. Check logs: `pm2 logs` or platform-specific logs
2. Verify environment variables
3. Check CORS configuration
4. Verify API URL in frontend
5. Check firewall rules

---

**Choose the deployment option that best fits your needs and budget!**
