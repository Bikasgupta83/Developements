import { useCallback, useEffect, useMemo, useState } from 'react';
import { chatApi } from '../api/chatApi';
import { useAuth } from '../context/useAuth';
import ChatWindow from './ChatWindow';
import ConfirmModal from './ConfirmModal';
import ProfileModal from './ProfileModal';
import Sidebar from './Sidebar';

const POLL_INTERVAL_MS = 2500;

export default function ChatWorkspace() {
  const { user, logout } = useAuth();
  const userId = user._id;

  const [chats, setChats] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedPeer, setSelectedPeer] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [sending, setSending] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [chatToDelete, setChatToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [bannerError, setBannerError] = useState('');

  const usersById = useMemo(() => {
    const map = {};
    for (const u of users) {
      map[u._id] = u;
    }
    map[userId] = user;
    return map;
  }, [users, user, userId]);

  const resolvedPeer = useMemo(() => {
    if (!selectedPeer?._id) return null;
    return usersById[selectedPeer._id] || selectedPeer;
  }, [selectedPeer, usersById]);

  const activeChat = useMemo(() => {
    if (!resolvedPeer?._id) return null;
    return (
      chats.find(
        (c) =>
          (c.from === userId && c.to === resolvedPeer._id) ||
          (c.to === userId && c.from === resolvedPeer._id)
      ) || null
    );
  }, [chats, resolvedPeer, userId]);

  const syncData = useCallback(
    async ({ silent = false } = {}) => {
      try {
        const [fetchedChats, fetchedUsers] = await Promise.all([
          chatApi.getAllChats(userId),
          chatApi.getAllUsers(),
        ]);
        setChats(fetchedChats);
        setUsers(fetchedUsers);
        if (!silent) setBannerError('');
      } catch (err) {
        if (!silent) {
          setBannerError(
            err.message || 'Unable to reach server. Make sure backend is running.'
          );
        }
      } finally {
        setLoadingInitial(false);
      }
    },
    [userId]
  );

  useEffect(() => {
    let active = true;

    async function fetchLatest(silent) {
      try {
        const [fetchedChats, fetchedUsers] = await Promise.all([
          chatApi.getAllChats(userId),
          chatApi.getAllUsers(),
        ]);
        if (!active) return;
        setChats(fetchedChats);
        setUsers(fetchedUsers);
        if (!silent) setBannerError('');
      } catch (err) {
        if (active && !silent) {
          setBannerError(
            err.message || 'Unable to reach server. Make sure backend is running.'
          );
        }
      } finally {
        if (active) setLoadingInitial(false);
      }
    }

    fetchLatest(false);

    const timer = setInterval(() => {
      fetchLatest(true);
    }, POLL_INTERVAL_MS);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [userId]);

  const handleSelectPeer = (peer) => {
    setSelectedPeer(peer);
    setUsers((prev) =>
      prev.some((u) => u._id === peer._id) ? prev : [...prev, peer]
    );
  };

  const handleSendMessage = async (text) => {
    if (!resolvedPeer?._id) return;
    setSending(true);
    try {
      const updatedChat = await chatApi.sendMessage({
        from: userId,
        to: resolvedPeer._id,
        message: text,
      });

      setChats((prev) => {
        const exists = prev.some((c) => c._id === updatedChat._id);
        if (exists) {
          return prev.map((c) =>
            c._id === updatedChat._id ? updatedChat : c
          );
        }
        return [updatedChat, ...prev];
      });
    } finally {
      setSending(false);
    }
  };

  const handleRefreshChat = async () => {
    if (!activeChat?._id) return;
    setRefreshing(true);
    try {
      const fresh = await chatApi.getSpecificChat(activeChat._id);
      setChats((prev) =>
        prev.map((c) => (c._id === fresh._id ? fresh : c))
      );
    } catch {
      await syncData({ silent: true });
    } finally {
      setRefreshing(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!chatToDelete?._id) return;
    setDeleting(true);
    try {
      await chatApi.deleteChat(chatToDelete._id);
      setChats((prev) => prev.filter((c) => c._id !== chatToDelete._id));
      setChatToDelete(null);
    } catch (err) {
      setBannerError(err.message || 'Failed to delete chat.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gray-100 text-gray-900">
      {bannerError && (
        <div className="flex items-center justify-between border-b border-red-200 bg-red-50 px-4 py-2 text-xs text-red-700">
          <span>{bannerError}</span>
          <button
            type="button"
            onClick={() => syncData()}
            className="font-semibold underline hover:text-red-900"
          >
            Retry
          </button>
        </div>
      )}

      <div className="flex min-h-0 flex-1">
        {/* Sidebar: hidden on mobile when a peer is active */}
        <div
          className={`${
            resolvedPeer ? 'hidden md:flex' : 'flex'
          } h-full w-full md:w-auto`}
        >
          <Sidebar
            user={user}
            chats={chats}
            users={users}
            usersById={usersById}
            selectedPeerId={resolvedPeer?._id || null}
            onSelectPeer={handleSelectPeer}
            onOpenProfile={() => setProfileOpen(true)}
            onLogout={logout}
            loading={loadingInitial}
          />
        </div>

        {/* Active Chat Pane: hidden on mobile when no peer is active */}
        <div
          className={`${
            resolvedPeer ? 'flex' : 'hidden md:flex'
          } min-w-0 flex-1`}
        >
          <ChatWindow
            key={resolvedPeer?._id || 'empty'}
            currentUser={user}
            peer={resolvedPeer}
            chat={activeChat}
            sending={sending}
            refreshing={refreshing}
            onBack={() => setSelectedPeer(null)}
            onSendMessage={handleSendMessage}
            onRefreshChat={handleRefreshChat}
            onRequestDeleteChat={(chat) => setChatToDelete(chat)}
          />
        </div>
      </div>

      {profileOpen && (
        <ProfileModal
          onClose={() => setProfileOpen(false)}
          onProfileUpdated={() => syncData({ silent: true })}
        />
      )}

      <ConfirmModal
        open={Boolean(chatToDelete)}
        title="Delete Conversation?"
        description="This permanently deletes the entire message history for this chat."
        confirmLabel="Delete Chat"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setChatToDelete(null)}
      />
    </div>
  );
}
