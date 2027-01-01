---
layout: home
title: ByeByeBryan
lede: >-
  I build [games](#gomoku2d), simulate [flight](#powered-descent-lab) and [fluids](#cubey),
  and tinker with my [Linux desktop](#bryan-linux).
social_image: /assets/projects/cubey-workshop.jpg?v=9f7e0db8fe
social_image_alt: An authored SDF hill observatory rendered by Cubey's Vulkan engine.
projects:
  - name: Cubey
    id: cubey
    legacy_id: project-1
    kind: Graphics & simulation
    description: A C++20 graphics engine built on Vulkan. Watch light play across the ocean or step through a smoke simulation.
    media: video
    video: /assets/projects/cubey-reel.mp4?v=4cdf3a7e37
    image: /assets/projects/cubey-workshop.webp?v=559812b29b
    image_alt: "Edited native demos: ocean waves, twelve materials, the final saved SDF robot replay at twice speed, and matched observatory intact and section still views."
    links:
      - label: Showcase
        url: https://dev.byebyebryan.com/cubey/
      - label: Visual lessons
        url: https://dev.byebyebryan.com/cubey/lessons/
      - label: Code
        url: https://github.com/byebyebryan/cubey
  - name: Powered Descent Lab
    id: powered-descent-lab
    legacy_id: project-2
    kind: Flight simulation
    description: Can the lander clear the ridge and still reach the pad? I test rocket guidance in a Rust simulator. This flight replays at 6× speed.
    media: video
    video: /assets/projects/powered-descent-terrain.mp4?v=3d765571fb
    image: /assets/projects/powered-descent-terrain.svg?v=634efd128e
    image_alt: A lander follows a cyan path over mountain ridges to a green pad. Recorded flight at six times speed, with the lander enlarged for visibility.
    links:
      - label: How guidance works
        url: https://github.com/byebyebryan/powered-descent-lab/blob/main/docs/guidance.md
      - label: Code
        url: https://github.com/byebyebryan/powered-descent-lab
  - name: Gomoku2D
    id: gomoku2d
    legacy_id: project-3
    kind: Browser game
    description: Play Gomoku or Renju in English or Simplified Chinese. Rewind a game, try another move or see how I built it with AI.
    media: video
    video: /assets/projects/gomoku2d.mp4?v=c24e6d53f5
    image: /assets/projects/gomoku2d.png?v=e3c4ff6f50
    image_alt: Replay a finished game, switch to Chinese at move 27, play White’s winning stone, then inspect the replay sharing controls and their pixel art.
    links:
      - label: Play
        url: https://gomoku2d.byebyebryan.com/
      - label: Replays
        url: https://gomoku2d.byebyebryan.com/guide/#examples
      - label: Dev site
        url: https://gomoku2d.byebyebryan.com/dev/
      - label: Code
        url: https://github.com/byebyebryan/gomoku2d
  - name: Raster 90
    id: raster90
    legacy_id: project-4
    kind: Watch face
    description: A 150 × 150 grid, custom type and pixel weather icons. I made this watch face for Wear OS 5 and the original Amazfit Balance.
    media: watches
    image: /assets/projects/raster90-preview.png?v=fed4172d3e
    motion: /assets/projects/raster90-preview.gif?v=9b0e73cafe
    links:
      - label: Pixel guide
        url: https://dev.byebyebryan.com/raster90/
      - label: Balance releases
        url: https://github.com/byebyebryan/raster90/releases
      - label: Code
        url: https://github.com/byebyebryan/raster90
  - name: Codex Plus
    id: codex-plus
    legacy_id: project-5
    kind: Developer tools
    description: Ask Codex to watch a build, hand work to another session or turn the results into a browser report, all from the CLI.
    media: codex
    prompt: Watch the status page and tell me when uploads reopen.
    reply: Uploads reopened at 10:42.
    links:
      - label: Overview
        url: https://dev.byebyebryan.com/codex-plus/
      - label: Walkthrough
        url: https://dev.byebyebryan.com/codex-plus/walkthrough/
      - label: Code
        url: https://github.com/byebyebryan/codex-plus
  - name: Desk displays
    id: desk-displays
    legacy_id: project-6
    kind: Embedded hardware
    description: I swipe through Linux notifications on one ESP32 screen. A second, reflective screen shows which Codex sessions need me.
    media: displays
    scenes:
      - label: Notifications
        image: /assets/projects/notification-panel.png?v=79b335adc9
        motion: /assets/projects/notification-panel.gif?v=add232c35a
        width: 640
        height: 172
        alt: A clock and system readings beside sample notifications in English and Simplified Chinese, with touch controls to browse or dismiss them.
        caption: Touch LCD · simulated notifications
      - label: Agent dashboard
        image: /assets/projects/rlcd-roster.png?v=7bdf6cb770
        motion: /assets/projects/rlcd-dashboard.gif?v=8b73aadf21
        width: 400
        height: 300
        alt: A monochrome list shows which example Codex sessions are blocked, waiting or working.
        caption: Reflective LCD · fictional sessions
    links:
      - label: Notification panel
        url: https://github.com/byebyebryan/esp32-349/tree/main/projects/notification-panel
      - label: Agent dashboard
        url: https://github.com/byebyebryan/esp32-rlcd/tree/main/projects/agent-dashboard
  - name: Bryan’s Linux
    id: bryan-linux
    legacy_id: niri-plus
    kind: Desktop shell
    description: I built my Arch Linux desktop around Niri, a browser and a terminal. See how I switch between machines, pick up an agent session and change everyday settings from the keyboard.
    media: desktop
    scenes:
      - label: Workspace
        image: /assets/projects/niri-workspace.png?v=bb94849f2a
        alt: Chrome shows the Bryan’s Linux controls guide beside a terminal checking the public examples.
        caption: Bryan’s Linux · development preview
      - label: Agent picker
        image: /assets/projects/niri-agents.png?v=e58b730174
        alt: A Rofi picker showing example agent windows and hosts over the tiled desktop.
        caption: Agent Plus · fictional hosts and windows
      - label: Audio
        image: /assets/projects/niri-audio.png?v=0575adab90
        alt: A keyboard-operated Rofi menu with audio outputs, inputs and device actions.
        caption: Arch reference desktop · audio controls
    links:
      - label: Visit the site
        url: https://linux.byebyebryan.com/
      - label: Setup guide
        url: https://linux.byebyebryan.com/setup/
      - label: Code
        url: https://github.com/byebyebryan/bryan-linux
    related:
      - label: Rofi launchers
        id: project-8
        url: https://linux.byebyebryan.com/reference/#launchers
        detail: Pick a host, a tmux session or an agent.
      - label: Fleet Plus
        id: project-7
        url: https://dev.byebyebryan.com/fleet-plus/
        detail: Follow Codex sessions across machines.
tools:
  - name: remote-chrome
    description: Run Chrome on another Linux machine. Waypipe brings the window to your desktop while the browser profile stays remote.
    url: https://github.com/byebyebryan/remote-chrome
  - name: lazy-serializable
    description: Declare a C++20 struct’s fields once and read or write JSON, text and binary data with a single header.
    url: https://github.com/byebyebryan/lazy-serializable
---
