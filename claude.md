# 🎵 Music Application -- Full Specification (React 19 + Next.js 16 + TypeScript + MongoDB)

## 🔥 Important Change (Your Requirement)

### **Songs must be uploaded using actual `.mp3` audio files (not by URL).**

-   Upload via file input\
-   Backend must store file under `/public/audio` or cloud storage\
-   API returns stored file path\
-   Database should store the audio file path only

## 📚 Core Features

## 1. Authentication & RBAC

-   Login, Signup, JWT cookies\
-   Roles: USER / ARTIST / ADMIN\
-   Role-based route protection

## 2. Artist Features

### Artist Dashboard

-   Upload Song (MP3 File Only)\
-   Upload Album (multiple MP3 files at once)\
-   My Songs\
-   My Albums\
-   Analytics (charts)

### Song Upload Fields

title\
audioFile (mp3 upload)\
albumName\
coverImage (upload or URL)\
genre\
mode (public/private)\
tags\
lyrics\
duration (auto-detected from mp3)

## 🎧 3. User/Listener Features

-   Play songs\
-   Like songs\
-   Create playlists\
-   Search\
-   Recently played\
-   Continue listening

## 🎼 4. Music Player

-   Plays mp3 audio file\
-   Forward/back/next/previous\
-   Queue\
-   Volume\
-   Autoplay next\
-   Sticky bottom player\
-   Works on all devices

## 📁 5. MongoDB Schema (Updated for MP3 uploads)

### Song Model

title: string\
audioPath: string\
albumId: string\
artistId: string\
genre: string\
tags: string\[\]\
lyrics: string\
coverImage: string\
likes: string\[\]\
plays: number\
duration: number\
createdAt: Date

### Album Model

name: string\
artistId: string\
coverImage: string\
songs: string\[\]\
createdAt: Date

## 🗂 6. File Upload Handling (Updated)

### Frontend

-   `<input type="file" accept="audio/mp3" />`\
-   Upload using FormData

### Backend (Next.js API Routes)

-   Parse form-data\
-   Save file to `/public/uploads/audio/`\
-   Store path like `/uploads/audio/song_12345.mp3`

## 🚦 7. Backend API Routes

POST `/api/songs`\
GET `/api/songs`\
GET `/api/songs/:id`\
PATCH `/api/songs/:id`\
DELETE `/api/songs/:id`

## 🔍 8. Search Filters

-   Title\
-   Artist\
-   Album\
-   Genre\
-   Tag\
-   Lyrics

## ⚙️ 9. Global State Management

-   currentSong\
-   audioPath\
-   queue\
-   isPlaying

## 📱 10. Responsive UI

-   Mobile\
-   Tablet\
-   Desktop\
-   Dark/Light theme

## 🧪 11. Performance

-   Lazy loading\
-   ISR/SSG\
-   Debounced search\
-   Chunked audio

## 🔐 12. Security

-   Validate mp3 MIME type\
-   JWT cookies\
-   Hash passwords\
-   Zod validation

## 📦 13. Optional Features

-   AI recommendations\
-   Waveform visualizer\
-   Comments

## 📄 14. Folder Structure

public/uploads/audio\
src/app\
src/api\
src/models\
src/components/player

## ✔️ 15. Deliverables from Claude

-   Full Next.js project\
-   Working MP3 upload\
-   API routes\
-   MongoDB models\
-   Player\
-   Artist dashboard
