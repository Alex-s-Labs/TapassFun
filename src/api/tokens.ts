import { TokenInfo, TokenLeavesResponse } from "../types";

export const tokensApi = {
  getTokens: async (count: number = 20): Promise<TokenInfo[]> => {
    const response = await fetch(
      "https://universe.lightning.finance/v1/taproot-assets/universe/roots"
    );
    if (!response.ok) {
      throw new Error("Failed to fetch tokens");
    }
    const data = await response.json();

    try {
      const rawAssets = Object.values(data.universe_roots);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const assets = rawAssets.slice(0, count).map((x: any) => {
        const info: TokenInfo = {
          name: x.asset_name,
          id: x.id.asset_id,
          supply: x.mssmt_root.root_sum,
        };
        return info;
      });
      return assets;
    } catch (error) {
      console.error(error);
      return [];
    }
  },

  getTokenDetails: async (id: string): Promise<TokenLeavesResponse> => {
    const response = await fetch(
      `https://universe.lightning.finance/v1/taproot-assets/universe/leaves/asset-id/${id}?proof_type=PROOF_TYPE_ISSUANCE`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch token details");
    }
    const data = await response.json();
    return data;
  },
};
