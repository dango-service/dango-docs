---
title: "Kodango CLI (CBZ / EPUB / Sidecar)"
---

The `kodango` CLI is a standalone, standard-library-only Go executable for **Windows x64** and **Linux x64** that prepares CBZ, EPUB, and sidecar metadata offline — no runtime or network access required.

## Common Commands

```sh
# Tag an EPUB light novel
kodango epub "Novel.epub" --series "Complete series title" --media-type novel --volume 6 --mal-id 129988 --anilist-id 133484

# Tag a CBZ manga/manhwa
kodango cbz "Comic Vol. 2.cbz" --series "Complete series title" --media-type manhwa --mal-id 121496 --anilist-id 105398

# Rebuild CBZ chapter bookmarks from image folders (including fractional chapters like 3.5)
kodango cbz "Comic.cbz" --rebuild-chapters

# Create or update a sidecar JSON file
kodango sidecar "Book.epub" --series "Complete series title" --media-type novel --mal-id 129988

# Inspect resulting metadata without writing files
kodango inspect "Novel.dango.epub"
```

## Safe Defaults

- Writes to a **new output file** by default (use `--in-place` to modify in place; an exclusive `.bak` backup is always created and cannot be overwritten by `--force`).
- `--dry-run` never writes any files.
- Preserves existing EPUB resources, TOC, ISBN, manifest/spine, XML namespace-qualified attributes, and keeps `mimetype` first and uncompressed.
- Preserves unrelated `ComicInfo.xml` and sidecar JSON fields.
- ComicInfo pages are **0-based**; CLI and sidecar JSON pages are **1-based**.
