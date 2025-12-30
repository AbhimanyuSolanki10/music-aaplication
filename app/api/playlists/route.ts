import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Playlist from '@/lib/models/Playlist';
import User from '@/lib/models/User';
import { getCurrentUser } from '@/lib/utils/auth';
import { playlistSchema } from '@/lib/utils/validation';

// GET all playlists (user's own playlists)
export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    await connectDB();

    const playlists = await Playlist.find({ userId: currentUser.userId })
      .populate('songs')
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      playlists,
    });

  } catch (error: any) {
    console.error('Get playlists error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch playlists' },
      { status: 500 }
    );
  }
}

// POST create a new playlist
export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const body = await request.json();

    // Validate input
    const validatedData = playlistSchema.parse(body);

    await connectDB();

    // Create playlist
    const playlist = await Playlist.create({
      name: validatedData.name,
      description: validatedData.description,
      userId: currentUser.userId,
      isPublic: validatedData.isPublic,
    });

    // Add to user's playlists
    await User.findByIdAndUpdate(currentUser.userId, {
      $addToSet: { playlists: playlist._id },
    });

    return NextResponse.json({
      success: true,
      playlist,
    }, { status: 201 });

  } catch (error: any) {
    console.error('Create playlist error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create playlist' },
      { status: 500 }
    );
  }
}
