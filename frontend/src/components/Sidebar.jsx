import { useState } from 'react';
import {
  Loader2,
  LogOut,
  MessageSquare,
  Search,
  Settings,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { chatApi } from '../api/chatApi';
import { formatRelativeDate, getChatLastTimestamp } from '../utils/formatters';
import Avatar from './Avatar';

export default function Sidebar({
  user,
  chats,
  users,
  usersById,
  selectedPeerId,
  onSelectPeer,
  onOpenProfile,
  onLogout,
  loading,
}) {
  const [activeTab, setActiveTab] = useState('chats');
  const [query, setQuery] = useState('');
  const [searchingApi, setSearchingApi] = useState(false);
  const [searchFeedback, setSearchFeedback] = useState('');

  const trimmedQuery = query.trim().toLowerCase();

  const sortedChats = [...chats].sort(
    (a, b) => getChatLastTimestamp(b) - getChatLastTimestamp(a)
  );

  const filteredChats = sortedChats.filter((chat) => {
    const peerId = chat.from === user._id ? chat.to : chat.from;
    const peer = usersById[peerId];
    const peerName = (peer?.username || '').toLowerCase();
    const lastMsg =
      chat.messages?.[chat.messages.length - 1]?.message || chat.message || '';
    return (
      !trimmedQuery ||
      peerName.includes(trimmedQuery) ||
      lastMsg.toLowerCase().includes(trimmedQuery)
    );
  });

  const otherUsers = users.filter((u) => u._id !== user._id);
  const filteredUsers = otherUsers.filter(
    (u) => !trimmedQuery || u.username.toLowerCase().includes(trimmedQuery)
  );

  const existingChatPeerIds = new Set(
    chats.map((c) => (c.from === user._id ? c.to : c.from))
  );

  const handleExactApiSearch = async (e) => {
    e.preventDefault();
    if (!trimmedQuery) return;
    setSearchFeedback('');
    setSearchingApi(true);
    try {
      const found = await chatApi.searchUserByUsername(trimmedQuery);
      if (!found) {
        setSearchFeedback(`No user named "${trimmedQuery}" found.`);
        return;
      }
      if (found._id === user._id) {
        setSearchFeedback("That's your own account.");
        return;
      }
      onSelectPeer(found);
      setQuery('');
      setSearchFeedback('');
    } catch (err) {
      setSearchFeedback(err.message || 'Search failed.');
    } finally {
      setSearchingApi(false);
    }
  };

  return (
    <aside className="flex h-full w-full flex-col border-r border-gray-200 bg-white md:w-80 lg:w-92">
      {/* Current User Header */}
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar username={user.username} size="md" showDot />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-gray-900">
              {user.username}
            </p>
            <p className="text-xs text-emerald-600">Active</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenProfile}
            title="Edit profile"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
          >
            <Settings className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onLogout}
            title="Sign out"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="px-3.5 pt-3 pb-2">
        <form onSubmit={handleExactApiSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (searchFeedback) setSearchFeedback('');
              }}
              placeholder="Search chats or username..."
              className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pr-8 pl-9 text-sm text-gray-900 placeholder-gray-400 outline-none transition focus:border-teal-600 focus:bg-white"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSearchFeedback('');
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          {trimmedQuery && (
            <button
              type="submit"
              disabled={searchingApi}
              title="Find user by exact username"
              className="flex shrink-0 items-center justify-center rounded-lg border border-teal-200 bg-teal-50 px-2.5 text-teal-700 transition hover:bg-teal-100 disabled:opacity-50"
            >
              {searchingApi ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <UserPlus className="h-4 w-4" />
              )}
            </button>
          )}
        </form>

        {searchFeedback && (
          <p className="mt-1.5 text-xs text-amber-700">{searchFeedback}</p>
        )}
      </div>

      {/* Underline Tabs */}
      <div className="flex border-b border-gray-200 px-3.5">
        <button
          type="button"
          onClick={() => setActiveTab('chats')}
          className={`flex flex-1 items-center justify-center gap-1.5 border-b-2 py-2.5 text-xs font-medium transition ${
            activeTab === 'chats'
              ? 'border-teal-600 text-teal-700'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Chats
          <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[11px] text-gray-600">
            {chats.length}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('people')}
          className={`flex flex-1 items-center justify-center gap-1.5 border-b-2 py-2.5 text-xs font-medium transition ${
            activeTab === 'people'
              ? 'border-teal-600 text-teal-700'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <Users className="h-3.5 w-3.5" />
          People
          <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[11px] text-gray-600">
            {otherUsers.length}
          </span>
        </button>
      </div>

      {/* Conversation / User List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400">
            <Loader2 className="h-5 w-5 animate-spin text-teal-600" />
            <p className="mt-2 text-xs">Loading...</p>
          </div>
        ) : activeTab === 'chats' ? (
          filteredChats.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-gray-700">
                {trimmedQuery ? 'No matching chats' : 'No conversations yet'}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {trimmedQuery
                  ? 'Click the + icon above to search for an exact username.'
                  : 'Open the People tab to start messaging someone.'}
              </p>
              {!trimmedQuery && (
                <button
                  type="button"
                  onClick={() => setActiveTab('people')}
                  className="mt-4 rounded-lg border border-gray-300 bg-white px-3.5 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
                >
                  View People
                </button>
              )}
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {filteredChats.map((chat) => {
                const peerId = chat.from === user._id ? chat.to : chat.from;
                const peer = usersById[peerId] || {
                  _id: peerId,
                  username: 'unknown',
                };
                const isSelected = selectedPeerId === peerId;
                const messages = chat.messages || [];
                const lastMsg = messages[messages.length - 1];
                const lastText = lastMsg?.message || chat.message || '';
                const lastTime = formatRelativeDate(
                  lastMsg?.createdAt || chat.created_at
                );
                const sentByMe = lastMsg?.sender === user._id;

                return (
                  <li key={chat._id}>
                    <button
                      type="button"
                      onClick={() => onSelectPeer(peer)}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${
                        isSelected ? 'bg-teal-50/90' : 'hover:bg-gray-50'
                      }`}
                    >
                      <Avatar username={peer.username} size="md" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-semibold text-gray-900">
                            {peer.username}
                          </p>
                          <span className="shrink-0 text-[11px] text-gray-400">
                            {lastTime}
                          </span>
                        </div>
                        <div className="mt-0.5 flex items-center justify-between gap-2">
                          <p className="truncate text-xs text-gray-500">
                            {sentByMe ? (
                              <span className="text-gray-400">You: </span>
                            ) : null}
                            {lastText}
                          </p>
                          <span className="shrink-0 rounded-full bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-500">
                            {messages.length || 1}
                          </span>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )
        ) : filteredUsers.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-gray-700">
              {trimmedQuery ? 'No matching users' : 'No other users yet'}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Register another account to test chatting.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {filteredUsers.map((person) => {
              const isSelected = selectedPeerId === person._id;
              const hasChat = existingChatPeerIds.has(person._id);
              return (
                <li key={person._id}>
                  <button
                    type="button"
                    onClick={() => onSelectPeer(person)}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${
                      isSelected ? 'bg-teal-50/90' : 'hover:bg-gray-50'
                    }`}
                  >
                    <Avatar username={person.username} size="md" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-gray-900">
                        {person.username}
                      </p>
                      <p className="text-xs text-gray-500">
                        {hasChat ? 'Open conversation' : 'Start a chat'}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
