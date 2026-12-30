import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000, // podaci su sveži 1 minut, dotle nema novog zahteva
      retry: 1, // ako padne, probaj još jednom
      refetchOnWindowFocus: false, // ne zovi backend na svaki povratak u tab
    },
  },
});