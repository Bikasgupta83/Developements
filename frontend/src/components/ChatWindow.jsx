import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Loader2,
  MessageCircle,
  RefreshCw,
  Send,
  Trash2,
} from 'lucide-react';
import { formatTime } from '../utils/formatters';
import Avatar from './Avatar';

export default function ChatWindow({
  currentUser,
  peer,
  chat,
  sending,
  refreshing,
  onBack,
  onSendMessage,
  onRefreshChat,
  onRequestDeleteChat,
}) {
  const [draft, setDraft] = useState('');
  const [sendError, setSendError] = useState('');
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  const messages = chat?.messages || [];

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, peer?._id]);

  if (!peer) {
    return (
      <section className="hidden flex-1 flex-col items-center justify-center bg-[#f4f5f7] p-8 text-center md:flex">
        <div className="max-w-xs">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-200 text-gray-500">
            <MessageCircle className="h-6 w-6" />
          </div>
          <h2 className="text-base font-semibold text-gray-800">
            No chat selected
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Choose a conversation on the left or pick someone from People to
            send a message.
          </p>
        </div>
      </section>
    );
  }

  const handleSubmit = async (e) => {
    e?.preventDefault();
    const text = draft.trim();
    if (!text || sending) return;

    setSendError('');
    try {
      await onSendMessage(text);
      setDraft('');
      inputRef.current?.focus();
    } catch (err) {
      setSendError(err.message || 'Could not send message.');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <section className="flex h-full flex-1 flex-col bg-[#f4f5f7]">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to chats"
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-800 md:hidden"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <Avatar username={peer.username} size="md" showDot />

          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-gray-900 sm:text-base">
              {peer.username}
            </h2>
            <p className="text-xs text-gray-500">
              {chat
                ? `${messages.length} message${messages.length === 1 ? '' : 's'}`
                : 'New conversation'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {chat && (
            <>
              <button
                type="button"
                onClick={onRefreshChat}
                disabled={refreshing}
                title="Refresh chat"
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800 disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`}
                />
              </button>
              <button
                type="button"
                onClick={() => onRequestDeleteChat(chat)}
                title="Delete chat"
                className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </header>

      {/* Message Thread */}
      <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-gray-700">
              Say hi to {peer.username}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Type a message below to start the conversation.
            </p>
          </div>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-2">
            {messages.map((msg, idx) => {
              const isMine = msg.sender === currentUser._id;
              const prevSameSender =
                idx > 0 && messages[idx - 1].sender === msg.sender;

              return (
                <div
                  key={msg._id || `${idx}-${msg.createdAt}`}
                  className={`flex flex-col ${
                    isMine ? 'items-end' : 'items-start'
                  } ${prevSameSender ? 'mt-0' : 'mt-2'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed sm:max-w-[68%] ${
                      isMine
                        ? 'rounded-br-sm bg-teal-600 text-white shadow-xs'
                        : 'rounded-bl-sm border border-gray-200/90 bg-white text-gray-900 shadow-xs'
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">
                      {msg.message}
                    </p>
                  </div>
                  <span className="mt-1 px-1 text-[11px] text-gray-400">
                    {formatTime(msg.createdAt)}
                  </span>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Composer */}
      <footer className="border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
        {sendError && (
          <div className="mx-auto mb-2 max-w-3xl rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {sendError}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-3xl items-end gap-2"
        >
          <textarea
            ref={inputRef}
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${peer.username}...`}
            className="max-h-32 min-h-[42px] flex-1 resize-none rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition focus:border-teal-600 focus:bg-white"
          />
          <button
            type="submit"
            disabled={!draft.trim() || sending}
            aria-label="Send message"
            className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {sending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </form>
      </footer>
    </section>
  );
}
