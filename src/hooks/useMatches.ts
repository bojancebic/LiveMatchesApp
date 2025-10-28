import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Match } from "../types";

const FETCH_INTERVAL = 8000;

const fetchMatches = async (): Promise<Match[]> => {
  const res = await axios.get("http://172.235.235.11/api/matches", {
    headers: {
      username: "bojancebic@gmail.com",
    },
  });
  return res.data.matches;
};

export const useMatches = () => {
  const query = useQuery<Match[]>({
    queryKey: ["matches"],
    queryFn: fetchMatches,
    refetchInterval: FETCH_INTERVAL,
    retry: 3,
  });
  return {...query, refetchInterval: FETCH_INTERVAL}
};
