import type { Context } from './context';

export type S3File = {
  name: string;
  url: string;
  type?: string;
};

export const mockFiles: Context<S3File>[] = [
  {
    name: 'Project 01',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'customer-invoice-001.pdf',
      url: 'https://example-bucket.s3.amazonaws.com/customer-invoice-001.pdf',
      type: 'application/pdf',
    },
    labels: [
      {
        id: 0,
        name: 'Label 1',
        description: 'Short description for label 1',
        value: 'Label value',
      },
      {
        id: 1,
        name: 'Label 2',
        description: 'Short description for label 2',
        value: null,
      },
      {
        id: 2,
        name: 'Label 3',
        description: null,
        value: null,
      },
      {
        id: 3,
        name: 'Label 4',
        description: null,
        value: null,
      },
    ],
  },
  {
    name: 'Project 01',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'profile-picture.png',
      url: 'https://example-bucket.s3.amazonaws.com/profile-picture.png',
      type: 'image/png',
    },
    labels: [
      {
        id: 4,
        name: 'A very very very long long long label name',
        description: null,
        value: null,
      },
    ],
  },
  {
    name: 'Project 02',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'audio-sample.mp3',
      url: 'https://example-bucket.s3.amazonaws.com/audio-sample.mp3',
      type: 'audio/mpeg',
    },
    labels: [
      {
        id: 5,
        name: 'Contract',
        description: 'Standard conditions',
        value: 'iVitos | 2025',
      },
      {
        id: 6,
        name: 'SLA',
        description: 'Service Level agreement',
        value: 'Plus',
      },
    ],
  },
  {
    name: 'Project 02',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'report-2025.xlsx',
      url: 'https://example-bucket.s3.amazonaws.com/report-2025.xlsx',
      type: 'application/sheet',
    },
    labels: [
      {
        id: 7,
        name: 'Owner',
        description: 'Who owns this file.',
        value: 'Jane Doe',
      },
      {
        id: 8,
        name: 'Version',
        description: 'Version info',
        value: '10 X',
      },
      {
        id: 9,
        name: 'Status',
        description: 'Open, In Progress, Pending, Done',
        value: 'In Progress',
      },
    ],
  },
  {
    name: 'Project 03',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'backup.zip',
      url: 'https://example-bucket.s3.amazonaws.com/backup.zip',
      type: 'application/zip',
    },
    labels: null,
  },
  {
    name: 'Project 03',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'presentation.pptx',
      url: 'https://example-bucket.s3.amazonaws.com/presentation.pptx',
      type: 'presentation',
    },
    labels: null,
  },
  {
    name: 'Project 04',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'holiday-photo.jpg',
      url: 'https://example-bucket.s3.amazonaws.com/holiday-photo.jpg',
      type: 'image/jpeg',
    },
    labels: null,
  },
  {
    name: 'Project XYZ',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'meeting-recording.mp4',
      url: 'https://example-bucket.s3.amazonaws.com/meeting-recording.mp4',
      type: 'video/mp4',
    },
    labels: null,
  },
  {
    name: 'Project XYZ',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'design-sketch.svg',
      url: 'https://example-bucket.s3.amazonaws.com/design-sketch.svg',
      type: 'image/svg+xml',
    },
    labels: null,
  },
  {
    name: 'Project ÆØÅ',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'data-export.csv',
      url: 'https://example-bucket.s3.amazonaws.com/data-export.csv',
      type: 'text/csv',
    },
    labels: null,
  },
  {
    name: 'Project ÆØÅ',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'script.js',
      url: 'https://example-bucket.s3.amazonaws.com/script.js',
      type: 'application/javascript',
    },
    labels: null,
  },
  {
    name: 'Project XXX',
    type: 'file',
    typeDescription: 'File from AWS bucket',
    createdAt: new Date('2025-01-01'),
    lastModified: new Date('2025-01-15T10:30:00Z'),
    data: {
      name: 'style.css',
      url: 'https://example-bucket.s3.amazonaws.com/style.css',
      type: 'text/css',
    },
    labels: null,
  },
];
