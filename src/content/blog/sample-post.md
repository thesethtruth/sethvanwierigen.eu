---
title: "Sample post"
description: "Placeholder text to show what a post looks like. Delete this file and the blog disappears from the site."
pubDate: "2026-12-30"
---

This is a sample post. It exists so the blog has something to show, and so you can judge headings, lists, quotes and code in this design.

## Publishing a post

Add a Markdown or MDX file to `src/content/blog/`. The filename becomes the address. Every post needs three fields:

- `title`
- `description`, shown in the post list
- `pubDate`

Set `draft: true` to keep a post out of the build. You still see drafts when you run the site locally.

> A quote looks like this. It can run over more than one line without falling apart.

### Code

```python
import pypsa

n = pypsa.Network("network.nc")
n.optimize(solver_name="highs")
```

### Tables

| Scenario | Wind | Solar |
| --- | ---: | ---: |
| Example A | 10 | 20 |
| Example B | 15 | 12 |

Links look like [this one to PyPSA](https://pypsa.org). Remove this file when the first real post is ready.
