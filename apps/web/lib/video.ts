export function videoRoomUrl(room: string, displayName?: string) {
  const base = process.env.NEXT_PUBLIC_VIDEO_BASE_URL ?? 'https://meet.jit.si';
  const url = `${base.replace(/\/$/, '')}/${room}`;
  return displayName ? `${url}#userInfo.displayName=${encodeURIComponent(displayName)}` : url;
}
