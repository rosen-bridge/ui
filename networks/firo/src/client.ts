import { Firo as FiroIcon } from '@rosen-bridge/icons';
import { Network, type NetworkConfig, type NetworkSDK } from '@rosen-network/base/dist/network';
import { NETWORKS } from '@rosen-ui/constants';

import type { generateLockTx } from './utils';

export type FiroNetworkConfig = NetworkConfig;

export type FiroNetworkSDK = Omit<NetworkSDK, 'getMaxTransfer'> & {
  generateLockTx: typeof generateLockTx;
};

export class FiroNetwork extends Network<FiroNetworkConfig, FiroNetworkSDK> {
  public label = NETWORKS.firo.label;

  public logo = FiroIcon;

  public name = NETWORKS.firo.key;

  public generateLockTx = this.sdk.generateLockTx;
}
