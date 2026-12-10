---
'@rosen-ui/asset-aggregator': patch
---

Remove stale locked and bridged asset rows by their full primary key (`tokenId` + `address` / `tokenId` + `chain`) instead of by `tokenId` only
