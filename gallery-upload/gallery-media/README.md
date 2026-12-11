# GALLERY MEDIA

Everything shown on the website's Gallery page (About > Gallery, or /gallery) lives in this folder.

```
wonderdogatx-mockup/          <- the GitHub repo (and the same folder on your computer)
├── index.html                <- the website
├── gallery/
│   └── index.html            <- makes /gallery open the Gallery page (don't edit)
└── gallery-media/
    ├── gallery.js            <- THE LIST: one entry per photo/video shown on the page
    ├── photos/               <- .jpg / .webp images (and video poster images)
    └── videos/               <- short .mp4 clips (under 25 MB each)
```

## Adding something (3 steps)
1. Drop the file into `photos/` or `videos/`. Name it `YYYY-MM-DD-short-description.jpg` (lowercase, dashes, no spaces).
2. Open `gallery.js`, copy a template line, paste it at the top of the list, delete the `//`, and fill it in.
3. Commit + push (GitHub Desktop) or upload both files on github.com. Live in ~1 minute.

## File size rules
- Photos: about 1600 px on the long side, under 500 KB (squoosh.app or tinypng.com shrink them for free).
- Videos: GitHub's web uploader stops at 25 MB per file and the repo should stay under 1 GB total.
  Short clips (720p, under 30 sec) can go in `videos/`. Longer training recaps belong on YouTube or Instagram;
  add them to the list as `type: "youtube"` or `type: "instagram"` so they play right on the page without using repo space.
- Originals (full-size camera files, raw footage) stay in your local archive / Google Drive, not in this folder.
