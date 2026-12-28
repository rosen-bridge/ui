# @rosen-ui/asset-data-adapter

## 0.6.0

### Minor Changes

- Replace `getAllTokensTotalSupply` with `getTotalSupplies(tokenIds)` and make `getRawTotalSupply` take a token id

## 0.5.1

### Patch Changes

- Patch ethers to ignore invalid EIP-7702 authorization tuples instead of failing to fetch the whole block
- Store zero-balance tokens as an empty balance list

## 0.5.0

### Minor Changes

- Add HandshakeExplorerDataAdapter for collecting native Handshake balances from the Handshake explorer

### Patch Changes

- Update dependencies
  - @rosen-ui/constants@1.2.0
  - @rosen-ui/types@0.5.2

## 0.4.0

### Minor Changes

- Add FiroExplorerDataAdapter for collecting native Firo balances from the Firo explorer

## 0.3.0

### Minor Changes

- Add BitcoinRunesDataAdapter for collecting info from runes blockchain.

### Patch Changes

- Fix a bug related to wrong offset for AbstractEvmRpcDataAdapter
- Update dependencies
  - @rosen-bridge/abstract-logger@4.0.0
  - @rosen-bridge/extended-typeorm@1.1.0
  - @rosen-bridge/tokens@6.0.0
  - @rosen-clients/cardano-koios@3.1.3
  - @rosen-clients/ergo-explorer@2.1.3
  - @rosen-clients/rate-limited-axios@2.0.1
  - ethers@6.16.0

## 0.2.0

### Minor Changes

- add `AssetDataAdapterService` to provide unified blockchain data adapters and assets total-supply tracking
- Update supported node version to the 22.18.0 and update rosen-clients versions

### Patch Changes

- Update dependencies
  - @rosen-bridge/abstract-logger@3.0.1
  - @rosen-bridge/tokens@4.0.1
  - @rosen-ui/constants@1.0.0
