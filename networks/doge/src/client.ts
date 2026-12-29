import { Doge as DogeIcon } from '@rosen-bridge/icons';
import { Network, type NetworkConfig } from '@rosen-network/base/dist/network';
import { NETWORKS } from '@rosen-ui/constants';

import type { generateLockTx } from './generateLockTx';

type DogeNetworkConfig = NetworkConfig & {
  generateLockTx: ReturnType<typeof generateLockTx>;
};

export class DogeNetwork extends Network<DogeNetworkConfig> {
  public label = NETWORKS.doge.label;

  public logo = DogeIcon;

  public name = NETWORKS.doge.key;

  public generateLockTx: DogeNetworkConfig['generateLockTx'] = (...args) => {
    return this.config.generateLockTx(...args);
  };
}
