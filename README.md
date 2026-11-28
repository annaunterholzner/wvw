<p align="center"><img src="docs/banner.png" alt="wvw: wide · vast · wild. your body is wider, vaster, wilder than this screen allows." width="900"></p>

<p align="center"><b>a desktop app that dances on your workspace.</b><br>
a desktop ritual by aru (anna rebecca unterholzner) · 2026 · <a href="https://aarruu.com">aarruu.com</a></p>

<p align="center"><a href="../../releases/latest"><b>↓ download wvw for mac / windows</b></a></p>

<p align="center"><a href="https://www.youtube.com/watch?v=MCWF5yP2uko"><img src="docs/youtube.jpg" alt="watch the wvw film on YouTube" width="840"></a><br><sub>▶ <a href="https://www.youtube.com/watch?v=MCWF5yP2uko">watch the film on YouTube</a>: what wvw is, how it works, and the research behind it.</sub></p>

<p align="center"><img src="docs/desktop.gif" alt="wvw bodies in six styles arriving and dancing over a browser window on a mac desktop" width="1000"><br><sub>bodies arriving on a desktop, drawn by wvw's own code over a screenshot of a workspace.</sub></p>

<p align="center"><img src="docs/morph.gif" alt="one body moving through all ten styles of wvw" width="840"></p>

---

## what is wvw?

wvw is a small creature that lives on your computer. While you work, at random and unannounced moments, a body appears on top of your screen. It dances, falls, rolls, lies around, goes upside-down, scales up, spins, and leaves trails that fade. Then it disappears again.

It arrives in one of **ten art styles**, from a thin ink line to a cloud of dust to a body typed out of characters. It never blocks your work: you can keep clicking and typing through it. And it always leaves when you ask: **press ESC**.

wvw is a somatic project. It is three things at once:

1. **a small dancing figure** that inhabits your screen while you work.
2. **a gentle sabotage of focused labour:** movement sequences that refuse efficiency and constraint.
3. **a reminder** that your body contains far more movement vocabularies than the three-to-five gestures typing demands.

## wide · vast · wild

The name is the premise, whispered into the machine:

- **wide:** the body takes up more space than the strip between keyboard and screen. The figure travels across the whole desktop and sometimes grows far beyond its frame.
- **vast:** the body knows far more than the gestures of work. wvw carries 15 movement vocabularies: rolling, falling, giving weight, being upside down, floating, shaking out, jittering.
- **wild:** the body does not ask permission. wvw arrives when it wants, moves in ways that are not useful, and leaves trails that fade.

## why this project?

> **research question**
> *What happens to a body that spends its days at a screen, when the screen itself starts to dance? Can a desktop application, the very tool that narrows us to ten fingers and a chair, become a site that reminds the body of how wide, vast and wild it is?*

Screen work shrinks the moving body to a handful of gestures: typing, clicking, scrolling, sitting still. wvw uses that same tool to whisper a different vocabulary of the body back to the person in front of it. It inhabits the space between work and play.

Further questions the project moves with:

- Can an interruption be an *invitation* rather than a distraction?
- What does a body on the screen awaken in the body in front of the screen: mirroring, laughter, a stretch, a pause?
- How can practices of contact improvisation (non-performing, non-violent body communication, rolling, falling, giving weight) be translated into a digital medium?
- Can a personal ritual of embodied freedom be scheduled, or does it have to arrive by surprise?

### inspiration

wvw is inspired by **contact improvisation** as movement-driven decision-making: a system of rolling, falling, being upside down, giving weight.

It is also inspired by artists such as **sondra perry**, who think about computer-based media and performance as ways to reflect critically on new technologies of the body.

---

## how it operates

**choreographically**

- wvw waits in the background. At a random moment within the rhythm you choose (by default somewhere between 8 and 35 minutes), a body arrives.
- It picks one of the ten styles and moves through movement vocabularies from the moods you have invited. Every movement blends into the next, and the dance is never exactly the same twice.
- Gravity is real: whatever part of the body is lowest touches the floor. So it can stand, lie, roll, do a handstand or cartwheel along an invisible ground.
- Sometimes it suddenly grows huge (*bursts*), and sometimes two or three bodies arrive together (*chorus*).
- After the session length you chose (10 seconds up to "until ESC"), the body shrinks away and wvw waits for the next moment.
- At night the creature sleeps (*rest*, by default 22:00–07:00).

**the ten bodies**

<p align="center"><img src="docs/grid.gif" alt="the ten styles of wvw dancing at once" width="1000"></p>

| | style | |
|---|---|---|
| 01 | **ink** | a thin line, almost nothing |
| 02 | **marey** | chronophotograph, 1882: white lines and joint-dots, every pose remembered |
| 03 | **ribbon** | hands and feet write luminous trails |
| 04 | **scribble** | pencil, boiling on threes |
| 05 | **pixel** | low resolution, high spirit |
| 06 | **ascii** | a body typed, not drawn |
| 07 | **dust** | a body of particles that arrives late |
| 08 | **cutout** | cut paper in violet, teal and lime with a black head, pinned and unpinned |
| 09 | **sumi** | brush and ink, one breath; a wet dab for a head |
| 10 | **smear** | a body of ones and zeros, its gesture dragged through glass |

**the four moods (movement vocabularies)**

- **grounded:** falling, rolling, lying around, crawling, leaning / weight-share, curling
- **playful:** jitter, bounce, shake-out, silly walk
- **upside-down:** spin, handstand, cartwheel
- **expansive:** sway, reach, float

**technically**

- built with **Electron** for **mac + windows**
- each arrival opens one transparent, click-through, always-on-top layer on the screen where your mouse is. It never takes focus, so you can keep working underneath it.
- the layer is closed as soon as the body leaves. Between arrivals only a small timer runs.
- the body is drawn live on a canvas: one skeleton, 15 procedural movement vocabularies, ten renderers.
- nothing is sent anywhere. Settings are stored locally on your computer.

---

## install

Download the latest version from the **[Releases](../../releases)** page.

**mac**

1. Download the `.dmg` for your Mac: `arm64` for Apple Silicon (M1/M2/M3/M4), `x64` for Intel.
2. Open it and drag **wvw** into **Applications**. If macOS asks, choose **Replace** (not "Keep Both", which creates copies like "wvw 2").
3. The first time only: wvw is not yet notarized by Apple, so macOS says it can't verify the app. Click **Done**, then open **System Settings → Privacy & Security**, scroll down and click **Open Anyway**.
4. If macOS instead says the app is **"damaged"**, it isn't. Open Terminal and run `xattr -cr /Applications/wvw.app`, then open wvw again.

**windows**

1. Download `wvw-…-windows-setup.exe` (installer) or `wvw-…-windows-portable.exe` (runs without installing).
2. If Windows SmartScreen appears: **More info → Run anyway**.

## activate

<p align="center"><img src="docs/icons.png" alt="the wvw icon: a black dancing figure on lime green, shown as the app, in the Dock and in the menu bar" width="900"></p>

- **First launch:** the settings window opens, and a first small body says hello after a few seconds.
- wvw then stays **open and running**, like any other program:
  - **mac:** its icon stays in the **Dock** with the small dot underneath that shows it's running. A small dancing figure also sits in the **menu bar** (top right).
  - **windows:** it stays in the **taskbar**, and a small figure sits in the **system tray** (bottom right; it may hide behind the `^` arrow).
- Closing the window with the **X** does *not* stop wvw. On mac the window closes and wvw keeps running in the Dock; on windows it is minimized to the taskbar. Click the icon to open settings again.
- From the menu-bar / tray figure (or right-click the Dock icon on mac):
  - **dance now:** a body arrives immediately
  - **dance now as…:** choose one of the ten styles
  - **interruptions on:** tick to let bodies arrive by themselves at random moments
  - **settings…:** rhythm, session length, styles, moods, size, bursts, chorus, rest, start at login
- To have wvw always running, tick **start wvw when I log in** in settings.

<p align="center"><img src="docs/menu.png" alt="the wvw menu in the mac menu bar" width="300"><br><sub>the menu behind the little figure in the menu bar</sub></p>

<p align="center"><img src="docs/settings.gif" alt="a walk through the wvw settings window: inviting styles, choosing rhythm, session length, mood and size" width="760"><br><sub>the settings window: every style dances live. invite or uninvite styles, choose the rhythm, how long it dances, its moods, its size, and when it sleeps.</sub></p>

## close

| you want to… | do this |
|---|---|
| end the current dance | press **ESC** (or menu → *reclaim my screen*) |
| close the settings window | the **X**; wvw keeps running |
| take a break for an hour | menu → **pause for an hour** |
| stop the random arrivals but keep wvw | menu → untick **interruptions on** |
| quit wvw completely | mac: **⌘Q**, or right-click the Dock icon → **Quit** · windows: tray figure → **quit wvw** |
| uninstall | mac: drag wvw from Applications to the Bin · windows: Settings → Apps → wvw → Uninstall |

*press ESC anytime to reclaim your screen.*

---

## exhibition mode: the desk

For showing wvw in a space (an exhibition, a festival, a conference), wvw turns a computer into a desk for visitors.

<p align="center"><img src="docs/desk.png" alt="the desk: a fullscreen page asking visitors to write one sentence about how their body feels, while a body falls across the screen" width="840"></p>

- a fullscreen page asks visitors to **write one sentence about how their body feels right now**
- a body arrives every **30–90 seconds** and dances for about half a minute; **esc** sends it away
- visitors' sentences are kept on the computer and the newest appear on the page, a growing archive of bodies at screens
- a QR code invites visitors to **take the ritual home**
- no night rest, the screen stays awake, and visitors can't quit or close the desk

**start:** settings → *§ 08 exhibition* → *start exhibition mode*, or the menu-bar figure → *start exhibition mode (the desk)*
**exit:** **ctrl/cmd + alt + shift + E**, or the menu-bar figure → *exit exhibition mode*
**the sentences:** menu-bar figure → *open the desk sentences* (a plain text file, one sentence per line with date and time)

If the computer restarts, wvw returns to the desk by itself as long as exhibition mode was on (tick *start wvw when I log in*).

## for developers

```bash
npm install
npm start
```

To see a body immediately while developing:

```bash
WVW_DANCE_NOW=sumi npm start          # mac / linux
set WVW_DANCE_NOW=sumi && npm start   # windows cmd
```

| file | what it does |
|---|---|
| `main.js` | the rhythm of interruptions, rest periods, ESC, tray menu, settings storage |
| `src/engine/body.js` | the skeleton, 15 movement vocabularies, choreography, gravity, bursts |
| `src/engine/styles.js` | the ten ways of drawing that body |
| `src/engine/stage.js` | runs bodies on a canvas (desktop overlay + previews in settings) |
| `src/settings.*` | the settings window |

### releasing a new version

1. Raise `"version"` in `package.json` (e.g. `0.2.0`).
2. Commit and push to `main`.
3. GitHub Actions (`.github/workflows/release.yml`) sees the new version, builds the mac `.dmg`s and windows `.exe`s, and publishes them as Release `v0.2.0` (~10 minutes). Pushes that don't change the version don't create a release.

Builds are currently unsigned. To remove the first-open warnings later, add an Apple Developer ID and a Windows code-signing certificate as repository secrets (`CSC_LINK`, `CSC_KEY_PASSWORD`, `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, `APPLE_TEAM_ID`).

---

wvw · a desktop ritual by aru · 2026 · MIT license
*for reading. for looking. for moving.*
