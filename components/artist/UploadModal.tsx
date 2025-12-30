 'use client';

import React, { useState } from 'react';

const GENRES = ['Pop', 'Rock', 'Hip-Hop', 'Jazz', 'Classical', 'Electronic', 'Country', 'R&B', 'Indie', 'Folk', 'Blues', 'Metal'];

export default function UploadModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: (newSong: any) => void }) {
  const [title, setTitle] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string[]>([]);
  const [lyrics, setLyrics] = useState('');
  const [mode, setMode] = useState('public');
  const [albumName, setAlbumName] = useState('');
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleAddGenre = (genre: string) => {
    if (!selectedGenre.includes(genre)) {
      setSelectedGenre([...selectedGenre, genre]);
    }
  };

  const handleRemoveGenre = (genre: string) => {
    setSelectedGenre(selectedGenre.filter(g => g !== genre));
  };

  const handleAudioFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setAudioFile(file || null);
    
    // Auto-fill title from filename (remove extension)
    if (file) {
      const filename = file.name.replace(/\.[^/.]+$/, '');
      if (!title || title === '') {
        setTitle(filename);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setUploading(true);
    setUploadProgress(0);

    try {
      if (!audioFile) {
        throw new Error('Please select an audio file');
      }

      if (selectedGenre.length === 0) {
        throw new Error('Please select at least one genre');
      }

      const formData = new FormData();
      formData.append('audio', audioFile);
      if (coverFile) formData.append('cover', coverFile);

      setUploadProgress(30);

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const data = await uploadResponse.json().catch(() => ({}));
        throw new Error(data.error || 'Upload failed');
      }

      const uploadData = await uploadResponse.json();
      setUploadProgress(60);

      const songResponse = await fetch('/api/songs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          genre: selectedGenre.join(', '),
          lyrics,
          mode,
          albumName: albumName || undefined,
          audioPath: uploadData.audioPath,
          coverImage: uploadData.coverImage,
          duration: uploadData.duration,
        }),
      });

      if (!songResponse.ok) {
        const data = await songResponse.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to create song');
      }

      const newSong = await songResponse.json();
      setUploadProgress(100);
      onSuccess(newSong.song || newSong);
    } catch (err: any) {
      setError(err.message || 'Failed to upload song');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between sticky top-0 bg-white dark:bg-gray-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Upload Song</h2>
          <button onClick={onClose} disabled={uploading} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 disabled:opacity-50">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {uploading && (
            <div className="bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/30 dark:to-primary-800/30 border border-primary-200 dark:border-primary-700 px-4 py-4 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-primary-800 dark:text-primary-200">Uploading your song...</span>
                </div>
                <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">{uploadProgress}%</span>
              </div>
              <div className="w-full bg-primary-200 dark:bg-primary-800 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-primary-600 to-primary-500 h-2 rounded-full transition-all duration-300 shadow-lg" style={{ width: `${uploadProgress}%` }} />
              </div>
              <p className="text-xs text-primary-700 dark:text-primary-300 mt-2">
                {uploadProgress < 40 && 'Preparing files...'}
                {uploadProgress >= 40 && uploadProgress < 70 && 'Uploading files...'}
                {uploadProgress >= 70 && 'Finalizing...'}
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Audio File (MP3) *</label>
            <input type="file" accept="audio/mp3,audio/mpeg" onChange={handleAudioFileChange} required disabled={uploading} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:opacity-50" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Cover Image (Optional)</label>
            <input type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files?.[0] || null)} disabled={uploading} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:opacity-50" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title *</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required disabled={uploading} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:opacity-50" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Genre * (Select one or more)</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {selectedGenre.map(genre => (
                <div key={genre} className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 rounded-full text-sm">
                  {genre}
                  <button type="button" onClick={() => handleRemoveGenre(genre)} disabled={uploading} className="text-primary-600 hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-200 disabled:opacity-50">×</button>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {GENRES.map(genre => (
                <button key={genre} type="button" onClick={() => handleAddGenre(genre)} disabled={uploading || selectedGenre.includes(genre)} className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${selectedGenre.includes(genre) ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'} disabled:opacity-50`}>{genre}</button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Album Name (Optional)</label>
            <input type="text" value={albumName} onChange={(e) => setAlbumName(e.target.value)} placeholder="Leave empty if not part of an album" disabled={uploading} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:opacity-50" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Visibility</label>
            <div className="flex gap-3">
              <button type="button" onClick={() => setMode('public')} disabled={uploading} className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${mode === 'public' ? 'bg-primary-600 text-white shadow-lg' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'} disabled:opacity-50`}>
                <div className="flex items-center justify-center gap-2"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M12.586 4.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM12 0a1 1 0 01.707.293l7 7A1 1 0 0120 8v12a2 2 0 01-2 2H2a2 2 0 01-2-2V2a2 2 0 012-2h12z" /></svg>Public</div>
              </button>
              <button type="button" onClick={() => setMode('private')} disabled={uploading} className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${mode === 'private' ? 'bg-primary-600 text-white shadow-lg' : 'bg_gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'} disabled:opacity-50`}>
                <div className="flex items-center justify-center gap-2"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>Private</div>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Lyrics (Optional)</label>
            <textarea value={lyrics} onChange={(e) => setLyrics(e.target.value)} disabled={uploading} rows={4} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:opacity-50" />
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} disabled={uploading} className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50">Cancel</button>
            <button type="submit" disabled={uploading} className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors disabled:opacity-50 font-medium">{uploading ? `Uploading ${uploadProgress}%` : 'Upload Song'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
