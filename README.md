# channel-dharm-sankat

Public config and scripts for Dharm Sankat on @EpicBharatSaga. The rendering engine and bundled assets are installed from pinned private packages.

| Config | Legacy schedule (IST) | Composition |
|---|---|---|
| `dharm-sankat` | Daily at 08:30 since 2026-11-16 | `EpicBharatSaga`, 1080×1920 |
| `dharm-sankat-long` | Explicit Sundays at 18:30 since 2026-11-22 | `EpicBharatSagaLong`, 1920×1080 |

Requires Node 20+, Python 3.12, ffmpeg/ffprobe and the free Kokoro voice dependencies. Set `PYTHON` to a virtual environment's interpreter if needed:

```sh
python -m pip install kokoro-onnx==0.4.9 soundfile==0.13.1
npm ci && npm run private && npm run check && ./scripts/golden.sh
```

The installer accepts a pinned sibling checkout or uses GitHub access with `GH_DISPATCH_TOKEN`, `WINPLAYBOX_PRIVATE_TOKEN`, or `gh auth token`. Workflows use `WINPLAYBOX_PRIVATE_TOKEN` only to install the private packages.

```sh
npm run due -- --date 2026-12-27
npm run post -- --channel dharm-sankat --n 41
./scripts/golden.sh --case dharm-sankat-long:2
```

Posting always defaults to dry and never uploads. Shadow runs dry at each legacy schedule; missing authored content fails closed just like Remotion. Manual shadow can select a historical date, but the result records when it actually ran.

The default golden suite compares Shorts 41–45 and weekly compilations 2–6. It renders both implementations at full resolution using identical Kokoro WAVs for deterministic scene timing, checks the delivery contract and every frame's SSIM, and checks exact metadata bytes. Both lanes receive the same final −14 LUFS mix without re-encoding video during normalization. Results go under `output/golden/`. The original checkout is never edited; the comparison uses a separate pinned checkout under `.private/`.