// Zustand store for messages functionality

import { create } from 'zustand';
import type { Conversation, Message, SendMessageData } from './messages';
import { messagesApi } from '../services/messagesApi';

interface MessagesState {
  // State
  conversations: Conversation[];
  messages: Record<number, Message[]>;
  activeConversationId: number | null;
  searchQuery: string;
  isLoading: boolean;
  error: string | null;

  // Computed
  filteredConversations: () => Conversation[];
  activeConversation: () => Conversation | null;
  activeMessages: () => Message[];

  // Actions
  loadInitialData: () => Promise<void>;
  setActiveConversation: (id: number) => Promise<void>;
  clearActiveConversation: () => void;
  sendTextMessage: (content: string) => Promise<void>;
  sendAudioMessage: (audioBlob: Blob, duration: string) => Promise<void>;
  sendMediaMessage: (file: File, type: 'image' | 'video') => Promise<void>;
  sendDocumentMessage: (file: File) => Promise<void>;
  toggleStar: (conversationId: number) => Promise<void>;
  setSearchQuery: (query: string) => void;
  updateConversationPreview: (conversationId: number, preview: string) => void;
}

export const useMessagesStore = create<MessagesState>((set, get) => ({
  // Initial state
  conversations: [],
  messages: {},
  activeConversationId: null,
  searchQuery: '',
  isLoading: false,
  error: null,

  // Computed values
  filteredConversations: () => {
    const { conversations, searchQuery } = get();
    if (!searchQuery.trim()) {
      return conversations;
    }

    const query = searchQuery.toLowerCase();
    return conversations.filter(conv =>
      conv.name.toLowerCase().includes(query) ||
      conv.preview.toLowerCase().includes(query)
    );
  },

  activeConversation: () => {
    const { conversations, activeConversationId } = get();
    return conversations.find(c => c.id === activeConversationId) || null;
  },

  activeMessages: () => {
    const { messages, activeConversationId } = get();
    if (!activeConversationId) return [];
    return messages[activeConversationId] || [];
  },

  // Actions
  loadInitialData: async () => {
    set({ isLoading: true, error: null });
    try {
      const conversationsResponse = await messagesApi.getConversations();
      const conversations = conversationsResponse.conversations;

      // Load messages for all conversations
      const messagesRecord: Record<number, Message[]> = {};
      for (const conv of conversations) {
        const messagesResponse = await messagesApi.getMessages(conv.id);
        messagesRecord[conv.id] = messagesResponse.messages;
      }

      set({
        conversations,
        messages: messagesRecord,
        activeConversationId: conversations[0]?.id || null,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load data',
        isLoading: false
      });
    }
  },

  setActiveConversation: async (id: number) => {
    const { messages } = get();

    // Load messages if not already loaded
    if (!messages[id]) {
      try {
        const messagesResponse = await messagesApi.getMessages(id);
        set(state => ({
          activeConversationId: id,
          messages: {
            ...state.messages,
            [id]: messagesResponse.messages,
          },
        }));
      } catch (error) {
        console.error('Failed to load messages:', error);
      }
    } else {
      set({ activeConversationId: id });
    }
  },

  clearActiveConversation: () => {
    set({ activeConversationId: null });
  },

  sendTextMessage: async (content: string) => {
    const { activeConversationId } = get();
    if (!activeConversationId || !content.trim()) return;

    try {
      const response = await messagesApi.sendMessage({
        conversationId: activeConversationId,
        type: 'text',
        content: content.trim(),
      });

      if (response.success) {
        set(state => ({
          messages: {
            ...state.messages,
            [activeConversationId]: [
              ...(state.messages[activeConversationId] || []),
              response.message,
            ],
          },
        }));

        // Update conversation preview
        get().updateConversationPreview(activeConversationId, content.trim());
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      set({ error: 'Failed to send message' });
    }
  },

  sendAudioMessage: async (audioBlob: Blob, duration: string) => {
    const { activeConversationId } = get();
    if (!activeConversationId) return;

    try {
      const response = await messagesApi.sendMessage({
        conversationId: activeConversationId,
        type: 'audio',
        audioBlob,
        duration,
      });

      if (response.success) {
        set(state => ({
          messages: {
            ...state.messages,
            [activeConversationId]: [
              ...(state.messages[activeConversationId] || []),
              response.message,
            ],
          },
        }));

        // Update conversation preview
        get().updateConversationPreview(activeConversationId, 'Voice message');
      }
    } catch (error) {
      console.error('Failed to send audio:', error);
      set({ error: 'Failed to send audio message' });
    }
  },

  sendMediaMessage: async (file: File, type: 'image' | 'video') => {
    const { activeConversationId } = get();
    if (!activeConversationId) return;

    try {
      const response = await messagesApi.sendMessage({
        conversationId: activeConversationId,
        type,
        mediaFile: file,
      });

      if (response.success) {
        set(state => ({
          messages: {
            ...state.messages,
            [activeConversationId]: [
              ...(state.messages[activeConversationId] || []),
              response.message,
            ],
          },
        }));

        // Update conversation preview
        const preview = type === 'image' ? '📷 Photo' : '🎥 Video';
        get().updateConversationPreview(activeConversationId, preview);
      }
    } catch (error) {
      console.error('Failed to send media:', error);
      set({ error: 'Failed to send media' });
    }
  },

  sendDocumentMessage: async (file: File) => {
    const { activeConversationId } = get();
    if (!activeConversationId) return;

    try {
      const response = await messagesApi.sendMessage({
        conversationId: activeConversationId,
        type: 'document',
        mediaFile: file,
      });

      if (response.success) {
        set(state => ({
          messages: {
            ...state.messages,
            [activeConversationId]: [
              ...(state.messages[activeConversationId] || []),
              response.message,
            ],
          },
        }));

        // Update conversation preview
        get().updateConversationPreview(activeConversationId, '📎 Document');
      }
    } catch (error) {
      console.error('Failed to send document:', error);
      set({ error: 'Failed to send document' });
    }
  },

  toggleStar: async (conversationId: number) => {
    try {
      const response = await messagesApi.toggleStar(conversationId);
      if (response.success) {
        set(state => ({
          conversations: state.conversations.map(conv =>
            conv.id === conversationId
              ? { ...conv, starred: response.starred }
              : conv
          ),
        }));
      }
    } catch (error) {
      console.error('Failed to toggle star:', error);
    }
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  updateConversationPreview: (conversationId: number, preview: string) => {
    const now = Date.now();
    const time = new Date(now).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    set(state => ({
      conversations: state.conversations.map(conv =>
        conv.id === conversationId
          ? { ...conv, preview, time, timestamp: now }
          : conv
      ).sort((a, b) => b.timestamp - a.timestamp), // Sort by most recent
    }));
  },
}));

