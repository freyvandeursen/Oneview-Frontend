import type { S3File } from './s3file';

// Base Context type, generic over the content type T
export type Context<T> = {
  type: string; // the context type, e.g., "file", "note", "image", etc
  lastModified: Date;
  data: T; // the wrapped object
};

export type AnyContext = Context<S3File>;
// | Context<Note>
// | Context<Image>;
