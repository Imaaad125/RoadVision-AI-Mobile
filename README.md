# RoadVision AI — Mobile

Independent English-language academic demo for Android and iOS, built with Expo SDK 55 and React Native. It connects to the existing RoadVision AI FastAPI service on Azure.

## Features
- Camera and gallery road image analysis.
- ResNet18 classification ensemble and Faster R-CNN V2 detection.
- D00 longitudinal cracks, D10 transverse cracks, D20 alligator cracks and D40 potholes.
- Adjustable detection threshold (5–100%, default 30%), classification scores, image-space bounding boxes and model agreement.
- Explicitly labeled synthetic offline presentation examples.

## Development
Use Node.js 22 LTS and a compatible Expo Go release. Run `npm ci`, `npx expo install --check`, then `npx expo start`. A physical device is required for camera testing.

## Backend
The app defaults to the existing HTTPS Azure endpoint; override it via EXPO_PUBLIC_API_URL or API settings. GET /ready checks status and model loading. POST /predict accepts multipart file and detection_threshold (0.05–1.0). The v1 JSON response contains image dimensions, classification.class_scores, detection.detections, agreement and summary. Bounding boxes use XYXY coordinates in EXIF-oriented original image pixels. The backend accepts JPEG, PNG and WebP up to 10 MiB and 25 megapixels.

## Testing and distribution
Run `npm test` for parser and geometry tests. Android Expo Go and live API analysis were tested. Standalone APK and iOS device testing remain separate. Build the internal Android APK with `npx eas-cli@latest build --platform android --profile preview`.

## Limitations
Academic prototype, not a road safety certification tool. Scores are not established as calibrated probabilities. No detections do not establish road safety. Synthetic offline samples are illustrative, not genuine model results.

## Related projects
- Web app: https://roadvision-ai-sage.vercel.app/
- Backend source: https://github.com/Imaaad125/RoadVision-AI
- Figma reference: https://www.figma.com/design/pte8xlCW52oIZw5GeTDe2b

This repository is separate from the academic project.
