import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { signInWithGoogle, auth } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";

export function useAuth() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: user, isLoading, error } = useQuery({
    queryKey: [api.auth.me.path],
    queryFn: async () => {
      const res = await fetch(api.auth.me.path, { credentials: "include" });
      if (res.status === 401) return null;
      if (!res.ok) throw new Error("Failed to fetch user");
      return api.auth.me.responses[200].parse(await res.json());
    },
    retry: false,
  });

  const loginMutation = useMutation({
    mutationFn: async () => {
      const firebaseUser = await signInWithGoogle();
      const idToken = await firebaseUser.getIdToken();
      
      const res = await fetch(api.auth.login.path, {
        method: api.auth.login.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          idToken, 
          email: firebaseUser.email || "" 
        }),
        credentials: "include",
      });

      if (!res.ok) throw new Error("Login failed on server");
      return api.auth.login.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.setQueryData([api.auth.me.path], data);
      toast({
        title: "Welcome back!",
        description: `Signed in as ${data.email}`,
      });
    },
    onError: (err) => {
      toast({
        title: "Login failed",
        description: err.message,
        variant: "destructive",
      });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await auth.signOut();
      // Ideally we also call a backend logout endpoint if using session cookies
      // For now we just clear client state
    },
    onSuccess: () => {
      queryClient.setQueryData([api.auth.me.path], null);
      toast({ title: "Signed out successfully" });
    },
  });

  return {
    user,
    isLoading,
    error,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    logout: logoutMutation.mutate,
  };
}

export function useGenerateApiKey() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.auth.apiKey.path, {
        method: api.auth.apiKey.method,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to generate API key");
      return api.auth.apiKey.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.auth.me.path] });
      toast({ title: "New API Key Generated" });
    },
  });
}

export function useUpgradeTier() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (tier: "starter" | "pro" | "ultimate") => {
      const res = await fetch(api.user.upgrade.path, {
        method: api.user.upgrade.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier }),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to initiate upgrade");
      return api.user.upgrade.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      window.location.href = data.checkoutUrl;
    },
    onError: (err) => {
      toast({
        title: "Upgrade failed",
        description: err.message,
        variant: "destructive",
      });
    },
  });
}
