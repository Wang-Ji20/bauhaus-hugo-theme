---
title: "BibTex Cleaner: 学术引文条目自动规范化"
date: 2026-02-10
tags: ["Python", "CLI", "Academic Tools"]
description: "去除 Google Scholar / DBLP 导出 BibTeX 中多余的冗余字段，统一会议简称与 ArXiv 格式。"
---

## 为什么写这个工具？

写论文时直接从 Google Scholar 导出的 BibTeX 往往存在以下问题：
1. 包含大量冗余字段（如 `abstract`, `publisher`, `doi` 等）；
2. 会议全称不统一（例如有的写 `CVPR`, 有的写 `Proceedings of the IEEE/CVF...`）；
3. 缺少正确的 Unicode 特殊字符转义。

```bash
# 安装与使用
pip install bibcleaner-cli
bibcleaner input.bib -o clean.bib --standard cvpr,iclr,neurips
```

