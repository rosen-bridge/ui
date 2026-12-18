import { DecredWallet } from '@rosen-ui/decred-wallet';

import { decred } from '@/networks';
import { getTokenMap } from '@/tokenMap/getClientTokenMap';

export const decredWallet = new DecredWallet({
  networks: [decred],
  getTokenMap,
});
