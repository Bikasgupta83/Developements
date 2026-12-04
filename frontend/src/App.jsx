import { Loader2 } from 'lucide-react';
import AuthScreen from './components/AuthScreen';
import ChatWorkspace from './components/ChatWorkspace';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/useAuth';

function AppContent() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 text-gray-600">
        <Loader2 className="h-7 w-7 animate-spin text-teal-600" />
        <p className="mt-2.5 text-sm">Loading...</p>
      </div>
    );
  }

  return user ? <ChatWorkspace /> : <AuthScreen />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
