import type { GestureName } from '../types/gesture';

export const gestureLabels: Record<GestureName, string> = {
  None: 'Waiting for gesture',
  Open_Palm: 'Open Palm',
  Closed_Fist: 'Closed Fist',
  Thumb_Up: 'Thumb Up',
  Victory: 'Victory',
  Pointing_Up: 'Pointing Up'
};

export const keyboardGestureMap: Record<string, GestureName> = {
  '1': 'Open_Palm',
  '2': 'Closed_Fist',
  '3': 'Thumb_Up',
  '4': 'Victory',
  '5': 'Pointing_Up'
};

export const gestureDescriptions: Record<GestureName, string> = {
  None: 'Press Start Camera or use keyboard controls.',
  Open_Palm: 'Expands the glowing particle field.',
  Closed_Fist: 'Freezes particle motion instantly.',
  Thumb_Up: 'Switches the portal theme to blue and cyan.',
  Victory: 'Triggers a confetti energy burst.',
  Pointing_Up: 'Moves the glowing orb using the index finger landmark.'
};
