import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Playlist from '@/lib/models/Playlist';
import { getCurrentUser } from '@/lib/utils/auth';

// GET single playlist
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;

    const playlist = await Playlist.findById(id).populate('songs');

    if (!playlist) {
      return NextResponse.json(
        { error: 'Playlist not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      playlist,
    });

  } catch (error: any) {
    console.error('Get playlist error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch playlist' },
      { status: 500 }
    );
  }
}

// PATCH update playlist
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

    const body = await request.json();

    // Update allowed fields
    if (body.name) playlist.name = body.name;
    if (body.description !== undefined) playlist.description = body.description;
    if (body.isPublic !== undefined) playlist.isPublic = body.isPublic;
    if (body.coverImage) playlist.coverImage = body.coverImage;

    await playlist.save();

    return NextResponse.json({
      success: true,
      playlist,
    });

  } catch (error: any) {
    console.error('Update playlist error:', error);
    return NextResponse.json(
      { error: 'Failed to update playlist' },
      { status: 500 }
    );
  }
}

// DELETE playlist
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

    await Playlist.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: 'Playlist deleted successfully',
    });

  } catch (error: any) {
    console.error('Delete playlist error:', error);
    return NextResponse.json(
      { error: 'Failed to delete playlist' },
      { status: 500 }
    );
  }
}
