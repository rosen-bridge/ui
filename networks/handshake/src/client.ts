import { Handshake as HandshakeIcon } from '@rosen-bridge/icons';
import { Network, type NetworkConfig, type NetworkSDK } from '@rosen-network/base/dist/network';
import { NETWORKS } from '@rosen-ui/constants';

import type { generateLockTx } from './utils';

export type HandshakeNetworkConfig = NetworkConfig;

export type HandshakeNetworkSDK = Omit<NetworkSDK, 'getMaxTransfer'> & {
  generateLockTx: ReturnType<typeof generateLockTx>;
};

export class HandshakeNetwork extends Network<HandshakeNetworkConfig, HandshakeNetworkSDK> {
  public label = NETWORKS.handshake.label;

  public logo = HandshakeIcon;

  public name = NETWORKS.handshake.key;

  public generateLockTx = this.sdk.generateLockTx;
}
