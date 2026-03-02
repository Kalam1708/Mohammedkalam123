# 🚀 Deployment Guide - KalamShop E-Commerce

## 🌐 Deployment Options

### Option 1: Vercel (Frontend) + Heroku (Backend)

#### Frontend Deployment (Vercel)

1. **Prepare for Deployment**
```bash
cd my-client
npm run build
```

2. **Connect to Vercel**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

3. **Configure Environment Variables in Vercel**
```
VITE_API_URL=https://your-backend.herokuapp.com
```

4. **Update Frontend API Calls**
```typescript
// src/pages/ProductListing.tsx
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
fetch(`${apiUrl}/api/products`)
```

#### Backend Deployment (Heroku)

1. **Create Procfile** in server directory
```
web: node ./bin/www
```

2. **Update package.json**
```json
{
  "engines": {
    "node": "16.x",
    "npm": "8.x"
  }
}
```

3. **Setup Heroku**
```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Add MongoDB connection
heroku config:set MONGODB_URI=mongodb+srv://...

# Deploy
git push heroku main
```

---

### Option 2: AWS (Full Stack)

#### Frontend on AWS S3 + CloudFront

1. **Build Frontend**
```bash
cd my-client
npm run build
```

2. **Upload to S3**
```bash
# Install AWS CLI
aws configure

# Create S3 bucket
aws s3 mb s3://your-ecommerce-site

# Upload files
aws s3 sync dist/ s3://your-ecommerce-site/
```

3. **Setup CloudFront** for CDN and HTTPS

#### Backend on AWS EC2

1. **Launch EC2 Instance**
   - Choose Ubuntu 20.04 LTS
   - Configure security groups (allow port 3000)

2. **Install Dependencies**
```bash
sudo apt update
sudo apt install nodejs npm
```

3. **Deploy Backend**
```bash
git clone your-repo
cd server
npm install
npm start
```

4. **Use PM2 for Process Management**
```bash
npm install -g pm2
pm2 start bin/www --name ecommerce-api
pm2 startup
pm2 save
```

5. **Setup Nginx Reverse Proxy**
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

### Option 3: Docker + Docker Compose

#### Create Dockerfile for Backend

```dockerfile
# server/Dockerfile
FROM node:16

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

#### Create Dockerfile for Frontend

```dockerfile
# my-client/Dockerfile
FROM node:16 as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:latest

COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose Configuration

```yaml
# docker-compose.yml
version: '3.8'

services:
  frontend:
    build: ./my-client
    ports:
      - "3000:80"
    environment:
      - VITE_API_URL=http://backend:3000

  backend:
    build: ./server
    ports:
      - "3001:3000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/ecommerce
    depends_on:
      - mongo

  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

#### Deploy with Docker Compose

```bash
# Build and run
docker-compose up -d

# Check logs
docker-compose logs -f

# Stop
docker-compose down
```

---

### Option 4: Railway.app (All-in-one Platform)

1. **Connect GitHub Repository**
   - Go to railway.app
   - Connect your GitHub account
   - Select your repository

2. **Setup Services**
   - Frontend service: npm run build
   - Backend service: npm start
   - MongoDB service: Pre-configured

3. **Configure Environment Variables**
   ```
   NODE_ENV=production
   MONGODB_URI=<Railway MongoDB URI>
   ```

4. **Deploy**
   - Railway automatically deploys on push

---

## 🔐 Production Checklist

### Security
- [ ] Enable HTTPS/SSL certificates
- [ ] Setup firewall rules
- [ ] Enable CORS with specific origins
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] Database authentication configured
- [ ] API keys stored in environment variables
- [ ] CSRF protection enabled

### Performance
- [ ] Frontend minified and bundled
- [ ] Images optimized
- [ ] Caching headers configured
- [ ] CDN enabled for static assets
- [ ] Database indexes created
- [ ] API response times optimized
- [ ] Compression enabled (gzip)

### Monitoring
- [ ] Error logging setup (Sentry, LogRocket)
- [ ] Performance monitoring (New Relic, DataDog)
- [ ] Uptime monitoring
- [ ] Database backups configured
- [ ] Log aggregation setup

### Scaling
- [ ] Load balancer configured
- [ ] Database replication setup
- [ ] Caching layer implemented (Redis)
- [ ] Auto-scaling policies configured

---

## 📊 Environment Variables for Production

```env
# Frontend (.env.production)
VITE_API_URL=https://api.yourdomain.com
VITE_STRIPE_KEY=pk_live_...

# Backend (.env.production)
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ecommerce

JWT_SECRET=your_long_random_secret_key
ENCRYPTION_KEY=your_encryption_key

# Email Service
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your_sendgrid_key

# Payment Processing
STRIPE_API_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# AWS (if using S3)
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_REGION=us-east-1

# Monitoring
SENTRY_DSN=...
LOG_LEVEL=info
```

---

## 🚨 Common Deployment Issues & Solutions

### CORS Errors
**Issue**: Frontend can't connect to backend
```javascript
// Fix in server/app.js
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

### 404 Errors for SPA Routes
**Issue**: Vue Router/React Router routes return 404
```nginx
# nginx.conf
location / {
  try_files $uri $uri/ /index.html;
}
```

### Memory Leaks
**Issue**: Application crashes after some time
```javascript
// Use PM2 with max memory limit
pm2 start app.js --max-memory-restart 500M
```

### Database Connection Issues
**Issue**: Can't connect to MongoDB
```bash
# Check connection string
# Format: mongodb+srv://username:password@host/database?retryWrites=true&w=majority
# Ensure IP whitelist allows your server IP
```

---

## 📈 Performance Optimization

### Frontend Optimization
```javascript
// Code splitting
import { lazy, Suspense } from 'react';

const ProductDetails = lazy(() => import('./pages/ProductDetails'));

// In App.tsx
<Suspense fallback={<Loading />}>
  <ProductDetails />
</Suspense>
```

### Backend Optimization
```javascript
// Add caching
const redis = require('redis');
const client = redis.createClient();

router.get('/api/products', (req, res) => {
  client.get('products', (err, products) => {
    if (products) {
      return res.json(JSON.parse(products));
    }
    
    // Fetch from DB
    Product.find().then(products => {
      client.setex('products', 3600, JSON.stringify(products));
      res.json(products);
    });
  });
});
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy Frontend
        run: |
          cd my-client
          npm install
          npm run build
          # Deploy to Vercel/AWS S3
      
      - name: Deploy Backend
        run: |
          cd server
          npm install
          # Deploy to Heroku/AWS EC2
```

---

## 📱 Monitoring & Analytics

### Setup Error Tracking
```javascript
// server/app.js
const Sentry = require("@sentry/node");

Sentry.init({ dsn: process.env.SENTRY_DSN });
app.use(Sentry.Handlers.errorHandler());
```

### Setup Performance Monitoring
```javascript
const newrelic = require('newrelic');

// Automatically tracks transactions
```

---

## ✅ Testing Before Deployment

```bash
# Run tests
npm test

# Build verification
npm run build

# Size analysis
npm run build -- --analyze

# Performance audit
lighthouse https://yourdomain.com
```

---

**Congratulations! Your e-commerce site is ready for production! 🎉**

For questions or issues, consult the official documentation:
- Vercel: https://vercel.com/docs
- Heroku: https://devcenter.heroku.com
- AWS: https://docs.aws.amazon.com
- Docker: https://docs.docker.com
