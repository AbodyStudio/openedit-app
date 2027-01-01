# Third-party notices

OpenEdits is made by AbodyStudio Limited. It is built on open source work whose
licences ask for these notices to be kept.

## Editor (koughen/Editor) and OpenCut

OpenEdits started from https://github.com/koughen/Editor, which is based on
OpenCut (https://github.com/OpenCut-app/OpenCut). Both use the MIT License.

```
MIT License

Copyright (c) 2026 koughen
Copyright (c) 2025 OpenCut

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Fonts

These fonts are shipped under the SIL Open Font License 1.1: Cairo, Inter, Anton,
Bebas Neue, Playfair Display, Pacifico, Oswald, Montserrat, Caveat, Press Start
2P, Bangers, Lobster, Poppins, Abril Fatface, Monoton and JetBrains Mono.
Permanent Marker is shipped under the Apache License 2.0. Each font's licence
text is in its folder in `fonts` inside the app (`apps/web/public/fonts` in the
source).

## Icons

The elements library, the landing page and parts of the app use Font Awesome Free
icons (CC BY 4.0, https://fontawesome.com/license/free). Brand icons are
trademarks of their owners; showing one does not mean its owner endorses the
video or OpenEdits.

## Background removal

The app includes two models that find people in a picture, both under the Apache
License 2.0 (the text is in `models/LICENSE.txt` inside the app): MODNet by
Zhanghan Ke and others (https://github.com/ZHKKKe/MODNet), and MediaPipe Selfie
Segmentation by Google (https://github.com/google-ai-edge/mediapipe). Both were
converted to ONNX and packed with half-precision weights. They run with tract
(MIT License or Apache License 2.0) or ONNX Runtime (MIT License).

## Speech recognition

Captions use Transformers.js (Apache License 2.0) and ONNX Runtime (MIT
License). Speech models are downloaded on first use from Hugging Face:
OpenAI Whisper, MIT License or Apache License 2.0 depending on the model.

## Sound on older Macs

Where the system cannot read or write the sound of a video, the app uses
Symphonia (Mozilla Public License 2.0, https://github.com/pdeljanov/Symphonia)
to read it, and to write it the AAC encoder of FFmpeg
(https://ffmpeg.org/, GNU Lesser General Public License 2.1 or later), packed by
@mediabunny/aac-encoder (Mozilla Public License 2.0). Its source and build steps
are at https://github.com/Vanilagy/mediabunny.

## MP3 files

MP3 files are written by LAME (https://lame.sourceforge.io/, GNU Lesser General
Public License 2.0 or later), packed by @mediabunny/mp3-encoder (Mozilla Public
License 2.0). Its source and build steps are at
https://github.com/Vanilagy/mediabunny.

## Illustrator files

Illustrator and PDF files are read with PDF.js (Mozilla, Apache License 2.0,
https://github.com/mozilla/pdf.js).

## Videos from a link

OpenEdits contains no downloader. When someone first uses "Video from a link",
it fetches the official releases of two separate programs from their makers and
checks them: yt-dlp (public domain; its release files include parts under other
licences, https://github.com/yt-dlp/yt-dlp) and Deno (MIT License,
https://github.com/denoland/deno).

## Other libraries

Every other dependency is listed in `package.json`, `bun.lock`, `Cargo.toml`
and `Cargo.lock` of the source, and keeps its own licence; write to
Support@abodystudio.com for the list. Mediabunny is used under the
Mozilla Public License 2.0; its source is at
https://github.com/Vanilagy/mediabunny.

## Website and trailer

- Sample footage on the website: Mixkit, used under the
  [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree). It is
  not part of the app.
- Icons on the website: Font Awesome Free (`assets/vendor/fontawesome/LICENSE.txt` in the website folder).
