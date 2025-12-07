import React, { useEffect, useRef, useState } from "react";
import {
  Mic,
  MoreHorizontal,
  Paperclip,
  Search,
  Smile,
  Star,
  Send,
} from "lucide-react";
import { useMessagesStore } from "~/services/messagesStore";
import AudioPlayer from "~/components/messages/AudioPlayer";
import AudioRecorder from "~/components/messages/AudioRecorder";
import MediaMessage from "~/components/messages/MediaMessage";
import MediaPreviewModal from "~/components/messages/MediaPreviewModal";
import type { MediaMessage as MediaMessageType } from "~/services/messages";

const MessagesMainSection = () => {
  const [messageInput, setMessageInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<MediaMessageType | null>(
    null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    filteredConversations,
    activeConversation,
    activeMessages,
    searchQuery,
    setSearchQuery,
    setActiveConversation,
    sendTextMessage,
    sendAudioMessage,
    sendMediaMessage,
    toggleStar,
    loadInitialData,
  } = useMessagesStore();

  // Load initial data
  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  // Auto-scroll to bottom when new messages arrive

  // Handlers
  const handleConversationClick = (id: number) => {
    setActiveConversation(id);
  };

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    sendTextMessage(messageInput);
    setMessageInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const type = file.type.startsWith("image/") ? "image" : "video";
    sendMediaMessage(file, type);

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAttachClick = () => {
    fileInputRef.current?.click();
  };

  const handleMicClick = () => {
    setIsRecording(true);
  };

  const handleAudioReady = (blob: Blob, duration: string) => {
    sendAudioMessage(blob, duration);
    setIsRecording(false);
  };

  const handleAudioCancel = () => {
    setIsRecording(false);
  };

  const handleToggleStar = () => {
    const currentConv = activeConversation();
    if (currentConv) {
      toggleStar(currentConv.id);
    }
  };

  const handleMediaPreview = (message: MediaMessageType) => {
    setSelectedMedia(message);
  };

  const handleClosePreview = () => {
    setSelectedMedia(null);
  };

  const currentConversation = activeConversation();
  const messages = activeMessages();
  const conversations = filteredConversations();

  // Get media messages for navigation in preview
  const mediaMessages = messages.filter(
    (m): m is MediaMessageType => m.type === "image" || m.type === "video",
  );
  const currentMediaIndex = selectedMedia
    ? mediaMessages.findIndex((m) => m.id === selectedMedia.id)
    : -1;

  const handleNextMedia = () => {
    if (currentMediaIndex < mediaMessages.length - 1) {
      setSelectedMedia(mediaMessages[currentMediaIndex + 1]);
    }
  };

  const handlePreviousMedia = () => {
    if (currentMediaIndex > 0) {
      setSelectedMedia(mediaMessages[currentMediaIndex - 1]);
    }
  };

  return (
    <section>
      <div className="flex flex-col md:flex-row lg:max-w-[1600px] mx-auto bg-white lg:mb-8 rounded-4xl shadow-xl sm:px-6 lg:px-8">
        {/* Conversations Sidebar */}
        <aside className="w-full md:max-w-sm bg-[#F9FAFC] border-b md:border-b-0 md:border-r border-[#ECEFF5] flex flex-col">
          <div className="px-6 py-6 border-b border-[#ECEFF5]">
            <h2 className="text-2xl font-semibold text-[#1C1C1E]">
              All Messages
            </h2>
            <div className="mt-4 relative">
              <Search className="w-4 h-4 text-[#8F8F8F] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search or start a new chat"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl bg-white border border-transparent focus:border-[#E0E4EE] focus:ring-0 py-3 pl-11 pr-4 text-sm text-[#1C1C1E] placeholder:text-[#A1A1AA] shadow-[0_8px_20px_-15px_rgba(17,17,26,0.25)]"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <ul className="divide-y divide-[#ECEFF5]">
              {conversations.map((conversation) => (
                <li
                  key={conversation.id}
                  onClick={() => handleConversationClick(conversation.id)}
                  className={`px-6 py-5 transition-colors cursor-pointer ${
                    currentConversation?.id === conversation.id
                      ? "bg-white"
                      : "hover:bg-white/70"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6FD8] via-[#FC8C5E] to-[#FFB347] text-white font-semibold flex-shrink-0">
                      {conversation.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-[#1C1C1E] truncate">
                          {conversation.name}
                        </p>
                        {conversation.starred && (
                          <Star
                            className="w-4 h-4 text-[#FF6F61] flex-shrink-0"
                            fill="currentColor"
                          />
                        )}
                      </div>
                      <p className="text-sm text-[#8F8F8F] truncate">
                        {conversation.preview}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#A1A1AA] flex-shrink-0">
                      {conversation.time}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {currentConversation ? (
            <>
              {/* Chat Header */}
              <header className="px-6 py-6 border-b border-[#ECEFF5] flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6FD8] via-[#FC8C5E] to-[#FFB347] text-white text-xl font-semibold">
                    {currentConversation.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1C1C1E]">
                      {currentConversation.name}
                    </h3>
                    <p className="text-sm text-[#8F8F8F]">
                      Active 5 minutes ago
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleToggleStar}
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${
                      currentConversation.starred
                        ? "bg-gradient-to-br from-[#FF6FD8] via-[#FC8C5E] to-[#FFB347] text-white"
                        : "border border-[#E5E7EB] text-[#6B7280] hover:text-[#1C1C1E]"
                    } shadow-[0_10px_25px_-18px_rgba(17,17,26,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF6FD8]`}
                    aria-label="Star conversation"
                  >
                    <Star
                      className="w-5 h-5"
                      fill={
                        currentConversation.starred ? "currentColor" : "none"
                      }
                    />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] text-[#6B7280] hover:text-[#1C1C1E] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D1D5DB]"
                    aria-label="Search in conversation"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] text-[#6B7280] hover:text-[#1C1C1E] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D1D5DB]"
                    aria-label="Conversation options"
                  >
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </header>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6 bg-[#FDFDFE]">
                {messages.map((message) => {
                  const isMe = message.sender === "me";

                  if (message.type === "text") {
                    return (
                      <div
                        key={message.id}
                        className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                      >
                        <div className="space-y-2 max-w-[80%]">
                          <div
                            className={`rounded-3xl px-6 py-4 text-sm leading-6 shadow-[0_12px_30px_-20px_rgba(17,17,26,0.4)] ${
                              isMe
                                ? "bg-gradient-to-r from-[#FF057C] via-[#F77839] to-[#FFAE3A] text-white"
                                : "bg-[#F3F5F9] text-[#1C1C1E]"
                            }`}
                          >
                            {message.content.split("\n").map((line, index) => (
                              <p key={index}>{line}</p>
                            ))}
                          </div>
                          <p
                            className={`text-xs font-medium ${
                              isMe
                                ? "text-[#FF8F7A] text-right"
                                : "text-[#8F8F8F]"
                            }`}
                          >
                            {message.time}
                          </p>
                        </div>
                      </div>
                    );
                  }

                  if (message.type === "audio") {
                    return (
                      <div
                        key={message.id}
                        className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                      >
                        <div className="space-y-2 max-w-[80%]">
                          <AudioPlayer
                            audioUrl={message.audioUrl}
                            duration={message.duration}
                          />
                          <p
                            className={`text-xs font-medium ${
                              isMe
                                ? "text-[#FF8F7A] text-right"
                                : "text-[#8F8F8F]"
                            }`}
                          >
                            {message.time}
                          </p>
                        </div>
                      </div>
                    );
                  }

                  if (message.type === "image" || message.type === "video") {
                    return (
                      <div
                        key={message.id}
                        className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                      >
                        <div className="space-y-2 max-w-[80%]">
                          <MediaMessage
                            message={message}
                            onPreview={() => handleMediaPreview(message)}
                          />
                          <p
                            className={`text-xs font-medium ${
                              isMe
                                ? "text-[#FF8F7A] text-right"
                                : "text-[#8F8F8F]"
                            }`}
                          >
                            {message.time}
                          </p>
                        </div>
                      </div>
                    );
                  }

                  return null;
                })}
                <div />
              </div>

              {/* Message Input Footer */}
              <footer className="px-6 py-6 border-t border-[#ECEFF5] bg-white">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E5E7EB] text-[#6B7280] hover:text-[#1C1C1E] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D1D5DB]"
                    aria-label="Insert emoji"
                  >
                    <Smile className="w-5 h-5" />
                  </button>
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Type your message here ..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="w-full rounded-2xl bg-[#F3F5F9] border border-transparent focus:border-[#D9DDE8] focus:ring-0 px-5 py-4 text-sm text-[#1C1C1E] placeholder:text-[#A1A1AA]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAttachClick}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E5E7EB] text-[#6B7280] hover:text-[#1C1C1E] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D1D5DB]"
                    aria-label="Attach document"
                  >
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleMicClick}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF6FD8] via-[#FC8C5E] to-[#FFB347] text-white shadow-[0_10px_25px_-18px_rgba(17,17,26,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF6FD8]"
                    aria-label="Record voice message"
                  >
                    <Mic className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleSendMessage}
                    disabled={!messageInput.trim()}
                    className="bg-gradient-to-br from-[#FF057C] cursor-pointer hover:scale-105 transition-all duration-300 via-[#F77839] to-[#FFAE3A] text-white p-4 rounded-full"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>

                {/* Hidden file input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </footer>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-[#FDFDFE]">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#FF6FD8] via-[#FC8C5E] to-[#FFB347] opacity-20" />
                <h3 className="text-xl font-semibold text-[#1C1C1E] mb-2">
                  No conversation selected
                </h3>
                <p className="text-[#8F8F8F]">
                  Choose a conversation to start messaging
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Audio Recorder Modal */}
      {isRecording && (
        <AudioRecorder
          onAudioReady={handleAudioReady}
          onCancel={handleAudioCancel}
        />
      )}

      {/* Media Preview Modal */}
      {selectedMedia && (
        <MediaPreviewModal
          message={selectedMedia}
          onClose={handleClosePreview}
          onNext={handleNextMedia}
          onPrevious={handlePreviousMedia}
          hasNext={currentMediaIndex < mediaMessages.length - 1}
          hasPrevious={currentMediaIndex > 0}
        />
      )}
    </section>
  );
};

export default MessagesMainSection;
