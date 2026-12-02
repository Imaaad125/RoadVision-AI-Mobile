# Security review — December 2, 2026

Removed unnecessary overlay and broad Android storage permissions and the optional ngrok development dependency. APK v1 signature was verified using apksigner. Keep the existing signing key.

npm audit reports six remaining findings (three moderate, three high), associated with Expo build tooling: glob 13.0.7, minimatch 10.2.6 and zod 3.25.76 plus dependent packages. npm proposes an incompatible Expo SDK 52 downgrade; do not use audit fix --force. Patched major versions require compatibility validation before adoption. These findings remain open; passing Expo Doctor does not establish security. Use trusted build inputs and review upstream fixes before public release.

Standalone APK installation and Play Protect acceptance remain unverified. Report vulnerabilities to the developer contact in PRIVACY.md.
