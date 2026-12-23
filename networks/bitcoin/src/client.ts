import { Bitcoin as BitcoinIcon } from '@rosen-bridge/icons';
import {
  type GetAddressBalance,
  Network,
  type NetworkConfig,
  type NetworkSDK,
} from '@rosen-network/base/dist/network';
import { NETWORKS } from '@rosen-ui/constants';

import type { generateLockTx } from './generateLockTx';
import type { submitTransaction } from './utils';

export type BitcoinNetworkConfig = NetworkConfig;

export type BitcoinNetworkSDK = NetworkSDK & {
  generateLockTx: ReturnType<typeof generateLockTx>;
  getAddressBalance: GetAddressBalance;
  submitTransaction: typeof submitTransaction;
};

export class BitcoinNetwork extends Network<BitcoinNetworkConfig, BitcoinNetworkSDK> {
  public label = NETWORKS.bitcoin.label;

  public logo = BitcoinIcon;

  public name = NETWORKS.bitcoin.key;

  public generateLockTx = this.sdk.generateLockTx;

  public getAddressBalance = this.sdk.getAddressBalance;

  public submitTransaction = this.sdk.submitTransaction;
}
