import { NETWORKS } from '@rosen-ui/constants';

export const explorerClientDecredReturnValue = {
  data: '1234567890',
  status: 200,
  statusText: 'OK',
  headers: {},
  config: {},
};

export const explorerClientDecredNumericReturnValue = {
  data: 500000000,
  status: 200,
  statusText: 'OK',
  headers: {},
  config: {},
};

export const expectedDecredGetAddressAssetsResult = [
  {
    assetId: NETWORKS.decred.nativeToken,
    balance: 1234567890n,
  },
];

export const expectedDecredNumericGetAddressAssetsResult = [
  {
    assetId: NETWORKS.decred.nativeToken,
    balance: 500000000n,
  },
];
