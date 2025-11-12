import type { Context } from './context';

export type S3File = {
  name: string;
  url: string;
  type?: string;
};

export const mockFiles: Context<S3File>[] = [
  {
    type: 'file',
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'customer-invoice-001.pdf',
      url: 'https://example-bucket.s3.amazonaws.com/customer-invoice-001.pdf',
      type: 'application/pdf',
    },
  },
  {
    type: 'file',
    lastModified: new Date('2025-03-22T14:45:00Z'),
    data: {
      name: 'profile-picture.png',
      url: 'https://example-bucket.s3.amazonaws.com/profile-picture.png',
      type: 'image/png',
    },
  },
  {
    type: 'file',
    lastModified: new Date('2025-05-10T08:20:00Z'),
    data: {
      name: 'audio-sample.mp3',
      url: 'https://example-bucket.s3.amazonaws.com/audio-sample.mp3',
      type: 'audio/mpeg',
    },
  },
  {
    type: 'file',
    lastModified: new Date('2025-07-01T16:00:00Z'),
    data: {
      name: 'report-2025.xlsx',
      url: 'https://example-bucket.s3.amazonaws.com/report-2025.xlsx',
      type: 'application/sheet',
    },
  },
  {
    type: 'file',
    lastModified: new Date('2025-09-18T12:10:00Z'),
    data: {
      name: 'backup.zip',
      url: 'https://example-bucket.s3.amazonaws.com/backup.zip',
      type: 'application/zip',
    },
  },
  {
    type: 'file',
    lastModified: new Date('2024-12-05T09:00:00Z'),
    data: {
      name: 'presentation.pptx',
      url: 'https://example-bucket.s3.amazonaws.com/presentation.pptx',
      type: 'presentation',
    },
  },
  {
    type: 'file',
    lastModified: new Date('2025-02-14T11:30:00Z'),
    data: {
      name: 'holiday-photo.jpg',
      url: 'https://example-bucket.s3.amazonaws.com/holiday-photo.jpg',
      type: 'image/jpeg',
    },
  },
  {
    type: 'file',
    lastModified: new Date('2025-04-01T15:45:00Z'),
    data: {
      name: 'meeting-recording.mp4',
      url: 'https://example-bucket.s3.amazonaws.com/meeting-recording.mp4',
      type: 'video/mp4',
    },
  },
  {
    type: 'file',
    lastModified: new Date('2025-06-12T08:15:00Z'),
    data: {
      name: 'design-sketch.svg',
      url: 'https://example-bucket.s3.amazonaws.com/design-sketch.svg',
      type: 'image/svg+xml',
    },
  },
  {
    type: 'file',
    lastModified: new Date('2025-08-20T13:50:00Z'),
    data: {
      name: 'data-export.csv',
      url: 'https://example-bucket.s3.amazonaws.com/data-export.csv',
      type: 'text/csv',
    },
  },
  {
    type: 'file',
    lastModified: new Date('2025-10-05T07:40:00Z'),
    data: {
      name: 'script.js',
      url: 'https://example-bucket.s3.amazonaws.com/script.js',
      type: 'application/javascript',
    },
  },
  {
    type: 'file',
    lastModified: new Date('2025-11-01T10:20:00Z'),
    data: {
      name: 'style.css',
      url: 'https://example-bucket.s3.amazonaws.com/style.css',
      type: 'text/css',
    },
  },
];
