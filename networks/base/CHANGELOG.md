# @rosen-network/base

## 0.6.2

### Patch Changes

- Update dependencies
  - @rosen-ui/utils@1.3.0

## 0.6.1

### Patch Changes

- Update dependencies
  - @rosen-ui/constants@1.2.0
  - @rosen-ui/types@0.5.2
  - @rosen-ui/utils@1.2.0

## 0.6.0

### Minor Changes

- Turn `Network` into an abstract class that implements the shared members of every network client.

## 0.5.5

### Patch Changes

- Update dependencies
  - @rosen-ui/utils@1.1.0

## 0.5.4

### Patch Changes

- Update dependencies
  - @rosen-bridge/address-codec@2.1.0
  - @rosen-bridge/extended-minimum-fee@0.1.1

## 0.5.3

### Patch Changes

- Update dependencies
  - @rosen-bridge/address-codec@1.2.0
  - @rosen-ui/types@0.5.0
  - @rosen-ui/utils@1.0.3

## 0.5.2

### Patch Changes

- Update dependencies
  - @rosen-bridge/address-codec@1.1.1
  - @rosen-bridge/minimum-fee@3.1.2
  - @rosen-bridge/tokens@6.0.0
  - @rosen-ui/types@0.4.1
  - @rosen-ui/utils@1.0.2

## 0.5.1

### Patch Changes

- Update dependencies
  - @rosen-ui/types@0.4.0
  - @rosen-ui/utils@1.0.1

## 0.5.0

### Minor Changes

- Add `InsufficientAssetsError` custom error and `handleUncoveredAssets` function to be used across network packages for managing uncovered asset situations

### Patch Changes

- Update dependencies
  - @rosen-ui/utils@1.0.0
  - @rosen-ui/constants@1.0.0
  - @rosen-ui/types@0.3.8
  - @rosen-bridge/tokens@4.0.1
  - @rosen-bridge/address-codec@1.0.1
  - @rosen-bridge/minimum-fee@3.1.0

## 0.4.1

### Patch Changes

- Set the `license` field in package.json to `MIT`
- Update dependency @rosen-ui/types@0.3.7

## 0.4.0

### Minor Changes

- Create a base function called `getMinTransferCreator`, and utilize it within each network's package to get min transfer amount
- Create a base function called `calculateFeeCreator`, and utilize it within each network's package to calculate transaction fees

## 0.3.0

### Minor Changes

- Add a utility to validate addresses based on different networks

## 0.2.2

### Patch Changes

- Enhance the logic associated with TokenMap to ensure compatibility with the latest version of the `@rosen-bridge/tokens` package

## 0.2.1

### Patch Changes

- Standardize tsconfig.json file and eliminate the src directory from the output path

## 0.2.0

### Minor Changes

- Encapsulate the network context within a class to enhance maintainability and simplify future modifications
