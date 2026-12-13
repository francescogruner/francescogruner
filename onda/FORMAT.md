# ONDA optical format · version 2

One wave carries one independent mono Ogg Opus or PCM WAV file. A set of waves is ordered by a zero-based sequence number. The studio creates one to four strips. The reader also recognizes older eight-strip v2 sets. The on-paper version is independent of the studio release number.

## Optical layout

All coordinates are in cells. A full strip is 1072 × 368. The data rectangle starts at (24, 24) and measures 1024 × 320. Four black 12 × 12 markers are centered at (12, 12), (1060, 12), (1060, 356) and (12, 356). Intermediate 6 × 6 markers track small edge distortions. The printed PNG uses four pixels per cell. The A4 export uses two pixels per cell at 300 dpi.

Start at the two rows on either side of the horizontal center. Each byte occupies four columns in the upper row and the matching four columns in the lower row. Visit columns left to right, high bit first, upper row first. Black represents one. After 256 bytes move both rows one step away from the center. For the body, skip any column group outside the stored envelope. The header occupies the entire first row pair. Unused cells remain white.

## Header

Decode the first 256 bytes as two interleaved Reed–Solomon codewords to get 192 header bytes. Multi-byte numeric header fields use big endian.

| Offset | Bytes | Contents |
| --- | ---: | --- |
| 0 | 4 | ASCII `ONDA` |
| 4 | 1 | Version 2 |
| 5 | 1 | Geometry 1 |
| 6 | 1 | Strip index starting at zero |
| 7 | 1 | Number of strips |
| 8 | 4 | Audio file length without padding |
| 12 | 32 | SHA-256 of this strip’s audio file |
| 44 | 128 | Half-height for each group of eight columns, from 4 to 160 |
| 172 | 16 | First 16 bytes of SHA-256 of all unpadded audio files concatenated in order |
| 188 | 2 | Body codeword count, 1 to 300 |
| 190 | 2 | Clip length in milliseconds |

## Error correction and integrity

Split the body into 96-byte blocks and zero-pad the last one. Append 32 parity bytes per block using GF(256), primitive polynomial 0x11d, generator roots α⁰ to α³¹, α = 2. Interleave each set independently. For B codewords, emit byte 0 of all B, then byte 1 of all B, and so on to byte 127. The body can carry at most 28,800 bytes of audio per wave. The decoder corrects up to 16 unknown byte errors per codeword and checks the hashes. A damaged marker can prevent detection before error correction.

The envelope follows the audio energy in 128 bins, adjusted to fit the body. The visible outline alone cannot reconstruct the recording. The codes provide integrity checks, no encryption or proof of authorship.

## Implementation and limits

[ONDA.html](ONDA.html) contains the encoder, image sampler, Reed–Solomon codec, SHA-256 fallback, Ogg muxer, PDF writer and bilingual interface. Search for `encodeParts`, `drawStrip`, `decodeStrip`, `scanAll`, `ingest` and `pdfFile`. The mini reader in [reader.html](reader.html) expects one level landscape strip at a time. It checks the SHA-256 hash when the browser exposes Web Crypto. The detailed reader also checks set identity.

AudioEncoder is used when available. The WAV fallback uses unsigned 8-bit PCM at 8 kHz. The browser must support the input and playback codecs. The studio accepts input files up to 64 MiB. Decoding large files or images may exhaust memory on mobile. No audio or photo is sent to a server. Generated PDFs and snapshots contain recoverable audio, so handle them as recordings.

## Developer check

The studio needs no installation. To run the separate test fixture from this folder, use Node 22 or later with the canvas development dependency.

```sh
npm install --no-save --package-lock=false @napi-rs/canvas@0.1.100
node tests/roundtrip.cjs examples/blue-hour.png
```

The test runs the embedded JavaScript with simulated DOM controls and real canvas pixels. It checks correction of 16 corrupt bytes per codeword, exact demo recovery, four-wave PCM, duplicate or reordered images, a mismatched set and a tampered payload. It does not exercise browser permissions, physical prints or a native microphone. For a real trial, print the example, select **Read** and import a fresh phone photo.
