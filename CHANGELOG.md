# Changelog

All notable changes to **LuminaCam** are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and Semantic Versioning.

## [0.1.0] - 2026-12-29

### Added
- **1-Click Windows 64-Bit Installer (`LuminaCam-Setup-x64.exe`):** Commercial-free NSIS 3 installer bundling the compiled desktop runtime, 5 audited AI models (`2.26 MB`), MSVC `/GS`-hardened `LuminaCamVirtualFilter64.dll` staged in Admin-only `C:\Program Files\LuminaCam\driver\` and registered with true 64-bit `System32\regsvr32.exe`, de-elevated launch via `Explorer.exe`, anti-downgrade guard, built-in *How to Use LuminaCam* wizard guide, and clean uninstaller.
- **Native Desktop App & System Tray (`src/luminacam/desktop_app.py`, `src/luminacam/win_tray.py`):** Edge WebView2 desktop window, single-instance mutex with rapid-relaunch grace window, rotating `%APPDATA%\LuminaCam\luminacam.log`, 64-bit-safe pure-Win32 System Tray icon, and deterministic exit that physically turns the webcam LED off when clicking Close (`X`) or Pause.
- **Zero-`ffmpeg` Native Camera Discovery (`src/luminacam/auto_doctor/discovery.py`):** DirectShow COM device enumeration preserving raw moniker indices with timed `ffmpeg` fallback.
- **Hardened Local Studio Server (`src/luminacam/ui/studio_server.py`):** Per-launch 256-bit `X-LuminaCam-Token` required on all `POST /api/*` routes and `/preview.mjpg`, strict `Host`/`Origin`/`Sec-Fetch-Site` validation, `NaN`/non-dict JSON rejection, 64 KiB body cap, concurrent preview client cap, `Content-Security-Policy` + `X-Frame-Options: DENY` headers, sequence-gated `Q82` MJPEG streaming, and automatic UI stream reconnect.
- **Factory-First Optical ISP & Lazy Hybrid GPU Engine:** Native `1280x720 @ 30 FPS` `CAP_MSMF` capture (with `CAP_DSHOW` override for manual UVC / multi-cam indices), Face Optical Rescue (`+3.0 dB` face SNR), MIT `SCI` low-light Retinex, OpenCV `YuNet` (`BlazeFace` fallback), on-demand `SelfieSegmenter` bokeh, lazy background DirectML DXGI auto-probing (`2xNomosUni` SPAN, `19.91 ms` P50 on GTX 1650), and thread-safe `38.0 ms` Thermal Watchdog.
- **Animated Download Website (`website/`):** Precision Cinema Instrument 1-page site with 60 FPS auto-sweeping Optical Split Viewfinder, INR/USD Pay What You Want module, Cloudflare Pages `_headers`, and GitHub Pages auto-deploy workflow (`.github/workflows/pages.yml`).
- **Release Governance & Benchmarks:** `LICENSE` (MIT), `SECURITY.md`, `THIRD_PARTY_NOTICES.txt`, `.github/workflows/release.yml`, and [docs/benchmarks/V1_BENCHMARK_WHITEPAPER.md](./docs/benchmarks/V1_BENCHMARK_WHITEPAPER.md).
