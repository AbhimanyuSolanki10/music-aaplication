# 🚀 Quick Start Guide

## Prerequisites Checklist

- ✅ Node.js 18+ installed
- ✅ MongoDB running (locally or Atlas)
- ✅ All dependencies installed (`npm install` already completed)

## Step-by-Step Setup

### 1. Start MongoDB

**Option A: Local MongoDB**
```bash
# Windows (if installed as service)
net start MongoDB

# macOS/Linux
mongod
```

**Option B: MongoDB Atlas**
- Update `MONGODB_URI` in `.env.local` with your Atlas connection string

### 2. Verify Environment Variables

Open `.env.local` and ensure:
```env
MONGODB_URI=mongodb://localhost:27017/music-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Start the Development Server

```bash
npm run dev
```

You should see:
```
▲ Next.js 15.x.x
- Local:        http://localhost:3000
- Ready in Xms
```

### 4. Open the Application

Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## First Steps

### Create Your First Account

1. **Go to Signup Page:**
   - Click "Sign up" or navigate to `/signup`

2. **Create Artist Account:**
   - Name: `Test Artist`
   - Email: `artist@test.com`
   - Password: `password123`
   - Account Type: **Artist**
   - Click "Create Account"

3. **You'll be automatically logged in and redirected to the home page**

### Upload Your First Song

1. **Navigate to Artist Dashboard:**
   - Click "Dashboard" in the navbar

2. **Click "Upload Song"**

3. **Fill in the form:**
   - Audio File: Select an MP3 file from your computer
   - Cover Image: (Optional) Select a JPG/PNG image
   - Title: Your song title
   - Genre: e.g., "Pop", "Rock", "Hip-Hop"
   - Tags: e.g., "chill, relaxing"
   - Lyrics: (Optional)
   - Visibility: Public or Private

4. **Click "Upload Song"**
   - Wait for the upload to complete (progress bar shown)
   - Song will appear in your dashboard

### Play Music

1. **Go to Home Page:**
   - Click "Home" or navigate to `/`

2. **Click on any song card to play**
   - Music player appears at the bottom
   - Use controls to play/pause, skip, adjust volume

### Create a Playlist

1. **Go to Playlists Page:**
   - Click "Playlists" in the navbar

2. **Click "Create Playlist"**
   - Name your playlist
   - Add description (optional)
   - Set public/private
   - Click "Create Playlist"

## Testing the Application

### Test User Roles

**Create a Listener Account:**
1. Logout (top right)
2. Sign up with:
   - Account Type: **Listener**
   - Different email
3. Explore user features (browse, play, like, create playlists)

**Create an Admin Account:**
1. Manually update a user in MongoDB:
   ```javascript
   db.users.updateOne(
     { email: "youremail@test.com" },
     { $set: { role: "ADMIN" } }
   )
   ```

### Test Features

- ✅ **Authentication:** Login, logout, signup
- ✅ **Song Upload:** Upload MP3 with metadata
- ✅ **Music Player:** Play, pause, next, previous, volume, seek
- ✅ **Search:** Find songs by title, artist, genre
- ✅ **Playlists:** Create, view, delete playlists
- ✅ **Like Songs:** Like/unlike functionality
- ✅ **Theme Toggle:** Switch between light/dark mode
- ✅ **Responsive:** Test on different screen sizes

## Common Issues & Solutions

### Issue: "Failed to connect to MongoDB"
**Solution:** Ensure MongoDB is running
```bash
# Check MongoDB status
# Windows
net start MongoDB

# macOS/Linux
ps aux | grep mongod
```

### Issue: "Upload failed"
**Solution:** Check if upload directories exist
```bash
mkdir -p public/uploads/audio public/uploads/covers
```

### Issue: Port 3000 already in use
**Solution:** Use a different port
```bash
PORT=3001 npm run dev
```

### Issue: "Module not found" errors
**Solution:** Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

## Production Deployment

### Before Deploying:

1. **Update Environment Variables:**
   ```env
   MONGODB_URI=your-production-mongodb-uri
   JWT_SECRET=generate-a-secure-random-string-minimum-32-characters
   NEXT_PUBLIC_APP_URL=https://yourdomain.com
   ```

2. **Build the Application:**
   ```bash
   npm run build
   ```

3. **Test Production Build:**
   ```bash
   npm start
   ```

### Deploy to Vercel (Recommended):

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### File Upload in Production:

For production, consider using cloud storage:
- AWS S3
- Cloudinary
- DigitalOcean Spaces
- Azure Blob Storage

Update `lib/utils/fileUpload.ts` to use your chosen service.

## MongoDB Database Structure

After first use, your database will have:

```
music-app (database)
├── users (collection)
├── songs (collection)
├── albums (collection)
└── playlists (collection)
```

## Need Help?

- Check [README.md](README.md) for full documentation
- Review [CLAUDE.md](CLAUDE.md) for feature specifications
- MongoDB logs: Check MongoDB logs if connection fails
- Application logs: Check terminal/console for errors

## Next Steps

1. ✅ Set up MongoDB ✓
2. ✅ Start dev server ✓
3. ✅ Create account ✓
4. ✅ Upload song ✓
5. ✅ Play music ✓
6. 📚 Explore all features
7. 🎨 Customize the UI
8. 🚀 Deploy to production

Enjoy building your music streaming platform! 🎵
