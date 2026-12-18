
import { useQuery } from "@tanstack/react-query";
import { fetchDestinations } from "../../api/destinationApi";

export function useDestinations() {
  return useQuery({
    queryKey: ["destinations"],
    queryFn: fetchDestinations,
  });
}
