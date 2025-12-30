# 🎵 Music App - Low-Level Design (LLD) Document

**Project:** Music Streaming Application  
**Framework:** Next.js 15 (App Router), React 19, TypeScript  
**Database:** MongoDB  
**Styling:** Tailwind CSS  
**Animations:** Framer Motion  
**Date:** December 2024

---

## 📋 Table of Contents

1. [System Architecture Overview](#system-architecture-overview)
2. [Component Hierarchy & Design](#component-hierarchy--design)
3. [Context Management](#context-management)
4. [Pages & Routes](#pages--routes)
5. [API Endpoints](#api-endpoints)
6. [Database Models](#database-models)
7. [Utility Functions](#utility-functions)
8. [Data Flow Diagrams](#data-flow-diagrams)
9. [State Management Patterns](#state-management-patterns)
10. [Error Handling & Validation](#error-handling--validation)

---

## System Architecture Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend Layer                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  Pages (Login, Signup, Home, Search, Playlists, etc.)  │   │
│  │  ├── app/login/page.tsx                                 │   │
│  │  ├── app/signup/page.tsx                                │   │
│  │  ├── app/page.tsx (Home)                                │   │
│  │  ├── app/search/page.tsx                                │   │
│  │  ├── app/playlists/page.tsx                             │   │
│  │  └── app/artist/dashboard/page.tsx                      │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  Components (UI Components & Player)                    │   │
│  │  ├── components/ui/Navbar.tsx                           │   │
│  │  ├── components/ui/SongCard.tsx                         │   │
│  │  └── components/player/MusicPlayer.tsx                  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  Context Providers (State Management)                   │   │
│  │  ├── contexts/AuthContext.tsx                           │   │
│  │  ├── contexts/MusicContext.tsx                          │   │
│  │  └── contexts/ThemeContext.tsx                          │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                            ↓ API Calls
┌─────────────────────────────────────────────────────────────────┐
│                    Backend Layer (Next.js API)                  │
│  ┌─────────────────┐  ┌──────────────┐  ┌────────────────────┐ │
│  │ Auth Routes     │  │ Song Routes  │  │ Playlist Routes    │ │
│  ├─ signup        │  ├─ GET /songs  │  ├─ POST /playlists  │ │
│  ├─ login         │  ├─ POST /songs │  ├─ GET /playlists   │ │
│  ├─ logout        │  ├─ PATCH songs │  └─ DELETE playlists │ │
│  └─ me            │  └─ DELETE      │                        │ │
│                   │     songs       │   ┌────────────────────┐ │
│  ┌─────────────────┐  └──────────────┘   │ Upload Route      │ │
│  │ File Upload     │                      ├─ Handle MP3      │ │
│  │ /api/upload     │  ┌──────────────┐   ├─ Handle Cover    │ │
│  └─────────────────┘  │ Like/Unlike  │   └─ Validate Files  │ │
│                       │ Like endpoint│   ┌────────────────────┐ │
│                       └──────────────┘   │ JWT Middleware     │ │
│                                          └────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                            ↓ Database Queries
┌─────────────────────────────────────────────────────────────────┐
│                    MongoDB Database Layer                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ Users        │  │ Songs        │  │ Playlists    │         │
│  │ Collection   │  │ Collection   │  │ Collection   │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│  ┌──────────────┐  ┌──────────────┐                           │
│  │ Albums       │  │ Temp Files   │                           │
│  │ Collection   │  │ Collection   │                           │
│  └──────────────┘  └──────────────┘                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy & Design

### Component Tree Structure

```
RootLayout (app/layout.tsx)
├── ThemeProvider
│   └── AuthProvider
│       └── MusicProvider
│           ├── LoginPage
│           │   └── SignupPage Component (Carousel)
│           │       ├── CarouselPanel
│           │       │   ├── Floating Glow Orbs
│           │       │   ├── Animated SVG Lines
│           │       │   ├── Particle System
│           │       │   └── Navigation Arrows
│           │       └── Signup Form Card
│           │
│           ├── SignupPage
│           │   ├── CarouselPanel
│           │   └── Signup Form
│           │
│           ├── HomePage
│           │   ├── Navbar
│           │   ├── SongGrid
│           │   │   └── SongCard (multiple)
│           │   ├── UploadModal (for artists)
│           │   └── MusicPlayer
│           │
│           ├── SearchPage
│           │   ├── SearchBar
│           │   ├── FilterOptions
│           │   └── ResultsGrid
│           │       └── SongCard (multiple)
│           │
│           ├── PlaylistsPage
│           │   ├── PlaylistCard (multiple)
│           │   └── PlaylistDetail
│           │       └── SongCard (multiple)
│           │
│           ├── ArtistDashboard
│           │   ├── UploadModal
│           │   └── ArtistStats
│           │
│           └── MusicPlayer (Sticky Bottom)
```

### Component Specifications

---

## 1. Pages (UI Layer)

### **app/login/page.tsx**

**Purpose:** Authenticate existing users into the application.

**Component Type:** Client Component (`'use client'`)

**State:**
```typescript
const [email, setEmail] = useState<string>('');
const [password, setPassword] = useState<string>('');
const [error, setError] = useState<string>('');
const [loading, setLoading] = useState<boolean>(false);
```

**Key Features:**
- Video background with overlay
- Glassmorphism card design
- Gradient text and button effects
- Framer Motion animations (fade-in, blur-in)
- Ripple effect on button click
- Error message display
- Loading state handling

**Data Flow:**
```
User Input (email, password)
    ↓
onSubmit Handler
    ↓
POST /api/auth/login
    ↓
AuthContext.login()
    ↓
JWT Cookie Set
    ↓
Navigate to home page
```

**Animation Details:**
- Container: Fade in + upward float (0.8s spring)
- Form items: Staggered fade in (0.45s, 0.1s delay)
- Vignette: Radial gradient with dark edges
- Button: Hover scale (1.02) + ripple effect

---

### **app/signup/page.tsx**

**Purpose:** Register new users and create accounts.

**Component Type:** Client Component (`'use client'`)

**Main Sections:**
1. **Left Panel (60%):** CarouselPanel with animated content
2. **Right Panel (40%):** Signup form

**CarouselPanel Component Details:**

**State:**
```typescript
const [index, setIndex] = useState<number>(0);
const [paused, setPaused] = useState<boolean>(false);
const [isMounted, setIsMounted] = useState<boolean>(false);

const slides = [
  { id: 1, title: 'Neon Decks', image: '/images/slide1.jpg' },
  { id: 2, title: 'Artist Silhouette', image: '/images/slide2.jpg' },
  { id: 3, title: 'Album Art Vibe', image: '/images/slide3.jpg' },
];
```

**Features:**
- Auto-rotating carousel (4.2s per slide)
- Pause on hover
- Crossfade transitions (0.9s)
- Floating glow orbs with parallax animation
- SVG animated gradient lines
- Particle system (5 particles per slide)
- Glassmorphism content card
- Animated navigation dots (expand on active)
- Arrow buttons for manual navigation
- Pause indicator with pulse animation

**Decorative Elements:**
```
┌─ Large Glow Orb (32×32px, top-left)
│  ├─ Scale: 0 → 1
│  ├─ Opacity: 0 → 0.5 → 0
│  └─ Y-axis: Infinite loop -12 to 0
│
├─ Medium Glow Orb (48×48px, bottom-right)
│  ├─ Scale: 0 → 1
│  ├─ Opacity: 0 → 0.4 → 0
│  └─ Y-axis: Infinite loop 0 to 8
│
├─ SVG Animated Lines (2 gradient streaks)
│  ├─ pathLength: 0 → 1
│  └─ Staggered delays
│
└─ Floating Particles (5 per slide)
   ├─ Rise animation (y: 0 → -100)
   ├─ Fade effect (opacity: 0 → 0.6 → 0)
   └─ Duration: 2.5s + particle index * 0.3s
```

**Signup Form (Right Panel):**

**Fields:**
```typescript
- name: string (required)
- email: string (required, email format)
- password: string (required, min 6 chars)
- confirm: string (required, matches password)
```

**Validation:**
```typescript
if (!name || !email || !password || !confirm) {
  setError('Please fill in all fields');
}
if (password !== confirm) {
  setError('Passwords do not match');
}
```

**Form Elements:**
- Glassmorphic card (bg-white/10, backdrop-blur-xl)
- Animated staggered inputs
- Gradient button with hover glow
- Sign-in link
- Error message display

**Animations:**
```
Form Items Animation:
├─ Badge: delay 0.3s
├─ Title: delay 0.35s
├─ Divider: delay 0.4s (scaleX animation)
├─ Description: delay 0.45s
├─ Button: delay 0.5s
└─ Sign-in link: delay 0.55s

Transitions: All use easeOut (0.6s duration)
```

---

### **app/page.tsx** (Home/Discovery)

**Purpose:** Display all public songs and enable music exploration.

**Component Type:** Client Component (`'use client'`)

**State:**
```typescript
const [songs, setSongs] = useState<Song[]>([]);
const [songsLoading, setSongsLoading] = useState<boolean>(true);
const [error, setError] = useState<string>('');
const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
```

**Key Features:**
- Welcome greeting with user name
- Genre filter buttons
- Song grid with SongCard components
- Upload button (visible only for artists)
- Loading states
- Error handling

**API Calls:**
```typescript
// Fetch songs with optional genre filter
GET /api/songs?genre={genre}

// Returns:
{
  songs: Song[]
}
```

**Song Card Props:**
```typescript
interface SongCardProps {
  id: string;
  title: string;
  artist: string;
  cover: string;
  duration: number;
  likes: number;
  isLiked: boolean;
  onPlay: (songId: string) => void;
  onLike: (songId: string) => void;
}
```

---

### **app/search/page.tsx**

**Purpose:** Enable users to search songs by title, artist, genre, and lyrics.

**Component Type:** Client Component (`'use client'`)

**State:**
```typescript
const [query, setQuery] = useState<string>('');
const [results, setResults] = useState<Song[]>([]);
const [loading, setLoading] = useState<boolean>(false);
const [searchType, setSearchType] = useState<'all' | 'title' | 'artist' | 'genre'>('all');
```

**Search Features:**
- Real-time debounced search (300ms debounce)
- Multiple search types (title, artist, genre, lyrics)
- Filter results
- Display results as song grid

**API Call:**
```typescript
GET /api/songs?search={query}&searchType={type}

Returns:
{
  songs: Song[],
  total: number
}
```

---

### **app/playlists/page.tsx**

**Purpose:** Display user's playlists and enable playlist management.

**Component Type:** Client Component (`'use client'`)

**State:**
```typescript
const [playlists, setPlaylists] = useState<Playlist[]>([]);
const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
const [loading, setLoading] = useState<boolean>(true);
const [showCreateForm, setShowCreateForm] = useState<boolean>(false);
```

**Features:**
- List all user playlists
- Create new playlist
- View playlist details
- Add/remove songs from playlist
- Delete playlist
- Playlist metadata (songs count, creation date)

**Playlist Schema:**
```typescript
interface Playlist {
  _id: string;
  name: string;
  description: string;
  owner: string; // userId
  songs: string[]; // songIds
  public: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

---

### **app/artist/dashboard/page.tsx**

**Purpose:** Artist-only dashboard for uploading and managing songs.

**Component Type:** Client Component (`'use client'`)

**Access Control:**
```typescript
useEffect(() => {
  if (user && user.role !== 'ARTIST' && user.role !== 'ADMIN') {
    router.push('/');
  }
}, [user]);
```

**State:**
```typescript
const [uploadedSongs, setUploadedSongs] = useState<Song[]>([]);
const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
const [stats, setStats] = useState({
  totalSongs: 0,
  totalPlays: 0,
  totalLikes: 0
});
```

**Upload Modal Fields:**
```typescript
interface UploadFormData {
  title: string;
  audioFile: File;
  albumName: string;
  coverImage: File | null;
  genre: string;
  mode: 'public' | 'private';
  tags: string[];
  lyrics: string;
}
```

**Upload Validation:**
```typescript
- Audio file: MP3 only, max 50MB
- Cover image: JPG/PNG, max 10MB
- Title: Required, max 100 chars
- Genre: Required
- Duration: Auto-detected from MP3 metadata
```

---

## 2. UI Components

### **components/ui/Navbar.tsx**

**Purpose:** Navigation header with theme toggle and user menu.

**Props:** None (uses AuthContext, ThemeContext)

**Features:**
- Logo/Brand name
- Navigation links (Home, Search, Playlists, Dashboard for artists)
- Theme toggle (light/dark)
- User profile dropdown
- Logout button
- Responsive design (mobile menu for small screens)

**State Management:**
```typescript
const { user, logout } = useAuth();
const { theme, toggleTheme } = useTheme();
const [showUserMenu, setShowUserMenu] = useState(false);
```

---

### **components/ui/SongCard.tsx**

**Purpose:** Reusable card component for displaying individual songs.

**Props:**
```typescript
interface SongCardProps {
  song: Song;
  onPlay: (songId: string) => void;
  onLike: (songId: string) => void;
  isLiked?: boolean;
}
```

**Features:**
- Song thumbnail/cover image
- Title and artist name
- Play button
- Like/unlike button
- Duration display
- Hover effects (scale, shadow)
- Click to play

**Interactions:**
```
Click on card or play button → onPlay(songId)
    ↓
MusicContext.setCurrentSong(song)
    ↓
MusicPlayer starts playback

Click heart icon → onLike(songId)
    ↓
POST /api/songs/{id}/like
    ↓
Update UI (toggle heart color)
```

---

### **components/player/MusicPlayer.tsx**

**Purpose:** Full-featured music player at the bottom of the page.

**Props:** None (uses MusicContext)

**Features:**
- Play/Pause controls
- Previous/Next track
- Progress bar with seek
- Volume control
- Current time / Total duration display
- Queue management
- Auto-play next song
- Sticky positioning (always visible)
- Responsive design

**State (from MusicContext):**
```typescript
interface MusicContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  queue: Song[];
  currentTime: number;
  duration: number;
  volume: number;
  
  setCurrentSong: (song: Song) => void;
  play: () => void;
  pause: () => void;
  next: () => void;
  prev: () => void;
  seek: (time: number) => void;
  setVolume: (vol: number) => void;
  addToQueue: (song: Song) => void;
}
```

**Player UI Structure:**
```
┌─────────────────────────────────────────────────┐
│  Album Cover  │  Song Info  │  Controls  │ Vol  │
│    (60px)     │  Title/Art  │  ▶ ⏸ ⏭   │ 🔊   │
├─────────────────────────────────────────────────┤
│  Progress Bar (seekable)      00:45 / 03:30     │
└─────────────────────────────────────────────────┘
```

**Control Layout:**
```
[Prev] [Play/Pause] [Next] | [Progress Bar] | [Volume Slider]
```

---

## 3. Context Providers (State Management)

### **contexts/AuthContext.tsx**

**Purpose:** Global authentication state management.

**Interface:**
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ARTIST' | 'ADMIN';
  likedSongs?: string[];
  playlists?: string[];
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}
```

**Flow:**
```
App Mount
  ↓
AuthProvider useEffect → fetchUser()
  ↓
GET /api/auth/me
  ↓
Check JWT in cookies
  ↓
Set user state or null
  ↓
Set loading = false
```

**Login Flow:**
```
User submits (email, password)
  ↓
login(email, password)
  ↓
POST /api/auth/login
  ↓
Server validates credentials
  ↓
Server creates JWT token
  ↓
JWT stored in httpOnly cookie
  ↓
Return user object
  ↓
setUser(user)
  ↓
Redirect to home
```

**Signup Flow:**
```
User submits (name, email, password, role)
  ↓
signup(name, email, password, role)
  ↓
POST /api/auth/signup
  ↓
Server validates data (Zod schema)
  ↓
Server hashes password (bcrypt)
  ↓
Create user in MongoDB
  ↓
Create JWT token
  ↓
JWT stored in httpOnly cookie
  ↓
Return user object
  ↓
setUser(user)
  ↓
Redirect to home
```

---

### **contexts/MusicContext.tsx**

**Purpose:** Global music player state management.

**Interface:**
```typescript
interface Song {
  _id: string;
  title: string;
  audioPath: string;
  artistName: string;
  coverImage: string;
  duration: number;
  likes: string[];
  plays: number;
}

interface MusicContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  queue: Song[];
  currentTime: number;
  duration: number;
  volume: number;
  
  setCurrentSong: (song: Song) => void;
  play: () => void;
  pause: () => void;
  next: () => void;
  prev: () => void;
  seek: (time: number) => void;
  setVolume: (vol: number) => void;
  addToQueue: (song: Song) => void;
}
```

**State Updates:**
```
User clicks play on song
  ↓
setCurrentSong(song)
  ↓
play()
  ↓
<audio> element starts
  ↓
isPlaying = true
  ↓
UI updates (button changes to pause)

User clicks next
  ↓
next()
  ↓
currentQueue index++
  ↓
setCurrentSong(nextSong)
  ↓
Reset currentTime = 0
  ↓
play()
```

---

### **contexts/ThemeContext.tsx**

**Purpose:** Global theme state management (light/dark mode).

**Interface:**
```typescript
type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}
```

**Implementation:**
```typescript
// On mount, check localStorage for saved theme
useEffect(() => {
  const savedTheme = localStorage.getItem('theme') as Theme;
  if (savedTheme) {
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
  }
}, []);

// On toggle
toggleTheme() {
  newTheme = theme === 'light' ? 'dark' : 'light'
  setTheme(newTheme)
  localStorage.setItem('theme', newTheme)
  document.documentElement.classList.toggle('dark')
}
```

---

## 4. API Endpoints

### **Authentication Routes**

#### POST `/api/auth/signup`

**Request Body:**
```typescript
{
  name: string;
  email: string;
  password: string;
  role: 'USER' | 'ARTIST' | 'ADMIN';
}
```

**Validation:**
```typescript
const schema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['USER', 'ARTIST', 'ADMIN']).default('USER')
});
```

**Response (200 OK):**
```typescript
{
  success: true;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  }
}
```

**Response (400 Bad Request):**
```typescript
{
  error: string; // "Email already registered" or validation error
}
```

**Backend Logic:**
```
1. Validate request body with Zod schema
2. Check if email already exists
3. Hash password with bcrypt (12 rounds)
4. Create user document in MongoDB
5. Generate JWT token
6. Set httpOnly cookie with JWT
7. Return user object
```

---

#### POST `/api/auth/login`

**Request Body:**
```typescript
{
  email: string;
  password: string;
}
```

**Response (200 OK):**
```typescript
{
  success: true;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    likedSongs?: string[];
    playlists?: string[];
  }
}
```

**Response (401 Unauthorized):**
```typescript
{
  error: "Invalid email or password"
}
```

**Backend Logic:**
```
1. Find user by email
2. Compare password with bcrypt
3. If match, generate JWT token
4. Set httpOnly cookie with JWT
5. Return user object
6. If no match, return 401
```

---

#### POST `/api/auth/logout`

**Request:** No body needed

**Response (200 OK):**
```typescript
{
  success: true;
  message: "Logged out successfully"
}
```

**Backend Logic:**
```
1. Clear httpOnly cookie containing JWT
2. Return success
```

---

#### GET `/api/auth/me`

**Headers:** `Cookie: jwt={token}`

**Response (200 OK):**
```typescript
{
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    likedSongs: string[];
    playlists: string[];
  }
}
```

**Response (401 Unauthorized):**
```typescript
{
  error: "Unauthorized"
}
```

**Backend Logic:**
```
1. Extract JWT from cookies
2. Verify JWT signature
3. Extract userId from token
4. Fetch user from MongoDB
5. Return user object or 401
```

---

### **Song Routes**

#### GET `/api/songs`

**Query Parameters:**
```typescript
?genre=rock&search=love&searchType=title
```

**Response:**
```typescript
{
  songs: [
    {
      _id: string;
      title: string;
      audioPath: string;
      artistName: string;
      coverImage: string;
      duration: number;
      likes: string[];
      plays: number;
      genre: string;
      tags: string[];
    }
  ]
}
```

**Backend Logic:**
```
1. Extract query parameters
2. Build MongoDB query with filters
3. Apply search conditions
4. Apply genre filter
5. Return songs array
```

---

#### GET `/api/songs/:id`

**Response:**
```typescript
{
  song: {
    _id: string;
    title: string;
    audioPath: string;
    artistName: string;
    coverImage: string;
    duration: number;
    likes: string[];
    plays: number;
    genre: string;
    tags: string[];
    lyrics: string;
    album: string;
  }
}
```

---

#### POST `/api/songs`

**Authentication:** Required (JWT)

**Request Body:**
```typescript
{
  title: string;
  audioPath: string;
  albumName: string;
  coverImage: string;
  genre: string;
  mode: 'public' | 'private';
  tags: string[];
  lyrics: string;
  duration: number;
}
```

**Response (201 Created):**
```typescript
{
  success: true;
  song: Song;
}
```

**Authorization Check:**
```typescript
if (user.role !== 'ARTIST' && user.role !== 'ADMIN') {
  return 403 Forbidden;
}
```

---

#### POST `/api/songs/:id/like`

**Authentication:** Required

**Response:**
```typescript
{
  success: true;
  liked: boolean;
}
```

**Backend Logic:**
```
1. Get current user ID from JWT
2. Get song by ID
3. Check if user already liked song
4. If liked, remove user from song.likes array
5. If not liked, add user to song.likes array
6. Save song
7. Return { liked: boolean }
```

---

#### DELETE `/api/songs/:id`

**Authentication:** Required

**Authorization:**
```typescript
if (song.artistId !== user.id) {
  return 403 Forbidden; // Not song owner
}
```

**Response:**
```typescript
{
  success: true;
  message: "Song deleted"
}
```

---

### **Playlist Routes**

#### GET `/api/playlists`

**Authentication:** Required

**Response:**
```typescript
{
  playlists: [
    {
      _id: string;
      name: string;
      description: string;
      owner: string;
      songs: string[];
      public: boolean;
      createdAt: Date;
      updatedAt: Date;
    }
  ]
}
```

---

#### POST `/api/playlists`

**Authentication:** Required

**Request Body:**
```typescript
{
  name: string;
  description: string;
  public: boolean;
}
```

**Response (201 Created):**
```typescript
{
  success: true;
  playlist: Playlist;
}
```

---

#### POST `/api/playlists/:id/songs`

**Authentication:** Required

**Request Body:**
```typescript
{
  songId: string;
}
```

**Response:**
```typescript
{
  success: true;
  message: "Song added to playlist"
}
```

**Authorization:**
```typescript
if (playlist.owner !== user.id) {
  return 403 Forbidden;
}
```

---

#### DELETE `/api/playlists/:id/songs/:songId`

**Authentication:** Required

**Response:**
```typescript
{
  success: true;
  message: "Song removed from playlist"
}
```

---

#### DELETE `/api/playlists/:id`

**Authentication:** Required

**Response:**
```typescript
{
  success: true;
  message: "Playlist deleted"
}
```

---

### **Upload Route**

#### POST `/api/upload`

**Authentication:** Required (ARTIST/ADMIN only)

**Request Body (FormData):**
```typescript
{
  audioFile: File; // MP3 file
  coverImage: File; // JPEG/PNG (optional)
  metadata: {
    title: string;
    albumName: string;
    genre: string;
    tags: string[];
    lyrics: string;
  }
}
```

**Validation:**
```typescript
Audio File:
  - MIME type: audio/mpeg (MP3)
  - Max size: 50MB
  - Required: true

Cover Image:
  - MIME types: image/jpeg, image/png
  - Max size: 10MB
  - Required: false (use default if not provided)
```

**Response (200 OK):**
```typescript
{
  success: true;
  song: {
    _id: string;
    title: string;
    audioPath: string;
    coverImage: string;
    duration: number; // Auto-detected from MP3 metadata
  }
}
```

**Backend Logic:**
```
1. Verify JWT and check role (ARTIST/ADMIN)
2. Parse multipart form data
3. Validate audio file (MP3, size < 50MB)
4. Extract duration from MP3 metadata using music-metadata
5. Validate cover image if provided (JPG/PNG, size < 10MB)
6. Save audio file to /public/uploads/audio/{filename}.mp3
7. Save/optimize cover image to /public/uploads/covers/{filename}
8. Create song document in MongoDB
9. Return song object with auto-detected duration
```

---

## 5. Database Models

### **User Model** (lib/models/User.ts)

```typescript
{
  _id: ObjectId;
  name: string;
  email: string; // Unique index
  passwordHash: string; // bcrypt hash
  role: 'USER' | 'ARTIST' | 'ADMIN'; // Default: 'USER'
  
  // User data
  likedSongs: [ObjectId]; // References to Song._id
  playlists: [ObjectId]; // References to Playlist._id
  
  // Artist-specific
  uploadedSongs?: [ObjectId];
  artistBio?: string;
  artistImage?: string;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}
```

**Indexes:**
```
Unique index: email
```

---

### **Song Model** (lib/models/Song.ts)

```typescript
{
  _id: ObjectId;
  title: string;
  audioPath: string; // Path to MP3 file in /public/uploads/audio/
  coverImage: string; // Path to cover in /public/uploads/covers/
  
  // Metadata
  artistId: ObjectId; // Reference to User._id
  artistName: string;
  albumId?: ObjectId; // Reference to Album._id
  albumName?: string;
  genre: string;
  duration: number; // In seconds (auto-detected from MP3)
  tags: [string];
  lyrics?: string;
  
  // Engagement
  likes: [ObjectId]; // User IDs who liked this song
  plays: number; // Play count
  
  // Visibility
  public: boolean; // Default: true
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}
```

**Indexes:**
```
Index: genre
Index: artistId
Index: albumId
Text index: title, artistName, genre, tags, lyrics
```

---

### **Playlist Model** (lib/models/Playlist.ts)

```typescript
{
  _id: ObjectId;
  name: string;
  description: string;
  
  // Owner & access
  owner: ObjectId; // Reference to User._id
  public: boolean; // Default: true for own playlists
  
  // Content
  songs: [ObjectId]; // References to Song._id
  
  // Metadata
  coverImage?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

---

### **Album Model** (lib/models/Album.ts)

```typescript
{
  _id: ObjectId;
  name: string;
  description: string;
  
  // Artist
  artistId: ObjectId; // Reference to User._id
  artistName: string;
  
  // Content
  songs: [ObjectId]; // References to Song._id
  coverImage?: string;
  
  // Metadata
  releaseDate: Date;
  genre: string;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 6. Utility Functions

### **lib/utils/auth.ts**

```typescript
// Generate JWT token
function generateToken(userId: string, role: string): string {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Verify JWT token
function verifyToken(token: string): { userId: string; role: string } | null {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
}

// Extract JWT from cookies
function getTokenFromRequest(request: NextRequest): string | null {
  return request.cookies.get('jwt')?.value || null;
}

// Hash password
function hashPassword(password: string): string {
  return bcrypt.hashSync(password, 12);
}

// Compare password with hash
function comparePassword(password: string, hash: string): boolean {
  return bcrypt.compareSync(password, hash);
}

// Create secure httpOnly cookie
function createAuthCookie(token: string): ResponseCookie {
  return {
    name: 'jwt',
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 // 7 days
  };
}
```

---

### **lib/utils/validation.ts**

```typescript
import { z } from 'zod';

// Authentication schemas
export const SignupSchema = z.object({
  name: z.string().min(2).max(50, 'Name must be 2-50 characters'),
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['USER', 'ARTIST', 'ADMIN']).default('USER')
});

export const LoginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password required')
});

// Song schemas
export const CreateSongSchema = z.object({
  title: z.string().min(1).max(100),
  albumName: z.string().optional(),
  genre: z.string().min(1),
  mode: z.enum(['public', 'private']).default('public'),
  tags: z.array(z.string()).optional(),
  lyrics: z.string().optional(),
  duration: z.number().min(1)
});

// Playlist schemas
export const CreatePlaylistSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().optional(),
  public: z.boolean().default(true)
});
```

---

### **lib/utils/fileUpload.ts**

```typescript
// Validate audio file
function validateAudioFile(file: File): {
  valid: boolean;
  error?: string;
} {
  const MAX_SIZE = 50 * 1024 * 1024; // 50MB
  const ALLOWED_TYPES = ['audio/mpeg']; // MP3 only

  if (!file) {
    return { valid: false, error: 'Audio file required' };
  }

  if (file.size > MAX_SIZE) {
    return { valid: false, error: 'Audio file must be less than 50MB' };
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return { valid: false, error: 'Only MP3 files are allowed' };
  }

  return { valid: true };
}

// Validate cover image
function validateCoverImage(file: File | undefined): {
  valid: boolean;
  error?: string;
} {
  if (!file) {
    return { valid: true }; // Optional
  }

  const MAX_SIZE = 10 * 1024 * 1024; // 10MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/png'];

  if (file.size > MAX_SIZE) {
    return { valid: false, error: 'Cover image must be less than 10MB' };
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return { valid: false, error: 'Only JPEG and PNG images are allowed' };
  }

  return { valid: true };
}

// Extract duration from MP3 metadata
async function getMP3Duration(buffer: Buffer): Promise<number> {
  const metadata = await parseMetadata(buffer);
  return Math.round(metadata.format.duration || 0);
}

// Save file to disk
async function saveFile(
  buffer: Buffer,
  directory: string,
  filename: string
): Promise<string> {
  const filepath = path.join(directory, filename);
  fs.writeFileSync(filepath, buffer);
  return `/uploads/${directory.split('/').pop()}/${filename}`;
}
```

---

## 7. Data Flow Diagrams

### **Authentication Flow**

```
┌─ User Signup ────────────────────────────────────────┐
│                                                      │
├─→ User fills form (name, email, password)           │
│   └─→ Client validates with Zod schema              │
│       └─→ POST /api/auth/signup (JSON)              │
│           └─→ Server validates with Zod             │
│               └─→ Check email uniqueness            │
│                   └─→ Hash password (bcrypt)        │
│                       └─→ Save user to MongoDB      │
│                           └─→ Generate JWT token    │
│                               └─→ Set httpOnly      │
│                                   cookie            │
│                                   └─→ Return user   │
│                                       └─→ Redirect  │
│                                           to home   │
└──────────────────────────────────────────────────────┘
```

### **Song Playback Flow**

```
┌─ User Clicks Play ────────────────────────────────────┐
│                                                       │
├─→ SongCard.onClick()                                  │
│   └─→ onPlay(songId) callback                         │
│       └─→ MusicContext.setCurrentSong(song)          │
│           └─→ <audio> element initialized            │
│               └─→ MusicContext.play()                │
│                   └─→ <audio>.play()                 │
│                       └─→ isPlaying = true           │
│                           └─→ UI updates             │
│                               (button → pause)      │
│                                                       │
│   Playback continues...                               │
│   └─→ onTimeUpdate event: update progress            │
│   └─→ onEnded event: play next song                  │
│                                                       │
└───────────────────────────────────────────────────────┘
```

### **Song Like/Unlike Flow**

```
User clicks heart icon
  ↓
onLike(songId)
  ↓
POST /api/songs/{id}/like
  ↓
Server:
  1. Extract userId from JWT
  2. Get song from MongoDB
  3. Check if userId in song.likes
  4. If exists: remove (unlike)
     If not: add (like)
  5. Save song
  6. Return { liked: boolean }
  ↓
Client updates UI:
  - Toggle heart color (red/gray)
  - Update like count
```

---

## 8. State Management Patterns

### **Lifting State Up Pattern**

```
App (Root)
├── AuthContext (global auth state)
│   └── User state affects: HomePage, Navbar, all protected pages
│
├── MusicContext (global music state)
│   └── Song state affects: Player, all pages with play button
│
└── ThemeContext (global theme state)
    └── Theme state affects: All UI components
```

### **Local State for UI-only State**

```
Examples of local state (not lifted to context):

HomePage:
  - [songsLoading] - loading state for song fetch
  - [selectedGenre] - filter selection
  - [showUploadModal] - modal visibility

SearchPage:
  - [query] - search input value
  - [results] - search results
  - [searchType] - search filter type

These don't affect other pages, so kept local
```

---

## 9. Error Handling & Validation

### **Client-Side Validation**

```typescript
// Form validation example
const validateSignup = (data: SignupData): string | null => {
  if (!data.name.trim()) return 'Name is required';
  if (!data.email.includes('@')) return 'Invalid email';
  if (data.password.length < 6) return 'Password must be 6+ chars';
  if (data.password !== data.confirm) return 'Passwords must match';
  return null; // Valid
};

// Used in form submission
const onSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const error = validateSignup(formData);
  if (error) {
    setError(error);
    return;
  }
  // Proceed with API call
};
```

### **Server-Side Validation**

```typescript
// Route handler validation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate with Zod schema
    const result = SignupSchema.safeParse(body);
    
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten() },
        { status: 400 }
      );
    }
    
    const validData = result.data;
    // Process...
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

### **Error Display**

```
Client Layer:
  ├─ Validation errors → Show in red text below field
  ├─ API errors → Show in error banner at top of page
  └─ Loading errors → Show skeleton + retry button

Server Layer:
  ├─ 400 Bad Request → Invalid input
  ├─ 401 Unauthorized → Not authenticated
  ├─ 403 Forbidden → Not authorized
  ├─ 404 Not Found → Resource not found
  └─ 500 Server Error → Internal error
```

---

## 10. Security Considerations

### **Authentication Security**

```
✅ Passwords hashed with bcrypt (12 rounds)
✅ JWT tokens in httpOnly cookies
✅ Tokens expire after 7 days
✅ Secure flag set for production HTTPS only
✅ SameSite=Lax to prevent CSRF
✅ Role-based access control on all protected routes
```

### **API Security**

```
✅ All endpoints verify JWT token
✅ User can only access/modify their own data
✅ File uploads validated (type, size)
✅ Input validated with Zod schemas
✅ SQL injection prevented (MongoDB ORM)
✅ Rate limiting recommended (future)
```

---

## 11. Performance Optimizations

### **Frontend Optimizations**

```
✅ Image optimization (Next.js Image component)
✅ Code splitting (pages are separate chunks)
✅ Lazy loading of components
✅ Debounced search (300ms)
✅ Infinite scroll for large lists
✅ Virtual scrolling for song grids
```

### **Backend Optimizations**

```
✅ MongoDB indexes on frequently queried fields
✅ JWT token verification is fast
✅ File upload with streaming (for large files)
✅ Caching of popular songs (future)
✅ CDN for static assets and uploads (future)
```

---

## 12. Deployment Architecture

```
┌─────────────────────────────────┐
│         Vercel Hosting          │
│  (Next.js App Deployment)       │
│  - Frontend + API Routes        │
│  - Auto-scaling                 │
│  - Edge functions               │
└──────────────┬──────────────────┘
               │
        (HTTPS requests)
               │
┌──────────────▼──────────────────┐
│    MongoDB Atlas Cluster        │
│  (Database)                     │
│  - music-app database           │
│  - Collections: users, songs,   │
│    playlists, albums            │
└─────────────────────────────────┘

┌──────────────────────────────────┐
│    AWS S3 / Vercel Storage      │
│  (File Storage)                  │
│  - /public/uploads/audio/        │
│  - /public/uploads/covers/       │
└──────────────────────────────────┘
```

---

## 13. Testing Strategy

### **Unit Tests (Future)**

```typescript
// Example: Auth utility tests
describe('Auth Utils', () => {
  test('hashPassword should hash correctly', () => {
    const hash = hashPassword('password123');
    expect(comparePassword('password123', hash)).toBe(true);
  });

  test('verifyToken should extract userId', () => {
    const token = generateToken('123', 'USER');
    const decoded = verifyToken(token);
    expect(decoded.userId).toBe('123');
  });
});
```

### **Integration Tests (Future)**

```typescript
// Example: Signup flow test
describe('Signup Flow', () => {
  test('POST /api/auth/signup creates user', async () => {
    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({
        name: 'John',
        email: 'john@example.com',
        password: 'pass123'
      })
    });
    expect(response.status).toBe(201);
  });
});
```

---

## 14. Future Enhancements

```
Phase 2:
  □ Social features (follow artists, share playlists)
  □ Recommendations engine (based on listening history)
  □ Offline mode (cache songs locally)
  □ Premium subscription tier
  □ Advanced search with filters

Phase 3:
  □ Live streaming
  □ Podcast support
  □ Video clips
  □ Artist collaboration features
  □ Analytics dashboard
```

---

## Appendix: Common Code Snippets

### **Fetching Data in Components**

```typescript
useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/songs');
      if (!response.ok) throw new Error('Failed');
      const data = await response.json();
      setData(data.songs);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  
  if (user) fetchData();
}, [user]);
```

### **Protected Component**

```typescript
export default function ProtectedComponent() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading]);

  if (loading) return <LoadingSpinner />;
  if (!user) return null;

  return <div>Protected content</div>;
}
```

### **API Route with Auth**

```typescript
export async function POST(request: NextRequest) {
  try {
    // Extract and verify JWT
    const token = request.cookies.get('jwt')?.value;
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const userId = decoded.userId;
    
    // Process request...
    
    return NextResponse.json({ success: true });
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}
```

---

## Document Metadata

- **Last Updated:** December 4, 2024
- **Version:** 1.0
- **Status:** Complete
- **Maintainer:** Development Team

---

**End of LLD Document**

This comprehensive LLD document covers all major components, systems, and flows in your music app. Each section provides detailed specifications, code examples, and architectural patterns used throughout the application.
