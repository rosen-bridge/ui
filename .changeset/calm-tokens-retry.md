---
'@rosen-ui/asset-data-adapter': minor
---

Replace `getAllTokensTotalSupply` with `getMissingTotalSupplies`, which fetches only tokens without a stored total supply, returns raw amounts and never throws on a per-token failure
