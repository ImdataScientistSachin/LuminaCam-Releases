<div align="center">

<a href="https://imdatascientistsachin.github.io/LuminaCam-Releases/">
  <img src="./assets/banner.svg" alt="LuminaCam — Studio Optics for Everyday Windows Laptop Webcams" width="100%" />
</a>

<br />

[![Download Windows x64](https://img.shields.io/badge/Download-Windows%20x64%20(96.4%20MB)-f59e0b?style=for-the-badge&logo=windows&logoColor=07090d)](https://github.com/ImdataScientistSachin/LuminaCam-Releases/releases/latest/download/LuminaCam-Setup-x64.exe)
[![Live Showcase](https://img.shields.io/badge/Interactive-Download%20Website-10b981?style=for-the-badge&logo=googlechrome&logoColor=07090d)](https://imdatascientistsachin.github.io/LuminaCam-Releases/)
[![Release](https://img.shields.io/badge/Release-v0.1.0-1e293b?style=for-the-badge)](https://github.com/ImdataScientistSachin/LuminaCam-Releases/releases/latest)

![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%2F%2011%2064--bit-0f172a?style=flat-square)
![Frame Rate](https://img.shields.io/badge/Output-1280x720%20%40%2030.0%20FPS-0f172a?style=flat-square)
![Offline](https://img.shields.io/badge/Cloud%20Uploads-0%20Bytes%20(100%25%20Local)-10b981?style=flat-square)
![Privacy](https://img.shields.io/badge/Privacy-True%20Hardware%20LED--Off-f59e0b?style=flat-square)
![Price](https://img.shields.io/badge/Price-Free%20Forever-0f172a?style=flat-square)

**Turn your dark, grainy, foggy built-in laptop webcam into a crisp 30.0 FPS studio camera.**<br />
*Engineered specifically for everyday Intel UHD & GTX laptops — no RTX GPU, no NPU, no account, zero cloud uploads.*

[Download Installer](https://github.com/ImdataScientistSachin/LuminaCam-Releases/releases/latest/download/LuminaCam-Setup-x64.exe) · [Interactive Website](https://imdatascientistsachin.github.io/LuminaCam-Releases/) · [Verify SHA-256](#verify-installer-integrity-sha-256) · [Security Policy](./SECURITY.md) · [Changelog](./CHANGELOG.md)

</div>

---

## Why LuminaCam Exists

Most laptop webcams collapse to **15 FPS**, drown faces in purple/green chroma noise, and wash out in dim or backlit rooms — yet popular AI camera tools lock out everyday laptops:

| Capability | Built-in Webcam | NVIDIA Broadcast | Windows Studio Effects | **LuminaCam** |
| :--- | :---: | :---: | :---: | :---: |
| Runs on everyday Intel UHD / AMD / GTX laptops | Yes | No *(RTX required)* | No *(Copilot+ NPU required)* | **Yes (Tier 0–2 Adaptive)** |
| Unlocks true **30.0 FPS** in dim rooms | Drops to 15 FPS | Depends on sensor | Depends on sensor | **Yes (Factory-First UVC)** |
| Real-time chroma denoise & face optical rescue | No | Partial | No | **Yes (`18.7 ms` CPU)** |
| Optional DirectML GPU 2x neural face detail | No | RTX only | No | **Yes (Any DX12 GPU)** |
| **True Hardware LED-Off Privacy** on Pause / Close | N/A | Keeps camera active | Keeps camera active | **Yes (Releases Hardware)** |
| **100% Offline** · Zero account · Free forever | Yes | Yes | Yes | **Yes (0 bytes network)** |

---

## Core Optical & Privacy Features

- **Factory-First 30.0 FPS Capture:** Prevents dim-room laptop sensors from throttling down to sluggish 15 FPS while matching native Windows Camera color fidelity.
- **Single-Pass YCrCb Optical Rescue (`18.7 ms` CPU):** Strips purple/green color blotches (`-29%` to `-44%` chroma noise) and milky lens haze without plastic skin smearing.
- **Face Optical Rescue & Auto-Exposure Metering:** Tracks your face locally via YuNet (`93%+` live confidence) to meter exposure and clarity strictly on your face (`+3.0 dB` face SNR) instead of blowing out bright windows behind you.
- **Optional DirectML GPU 2x Neural Detail:** Automatically selects your fastest DX12 GPU when enabled for real-time `2xNomosUni` face detail, while staying in **zero-VRAM standby** when turned off.
- **Staggered Portrait Optics:** Real-time background bokeh, 3D studio key light, and smooth deadzone tripod auto-framing with live **Before | After** optical split-screen comparison.
- **True Hardware LED-Off Privacy:** Clicking **Pause** or **Close (`X`)** physically releases your webcam handle so your laptop's camera LED turns off immediately while sending a clean *"LuminaCam Paused"* slate to meeting apps.
- **Built-in Auto-Doctor:** Detects camera busy locks, Windows privacy switches, and hardware shutter covers (`Fn+F10`) automatically with plain-English fixes.

---

## Verified Hardware Benchmarks (`1280x720 @ 30.0 FPS`)

Measured under clean-idle conditions on a mid-range laptop (**Intel Core i5-10300H**, **Intel UHD Graphics**, **NVIDIA GTX 1650 4 GB**, `33.33 ms` frame budget):

| Studio Profile | Active Compute Tier | P50 Latency | P95 Latency | Sustained Capacity | Thermal Throttles |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Clean Studio** *(Face Optical Rescue + Chroma Denoise)* | Tier 0 · CPU AVX2 | **`18.72 ms`** | **`22.89 ms`** | **`50.9 FPS`** | `0` |
| **Hybrid GPU Studio** *(Face Rescue + 2x Neural Detail)* | Tier 2 · DirectML dGPU | **`22.11 ms`** | **`28.35 ms`** | **`43.1 FPS`** | `0` |
| **Dark Room + Full Portrait Bokeh** *(SCI + SPAN + Bokeh)* | Tier 2 · DirectML dGPU | **`28.94 ms`** | **`34.99 ms`** | **`33.6 FPS`** | `0` |

> **DirectML Auto-Routing:** On hybrid laptops, LuminaCam automatically benchmarks DX12 adapters and routes neural face detail to the fastest GPU (`17.92 ms` GTX 1650 DirectML vs `156.48 ms` Intel UHD vs `288.30 ms` CPU) with a rolling `38.0 ms` thermal safety watchdog.

---

## 60-Second Setup (Zero Terminal · Zero Python)

1. **Download & Run [`LuminaCam-Setup-x64.exe`](https://github.com/ImdataScientistSachin/LuminaCam-Releases/releases/latest/download/LuminaCam-Setup-x64.exe)** (`96.4 MB`, zero-reboot installer).
   - Setup registers **`LuminaCam Virtual Camera`** automatically and includes a built-in Quick Start guide.
2. **Select `LuminaCam Virtual Camera`** inside **Zoom**, **Google Meet**, **Microsoft Teams**, **Discord**, **Slack**, or **OBS Studio**.
   - *(Tip: If a meeting app was already open during first install, restart that app once so it detects the new virtual camera.)*
3. **Minimize (`_`) vs. Close (`X`):**
   - Click **Minimize (`_`)** to keep LuminaCam running cleanly in your system tray during calls.
   - Click **Close (`X`)** (or **Pause**) anytime to shut off your webcam LED immediately.

---

## App & System Compatibility

| Supported Video Apps | System Requirements |
| :--- | :--- |
| **Zoom** · **Google Meet** · **Microsoft Teams** | **OS:** Windows 10 or Windows 11 (64-bit x64) |
| **Discord** · **OBS Studio** · **Slack** · **WebRTC** | **CPU:** Any modern x64 CPU with AVX2 (Intel / AMD) |
| Any standard DirectShow webcam consumer | **GPU:** Optional DX12 GPU (Intel UHD / AMD / NVIDIA) for 2x Face Detail |
| | **Disk / Net:** ~350 MB installed · **0 bytes** internet required |

---

## Verify Installer Integrity (SHA-256)

Every release ships with a clean [`SHA256SUMS.txt`](https://github.com/ImdataScientistSachin/LuminaCam-Releases/releases/latest/download/SHA256SUMS.txt) checksum. Before running the installer, verify it in PowerShell:

```powershell
Get-FileHash .\LuminaCam-Setup-x64.exe -Algorithm SHA256
```

**Expected `v0.1.0` SHA-256:**
```text
536f4f590aba52b553d6a90f5a87018fbfe3c797f764a25a4e9d0093d0da899b
```

---

## Security & Privacy Architecture

- **100% Local Processing:** Video frames never leave your PC. Zero analytics, zero telemetry, zero accounts.
- **Hardened Local Studio API:** Bound strictly to `127.0.0.1` with per-session 256-bit `X-LuminaCam-Token` CSRF authentication, strict `Host`/`Origin`/`Sec-Fetch-Site` validation, CSP headers, and tokenized `/preview.mjpg` streaming.
- **Hardened Installer & Driver:** Virtual camera DLL compiled with MSVC `/GS` stack-cookie protection, staged inside Admin-only `Program Files\LuminaCam\driver\`, anti-downgrade version guard, de-elevated app launch, and **zero forced reboots**.

---

## Frequently Asked Questions

<details>
<summary><strong>Windows SmartScreen says "Windows protected your PC" — is this safe?</strong></summary>

Yes. Brand-new independent Windows installers show SmartScreen until Authenticode signing reputation builds. Verify the exact SHA-256 checksum above (`Get-FileHash`), then click **More info → Run anyway**.

</details>

<details>
<summary><strong>Why did my webcam light turn off when I clicked Close (X)?</strong></summary>

That is **True Hardware LED-Off Privacy** working as designed. Closing LuminaCam exits cleanly and releases your physical camera so nothing runs secretly in the background. To keep your enhanced camera active during a call, click **Minimize (`_`)** instead.

</details>

<details>
<summary><strong>Do I need an NVIDIA RTX graphics card?</strong></summary>

No. LuminaCam's **Studio Clean** and **Dark Room** optical pipelines run at **30.0 FPS** on standard laptop CPUs and Intel UHD integrated graphics. If your laptop also has a GTX / RTX / Radeon DX12 GPU, you can optionally toggle **2x Face Detail**.

</details>

<details>
<summary><strong>How do I uninstall LuminaCam completely?</strong></summary>

Open **Windows Settings → Apps → Installed Apps → LuminaCam → Uninstall** (or *Start Menu → LuminaCam → Uninstall LuminaCam*). It cleanly unregisters `LuminaCam Virtual Camera` and removes all installed files without requiring a restart.

</details>

---

<div align="center">

[Download Website](https://imdatascientistsachin.github.io/LuminaCam-Releases/) · [Latest Release](https://github.com/ImdataScientistSachin/LuminaCam-Releases/releases/latest) · [Security Policy](./SECURITY.md) · [Changelog](./CHANGELOG.md) · [Third-Party Notices](./THIRD_PARTY_NOTICES.txt)

<sub>LuminaCam · 100% Local AI Virtual Camera for Windows · Built with respect for your hardware and privacy.</sub>

</div>
