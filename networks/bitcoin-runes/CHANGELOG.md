# @rosen-network/bitcoin-runes

## 2.0.2

### Patch Changes

- Upgrade bitcoinjs-lib to v6.1.10 to address a critical security vulnerability
- Update dependencies
  - @rosen-network/base@0.6.2

## 2.0.1

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@4.2.0
  - @rosen-network/base@0.6.1
  - @rosen-ui/constants@1.2.0
  - @rosen-ui/types@0.5.2

## 2.0.0

### Major Changes

- Replace the separate lock data and transaction functions with a single `generateLockTx(params)`

### Patch Changes

- Turn `Network` into an abstract class that implements the shared members of every network client.
- Update dependencies
  - @rosen-network/base@0.6.0
  - @rosen-bridge/icons@4.1.0

## 1.0.9

### Patch Changes

- Update dependencies
  - @rosen-network/base@0.5.5

## 1.0.8

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@4.0.0

## 1.0.7

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.7.1

## 1.0.6

### Patch Changes

- Update dependencies
  - @rosen-bridge/address-codec@2.1.0
  - @rosen-bridge/tokens@6.0.2
  - @rosen-network/base@0.5.4

## 1.0.5

### Patch Changes

- Update dependencies
  - @rosen-bridge/address-codec@1.2.0
  - @rosen-bridge/bitcoin-runes-utxo-selection@2.1.0
  - @rosen-bridge/icons@3.6.0
  - @rosen-ui/types@0.5.0
  - @rosen-network/base@0.5.3

## 1.0.4

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.5.0

## 1.0.3

### Patch Changes

- Enforce native SegWit (P2WPKH, P2WSH) address validation for Bitcoin Runes transactions
- Update dependencies
  - @rosen-bridge/address-codec@1.1.1
  - @rosen-bridge/bitcoin-runes-utxo-selection@2.0.3
  - @rosen-bridge/tokens@6.0.0
  - @rosen-network/base@0.5.2
  - @rosen-ui/types@0.4.1
  - @rosen-bridge/icons@3.4.0

## 1.0.2

### Patch Changes

- Update dependency @rosen-bridge/icons@3.3.0

## 1.0.1

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.1.0
  - @rosen-ui/types@0.4.0
  - @rosen-network/base@0.5.1

## 1.0.0

### Major Changes

- Handle signing of p2wpkh UTXOs by:
  - Separately adding p2wpkh inputs to the PSBT
  - And returning sign indexes for each address alongside 2 PSBT strings encoded as base64 and hex

### Minor Changes

- Handle uncovered assets errors by throwing a suitable error to inform the user clearly
- Add the 4th step of utxo selection (fetch boxes under PaymentAddress of the address to cover required BTC)
- Implement functionalities of Bitcoin Runes network package

### Patch Changes

- Change unisatApiKey header to Authorization and Bearer
- Add the third step of utxo selection (fetch all remaining boxes of the address to cover required BTC)
- Update dependencies
  - @rosen-bridge/json-bigint@1.1.0
  - @rosen-bridge/tokens@4.0.1
  - @rosen-bridge/address-codec@1.0.1
  - @rosen-bridge/bitcoin-runes-utxo-selection@2.0.1
  - @rosen-bridge/icons@3.0.0
  - @rosen-network/base@0.5.0
  - @rosen-ui/constants@1.0.0
  - @rosen-ui/types@0.3.8

---

## 0.1.0

- The package has been **renamed** from `@rosen-network/runes`.
  You can track the previous history in the changelog of the old package. The latest update is available [here](https://github.com/rosen-bridge/ui/blob/dc6636546c11286080d4170f093fac6d03d9c8d1/networks/runes/CHANGELOG.md).
