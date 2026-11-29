# @rosen-ui/utils

## 1.3.0

### Minor Changes

- Improve Handshake address and transaction explorer links for more detailed information

## 1.2.0

### Minor Changes

- Add Handshake network and Shake wallet support

### Patch Changes

- Update dependencies
  - @rosen-ui/constants@1.2.0
  - @rosen-ui/types@0.5.2

## 1.1.0

### Minor Changes

- Add `batch` helper that merges concurrent single-key async lookups into one batched call and caches results per key

## 1.0.4

### Patch Changes

- Add Firo entries to the `getAddressUrl`, `getTokenUrl`, and `getTxUrl` explorer helpers.
- Update dependencies
  - @rosen-ui/constants@1.1.0
  - @rosen-ui/types@0.5.1

## 1.0.3

### Patch Changes

- Update dependencies
  - @rosen-ui/types@0.5.0

## 1.0.2

### Patch Changes

- Ensure `getTxURL` is strongly typed to always return a URL starting with `https://`
- Update dependencies
  - @rosen-ui/types@0.4.1

## 1.0.1

### Patch Changes

- Update dependency @rosen-ui/types@0.4.0

## 1.0.0

### Major Changes

- Improve `getDecimalString`, `getAddressUrl`, `getTokenUrl`, and `getTxURL` with null checks and standardized outputs for safer usage

### Patch Changes

- Update NETWORKS runes key to bitcoinRunes
- Update dependencies
  - @rosen-ui/constants@1.0.0
  - @rosen-ui/types@0.3.8

## 0.6.1

### Patch Changes

- Set the `license` field in package.json to `MIT`
- Update dependencies
  - @rosen-ui/constants@0.4.1
  - @rosen-ui/types@0.3.7

## 0.6.0

### Minor Changes

- Integrate Bitcoin Runes

### Patch Changes

- Update dependencies
  - @rosen-ui/constants@0.4.0
  - @rosen-ui/types@0.3.6

## 0.5.0

### Minor Changes

- Add Doge URLs to the utils package

### Patch Changes

- Updated dependencies
  - @rosen-ui/constants@0.3.0
  - @rosen-ui/types@0.3.5

## 0.4.5

### Patch Changes

- Standardize tsconfig.json file and eliminate the src directory from the output path
- Update the usage of network constants to enhance maintainability
- Updated dependencies
  - @rosen-ui/constants@0.2.0
  - @rosen-ui/types@0.3.4

## 0.4.4

### Patch Changes

- Updated dependencies
  - @rosen-ui/constants@0.1.0
  - @rosen-ui/types@0.3.3

## 0.4.3

### Patch Changes

- Update the Lodash version to the latest release to enhance consistency

## 0.4.2

### Patch Changes

- Fix missing dependencies and remove unused packages

## 0.4.1

### Patch Changes

- Strengthen type safety and enforce robust typing for Chain and Network types

## 0.4.0

### Minor Changes

- Implement a utility function to retrieve the link associated with an address in the chain.

## 0.3.0

### Minor Changes

- Add the hexToCbor utility

## 0.2.0

### Minor Changes

- Add `getTxUrl` for getting tx url for a tx in a network

## 0.1.2

### Patch Changes

- Refactor the xdefi-wallet package to encapsulate the logic in its package

## 0.1.1

### Patch Changes

- add unit testing

## 0.1.0

### Minor Changes

- remove the client side react hooks to prevent conflict with server side components
