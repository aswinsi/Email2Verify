import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useSingleVerify() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (email: string) => {
      const res = await fetch(api.verify.single.path, {
        method: api.verify.single.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 402) throw new Error("Insufficient credits");
        if (res.status === 401)
          throw new Error("Please log in to verify emails");
        if (res.status === 429)
          throw new Error(
            "Daily limit reached. Please sign up for more free checks.",
          );

        throw new Error("Verification failed");
      }

      return api.verify.single.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.auth.me.path] });
    },
    onError: (err) => {
      toast({
        title: "Verification Error",
        description: err.message,
        variant: "destructive",
      });
    },
  });
}

export function useBulkVerify() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (csvBase64: string) => {
      const res = await fetch(api.verify.bulk.path, {
        method: api.verify.bulk.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ csvBase64 }),
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to upload CSV");
      return api.verify.bulk.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.jobs.list.path] });
      toast({
        title: "Job Started",
        description: "Your bulk verification is processing.",
      });
    },
  });
}

export function useBulkJobs() {
  return useQuery({
    queryKey: [api.jobs.list.path],
    queryFn: async () => {
      const res = await fetch(api.jobs.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch jobs");
      return api.jobs.list.responses[200].parse(await res.json());
    },
  });
}

export function useBulkJob(id: number) {
  return useQuery({
    queryKey: [api.jobs.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.jobs.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch job details");
      return api.jobs.get.responses[200].parse(await res.json());
    },
    // Poll every 5 seconds if status is processing
    refetchInterval: (query) => {
      const data = query.state.data as any;
      return data?.status === "processing" || data?.status === "pending"
        ? 5000
        : false;
    },
  });
}
