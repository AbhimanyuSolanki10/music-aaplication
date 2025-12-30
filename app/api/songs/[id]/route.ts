import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Song from '@/lib/models/Song';
import User from '@/lib/models/User';
import { getCurrentUser } from '@/lib/utils/auth';
import { deleteFile } from '@/lib/utils/fileUpload';

// GET single song
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;

    const song = await Song.findById(id)
      .populate('artistId', 'name')
      .populate('albumId', 'name coverImage');

    if (!song) {
      return NextResponse.json(
        { error: 'Song not found' },
        { status: 404 }
      );
    }

    // Increment play count
    song.plays += 1;
    await song.save();

    return NextResponse.json({
      success: true,
      song,
    });

  } catch (error: any) {
    console.error('Get song error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch song' },
      { status: 500 }
    );
  }
}

// PATCH update song
export async function PATCH(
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

    const song = await Song.findById(id);

    if (!song) {
      return NextResponse.json(
        { error: 'Song not found' },
        { status: 404 }
      );
    }

    // Check if user owns the song
    if (song.artistId.toString() !== currentUser.userId && currentUser.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Update allowed fields
    const allowedFields = ['title', 'genre', 'tags', 'lyrics', 'mode', 'coverImage'];
    allowedFields.forEach(field => {
      if (body[field] !== undefined) {
        (song as any)[field] = body[field];
      }
    });

    await song.save();

    return NextResponse.json({
      success: true,
      song,
    });

  } catch (error: any) {
    console.error('Update song error:', error);
    return NextResponse.json(
      { error: 'Failed to update song' },
      { status: 500 }
    );
  }
}

// DELETE song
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

    const song = await Song.findById(id);

    if (!song) {
      return NextResponse.json(
        { error: 'Song not found' },
        { status: 404 }
      );
    }

    // Check if user owns the song
    if (song.artistId.toString() !== currentUser.userId && currentUser.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Delete audio file
    // Delete audio file
    await deleteFile(song.audioPath);

    // Delete song
    await Song.findByIdAndDelete(id);

    // Remove references from users' liked songs
    await User.updateMany(
      { likedSongs: id },
      { $pull: { likedSongs: id } }
    );

    // Remove references from albums and playlists
    const Album = (await import('@/lib/models/Album')).default;
    const Playlist = (await import('@/lib/models/Playlist')).default;

    await Album.updateMany({ songs: id }, { $pull: { songs: id } });
    await Playlist.updateMany({ songs: id }, { $pull: { songs: id } });

    return NextResponse.json({
      success: true,
      message: 'Song deleted successfully',
    });

  } catch (error: any) {
    console.error('Delete song error:', error);
    return NextResponse.json(
      { error: 'Failed to delete song' },
      { status: 500 }
    );
  }
}
