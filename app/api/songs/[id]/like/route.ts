import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Song from '@/lib/models/Song';
import User from '@/lib/models/User';
import { getCurrentUser } from '@/lib/utils/auth';

// POST like/unlike a song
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

    const song = await Song.findById(id);

    if (!song) {
      return NextResponse.json(
        { error: 'Song not found' },
        { status: 404 }
      );
    }

    const user = await User.findById(currentUser.userId);

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const isLiked = song.likes.includes(currentUser.userId);

    if (isLiked) {
      // Unlike
      song.likes = song.likes.filter(uid => uid.toString() !== currentUser.userId);
      user.likedSongs = user.likedSongs.filter((sid: any) => sid.toString() !== id);
    } else {
      // Like
      song.likes.push(currentUser.userId);
      user.likedSongs.push(id);
    }

    await song.save();
    await user.save();

    return NextResponse.json({
      success: true,
      liked: !isLiked,
      likesCount: song.likes.length,
    });

  } catch (error: any) {
    console.error('Like song error:', error);
    return NextResponse.json(
      { error: 'Failed to like/unlike song' },
      { status: 500 }
    );
  }
}
