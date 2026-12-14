import type { RosenChainToken } from '@rosen-bridge/tokens';
import type { CipWalletApi, EncodedTxOut } from '@rosen-network/cardano';
import { CardanoNetwork } from '@rosen-network/cardano/dist/client';
import { NETWORKS } from '@rosen-ui/constants';
import type { Network } from '@rosen-ui/types';
import { hexToCbor } from '@rosen-ui/utils';
import {
  InteractionError,
  SubmitTransactionError,
  UnsupportedChainError,
  UserDeniedTransactionSignatureError,
  UtxoFetchError,
  Wallet,
  type WalletTransferParams,
} from '@rosen-ui/wallet-api';

import { ICON } from './icon';
import type { EtrnlWalletConfig } from './types';

export class EtrnlWallet extends Wallet<EtrnlWalletConfig> {
  icon = ICON;

  name = 'Eternl';

  label = 'Eternl';

  link = 'https://eternl.io';

  currentChain: Network = NETWORKS.cardano.key;

  supportedChains: Network[] = [NETWORKS.cardano.key];

  private get api() {
    return window.cardano.eternl;
  }

  performConnect = async (): Promise<void> => {
    await this.api.enable();
  };

  performDisconnect = async (): Promise<void> => {};

  fetchAddress = async (): Promise<string | undefined> => {
    const wallet = await this.api.enable();
    return await wallet.getChangeAddress();
  };

  fetchBalance = async (token: RosenChainToken): Promise<bigint | undefined> => {
    if (!(this.currentNetwork instanceof CardanoNetwork)) {
      throw new UnsupportedChainError(this.name, this.currentChain);
    }

    const wallet = await this.api.enable();

    const rawValue = await wallet.getBalance();

    const balances = await this.currentNetwork.decodeWasmValue(rawValue);

    const amount = balances.find(
      (asset) =>
        asset.policyId === token.extra.policyId &&
        (asset.nameHex === hexToCbor(token.extra.assetName as string) || !token.extra.policyId),
    );

    return amount?.quantity;
  };

  isAvailable = (): boolean => {
    return typeof window.cardano !== 'undefined' && !!window.cardano.eternl;
  };

  hasConnection = async (): Promise<boolean> => {
    return this.api.isEnabled();
  };

  performTransfer = async (params: WalletTransferParams): Promise<string> => {
    if (!(this.currentNetwork instanceof CardanoNetwork)) {
      throw new UnsupportedChainError(this.name, this.currentChain);
    }

    let wallet: CipWalletApi;

    try {
      wallet = await this.api.enable();
    } catch (error) {
      throw new InteractionError(this.name, error);
    }

    const userAddress = await this.getAddress();

    let walletUtxos: EncodedTxOut[] | undefined;

    try {
      walletUtxos = await wallet.getUtxos();
    } catch (error) {
      throw new UtxoFetchError(this.name, error);
    }

    if (!walletUtxos) throw new UtxoFetchError(this.name);

    const unsignedTxHex = await this.currentNetwork.generateLockTx({
      ...params,
      fromAddress: userAddress,
      walletUtxos,
    });

    let witnessSetHex: string;

    try {
      witnessSetHex = await wallet.signTx(unsignedTxHex, false);
    } catch (error) {
      throw new UserDeniedTransactionSignatureError(this.name, error);
    }

    const signedTxHex = await this.currentNetwork.setTxWitnessSet(unsignedTxHex, witnessSetHex);

    try {
      return await wallet.submitTx(signedTxHex);
    } catch (error) {
      throw new SubmitTransactionError(this.name, error);
    }
  };
}
