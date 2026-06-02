import { Project, MediaAsset } from './types';

export const DEFAULT_ASSETS: MediaAsset[] = [
  {
    id: 'a1',
    name: 'Ocean Waves.mp4',
    url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    type: 'video',
    duration: 596,
    thumbnail: 'https://images.unsplash.com/photo-1505118380757-91f5f5832de0?w=200&h=120&fit=crop',
  },
  {
    id: 'a2',
    name: 'Sunset Sky.jpg',
    url: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8',
    type: 'image',
    duration: 5,
    thumbnail: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=200&h=120&fit=crop',
  },
  {
    id: 'a3',
    name: 'Cinematic Ambient.mp3',
    url: '',
    type: 'audio',
    duration: 180,
  },
  {
    id: 'a4',
    name: 'Lo-Fi Chill.mp3',
    url: '',
    type: 'audio',
    duration: 240,
  },
  {
    id: 'a5',
    name: 'Modern Title',
    url: '',
    type: 'text',
    duration: 5,
  },
  {
    id: 'a6',
    name: 'Action Sequence.mp4',
    url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    type: 'video',
    duration: 653,
    thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=200&h=120&fit=crop',
  }
];

export const INITIAL_PROJECT: Project = {
  id: 'p1',
  name: 'Vivid Project 01',
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 300, // 5 minutes
  tracks: [
    {
      id: 'v1',
      name: 'Video Track 1',
      type: 'video',
      isLocked: false,
      isHidden: false,
      clips: [
        {
          id: 'c1',
          assetId: 'a1',
          name: 'Big Buck Bunny',
          type: 'video',
          startTime: 0,
          duration: 30,
          sourceStart: 0,
          sourceDuration: 30,
          layer: 1,
          properties: {
            volume: 1,
            opacity: 1,
            position: { x: 0, y: 0 },
            scale: 1,
            rotation: 0,
            speed: 1,
            filter: 'none'
          }
        }
      ]
    },
    {
      id: 't1',
      name: 'Text Track',
      type: 'video',
      isLocked: false,
      isHidden: false,
      clips: []
    },
    {
      id: 'a1',
      name: 'Audio Track 1',
      type: 'audio',
      isLocked: false,
      isHidden: false,
      clips: []
    }
  ]
};
