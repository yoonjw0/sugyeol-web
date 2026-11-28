# 수결 v0.5

One unified, camera-first experience. Add a second hand on the same device, or optionally scan a QR with another device. No account, room creation screen, chatbot, manual line editing or confirmation step.

## Vision pipeline
- MediaPipe Hand Landmarker 0.10.21 (loaded from pinned CDN; photo stays local)
- 2D wrist–middle MCP normalization; canonical thumb-left reflection; proportional margin; 512x512 RGB model input with ImageNet normalization
- Palm Line Reader U-Net mit_b0 student_fp16.onnx, 5.55M parameters, upstream commit bc48939f4deee6d8ff842bfde499396dab9c4830, MIT: https://github.com/samuelwbarber/palm-line-reader
- Per-class probability gate, largest connected component, Zhang-Suen thinning, connected centerline selection, local contrast gate. No template traces or gap filling.
- Only the 3 model-supported lines are reported. Length refers to the detected centerline, not the complete anatomical crease.
- ONNX Runtime Web 1.20.1 WASM, PeerJS 1.5.5, qrcode-generator 1.4.4. License notices retained. The model's training data includes externally sourced pseudo-labels; commercial data-provenance review is still required.
- Photos are kept only in memory. Optional cross-device sharing uses PeerJS signaling and WebRTC data channels; recipient can save a shared image. No backend photo storage.

## Verification
Four upstream public example images successfully ran through actual browser inference. Two independent Chromium mobile viewports connected via WebRTC, shared photos, and rendered both analyses. These are integration/smoke tests, not an independently labeled segmentation benchmark. iOS/Android hardware, varied networks, perspective distortion and demographic/lighting robustness remain unverified. The model does not validate traditional palmistry predictions.

## Deployment
GitHub Pages main branch, static assets including the ONNX model. No server-side inference.

## Reading experience (v0.5)
Deterministic multi-feature rules in reading.js. Combines the direction profile of the head line, visible extent, relative start proximity to the life line, heart-line endpoint and curvature, and observed life-line reach. Thresholds are heuristic, not validated personality measures. Similar shape evidence can produce similar interpretations; no random text selection. Each scene displays a short reading, with numerical evidence behind an optional sheet.
