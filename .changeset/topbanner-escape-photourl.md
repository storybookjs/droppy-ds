---
'@droppy-ui/design-system': patch
---

Escape `photoUrl` for CSS string syntax in `TopBanner` so URLs containing double quotes, backslashes, or line breaks render as background images instead of being silently discarded.
