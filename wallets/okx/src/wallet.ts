import { BitcoinNetwork } from '@rosen-network/bitcoin/dist/client';
import { NETWORKS } from '@rosen-ui/constants';
import type { Network } from '@rosen-ui/types';
import {
  NonNativeSegWitAddressError,
  OutdatedWalletError,
  SubmitTransactionError,
  UnsupportedChainError,
  UserDeniedTransactionSignatureError,
  Wallet,
  type WalletTransferParams,
} from '@rosen-ui/wallet-api';

import { ICON } from './icon';
import type { OKXWalletConfig } from './types';

export class OKXWallet extends Wallet<OKXWalletConfig> {
  icon = ICON;

  name = 'OKX';

  label = 'OKX';

  link = 'https://www.okx.com/';

  currentChain: Network = NETWORKS.bitcoin.key;

  supportedChains: Network[] = [NETWORKS.bitcoin.key];

  segwitNetworks: Network[] = [NETWORKS.bitcoin.key];

  private get api() {
    return window.okxwallet.bitcoin;
  }

  performConnect = async (): Promise<void> => {
    await this.api.connect();
  };

  performDisconnect = async (): Promise<void> => {
    await this.api.disconnect();
  };

  fetchAddress = async (): Promise<string | undefined> => {
    const address = (await this.api.getAccounts())?.at(0);

    const isNonNativeSegWit =
      address &&
      this.segwitNetworks.includes(this.currentChain) &&
      !address.toLowerCase().startsWith('bc1q');

    if (isNonNativeSegWit) {
      throw new NonNativeSegWitAddressError(this.name);
    }

    return address;
  };

  fetchBalance = async (): Promise<number> => {
    return (await this.api.getBalance()).confirmed;
  };

  isAvailable = (): boolean => {
    return typeof window.okxwallet !== 'undefined' && !!window.okxwallet.bitcoin;
  };

  hasConnection = async (): Promise<boolean> => {
    return !!(await this.api.getAccounts())?.at(0);
  };

  performTransfer = async (params: WalletTransferParams): Promise<string> => {
    if (!(this.currentNetwork instanceof BitcoinNetwork)) {
      throw new UnsupportedChainError(this.name, this.currentChain);
    }

    if (typeof this.api.pushPsbt !== 'function') {
      throw new OutdatedWalletError(this.name);
    }

    const userAddress = await this.getAddress();

    const psbtData = await this.currentNetwork.generateLockTx({
      ...params,
      fromAddress: userAddress,
    });

    let signedPsbtHex: string;

    try {
      signedPsbtHex = await this.api.signPsbt(psbtData.psbt.hex, {
        autoFinalized: true,
        toSignInputs: Array.from(Array(psbtData.inputSize).keys()).map((index) => ({
          address: userAddress,
          index: index,
        })),
      });
    } catch (error) {
      throw new UserDeniedTransactionSignatureError(this.name, error);
    }

    try {
      const txId = await this.api.pushPsbt(signedPsbtHex);

      if (!txId) throw new Error('The wallet returned no transaction id');

      return txId;
    } catch (error) {
      throw new SubmitTransactionError(this.name, error);
    }
  };
}
