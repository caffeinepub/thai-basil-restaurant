import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { MenuItem, Review } from "../backend.d";
import { useActor } from "./useActor";

// ─── Menu ────────────────────────────────────────────────────────────────────

export function useMenuItems() {
  const { actor, isFetching } = useActor();
  return useQuery<MenuItem[]>({
    queryKey: ["menuItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMenuItems();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function usePopularItems() {
  const { actor, isFetching } = useActor();
  return useQuery<MenuItem[]>({
    queryKey: ["popularItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPopularItems();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

// ─── Reviews ─────────────────────────────────────────────────────────────────

export function useReviews() {
  const { actor, isFetching } = useActor();
  return useQuery<Review[]>({
    queryKey: ["reviews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReviews();
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1000,
  });
}

export function useSubmitReview() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      rating,
      comment,
    }: {
      name: string;
      rating: bigint;
      comment: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitReview(name, rating, comment);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
  });
}

// ─── Reservations ─────────────────────────────────────────────────────────────

export function useSubmitReservation() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      phone,
      date,
      time,
      partySize,
      specialRequests,
    }: {
      name: string;
      phone: string;
      date: string;
      time: string;
      partySize: bigint;
      specialRequests: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitReservation(
        name,
        phone,
        date,
        time,
        partySize,
        specialRequests,
      );
    },
  });
}
