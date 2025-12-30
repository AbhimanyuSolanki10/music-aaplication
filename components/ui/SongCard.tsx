'use client';

import Image from 'next/image';
import { useMusic } from '@/contexts/MusicContext';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';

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

interface SongCardProps {
  song: Song;
  playlist?: Song[];
}

export default function SongCard({ song, playlist }: SongCardProps) {
  const { playSong, currentSong, isPlaying } = useMusic();
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(user ? song.likes.includes(user.id) : false);
  const [likesCount, setLikesCount] = useState(song.likes.length);

  const isCurrentSong = currentSong?._id === song._id;

  const handlePlay = () => {
    playSong(song, playlist);
  };

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!user) return;

    try {
      const response = await fetch(`/api/songs/${song._id}/like`, {
        method: 'POST',
      });

      if (response.ok) {
        const data = await response.json();
        setIsLiked(data.liked);
        setLikesCount(data.likesCount);
      }
    } catch (error) {
      console.error('Failed to like song:', error);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className="group relative bg-white dark:bg-gray-800 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all cursor-pointer border border-gray-200 dark:border-gray-700"
      onClick={handlePlay}
    >
      {/* Cover Image */}
      <div className="relative w-full aspect-square mb-4 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700">
        {song.coverImage ? (
          <Image
            src={song.coverImage}
            alt={song.title}
            fill
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
            </svg>
          </div>
        )}

        {/* Play Button Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
          <button
            className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all shadow-lg"
            onClick={(e) => {
              e.stopPropagation();
              handlePlay();
            }}
          >
            {isCurrentSong && isPlaying ? (
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </div>

        {/* Now Playing Indicator */}
        {isCurrentSong && (
          <div className="absolute top-2 right-2 bg-primary-600 text-white px-2 py-1 rounded text-xs font-medium">
            Now Playing
          </div>
        )}
      </div>

      {/* Song Info */}
      <h3 className="font-semibold text-gray-900 dark:text-white truncate mb-1">
        {song.title}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 truncate mb-1">
        {song.artistName}
      </p>
      {song.genre && (
        <p className="text-xs text-primary-600 dark:text-primary-400 truncate mb-2 font-medium">
          {song.genre}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
        <span>{formatDuration(song.duration)}</span>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            {song.plays}
          </span>
          <button
            onClick={handleLike}
            className="flex items-center gap-1 hover:text-red-500 transition-colors"
          >
            <svg
              className={`w-4 h-4 ${isLiked ? 'text-red-500 fill-current' : ''}`}
              fill={isLiked ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {likesCount}
          </button>
        </div>
      </div>
    </div>
  );
}
