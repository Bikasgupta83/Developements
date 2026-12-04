import { useCallback, useEffect, useState } from 'react';
import { chatApi } from '../api/chatApi';
import { AuthContext } from './useAuth';

const STORAGE_KEY = 'pulsechat_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [initializing, setInitializing] = useState(Boolean(user));

  const persistUser = useCallback((nextUser) => {
    setUser(nextUser);
    if (nextUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function verifySession() {
      if (!user?._id) {
        setInitializing(false);
        return;
      }
      try {
        const fresh = await chatApi.getUserById(user._id);
        if (active && fresh) {
          persistUser(fresh);
        }
      } catch (err) {
        if (active && err.status === 404) {
          persistUser(null);
        }
      } finally {
        if (active) setInitializing(false);
      }
    }
    verifySession();
    return () => {
      active = false;
    };
    // Only validate saved session on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback(
    async (credentials) => {
      const loggedIn = await chatApi.login(credentials);
      persistUser(loggedIn);
      return loggedIn;
    },
    [persistUser]
  );

  const signup = useCallback(
    async (credentials) => {
      const created = await chatApi.signup(credentials);
      persistUser(created);
      return created;
    },
    [persistUser]
  );

  const updateProfile = useCallback(
    async (updates) => {
      if (!user?._id) throw new Error('Not authenticated');
      const updated = await chatApi.updateProfile(user._id, updates);
      persistUser(updated);
      return updated;
    },
    [user, persistUser]
  );

  const logout = useCallback(() => {
    persistUser(null);
  }, [persistUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        initializing,
        login,
        signup,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
