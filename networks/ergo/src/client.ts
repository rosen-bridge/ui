import { Ergo as ErgoIcon } from '@rosen-bridge/icons';
import { Network, type NetworkConfig, type NetworkSDK } from '@rosen-network/base/dist/network';
import { NETWORKS } from '@rosen-ui/constants';

import type { generateLockTx } from './generateLockTx';

export type ErgoNetworkConfig = NetworkConfig;

export type ErgoNetworkSDK = NetworkSDK & {
  generateLockTx: ReturnType<typeof generateLockTx>;
};

export class ErgoNetwork extends Network<ErgoNetworkConfig, ErgoNetworkSDK> {
  public label = NETWORKS.ergo.label;

  public logo = ErgoIcon;

  public name = NETWORKS.ergo.key;

  public generateLockTx = this.sdk.generateLockTx;
}
