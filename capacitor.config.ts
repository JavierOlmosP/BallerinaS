import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.glisangeli.ballerinas',
  appName: 'BallerinaS',
  webDir: 'dist',
  android: {
    backgroundColor: '#0F0F10',
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
