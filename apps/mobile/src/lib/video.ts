import * as WebBrowser from 'expo-web-browser';

const base = process.env.EXPO_PUBLIC_VIDEO_BASE_URL ?? 'https://meet.jit.si';

export async function joinDemoConsultation(room = 'mindsync-priya-shah-demo', displayName = 'Ayesha Chanani') {
  const url = `${base.replace(/\/$/, '')}/${room}#userInfo.displayName=${encodeURIComponent(displayName)}`;
  return WebBrowser.openBrowserAsync(url, {
    presentationStyle: WebBrowser.WebBrowserPresentationStyle.FULL_SCREEN,
  });
}
