import{c as e,l as t,r as n,s as r}from"./index-CXhYIzKu.js";var i={schemaVersion:1,generatedFrom:`github-releases`,products:{"creator-suite":{repository:`ABritishGameDev/inertis-creator-suite-releases`,history:[{version:`9.0.0`,tag:`v9.0.0-preview`,channel:`preview`,publishedAt:`2026-12-19T15:34:08Z`,installer:`InertisCreatorSuite-9.0.0-Preview-Setup.exe`,size:73295587,sha256:`0d451c3259ed508cb6cec32298a0af3509069dea8d21d25c4566f814932b1724`,downloadUrl:`https://github.com/ABritishGameDev/inertis-creator-suite-releases/releases/download/v9.0.0-preview/InertisCreatorSuite-9.0.0-Preview-Setup.exe`,releaseNotesUrl:`https://github.com/ABritishGameDev/inertis-creator-suite-releases/releases/tag/v9.0.0-preview`,notes:`# Inertis Creator Suite 9.0.0 Public Preview

This is the first public build of Creator Suite. It is free, with no account,
activation, watermark or paywall. It is a **preview**: everything here is real
working code, but some of it has not yet been checked on physical Windows
hardware. The limits are listed below.

## Install

1. Download \`InertisCreatorSuite-9.0.0-Preview-Setup.exe\` and \`SHA256SUMS.txt\`
   from the release page.
2. Optional: check the download. In PowerShell run
   \`Get-FileHash .\\InertisCreatorSuite-9.0.0-Preview-Setup.exe\` and compare it
   with \`SHA256SUMS.txt\`.
3. Run the setup. It installs for your Windows account only (no administrator
   prompt) into \`%LOCALAPPDATA%\\Programs\\Inertis Creator Suite\`. You can pick
   another folder.

Windows 10 (1809) or Windows 11, 64-bit. FFmpeg is included; nothing else
needs installing. The build is **not code-signed yet**, so Windows SmartScreen
may show "Windows protected your PC". Choose **More info → Run anyway** only if
the SHA-256 matches.

Uninstalling removes the program files only. Your projects, settings and media
in \`%LOCALAPPDATA%\\Inertis Creator Suite\` stay where they are.

## What's in it

- Multi-track editor: up to 32 video and 32 audio tracks, linked clips, blade,
  split, ripple delete, ripple trim (Q/W), roll, slip and slide.
- Exact frame rates, including 23.976, 29.97 and 59.94.
- Structured undo/redo for every edit.
- Transitions: cross dissolve, slides and dip from black. Title animation:
  fade, rise, slide and pop.
- Colour tools, keyframed motion, audio mixing console with an 8-band EQ,
  de-esser and automation, with a live monitor that follows the export mix.
- Direct3D 11 GPU preview and export, with CPU rendering as a fallback.
  Export to 1080p or 1440p (QHD) SDR.
- Recording, tutorial capture, teleprompter and project archives.
- Optional YouTube publishing and analytics (see limitations).

## Known limitations

- **GPU path not yet verified on hardware.** The Direct3D 11 engine passes its
  automated tests, but its GPU tests have not yet been run on physical AMD,
  Intel or NVIDIA systems. If the GPU path fails, Creator Suite falls back to
  CPU rendering and says so.
- **Not code-signed.** In-app update checks work, and downloads are checked
  against the release SHA-256. That proves the file arrived intact, not who
  published it.
- **YouTube publishing** needs the publisher's Google API registration. Builds
  without it show YouTube features as unavailable; nothing else is affected.
- **Whisper transcription** is not included in the installed app.
- 4K and HDR are not supported in this release.
- Privacy policy and terms are still being finalised by the publisher.

## Feedback

Report problems on the release page. Use **Settings → Setup & Diagnostics** to
export a redacted diagnostic report; nothing is uploaded automatically.
`}]},nodetrace:{repository:`ABritishGameDev/inertis-nodetrace-releases`,history:[{version:`1.0-rc18`,tag:`v1.0-rc18`,channel:`preview`,publishedAt:`2026-12-19T14:16:39Z`,installer:`NodeTrace_Setup.exe`,size:308558916,sha256:`8adf813ed293f10f1f090a04438137d004dc9937acb73a58ff6373cfa69bae98`,downloadUrl:`https://github.com/ABritishGameDev/inertis-nodetrace-releases/releases/download/v1.0-rc18/NodeTrace_Setup.exe`,releaseNotesUrl:`https://github.com/ABritishGameDev/inertis-nodetrace-releases/releases/tag/v1.0-rc18`,notes:`Download NodeTrace_Setup.exe and run it. No other software is needed. The installer is not yet code-signed, so Windows SmartScreen may warn before it runs.`}]},"voice-studio":{repository:null,history:[]}}},a=Object.freeze(n.map(n=>{let a=r(i,n.id),o=e(i,n.id)??(a?null:r(i,n.id,`preview`)),s=a??o,c=t[n.id]?.previewChannel??`Preview`;return{...n,stable:a,preview:o,current:s,released:!!s,history:i.products?.[n.id]?.history??[],channelLabel:a?`Available`:o?c:null,status:a?`Available`:o?c:n.status}})),o=e=>a.find(t=>t.id===e);export{a as n,o as t};