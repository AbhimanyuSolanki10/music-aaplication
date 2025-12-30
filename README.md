# 🎵 Music Application

A full-featured music streaming application built with Next.js 15, React 19, TypeScript, MongoDB, and TailwindCSS.

## ✨ Features

### 🔐 Authentication & Authorization
- User registration and login with JWT authentication
- Role-based access control (USER, ARTIST, ADMIN)
- Secure password hashing with bcryptjs
- Protected routes with middleware

### 🎤 Artist Features
- **Artist Dashboard** with analytics
  - Total songs, plays, and likes statistics
  - Upload songs with MP3 files
  - Manage uploaded songs
  - Delete songs
- **Song Upload**
  - MP3 file upload with validation
  - Cover image upload (optional)
  - Song metadata (title, genre, tags, lyrics)
  - Album association
  - Public/Private visibility settings
  - Auto-detect audio duration

### 🎧 User/Listener Features
- Browse and play songs
- Like/unlike songs
- Create and manage playlists
- Add/remove songs from playlists
- Search songs by title, artist, genre, or lyrics
- View recently played songs
- Responsive design for all devices

### 🎼 Music Player
- Sticky bottom player with full controls
- Play/Pause functionality
- Next/Previous track navigation
- Volume control with slider
- Seek/scrub through tracks
- Progress bar with time display
- Queue management
- Auto-play next song
- Works across all pages

### 🎨 UI/UX
- Dark/Light theme toggle
- Responsive design (Mobile, Tablet, Desktop)
- Beautiful gradients and animations
- Loading states and skeletons
- Error handling with user feedback
- Modern glassmorphism effects

## 🛠️ Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript
- **Styling:** TailwindCSS
- **Backend:** Next.js API Routes
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT with HTTP-only cookies
- **File Upload:** Formidable
- **Audio Metadata:** music-metadata
- **State Management:** React Context API
- **Validation:** Zod

## 📦 Project Structure

```
music-app/
├── app/
│   ├── api/
│   │   ├── auth/          # Authentication endpoints
│   │   ├── songs/         # Song CRUD operations
│   │   ├── playlists/     # Playlist management
│   │   └── upload/        # File upload handler
│   ├── artist/
│   │   └── dashboard/     # Artist dashboard
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── search/            # Search page
│   ├── playlists/         # Playlists page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── player/
│   │   └── MusicPlayer.tsx
│   └── ui/
│       ├── Navbar.tsx
│       └── SongCard.tsx
├── contexts/
│   ├── AuthContext.tsx    # Authentication state
│   ├── MusicContext.tsx   # Music player state
│   └── ThemeContext.tsx   # Theme state
├── lib/
│   ├── models/
│   │   ├── User.ts
│   │   ├── Song.ts
│   │   ├── Album.ts
│   │   └── Playlist.ts
│   ├── utils/
│   │   ├── auth.ts
│   │   ├── validation.ts
│   │   └── fileUpload.ts
│   └── mongodb.ts
└── public/
    └── uploads/
        ├── audio/         # MP3 files
        └── covers/        # Cover images
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB installed and running locally OR MongoDB Atlas account
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd music-app
   ```

2. **Install dependencies** (already done):
   ```bash
   npm install
   ```

3. **Configure environment variables:**

   The `.env.local` file is already created with default values:
   ```env
   MONGODB_URI=mongodb://localhost:27017/music-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

   **Important:** Update these values for production:
   - Change `JWT_SECRET` to a secure random string
   - Update `MONGODB_URI` if using MongoDB Atlas or a different connection string

4. **Start MongoDB** (if using local MongoDB):
   ```bash
   # On Windows (if MongoDB is installed as a service)
   net start MongoDB

   # On macOS/Linux
   mongod
   ```

5. **Create upload directories:**
   ```bash
   mkdir -p public/uploads/audio public/uploads/covers
   ```

6. **Run the development server:**
   ```bash
   npm run dev
   ```

7. **Open your browser:**
   ```
   http://localhost:3000
   ```

## 📝 Usage Guide

### For Listeners (USER Role)

1. **Sign Up:**
   - Go to `/signup`
   - Enter your details
   - Select "Listener" as account type

2. **Browse Music:**
   - View all public songs on the home page
   - Click on any song card to play

3. **Search:**
   - Use the search page to find songs by title, artist, or genre
   - Apply filters to narrow down results

4. **Create Playlists:**
   - Go to Playlists page
   - Create a new playlist
   - Add songs to your playlists

5. **Like Songs:**
   - Click the heart icon on any song card

### For Artists (ARTIST Role)

1. **Sign Up as Artist:**
   - Go to `/signup`
   - Select "Artist" as account type

2. **Upload Songs:**
   - Go to Artist Dashboard
   - Click "Upload Song"
   - Select MP3 file (required)
   - Optionally upload cover image
   - Fill in song details (title, genre, tags, etc.)
   - Choose public/private visibility
   - Submit

3. **Manage Songs:**
   - View all your songs in the dashboard
   - See analytics (plays, likes)
   - Delete songs if needed

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Songs
- `GET /api/songs` - Get all songs (with filters)
- `GET /api/songs/:id` - Get single song
- `POST /api/songs` - Create new song (Artist only)
- `PATCH /api/songs/:id` - Update song (Owner only)
- `DELETE /api/songs/:id` - Delete song (Owner only)
- `POST /api/songs/:id/like` - Like/unlike song

### Playlists
- `GET /api/playlists` - Get user's playlists
- `GET /api/playlists/:id` - Get single playlist
- `POST /api/playlists` - Create playlist
- `PATCH /api/playlists/:id` - Update playlist
- `DELETE /api/playlists/:id` - Delete playlist
- `POST /api/playlists/:id/songs` - Add song to playlist
- `DELETE /api/playlists/:id/songs` - Remove song from playlist

### Upload
- `POST /api/upload` - Upload audio/cover files (Artist only)

## 🎨 Theme

The app supports both light and dark modes:
- Click the theme toggle button in the navbar
- Theme preference is saved in localStorage
- Smooth transitions between themes

## 📱 Responsive Design

The application is fully responsive and works on:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1920px+)

## 🔒 Security Features

- JWT tokens stored in HTTP-only cookies
- Password hashing with bcrypt
- Input validation with Zod
- File type validation (MP3 for audio)
- Role-based access control
- Protected API routes

## 🚧 Future Enhancements

- [ ] AI-powered song recommendations
- [ ] Waveform visualizer
- [ ] Comments on songs
- [ ] Social features (follow artists)
- [ ] Streaming optimization
- [ ] Cloud storage integration (AWS S3/Cloudinary)
- [ ] Email verification
- [ ] Password reset
- [ ] Share playlists
- [ ] Download songs (for artists)

## 📄 Database Schema

### User Collection
```typescript
{
  name: string
  email: string (unique)
  password: string (hashed)
  role: 'USER' | 'ARTIST' | 'ADMIN'
  likedSongs: ObjectId[]
  playlists: ObjectId[]
  recentlyPlayed: ObjectId[]
  createdAt: Date
  updatedAt: Date
}
```

### Song Collection
```typescript
{
  title: string
  audioPath: string
  albumId: ObjectId (optional)
  artistId: ObjectId
  artistName: string
  genre: string
  tags: string[]
  lyrics: string
  coverImage: string
  likes: ObjectId[]
  plays: number
  duration: number (seconds)
  mode: 'public' | 'private'
  createdAt: Date
  updatedAt: Date
}
```

### Album Collection
```typescript
{
  name: string
  artistId: ObjectId
  artistName: string
  coverImage: string
  songs: ObjectId[]
  createdAt: Date
  updatedAt: Date
}
```

### Playlist Collection
```typescript
{
  name: string
  description: string
  userId: ObjectId
  songs: ObjectId[]
  coverImage: string
  isPublic: boolean
  createdAt: Date
  updatedAt: Date
}
```

## 🤝 Contributing

This is a learning project. Feel free to fork and experiment!

## 📜 License

MIT License - Feel free to use this project for learning and development.

## 🙏 Acknowledgments

- Built with Next.js and React
- Styled with TailwindCSS
- Icons from Heroicons
- Database: MongoDB

---

**Note:** This application is configured to use:
- Database name: `music-app`
- Collection names: `users`, `songs`, `albums`, `playlists`

MongoDB will automatically create these collections when you insert data.

Enjoy your music streaming experience! 🎵🎶
