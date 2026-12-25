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

# Batch tag a directory with auto-detected volume numbers and exported sidecars
kodango cbz --dir "./Manga" --series "Complete series title" --auto-volume --export-sidecar --in-place

# Audit a directory for missing catalog IDs and chapters (CBZ & EPUB NCX/nav XHTML)
kodango inspect --dir "./Library"
```

## Safe Defaults

- Writes to a **new output file** by default (use `--in-place` to modify in place; an exclusive `.bak` backup is always created, cannot be overwritten by `--force`, and is cleaned up automatically if rewriting fails before commit).
- Batch commands skip previously generated `*.dango.cbz` / `*.dango.epub` copies.
- `--dry-run` never writes any files.
- Preserves existing EPUB resources, TOC, ISBN, manifest/spine, XML namespace-qualified attributes, and keeps `mimetype` first and uncompressed.
- Preserves capitalized media types (`Manhwa`, `Manga`, `Manhua`, `Novel`), strips legacy type aliases (`Light Novel`, `Novela Ligera`, `Web Novel`) when overriding `--media-type`, and parses decimal Calibre `calibre:series_index` values (e.g. `6.0`).
- `--from-sidecar` accepts UTF-8 BOM, string or numeric catalog IDs, and `"series"` as an alias for `"title"`.
- Preserves unrelated `ComicInfo.xml` and sidecar JSON fields.
- ComicInfo pages are **0-based**; CLI and sidecar JSON pages are **1-based**.
