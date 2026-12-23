import { BitcoinRunes as BitcoinRunesIcon } from '@rosen-bridge/icons';
import { Network, type NetworkConfig, type NetworkSDK } from '@rosen-network/base/dist/network';
import { NETWORKS } from '@rosen-ui/constants';

import type { generateLockTx } from './generateLockTx';
import type { submitTransaction } from './utils';

export type BitcoinRunesNetworkConfig = NetworkConfig;

export type BitcoinRunesNetworkSDK = NetworkSDK & {
  generateLockTx: ReturnType<typeof generateLockTx>;
  submitTransaction: typeof submitTransaction;
};

export class BitcoinRunesNetwork extends Network<
  BitcoinRunesNetworkConfig,
  BitcoinRunesNetworkSDK
> {
  public label = NETWORKS['bitcoin-runes'].label;

  public logo = BitcoinRunesIcon;

  public name = NETWORKS['bitcoin-runes'].key;

  public generateLockTx = this.sdk.generateLockTx;

  public submitTransaction = this.sdk.submitTransaction;
}
