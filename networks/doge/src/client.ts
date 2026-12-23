import { Doge as DogeIcon } from '@rosen-bridge/icons';
import {
  type GetAddressBalance,
  Network,
  type NetworkConfig,
  type NetworkSDK,
} from '@rosen-network/base/dist/network';
import { NETWORKS } from '@rosen-ui/constants';

import type { generateLockTx } from './generateLockTx';
import type { submitTransaction } from './utils';

export type DogeNetworkConfig = NetworkConfig;

export type DogeNetworkSDK = NetworkSDK & {
  generateLockTx: ReturnType<typeof generateLockTx>;
  getAddressBalance: GetAddressBalance;
  submitTransaction: typeof submitTransaction;
};

export class DogeNetwork extends Network<DogeNetworkConfig, DogeNetworkSDK> {
  public label = NETWORKS.doge.label;

  public logo = DogeIcon;

  public name = NETWORKS.doge.key;

  public generateLockTx = this.sdk.generateLockTx;

  public getAddressBalance = this.sdk.getAddressBalance;

  public submitTransaction = this.sdk.submitTransaction;
}
