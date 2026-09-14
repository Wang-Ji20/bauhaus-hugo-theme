---
title: "BibTex Cleaner: Automatic Citation Normalization"
date: 2026-02-10
tags: ["Python", "CLI", "Academic Tools"]
description: "Strip unwanted fields from Google Scholar / DBLP BibTeX exports, and normalize venue abbreviations and arXiv formatting."
---

## Why this tool?

BibTeX records exported directly from Google Scholar or DBLP often present recurring issues:
1. They include bloated redundant fields (such as `abstract`, `publisher`, `doi`, `keywords`);
2. Conference names are inconsistent (e.g., `CVPR` vs `Proceedings of the IEEE/CVF...`);
3. Missing proper Unicode special character escaping for author names.

```bash
# Install and usage
pip install bibcleaner-cli
bibcleaner input.bib -o clean.bib --standard cvpr,iclr,neurips
```

