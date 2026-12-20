import type { SpotSource, TripItem } from '../store/useTripStore';

export interface InboxClip extends TripItem {
  sender: string;
  timestamp: string;
  message: string;
  source: SpotSource;
  embedUrl: string;
  durationSec?: number;
}

// Placeholder adapter for demos; swap this fetch for your backend proxy calling
// TikTok Display API (/v2/video/list/) once OAuth + review are wired up.
export async function fetchCreatorClips(): Promise<InboxClip[]> {
  return [
    {
      id: 'tt-mission-peak',
      name: 'Mission Peak Sunrise Ridge',
      category: 'hike',
      note: 'Steep East Bay climb — start before dawn',
      sender: '@libot.demo',
      timestamp: 'Just imported',
      message: 'Sample TikTok embed for testing in-app WebView playback.',
      source: 'tiktok',
      embedUrl: 'https://www.tiktok.com/embed/v2/7100000000000000000',
      durationSec: 28,
    },
    {
      id: 'ig-big-sur-overlook',
      name: 'Bixby Creek Coastal Pullout',
      category: 'hike',
      note: 'Foggy cliffside stop on Highway 1',
      sender: '@libot.reels',
      timestamp: '1h ago',
      message: 'Sample Reel embed slot — swap with Graph API media URL.',
      source: 'instagram',
      embedUrl: 'https://www.instagram.com/reel/placeholder/embed',
      durationSec: 19,
    },
  ];
}