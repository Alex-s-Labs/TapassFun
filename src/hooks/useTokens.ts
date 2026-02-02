import { useQuery } from "@tanstack/react-query";
import { tokensApi } from "../api/tokens";
import { TokenInfo, TokenLeavesResponse } from "../types";

export const useTokens = (count: number = 20) => {
  return useQuery<TokenInfo[]>({
    queryKey: ["tokens", count],
    queryFn: () => tokensApi.getTokens(count),
  });
};

export const useTokenDetails = (id: string) => {
  return useQuery<TokenLeavesResponse>({
    queryKey: ["tokenDetails", id],
    queryFn: () => tokensApi.getTokenDetails(id),
    enabled: !!id,
  });
};
