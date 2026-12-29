# Build the Windows installer (cloud Windows build)

This project includes a GitHub Actions workflow so the Windows installer can be built on a clean Windows runner. This avoids relying on the local npm/Electron setup that failed on the development PC.

1. Create a GitHub repository and upload the contents of this folder to it (the `.github/workflows/build-windows.yml` file must be included).
2. In the repository, open **Actions**.
3. Select **Build GlassWave for Windows**.
4. Choose **Run workflow** and confirm.
5. When the run finishes successfully, open that run and download the artifact named **GlassWave-Windows-Installer-v0.2.1**.
6. Extract the downloaded artifact ZIP. It contains `GlassWave-Setup-0.2.1.exe`.

The workflow uses Node.js 22 on a hosted Windows machine, installs the project dependencies there, runs `npm run dist`, and uploads the installer. The source ZIP is not itself an installer. The installer is not yet built or tested until this workflow completes successfully.
