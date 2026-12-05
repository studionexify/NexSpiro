# NexSpiro Orca — internal fork

Internal fork of [OrcaSlicer](https://github.com/OrcaSlicer/OrcaSlicer) (AGPL-3.0), used only inside the company.

## Rules (keep the AGPL from applying)
- This repo stays **private**. Do not give the app or its source to anyone outside the company. That includes contractors, customers and friends.
- Do not run it as a website or online service that outsiders can use.
- The 3MF and G-code files it makes are ours to sell. The AGPL does not cover a program's output.
- Keep `LICENSE.txt` and the existing copyright notices.

## Build
- Windows: `build_win.bat` (needs Visual Studio 2022). See `doc/` and the upstream wiki.
- macOS: `./build_release_macos.sh`
- Linux: `./build_linux.sh -u` (system packages, once), then `./build_linux.sh -dsi`

## Where our work goes
- Toolpaths: `src/libslic3r/` (`PerimeterGenerator.cpp`, `Arachne/`, `Fill/`, `GCode.cpp`, `GCode/`).
- 3MF: `src/libslic3r/Format/bbs_3mf.cpp`.
- Put new modules in their own files, and mark each change to upstream code with `// NEXSPIRO:`. This keeps merges from upstream easy.

## Pull upstream updates
```bash
git remote add upstream https://github.com/OrcaSlicer/OrcaSlicer.git   # once
git fetch upstream && git merge upstream/main
```
