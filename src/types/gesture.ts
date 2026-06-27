export type GestureName =
  | 'None'
  | 'Open_Palm'
  | 'Closed_Fist'
  | 'Thumb_Up'
  | 'Victory'
  | 'Pointing_Up';

export type PortalTheme = 'cyan' | 'blue';

export type FingerPoint = {
  x: number;
  y: number;
} | null;

export type GesturePayload = {
  name: GestureName;
  confidence?: number;
  point?: FingerPoint;
  source?: 'camera' | 'keyboard';
};
