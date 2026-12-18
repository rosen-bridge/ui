import { Decred as DecredIcon } from '@rosen-bridge/icons';
import { Network, type NetworkConfig } from '@rosen-network/base/dist/network';
import { NETWORKS } from '@rosen-ui/constants';

import type { generateLockTx } from './utils';

type DecredNetworkConfig = Omit<NetworkConfig, 'getMaxTransfer'> & {
  generateLockTx: ReturnType<typeof generateLockTx>;
};

export class DecredNetwork extends Network<DecredNetworkConfig> {
  public label = NETWORKS.decred.label;

  public logo = DecredIcon;

  public name = NETWORKS.decred.key;

  public generateLockTx: DecredNetworkConfig['generateLockTx'] = (...args) => {
    return this.config.generateLockTx(...args);
  };
}
