# Gesture Portal

Gesture Portal is a futuristic React web app that uses the webcam and MediaPipe Gesture Recognizer to detect hand gestures in real time. The left panel shows the webcam preview. The right panel shows a glowing particle portal controlled by hand gestures.

The project is frontend only. It does not use any backend, database, paid API, secret key, or copied assets.

## Features

| Feature | Description |
|---|---|
| Camera permission flow | A clear `Start Camera` button asks the user to allow webcam access. |
| Webcam preview | Shows live camera input on the left side. |
| MediaPipe Gesture Recognizer | Uses `@mediapipe/tasks-vision` for real-time hand gesture detection. |
| Futuristic particle canvas | Shows animated glowing particles, rings, and an orb on the right side. |
| Gesture HUD | Displays the detected gesture name and confidence score. |
| Keyboard fallback | Keys `1` to `5` simulate gestures when camera is unavailable. |
| GitHub Pages ready | Includes Vite base path and GitHub Actions deployment workflow. |
| Responsive UI | Works on desktop, tablet, and mobile screens. |

## Supported gestures

| Gesture | Action |
|---|---|
| `Open_Palm` | Expands glowing particles. |
| `Closed_Fist` | Freezes particles. |
| `Thumb_Up` | Switches to blue and cyan theme. |
| `Victory` | Triggers confetti burst. |
| `Pointing_Up` | Moves a glowing orb using the index finger landmark. |

## Keyboard fallback

| Key | Gesture |
|---|---|
| `1` | Open Palm |
| `2` | Closed Fist |
| `3` | Thumb Up |
| `4` | Victory |
| `5` | Pointing Up |

## Local run

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in your terminal.

## Build

```bash
npm run build
```

The production output will be created inside the `dist` folder.

## Tech stack

- React
- Vite
- TypeScript
- Tailwind CSS
- MediaPipe Tasks Vision
- Canvas API
- GitHub Actions

## Camera note

Camera access requires a secure origin. It works on `localhost` during development and on HTTPS when deployed to GitHub Pages.
