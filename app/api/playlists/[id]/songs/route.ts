import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Playlist from '@/lib/models/Playlist';
import { getCurrentUser } from '@/lib/utils/auth';

// POST add song to playlist
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    await connectDB();
    const { id } = await params;
    const { songId } = await request.json();

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return NextResponse.json(
        { error: 'Playlist not found' },
        { status: 404 }
      );
    }

    // Check if user owns the playlist
    if (playlist.userId.toString() !== currentUser.userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Add song to playlist
    if (!playlist.songs.includes(songId)) {
      playlist.songs.push(songId);
      await playlist.save();
    }

    return NextResponse.json({
      success: true,
      playlist,
    });

  } catch (error: any) {
    console.error('Add song to playlist error:', error);
    return NextResponse.json(
      { error: 'Failed to add song to playlist' },
      { status: 500 }
    );
  }
}

// DELETE remove song from playlist
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    await connectDB();
    const { id } = await params;
    const { songId } = await request.json();

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return NextResponse.json(
        { error: 'Playlist not found' },
        { status: 404 }
      );
    }

    // Check if user owns the playlist
    if (playlist.userId.toString() !== currentUser.userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Remove song from playlist
    playlist.songs = playlist.songs.filter((sid: any) => sid.toString() !== songId);
    await playlist.save();

    return NextResponse.json({
      success: true,
      playlist,
    });

  } catch (error: any) {
    console.error('Remove song from playlist error:', error);
    return NextResponse.json(
      { error: 'Failed to remove song from playlist' },
      { status: 500 }
    );
  }
}
