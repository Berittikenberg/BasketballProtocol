import type { User, UserProfile } from "~/types/user";
import type { NitroFetchOptions, NitroFetchRequest } from "nitropack";
export const useAuth = () => {
    const activeToken = useState<string | undefined>("token", () => undefined);
    const api = useApi();
    const userProfile = useState<UserProfile | null>("userProfile", () => null);
  
    const isAuthenticated = computed(() => !!activeToken.value);
  
    const loadUserProfile = async () => {
      if (!activeToken.value) {
        return null;
      }

      try {
        const profile = await api.customFetch<UserProfile>("users/me", {
          headers: {
            Authorization: "Bearer " + activeToken.value,
          },
        });

        userProfile.value = profile;
        return profile;
      } catch (error) {
        console.error("Failed to load user profile", error);
        return null;
      }
    };

    const logIn = async (user: User) => {
      try {
        const response = await api.customFetch<{ token: string }>("users/login", {
          method: "POST",
          body: user,
        });
        console.log("Backend response:", response);
        activeToken.value = response.token;

          // Pärast edukat login'it laeme profiili andmed backendist
          await loadUserProfile();

        return true;
      } catch (err) {
        console.error("Login failed", err);
        return false;
      }
    };
  
    const logOut = async () => {
      activeToken.value = undefined;
      userProfile.value = null;
      location.replace("/login");
    };
  
    const fetchWithToken = async <T>(
      url: string,
      options?: NitroFetchOptions<NitroFetchRequest>
    ) => {
      return await api.customFetch<T>(url, {
        ...options,
        headers: {
          Authorization: "Bearer " + activeToken.value,
          ...options?.headers,
        },
      });
    };
  
    return { logIn, logOut, isAuthenticated, fetchWithToken, userProfile, loadUserProfile };
  };