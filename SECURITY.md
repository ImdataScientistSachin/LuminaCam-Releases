# Security Policy

## Privacy & Local Execution Guarantee
LuminaCam is a **100% offline, on-device** AI virtual camera ISP:
- Live webcam frames stay strictly in RAM and are **never written to disk**.
- Clicking **Close (`X`)** or **Pause** physically releases `cv2.VideoCapture` so your hardware webcam LED turns **OFF**.
- Zero cloud uploads, zero accounts, zero analytics telemetry.
- All bundled third-party libraries and pretrained models are audited under OSI-permissive or commercially-permissive licenses (see [LICENSES.md](./LICENSES.md) and [THIRD_PARTY_NOTICES.txt](./THIRD_PARTY_NOTICES.txt)).

## Local Studio Server Hardening
LuminaCam's Studio UI communicates with the local backend over `127.0.0.1` only (never `0.0.0.0`):
- **Per-launch 256-bit CSRF token (`X-LuminaCam-Token`):** Generated randomly via `secrets.token_urlsafe(32)`, injected into the served HTML in memory, and verified in constant time on every mutating `POST /api/*` request **and** on `/preview.mjpg?token=...` (blocking cross-site `<img>` viewfinder leaks).
- **Host, Origin, & Fetch-Metadata validation:** Rejects non-localhost `Host` headers (DNS rebinding), cross-origin `Origin` headers, and `Sec-Fetch-Site: cross-site` requests with `403 Forbidden`.
- **Input & Resource Limits:** Rejects JSON control bodies over 64 KiB (`413`), rejects non-dict JSON and `NaN`/`Infinity` values (`400`), and caps concurrent `/preview.mjpg` clients (`429`).
- **Defense-in-depth HTTP headers:** Sends `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and `Cache-Control: no-store`.

## Installer Integrity, Privilege Safety & Rollback Protection
- `LuminaCamVirtualFilter64.dll` is compiled with MSVC stack security cookies (`/GS`), staged inside Administrator-protected `C:\Program Files\LuminaCam\driver\` (eliminating standard-user `ProgramData` DLL hijack vectors), and registered via true 64-bit `System32\regsvr32.exe` (`DisableX64FSRedirection`).
- The NSIS installer launches `LuminaCam.exe` **de-elevated** as the logged-in standard user via `Explorer.exe` so WebView2 never runs with elevated Administrator privileges.
- An **anti-downgrade guard** (`VersionCompare`) blocks older installers from silently overwriting a newer installed version unless explicitly uninstalled first.
- Verify any downloaded `LuminaCam-Setup-x64.exe` against its published `SHA256SUMS.txt`:
  ```powershell
  Get-FileHash .\LuminaCam-Setup-x64.exe -Algorithm SHA256
  ```
- **Code Signing Policy:** LuminaCam publishes verified SHA-256 checksums on every release and is structured for clean-runner CI builds to qualify for Authenticode signing (SignPath Foundation for OSS or commercial code signing). Until an Authenticode certificate is active, releases are transparently labeled unsigned with verified SHA-256 hashes.

## Reporting a Vulnerability
If you discover a security vulnerability in LuminaCam (including local API bypasses, DLL hijacking, or installer privilege issues):
1. **Do not** open a public GitHub issue with exploit details.
2. Report privately via **GitHub Security Advisories** (`Security -> Advisories -> Report a vulnerability`).
3. Include reproduction steps, affected version (`LuminaCam-Setup-x64.exe` SHA-256 or commit hash), and impact. We aim to acknowledge reports within 72 hours and ship a verified fix with a new release checksum.
