import type { RosenChainToken } from '@rosen-bridge/tokens';
import { DecredNetwork } from '@rosen-network/decred/dist/client';
import { NETWORKS } from '@rosen-ui/constants';
import type { Network } from '@rosen-ui/types';
import {
  SubmitTransactionError,
  UnsupportedChainError,
  UserDeniedTransactionSignatureError,
  Wallet,
  type WalletTransferParams,
} from '@rosen-ui/wallet-api';

import { ICON } from './icon';
import type { DecredWalletConfig, DecredWindowClient, DecredWindowProvider } from './types';

export class DecredWallet extends Wallet<DecredWalletConfig> {
  icon = ICON;

  name = 'DecredKoban';

  label = 'Decred Koban';

  link = 'https://github.com/jzbz/dcr-koban';

  currentChain: Network = NETWORKS.decred.key;

  supportedChains: Network[] = [NETWORKS.decred.key];

  private client: DecredWindowClient | null = null;

  private get injectedProvider(): DecredWindowProvider | undefined {
    return typeof window !== 'undefined' ? window.decred : undefined;
  }

  performConnect = async (): Promise<void> => {
    if (this.injectedProvider) {
      this.client = await this.injectedProvider.connect();
    }
  };

  performDisconnect = async (): Promise<void> => {
    this.client = null;
  };

  fetchAddress = async (): Promise<string | undefined> => {
    if (this.client) {
      return this.client.getAddress();
    }
    return 'N/A';
  };

  fetchBalance = async (token: RosenChainToken): Promise<number> => {
    if (this.client) {
      return (await this.client.getBalance()).confirmed;
    }
    return 10 ** token.decimals * -1;
  };

  isAvailable = (): boolean => {
    return true;
  };

  hasConnection = async (): Promise<boolean> => {
    if (this.injectedProvider) {
      if (!this.client || (await this.injectedProvider.isLocked())) return false;
      return !!(await this.fetchAddress());
    }
    return true;
  };

  performTransfer = async (params: WalletTransferParams): Promise<string> => {
    if (!(this.currentNetwork instanceof DecredNetwork)) {
      throw new UnsupportedChainError(this.name, this.currentChain);
    }

    const uri = await this.currentNetwork.generateLockTx({
      ...params,
      lockAddress: this.currentNetwork.lockAddress,
    });

    if (this.injectedProvider) {
      try {
        const client = this.client ?? (await this.injectedProvider.connect());
        this.client = client;
        const tx = await client.sendRosenBridgeData({ uri });
        return tx.hash;
      } catch (error) {
        if (
          error instanceof Error &&
          /user rejected|user denied|rejected by user/i.test(error.message)
        ) {
          throw new UserDeniedTransactionSignatureError(this.name, error);
        }
        throw new SubmitTransactionError(this.name, error);
      }
    }

    return `qrcode:${uri}`;
  };
}
