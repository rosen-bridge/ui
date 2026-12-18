import type { WalletConfig } from '@rosen-ui/wallet-api';

export interface DecredWalletConfig extends WalletConfig {}

export interface DecredWindowClient {
  getAddress: () => Promise<string>;
  getBalance: () => Promise<{ confirmed: number }>;
  sendRosenBridgeData: (params: { uri: string }) => Promise<{ hash: string }>;
}

export interface DecredWindowProvider {
  connect: () => Promise<DecredWindowClient>;
  isLocked: () => Promise<boolean>;
}

declare global {
  interface Window {
    decred?: DecredWindowProvider;
  }
}
