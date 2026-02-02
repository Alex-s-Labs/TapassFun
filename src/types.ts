export type TokenInfo = Pick<Token, "id" | "name" | "supply">;

export type Token = {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  lastUpdate: number;
  supply: number;
};

export interface TokenLeaf {
  asset: {
    version: string;
    asset_genesis: {
      genesis_point: string;
      name: string;
      meta_hash: string;
      asset_id: string;
      asset_type: string;
      output_index: number;
    };
    amount: string;
    lock_time: number;
    relative_lock_time: number;
    script_version: number;
    script_key: string;
    asset_group?: {
      raw_group_key: string;
      tweaked_group_key: string;
    };
    is_spent: boolean;
  };
  issuance_proof: string;
}

export interface TokenLeavesResponse {
  leaves: TokenLeaf[];
}
