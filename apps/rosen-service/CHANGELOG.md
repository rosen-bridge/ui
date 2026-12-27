# @rosen-bridge/rosen-service

## 5.2.0

### Minor Changes

- Refresh the event list view on start and whenever its source tables change
- Store total supply of wrapped tokens in the database once instead of Redis

### Patch Changes

- Update dependencies
  - @rosen-ui/event-list-view@0.1.0
  - @rosen-ui/asset-data-adapter@0.6.0
  - @rosen-ui/asset-aggregator@0.3.0
  - @rosen-ui/data-source@0.5.0
  - @rosen-ui/rosen-statistics@0.1.3

## 5.1.1

### Patch Changes

- Patch ethers to ignore invalid EIP-7702 authorization tuples instead of failing to fetch the whole block
- Update dependencies
  - @rosen-ui/asset-aggregator@0.2.2
  - @rosen-ui/asset-data-adapter@0.5.1
  - @rosen-ui/data-source@0.4.2
  - @rosen-ui/rosen-statistics@0.1.2

## 5.1.0

### Minor Changes

- Integrate Handshake into rosen-service

### Patch Changes

- Update dependencies
  - @rosen-ui/asset-aggregator@0.2.1
  - @rosen-ui/asset-data-adapter@0.5.0
  - @rosen-ui/constants@1.2.0
  - @rosen-ui/data-source@0.4.1
  - @rosen-ui/rosen-statistics@0.1.1

## 5.0.0

### Major Changes

- Rewrite the service architecture with a service-manager-based lifecycle
- Add statistics metrics
- Add On-chain TokenMap with Redis cache
- Replace asset-calculator with AssetDataAdapterService and AssetAggregatorService
- Config via `@rosen-bridge/config`
- Per-chain `active` flag and multiple endpoints per method
- Per-chain `blockCleanupActive` and `blockRetrieveGap` config
- Per-extractor `initialize.active` flags for commitment and event trigger extractors
- Add token map boxes extractor using `@rosen-bridge/address-extractor`
- Update dependencies
  - @rosen-bridge/abstract-scanner@4.1.0
  - @rosen-bridge/bitcoin-observation-extractor@9.0.0
  - @rosen-bridge/bitcoin-runes-observation-extractor@4.0.0
  - @rosen-bridge/bitcoin-scanner@2.0.2
  - @rosen-bridge/cardano-observation-extractor@4.0.0
  - @rosen-bridge/cardano-scanner@3.0.2
  - @rosen-bridge/ergo-observation-extractor@2.0.8
  - @rosen-bridge/ergo-scanner@2.0.2
  - @rosen-bridge/evm-observation-extractor@8.0.0
  - @rosen-bridge/evm-scanner@2.0.2
  - @rosen-bridge/firo-observation-extractor@1.1.6
  - @rosen-bridge/firo-scanner@1.0.2
  - @rosen-bridge/handshake-observation-extractor@2.0.0
  - @rosen-bridge/handshake-scanner@1.0.3
  - @rosen-bridge/watcher-data-extractor@16.1.0
- Add dependencies
  - @rosen-bridge/service-manager@3.0.0
  - @rosen-bridge/config@2.1.0
  - @rosen-bridge/extended-tokens@0.1.4
  - @rosen-bridge/address-extractor@7.1.1
  - @rosen-bridge/abstract-extractor@4.1.0
  - @rosen-bridge/json-bigint@1.1.0
  - @rosen-clients/ergo-explorer@2.1.3
  - @rosen-ui/asset-aggregator@0.2.0
  - @rosen-ui/asset-data-adapter@0.4.0
  - @rosen-ui/data-source@0.4.0
  - @rosen-ui/rosen-statistics@0.1.0
  - @vercel/kv@3.0.0
  - ergo-lib-wasm-nodejs@0.24.1
- Remove dependencies
  - @rosen-bridge/tokens
  - @rosen-clients/rate-limited-axios
  - @rosen-ui/asset-calculator
  - @rosen-ui/rosen-statistics-entity
  - @rosen-ui/public-status
  - config

## 4.4.2

### Patch Changes

- Change RSN token on binance, ethereum and cardano

## 4.4.1

### Patch Changes

- Remove redundant initialHeight from bitcoin-runes config
- Update dependencies
  - @rosen-ui/data-source@0.3.0

## 4.4.0

### Minor Changes

- Add format, serviceName, createSymlink and symlinkName options for log in config, file type
- Update the winston-logger from 3.0.1 to 3.1.0
- Integrate Firo into rosen-service.

### Patch Changes

- Update dependencies
  - @rosen-bridge/abstract-scanner@2.0.3
  - @rosen-bridge/bitcoin-observation-extractor@8.0.5
  - @rosen-bridge/bitcoin-runes-observation-extractor@3.0.6
  - @rosen-bridge/bitcoin-scanner@1.1.3
  - @rosen-bridge/cardano-observation-extractor@3.0.5
  - @rosen-bridge/cardano-scanner@2.1.3
  - @rosen-bridge/ergo-observation-extractor@2.0.5
  - @rosen-bridge/ergo-scanner@1.1.3
  - @rosen-bridge/evm-observation-extractor@7.0.5
  - @rosen-bridge/evm-scanner@1.1.3
  - @rosen-bridge/firo-observation-extractor@1.1.3
  - @rosen-bridge/firo-scanner@0.2.3
  - @rosen-bridge/watcher-data-extractor@13.0.10
  - @rosen-ui/asset-calculator@2.4.0
  - @rosen-ui/data-source@0.2.7

## 4.3.7

### Patch Changes

- Fix cardano scanner and extractor to prevent events with failed transactions

## 4.3.6

### Patch Changes

- Update dependencies
  - @rosen-bridge/abstract-scanner@1.0.4
  - @rosen-bridge/bitcoin-scanner@1.0.4
  - @rosen-bridge/cardano-scanner@2.0.4
  - @rosen-bridge/ergo-scanner@1.0.4
  - @rosen-bridge/evm-scanner@1.0.4
  - @rosen-bridge/bitcoin-observation-extractor@8.0.1
  - @rosen-bridge/bitcoin-runes-observation-extractor@3.0.2
  - @rosen-bridge/cardano-observation-extractor@3.0.1
  - @rosen-bridge/ergo-observation-extractor@2.0.1
  - @rosen-bridge/evm-observation-extractor@7.0.1
  - @rosen-bridge/tokens@6.0.2
  - @rosen-bridge/watcher-data-extractor@13.0.6
  - @rosen-bridge/winston-logger@3.0.1
  - @rosen-bridge/address-manager@0.1.0
  - @rosen-bridge/address-codec@2.1.0
  - @rosen-clients/rate-limited-axios@2.0.1
  - @rosen-bridge/abstract-scanner@2.0.0
  - @rosen-bridge/bitcoin-observation-extractor@8.0.2
  - @rosen-bridge/bitcoin-runes-observation-extractor@3.0.3
  - @rosen-bridge/bitcoin-scanner@1.1.0
  - @rosen-bridge/cardano-observation-extractor@3.0.2
  - @rosen-bridge/cardano-scanner@2.1.0
  - @rosen-bridge/ergo-observation-extractor@2.0.2
  - @rosen-bridge/ergo-scanner@1.1.0
  - @rosen-bridge/evm-observation-extractor@7.0.2
  - @rosen-bridge/evm-scanner@1.1.0
  - @rosen-bridge/scanner-interfaces@1.0.0
  - @rosen-bridge/watcher-data-extractor@13.0.7
  - @rosen-ui/data-source@0.2.6
  - @rosen-ui/asset-calculator@2.3.3

## 4.3.5

### Patch Changes

- @rosen-ui/data-source@0.2.5

## 4.3.4

### Patch Changes

- Update dependencies
  - @rosen-bridge/abstract-scanner@1.0.2
  - @rosen-bridge/bitcoin-observation-extractor@7.0.3
  - @rosen-bridge/bitcoin-runes-observation-extractor@2.0.3
  - @rosen-bridge/bitcoin-scanner@1.0.2
  - @rosen-bridge/cardano-observation-extractor@2.0.3
  - @rosen-bridge/cardano-scanner@2.0.2
  - @rosen-bridge/ergo-observation-extractor@1.0.3
  - @rosen-bridge/ergo-scanner@1.0.2
  - @rosen-bridge/evm-observation-extractor@6.0.3
  - @rosen-bridge/evm-scanner@1.0.2
  - @rosen-bridge/watcher-data-extractor@13.0.4
  - @rosen-ui/data-source@0.2.4
  - @rosen-ui/asset-calculator@2.3.2

## 4.3.3

### Patch Changes

- Update dependencies
  - @rosen-ui/data-source@0.2.3

## 4.3.2

### Patch Changes

- Add unisat api-key to `asset-calculator` package
- Update dependencies
  - @rosen-bridge/abstract-logger@4.0.0
  - @rosen-bridge/abstract-scanner@1.0.1
  - @rosen-bridge/bitcoin-observation-extractor@7.0.2
  - @rosen-bridge/bitcoin-runes-observation-extractor@2.0.2
  - @rosen-bridge/bitcoin-scanner@1.0.1
  - @rosen-bridge/callback-logger@2.0.0
  - @rosen-bridge/cardano-observation-extractor@2.0.2
  - @rosen-bridge/cardano-scanner@2.0.1
  - @rosen-bridge/ergo-observation-extractor@1.0.2
  - @rosen-bridge/ergo-scanner@1.0.1
  - @rosen-bridge/evm-observation-extractor@6.0.2
  - @rosen-bridge/evm-scanner@1.0.1
  - @rosen-bridge/log-level-check@4.0.0
  - @rosen-bridge/scanner-interfaces@0.2.2
  - @rosen-bridge/scanner-sync-check@8.2.0
  - @rosen-bridge/tokens@6.0.0
  - @rosen-bridge/watcher-data-extractor@13.0.2
  - @rosen-bridge/winston-logger@3.0.0
  - @rosen-clients/rate-limited-axios@1.1.1
  - ethers@6.16.0
  - @rosen-ui/asset-calculator@2.3.1
  - @rosen-ui/data-source@0.2.2

## 4.3.1

### Patch Changes

- Update dependencies
  - @rosen-ui/asset-calculator@2.3.0
  - @rosen-ui/data-source@0.2.1

## 4.3.0

### Minor Changes

- Consider scanner update interval in ScannerSyncHealthCheckParam health checks.

### Patch Changes

- Update dependency @rosen-ui/asset-calculator@2.2.2

## 4.2.0

### Minor Changes

- Update supported node version to the 22.18.0 and update rosen-clients versions
- Health status report file is now supported
- Add support for Bitcoin Runes to rosen-service
- Added `CommitmentExtractor` in rosen-service

### Patch Changes

- Add Rate Limit on Unisat
- Upgrade scanner base dependencies
- Remove `LastSavedBlock` interface
- Update dependencies
  - @rosen-bridge/bitcoin-runes-observation-extractor@1.1.1
  - @rosen-ui/data-source@0.2.0
  - @rosen-ui/asset-calculator@2.2.0
  - @rosen-ui/constants@1.0.0
  - @rosen-bridge/abstract-logger@3.0.1
  - @rosen-bridge/abstract-scanner@0.2.3
  - @rosen-bridge/bitcoin-observation-extractor@6.4.1
  - @rosen-bridge/bitcoin-scanner@0.2.3
  - @rosen-bridge/callback-logger@1.0.1
  - @rosen-bridge/cardano-observation-extractor@1.1.1
  - @rosen-bridge/cardano-scanner@1.0.1
  - @rosen-bridge/discord-notification@1.0.0
  - @rosen-bridge/ergo-observation-extractor@0.3.1
  - @rosen-bridge/ergo-scanner@0.1.4
  - @rosen-bridge/evm-observation-extractor@5.4.1
  - @rosen-bridge/evm-scanner@0.1.4
  - @rosen-bridge/health-check@8.0.0
  - @rosen-bridge/log-level-check@3.0.0
  - @rosen-bridge/scanner-interfaces@0.2.1
  - @rosen-bridge/tokens@4.0.1
  - @rosen-bridge/watcher-data-extractor@12.3.0
  - @rosen-bridge/winston-logger@2.0.1
  - @rosen-bridge/scanner-sync-check@8.1.0

## 4.1.2

### Patch Changes

- Set the `license` field in package.json to `MIT`
- Update dependencies
  - @rosen-ui/asset-calculator@2.1.8
  - @rosen-ui/data-source@0.1.1
  - @rosen-ui/constants@0.4.1

## 4.1.1

### Patch Changes

- Update dependency @rosen-ui/data-source@0.1.0

## 4.1.0

### Minor Changes

- Replace @rosen-bridge/extended-typeorm with @rosen-ui/data-source package

## 4.0.1

### Patch Changes

- Downgrade ethers version
- Update dependency @rosen-ui/asset-calculator@2.1.7

## 4.0.0

### Major Changes

- Implement LogLevelHealthCheck in the rosen-service
- Updated scanner instances to use multiple connectors for each chain

### Patch Changes

- Fix issue where the last block was not found in the database based on the chain name
- Fix `handleError` to log more information on an unhandled error
- Update dependencies
  - @rosen-bridge/rate-limited-axios@0.2.1
  - @rosen-bridge/scanner@8.0.0
  - @rosen-ui/constants@0.4.0
  - @rosen-ui/asset-calculator@2.1.6

## 3.2.0

### Minor Changes

- Add Doge related implementations
- Update service to use CallbackLogger instead of WinstonLogger

### Patch Changes

- Add patch-package and add related patch into the DogeRpcNetwork
- Update rosen dependencies
- Updated dependency @rosen-ui/asset-calculator@2.1.5

## 3.1.0

### Minor Changes

- Add scanner health parameters to evaluate its health periodically and add notification manager to notify us of any possible issues

### Patch Changes

- Fix import problems
- Fix optional configs
- Use constant package for ethereum and binance chain key
- Updated dependencies
  - @rosen-ui/constants@0.3.0
  - @rosen-ui/asset-calculator@2.1.4

## 3.0.1

### Patch Changes

- Enhance the logic associated with TokenMap to ensure compatibility with the latest version of the `@rosen-bridge/tokens` package
- Correct the usage of the token map in the Rosen service
- Updated @rosen-ui/asset-calculator@2.1.3 dependency

## 3.0.0

### Major Changes

- Update the Node.js version dependency from 18.17 to 20

### Patch Changes

- Update evm-observation-extractor to support binance
- Add binance chain asset calculator
- Install a reliable and consistent version of the @types/node npm package
- Updated dependency @rosen-ui/asset-calculator@2.1.0

## 2.2.0

### Minor Changes

- Add binance chain scanner with observation and event trigger extractors

## 2.1.0

### Minor Changes

- Update bitcoin scanner to use rpc endpoint instead of esplora.

## 2.0.0

### Major Changes

- initialize Ethereum scanner and Extractor

### Patch Changes

- Fix scanner initialization bug
- Fix observation entity no metadata error

## 1.1.0

### Minor Changes

- Make all backend urls configurable

### Patch Changes

- Run scanner and asset calculator services at the same time, as they are independent
- Updated dependencies
  - @rosen-ui/asset-calculator@1.0.1

## 1.0.0

### Major Changes

- save asset data individually for all bridged chains

### Minor Changes

- Upgrade to latest scanner and extractor packages
- Add Bitcoin scanner and its observation and event trigger extractors
- Store locked asset data in the database based on TokenMap file

### Patch Changes

- Updated dependencies
  - @rosen-ui/asset-calculator@1.0.0

## 0.3.0

### Minor Changes

- Integrate asset calculator

## 0.2.0

### Minor Changes

- upgrade extractor packages
