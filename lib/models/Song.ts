import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ISong extends Document {
  _id: string;
  title: string;
  audioPath: string;
  albumId?: string;
  artistId: string;
  artistName: string;
  genre: string;
  tags: string[];
  lyrics?: string;
  coverImage: string;
  likes: string[];
  plays: number;
  duration: number;
  mode: 'public' | 'private';
  createdAt: Date;
  updatedAt: Date;
}

const SongSchema = new Schema<ISong>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    audioPath: {
      type: String,
      required: [true, 'Audio path is required'],
    },
    albumId: {
      type: Schema.Types.ObjectId,
      ref: 'Album',
    },
    artistId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    artistName: {
      type: String,
      required: true,
    },
    genre: {
      type: String,
      required: [true, 'Genre is required'],
      trim: true,
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    lyrics: {
      type: String,
      default: '',
    },
    coverImage: {
      type: String,
      default: '/default-cover.jpg',
    },
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    plays: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number,
      required: true,
    },
    mode: {
      type: String,
      enum: ['public', 'private'],
      default: 'public',
    },
  },
  {
    timestamps: true,
  }
);

SongSchema.index({ title: 'text', artistName: 'text', genre: 'text', lyrics: 'text' });

const Song: Model<ISong> = mongoose.models.Song || mongoose.model<ISong>('Song', SongSchema);

export default Song;
