# @rosen-network/evm

## 0.4.2

### Patch Changes

- Patch ethers to ignore invalid EIP-7702 authorization tuples instead of failing to fetch the whole block

## 0.4.1

### Patch Changes

- Update dependencies
  - @rosen-ui/constants@1.2.0
  - @rosen-ui/types@0.5.2

## 0.4.0

### Minor Changes

- Replace the separate lock data and transaction functions with a single `generateLockTx(params)`

## 0.3.8

### Patch Changes

- Update dependencies
  - @rosen-bridge/address-codec@2.1.0
  - @rosen-bridge/tokens@6.0.2

## 0.3.7

### Patch Changes

- Update dependencies
  - @rosen-bridge/address-codec@1.2.0
  - @rosen-ui/types@0.5.0

## 0.3.6

### Patch Changes

- Update dependencies
  - @rosen-bridge/address-codec@1.1.1
  - @rosen-bridge/tokens@6.0.0
  - ethers@6.16.0
  - @rosen-ui/types@0.4.1

## 0.3.5

### Patch Changes

- Update dependency @rosen-ui/types@0.4.0

## 0.3.4

### Patch Changes

- Resolved issue where Ethereum/Binance balances showed as `0` in Trust Wallet confirmation dialogs on Android when using WalletConnect through the `reown` package
- Update dependencies
  - @rosen-ui/constants@1.0.0
  - @rosen-ui/types@0.3.8
  - @rosen-bridge/address-codec@1.0.1
  - @rosen-bridge/tokens@4.0.1

## 0.3.3

### Patch Changes

- Set the `license` field in package.json to `MIT`
- Update dependencies
  - @rosen-ui/constants@0.4.1
  - @rosen-ui/types@0.3.7

## 0.3.2

### Patch Changes

- Downgrade ethers version

## 0.3.1

### Patch Changes

- Update dependencies
  - @rosen-bridge/address-codec@0.6.2
  - @rosen-bridge/tokens@3.1.1
  - @rosen-ui/constants@0.4.0
  - @rosen-ui/types@0.3.6

## 0.3.0

### Minor Changes

- Add the fromChain field to the wallet-api and fix the generateTxParameters function on EVM networks.

## 0.2.2

### Patch Changes

- Enhance the logic associated with TokenMap to ensure compatibility with the latest version of the `@rosen-bridge/tokens` package

## 0.2.1

### Patch Changes

- Update server functions to work with the asynchronously loaded token map
- Standardize tsconfig.json file and eliminate the src directory from the output path
- Update the usage of network constants to enhance maintainability

## 0.2.0

### Minor Changes

- Encapsulate the network context within a class to enhance maintainability and simplify future modifications
- Define the getMaxTransfer function to enhance maintainability and achieve better encapsulation

## 0.1.1

### Patch Changes

- Change the name of @rosen-network/ethereum to @rosen-network/evm
- Eliminate the reliance on the @rosen-ui/wallet-api package and remove any unrelated type definitions
- Enhance the generateUnsignedTx utility functions within the networks package
- Initialize the Ethereum network package.
- Strengthen type safety and enforce robust typing for Chain and Network types
- Address the issue related to retrieving the token balance in Ethereum
