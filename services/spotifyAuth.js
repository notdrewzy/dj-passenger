import * as AuthSession from 'expo-auth-session';
import Constants from 'expo-constants';
import useAppStore from '../store/useStore';

const discovery = {
  authorizationEndpoint: 'https://accounts.spotify.com/authorize',
};

export function getRedirectUri() {
  return AuthSession.makeRedirectUri({ scheme: 'passengerdj' });
}

export function getAuthRequestConfig() {
  const clientId = Constants.expoConfig?.extra?.spotifyClientId;
  const scopes = Constants.expoConfig?.extra?.spotifyScopes || [];
  return {
    clientId,
    responseType: AuthSession.ResponseType.Token,
    scopes,
    usePKCE: false,
    redirectUri: getRedirectUri(),
  };
}

export function useSpotifyAuth() {
  const setAuth = useAppStore((s) => s.setAuth);
  const persistAuth = useAppStore((s) => s.persistAuth);

  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    getAuthRequestConfig(),
    discovery
  );

  React.useEffect(() => {
    if (response?.type === 'success') {
      const { access_token, expires_in } = response.params;
      const expiresAt = Date.now() + Number(expires_in) * 1000 - 5000;
      setAuth(access_token, expiresAt);
      persistAuth();
    }
  }, [response, setAuth, persistAuth]);

  return { request, response, promptAsync };
}

export async function getValidAccessToken() {
  const state = useAppStore.getState();
  if (state.auth.accessToken && state.auth.expiresAt > Date.now()) {
    return state.auth.accessToken;
  }
  // Implicit grant has no refresh token; trigger re-auth flow in UI
  return null;
}
