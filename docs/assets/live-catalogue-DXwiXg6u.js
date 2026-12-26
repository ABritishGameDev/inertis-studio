import{_ as e,p as t,v as n,y as r}from"./index-znItmYAq.js";var i={schemaVersion:1,generatedFrom:`github-releases`,products:{nodetrace:{repository:`ABritishGameDev/inertis-nodetrace-releases`,history:[{version:`1.0-rc19`,tag:`v1.0-rc19`,channel:`preview`,publishedAt:`2026-12-22T16:59:36Z`,installer:`NodeTrace_Setup.exe`,size:308758398,sha256:`36e506a56b7adf85ceff7e83638c1d325da65bb10dcc3f2752618ace455f5503`,downloadUrl:`https://github.com/ABritishGameDev/inertis-nodetrace-releases/releases/download/v1.0-rc19/NodeTrace_Setup.exe`,releaseNotesUrl:`https://github.com/ABritishGameDev/inertis-nodetrace-releases/releases/tag/v1.0-rc19`,notes:`Download NodeTrace_Setup.exe and run it. No other software is needed. The installer is not yet code-signed, so Windows SmartScreen may warn before it runs.`}]},folio:{repository:`ABritishGameDev/inertis-folio-releases`,history:[{version:`0.6.4`,tag:`v0.6.4`,channel:`preview`,publishedAt:`2026-12-22T10:49:56Z`,installer:`InertisFolio-0.6.4-Setup.exe`,size:16184821,sha256:`a49b69ee9d7926311415e56a4fdf3ac85e5ac3489e0fda0518e655ec4553ab99`,downloadUrl:`https://github.com/ABritishGameDev/inertis-folio-releases/releases/download/v0.6.4/InertisFolio-0.6.4-Setup.exe`,releaseNotesUrl:`https://github.com/ABritishGameDev/inertis-folio-releases/releases/tag/v0.6.4`,notes:`Inertis Folio 0.6.4 (public preview) for Windows 10 1809+ and Windows 11, 64-bit.\r
\r
Free, offline, no account. Download \`InertisFolio-0.6.4-Setup.exe\`. Its SHA-256 checksum is in the \`.sha256.txt\` file next to it; Folio's built-in updater checks it automatically.\r
\r
> The installer is not code-signed yet, so Windows SmartScreen may warn you. Choose "More info" then "Run anyway" only if you downloaded it from this page.\r
\r
Re-audited against ISDF, Inertis Software Standard v1.1, the GUI Bible (ISDF-02) and the Logo Design Bible v1.0.\r
- **Navigation shell** (GUI Bible): persistent left rail with every workspace plus Settings, Help and About; the header shows the current page; Library panel and Inspector toggles appear only in Assets.\r
- **History workspace**: every status message from this session (info, warnings, task outcomes) plus the catalogue's activity log, so nothing shown briefly is lost. Stays on the PC.\r
- **Clear task states**: Running / Paused / Complete / Cancelled / Failed with elapsed time; duplicate checks and similar-image analysis show a measured progress bar (done of total). Failure messages say what is safe and what to do next.\r
- **Type scale in pixels** (ISDF-01: title 28, section 20–24, card 16–18, body 14, secondary 12); **JetBrains Mono** (OFL, bundled) for metadata and technical values; info colour token \`#79BFFF\`.\r
- **Reduced motion**: when Windows animation effects are off, the busy bar no longer animates.\r
- **First run** shows the detected CPU threads, RAM and the performance profile Folio chose.\r
- **About** adds a copyright line and a pointer to third-party licences.\r
- **Update contract** (ISDF-05): an update must be a Folio x64 installer whose tag and file name agree and that is newer than this version; repair must be this version; an older version only installs when the user chooses Install an earlier version. The download must match the listed size and SHA-256. Authenticode is checked: a broken signature is refused, and an unsigned installer is installed only after an honest warning (a checksum proves the file is the published one, not who published it).\r
- Donate to Inertis moved out of the header into Help and About (ISDF-05: no prominent or repeated donation prompts).\r
- Ctrl+Shift+Z also redoes.\r
- Tests: 93 unit tests; the launch GUI smoke adds the rail, History and the GUI Bible test sizes 1280×720, 1366×768, 1920×1080 and 2560×1440.\r
`}]},"voice-studio":{repository:`ABritishGameDev/inertis-voice-studio-releases`,history:[{version:`1.9.9.5`,tag:`v1.9.9.5`,channel:`preview`,publishedAt:`2026-12-22T10:46:26Z`,installer:`Inertis_Voice_Studio_Setup_v1.9.9.5.exe`,size:466944,sha256:`441dec254c986c7bcd5c1d7ab54f31d191e484dbf30caf9a6dc1fbde7453d93d`,downloadUrl:`https://github.com/ABritishGameDev/inertis-voice-studio-releases/releases/download/v1.9.9.5/Inertis_Voice_Studio_Setup_v1.9.9.5.exe`,releaseNotesUrl:`https://github.com/ABritishGameDev/inertis-voice-studio-releases/releases/tag/v1.9.9.5`,notes:`# v1.9.9.5 — Fixes (development build)\r
\r
Same engine and packages as 1.9.9.4. Not code-signed, and not an ISS-certified release.\r
\r
- Windows Installed apps and the installer window now show the real version. They said 1.9.9.2 before.\r
- Help no longer points to an internal document that is not included in the download.\r
- Uninstall and Clear conversation now use a red danger style instead of a neutral button (GUI Bible).\r
- Escape closes Command search, Installed components and Audio devices, and focus returns to the button that opened them.\r
- Section labels use the interface font. Monospace is kept for the version and model readouts only.\r
`}]}}},a=Object.freeze(t.map(t=>{let a=e(i,t.id),o=n(i,t.id)??(a?null:e(i,t.id,`preview`)),s=a??o,c=r[t.id]?.previewChannel??`Preview`;return{...t,stable:a,preview:o,current:s,released:!!s,history:i.products?.[t.id]?.history??[],channelLabel:a?`Available`:o?c:null,status:a?`Available`:o?c:t.status}})),o=e=>a.find(t=>t.id===e);export{a as n,o as t};