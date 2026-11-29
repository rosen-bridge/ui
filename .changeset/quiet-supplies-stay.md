---
'@rosen-ui/asset-aggregator': minor
---

Add nullable `totalSupply` column to `TokenEntity`.
Add `getAll` and `setTotalSupplies` to `TokenAction`.
Make `AssetAggregator.update` read total supplies from the database instead of taking them as a parameter.
