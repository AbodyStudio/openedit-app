<p align="center"><img src="docs/assets/icon.svg" width="84" alt=""></p>
<h1 align="center">OpenEdits</h1>
<p align="center">The free video editor Alternative to CapCut & Adobe Premiere Pro Combined.<br>
Mac, Windows, Linux and Android. Works offline, no account, no watermark.</p>

<p align="center">
<a href="https://github.com/AbodyStudio/openedit-app/releases/latest"><b>Download</b></a> &nbsp;|&nbsp;
<a href="docs/assets/video/openedit-trailer.mp4"><b>Watch the trailer</b></a> &nbsp;|&nbsp;
<a href="https://www.paypal.com/paypalme/abodystudio"><b>Donate</b></a>
</p>

<p align="center"><a href="docs/assets/video/openedit-trailer.mp4"><img src="media/trailer.webp" width="800" alt="Trailer preview: a road film being edited in OpenEdits. Open it for the full video with sound."></a></p>

- **Ask your own Claude or Codex** to cut, caption, animate or restyle the
  project, and watch the timeline change
- **Record your voice** over the video, with a countdown and a level meter
- **Speed curves and reverse:** ready-made ramps like Hero and Bullet, or draw
  your own on a graph. Voices keep their pitch
- **Drag and drop:** put media anywhere on the timeline, also straight from your
  computer. Later clips make room
- **Cut to the beat:** the app marks the beats of your music. Clips snap to
  them, and one click fits all cuts to the beat
- **Remove the background:** the app finds the people in your video and clears
  the rest, on your device. Green and blue screens work too
- **Edit by words:** every spoken word sits above the sound on the timeline.
  Delete words and the video is cut to match; um and uh are marked for you
- **Everything by hand too:** 123 templates, 46 effects, color grading, an audio
  mixer, automatic captions and frame-by-frame animation
- **Arabic done properly:** joined letters, right-to-left captions, Cairo built in

<table>
<tr>
<td width="50%"><img src="docs/assets/edit-view.webp" alt="The timeline"></td>
<td width="50%"><img src="docs/assets/color-view.webp" alt="Color grading"></td>
</tr>
<tr>
<td><img src="docs/assets/templates-view.webp" alt="Templates"></td>
<td><img src="docs/assets/audio-view.webp" alt="The audio mixer"></td>
</tr>
</table>

<p align="center"><img src="docs/assets/phone-ride.webp" width="230" alt="Editing on a phone"> &nbsp; <img src="docs/assets/phone-templates.webp" width="230" alt="Templates on a phone"></p>

## Install

Get the file for your system from the
[newest release](https://github.com/AbodyStudio/openedit-app/releases/latest).

| System | File |
| --- | --- |
| Mac with Apple chip (M1 or newer) | `aarch64.dmg` |
| Mac with Intel chip | `x64.dmg` |
| Windows | `x64-setup.exe` |
| Ubuntu, Debian, Mint | `amd64.deb` |
| Fedora, openSUSE | `x86_64.rpm` |
| Other Linux | `amd64.AppImage` |
| Android | `android.apk` |

The installers are not signed with a store certificate yet, so your system may
warn you the first time:

- **Mac:** open the app once, then go to System Settings, Privacy & Security and
  choose Open Anyway.
- **Windows:** choose More info, then Run anyway.
- **Android:** allow your browser or file app to install apps when asked.

## Connect your AI

1. Open OpenEdits on your computer and choose **Connect AI**.
2. Turn on Claude desktop, Claude Code or Codex, then restart that app.
3. Ask it to edit, for example: "Import ~/Videos/talk.mp4, cut the silences and
   add captions."

It uses the account already signed in to that app; OpenEdits never handles the
login. What the AI reads (transcripts, project details and the still frames it
asks for) goes to that AI provider. Higgsfield can be added to Claude Code or
Codex from the same window.

## What needs internet

| Needs internet | Works offline |
| --- | --- |
| Asking an AI to edit | Editing, drawing animations, templates, elements, sounds, effects, export |
| First download of the speech model | Captions after that |
| Other Google fonts | 17 built-in fonts and system fonts |

## Help

Found a problem or missing something?
[Open an issue](https://github.com/AbodyStudio/openedit-app/issues) or write to
Support@abodystudio.com. What changed in each version is in the
[changelog](CHANGELOG.md).

This repository holds the downloads and the website, not the source code of the
app. OpenEdits is built on MIT-licensed work by koughen and OpenCut; see the
[third-party notices](THIRD_PARTY_NOTICES.md).

---

By [AbodyStudio Limited](https://abodystudio.com/), Support@abodystudio.com,
WhatsApp [+212663033383](https://wa.me/212663033383). Sample footage: Mixkit.
