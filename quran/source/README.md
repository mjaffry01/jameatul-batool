---
license: agpl-3.0
base_model: sysofwan/hifzguide-muaalem-mini
language: ar
library_name: onnx
pipeline_tag: automatic-speech-recognition
tags:
  - quran
  - tajweed
  - phoneme-recognition
  - ctc
  - onnx
  - int4
---

# Muaalem mini: int4 ONNX for the browser

This is an ONNX export, with 4-bit weight quantisation, of [`sysofwan/hifzguide-muaalem-mini`](https://huggingface.co/sysofwan/hifzguide-muaalem-mini), a distilled student of [`obadx/muaalem-model-v3_2`](https://huggingface.co/obadx/muaalem-model-v3_2). The Itqan Quran recitation app uses it to check tajweed on the user's device with onnxruntime-web.

| File | Quantisation | Size |
|---|---|---|
| `mini_int4.onnx` | MatMulNBits, 4-bit, block size 32, symmetric; other weights fp32 | about 133 MB |

- **Input** `input_features`: float32 `(1, frames, 160)`. These are SeamlessM4T features (80 mel bins, stride 2) at 16 kHz, as produced by the feature extractor of `obadx/muaalem-model-v3_2`.
- **Output** `log_probs`: float32 `(1, ceil(frames / 2), 43)`. This is a log-softmax over the 43 phoneme classes, with id 0 as the CTC blank. Decode greedily.

## Run it in 5-second windows

The distilled model was trained on 5-second clips, and it degrades badly on longer input. Run it in windows of 250 feature frames with a hop of 200, start each window on an even frame, and blend the overlapping outputs (Itqan uses triangular weights). Then decode the blended log-probabilities.

On the evaluation below, running whole segments instead of windows raised the number of falsely flagged words from 7 to 84.

## Evaluation

The evaluation used 92 recitations (46 ayat each by Mishary Alafasy and Mahmoud Khalil Al-Husary, from EveryAyah), which is 644 words. The audio was segmented and aligned by Itqan's own pipeline. Because the reciters are masters, every tajweed flag counts as a false alarm.

| Model | Size | Words with a tajweed flag | Phoneme agreement with the full model | CPU time |
|---|---|---|---|---|
| `obadx/muaalem-model-v3_2`, int4 | 427 MB | 5 | (reference) | 1,637 s |
| This model, windowed | 133 MB | 7 | 98.6% | 415 s |
| This model, whole segments | 133 MB | 84 | 93.1% | 314 s |

This measures false alarms only. It does not measure how often real mistakes are caught.

The fp32 export was checked against PyTorch at 250, 400 and 2,595 feature frames: the maximum difference was 0.0000, and the best phoneme was the same on 100% of frames. The int4 file in this repository picks the same best phoneme as PyTorch on 100%, 99.0% and 99.5% of frames at those lengths. In the browser (onnxruntime-web 1.22), the WebGPU and WASM back ends gave identical phonemes on five test clips.

## Changes from the original

Made on 28 November 2026 for Itqan: the model was wrapped to output a log-softmax over the phoneme head only, exported to ONNX (opset 17, dynamic length), and its MatMul weights were quantised to 4 bits. No weights were retrained.

## Licence and attribution

The weights are licensed under **AGPL-3.0**, as in the original repository; `LICENSE` and `NOTICE.md` are copied from it unchanged. The model was trained on [`FaisaI/tadabur`](https://huggingface.co/datasets/FaisaI/tadabur) (CC BY-NC 4.0), so it is for non-commercial use only. The architecture and lineage come from obadx's Quran Muaalem and from `facebook/w2v-bert-2.0`.
