# @rosen-network/ethereum

## 0.5.2

### Patch Changes

- Update dependencies
  - @rosen-network/base@0.6.2
  - @rosen-network/evm@0.4.2

## 0.5.1

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@4.2.0
  - @rosen-network/base@0.6.1
  - @rosen-network/evm@0.4.1
  - @rosen-ui/constants@1.2.0

## 0.5.0

### Minor Changes

- Replace the separate lock data and transaction functions with a single `generateLockTx(params)`

### Patch Changes

- Turn `Network` into an abstract class that implements the shared members of every network client.
- Update dependencies
  - @rosen-network/evm@0.4.0
  - @rosen-network/base@0.6.0
  - @rosen-bridge/icons@4.1.0

## 0.4.10

### Patch Changes

- Update dependencies
  - @rosen-network/base@0.5.5

## 0.4.9

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@4.0.0

## 0.4.8

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.7.1

## 0.4.7

### Patch Changes

- Update dependencies
  - @rosen-bridge/tokens@6.0.2
  - @rosen-network/base@0.5.4
  - @rosen-network/evm@0.3.8

## 0.4.6

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.6.0
  - @rosen-network/base@0.5.3
  - @rosen-network/evm@0.3.7

## 0.4.5

### Patch Changes

- Update dependencies
  - @rosen-bridge/icons@3.5.0

## 0.4.4

### Patch Changes

- Update dependencies
  - @rosen-bridge/tokens@6.0.0
  - @rosen-network/base@0.5.2
  - @rosen-network/evm@0.3.6
  - @rosen-bridge/icons@3.4.0

## 0.4.3

### Patch Changes

- Update dependency @rosen-bridge/icons@3.3.0

## 0.4.2

### Patch Changes

- Update dependencies
  - @rosen-bridge/tokens@4.0.1
  - @rosen-bridge/icons@3.0.0
  - @rosen-network/evm@0.3.4
  - @rosen-network/base@0.5.0
  - @rosen-ui/constants@1.0.0

## 0.4.1

### Patch Changes

- Set the `license` field in package.json to `MIT`
- Update dependencies
  - @rosen-bridge/icons@2.3.1
  - @rosen-ui/constants@0.4.1
  - @rosen-network/base@0.4.1
  - @rosen-network/evm@0.3.3

## 0.4.0

### Minor Changes

- Implement the `calculateFee` utility function to compute transaction fees
- Implement the `getMinTransferCreator` utility function to get min transfer amount

### Patch Changes

- Update dependency @rosen-network/base@0.4.0

## 0.3.0

### Minor Changes

- Add a public method named `validateAddress` to the Network class to validate network addresses

### Patch Changes

- Update dependencies
  - @rosen-network/base@0.3.0
  - @rosen-bridge/icons@2.3.0

## 0.2.4

### Patch Changes

- Optimize the structure to enhance compatibility with wallet packages and streamline usage within the Rosen App
- Update dependencies
  - @rosen-network/evm@0.3.1
  - @rosen-bridge/icons@2.0.0
  - @rosen-bridge/tokens@3.1.1
  - @rosen-ui/constants@0.4.0

## 0.2.3

### Patch Changes

- Updated dependency @rosen-network/evm@0.3.0

## 0.2.2

### Patch Changes

- Enhance the logic associated with TokenMap to ensure compatibility with the latest version of the `@rosen-bridge/tokens` package
- Updated dependencies
  - @rosen-network/base@0.2.2
  - @rosen-network/evm@0.2.2

## 0.2.1

### Patch Changes

- Update server functions to work with the asynchronously loaded token map
- Standardize tsconfig.json file and eliminate the src directory from the output path
- Update the usage of network constants to enhance maintainability
- Updated dependencies
  - @rosen-network/evm@0.2.1
  - @rosen-network/base@0.2.1

## 0.2.0

### Minor Changes

- Encapsulate the network context within a class to enhance maintainability and simplify future modifications

### Patch Changes

- Resolve the address converter for the Binance and Ethereum networks to ensure accurate address validation
- Updated dependencies
  - @rosen-network/base@0.2.0
  - @rosen-network/evm@0.2.0
