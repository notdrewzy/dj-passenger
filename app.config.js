// App configuration with runtime-injected Spotify credentials
module.exports = ({ config }) => ({
  ...config,
  name: 'Passenger DJ',
  slug: 'passenger-dj',
  scheme: 'passengerdj',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'dark',
  splash: {
    image: './assets/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#191414'
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.djnomad.passengerdj'
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#191414'
    },
    package: 'com.djnomad.passengerdj'
  },
  web: {
    bundler: 'metro',
    favicon: './assets/favicon.png'
  },
  extra: {
    // Set these env vars before running: SPOTIFY_CLIENT_ID
    spotifyClientId: process.env.SPOTIFY_CLIENT_ID || 'YOUR_SPOTIFY_CLIENT_ID',
    spotifyScopes: [
      'user-read-private',
      'user-read-email',
      'playlist-read-private',
      'playlist-read-collaborative',
      'user-library-read',
      'user-modify-playback-state',
      'user-read-playback-state',
      'streaming'
    ]
  }
});
