import type { RosenChainToken } from '@rosen-bridge/tokens';
import type { EipWalletApi, ErgoBoxProxy, ErgoTxProxy } from '@rosen-network/ergo';
import { ErgoNetwork } from '@rosen-network/ergo/dist/client';
import { NETWORKS } from '@rosen-ui/constants';
import type { Network } from '@rosen-ui/types';
import {
  ConnectionTimeoutError,
  InteractionError,
  SubmitTransactionError,
  UnsupportedChainError,
  UserDeniedTransactionSignatureError,
  UtxoFetchError,
  Wallet,
  type WalletTransferParams,
} from '@rosen-ui/wallet-api';

import { ICON } from './icon';
import type { NautilusWalletConfig } from './types';

export class NautilusWallet extends Wallet<NautilusWalletConfig> {
  icon = ICON;

  name = 'Nautilus';

  label = 'Nautilus';

  link = 'https://github.com/nautls/nautilus-wallet';

  currentChain: Network = NETWORKS.ergo.key;

  supportedChains: Network[] = [NETWORKS.ergo.key];

  private get api() {
    return window.ergoConnector.nautilus;
  }

  performConnect = async (): Promise<void> => {
    let isConnected: boolean;

    try {
      isConnected = await this.api.connect({ createErgoObject: false });
    } catch (error) {
      throw new ConnectionTimeoutError(this.name, error);
    }

    if (isConnected) return;

    throw undefined;
  };

  performDisconnect = async (): Promise<void> => {
    const result = await this.api.disconnect();

    if (result) return;

    throw undefined;
  };

  fetchAddress = async (): Promise<string | undefined> => {
    const wallet = await this.api.getContext();
    return await wallet.get_change_address();
  };

  fetchBalance = async (token: RosenChainToken): Promise<string> => {
    const wallet = await this.api.getContext();

    /**
     * The following condition is required because nautilus only accepts
     * uppercase ERG as tokenId for the erg native token
     */
    const amount = await wallet.get_balance(token.tokenId === 'erg' ? 'ERG' : token.tokenId);

    return amount;
  };

  isAvailable = (): boolean => {
    return typeof window.ergoConnector !== 'undefined' && !!window.ergoConnector.nautilus;
  };

  hasConnection = async (): Promise<boolean> => {
    return await this.api.isAuthorized();
  };

  performTransfer = async (params: WalletTransferParams): Promise<string> => {
    if (!(this.currentNetwork instanceof ErgoNetwork)) {
      throw new UnsupportedChainError(this.name, this.currentChain);
    }

    let wallet: EipWalletApi;

    try {
      wallet = await this.api.getContext();
    } catch (error) {
      throw new InteractionError(this.name, error);
    }

    const userAddress = await this.getAddress();

    let walletUtxos: ErgoBoxProxy[] | undefined;

    try {
      walletUtxos = await wallet.get_utxos();
    } catch (error) {
      throw new UtxoFetchError(this.name, error);
    }

    if (!walletUtxos) throw new UtxoFetchError(this.name);

    const unsignedTx = await this.currentNetwork.generateLockTx({
      ...params,
      fromAddress: userAddress,
      walletUtxos,
    });

    let signedTx: ErgoTxProxy;

    try {
      signedTx = await wallet.sign_tx(unsignedTx);
    } catch (error) {
      throw new UserDeniedTransactionSignatureError(this.name, error);
    }
    try {
      return await wallet.submit_tx(signedTx);
    } catch (error) {
      throw new SubmitTransactionError(this.name, error);
    }
  };
}
