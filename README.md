# JSON Server Backend - Deploy to Render

## 📁 Files

```
json-server-backend/
├── server.js      # Server configuration
├── db.json        # Database
├── package.json   # Dependencies
└── README.md      # This file
```

## 🚀 Deploy to Render

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/json-server-backend.git
git push -u origin main
```

### Step 2: Deploy on Render

1. Go to [render.com](https://render.com)
2. Login with GitHub
3. Click **"New +"** → **"Web Service"**
4. Select your repository
5. Configure:
   - **Name:** `my-json-api`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Click **"Create Web Service"**

### Step 3: Get Your URL

After deploy, you'll get:
```
https://my-json-api.onrender.com
```

## 📝 API Endpoints

| Method | Endpoint     | Description    |
|--------|--------------|----------------|
| GET    | /users       | Get all users  |
| GET    | /users/1     | Get user by ID |
| POST   | /users       | Create user    |
| PUT    | /users/1     | Update user    |
| PATCH  | /users/1     | Partial update |
| DELETE | /users/1     | Delete user    |

## ⚠️ Note

Free tier sleeps after 15 min inactivity. First request takes ~30 seconds to wake up.
