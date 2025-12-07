// Mock Messages API Service
// This simulates backend API calls for messaging functionality
// Ready to be replaced with real API calls later

import type {
  Message,
  Conversation,
  SendMessageData,
  MessageResponse,
  UploadMediaResponse,
  ConversationsResponse,
  MessagesResponse,
} from "./messages";

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generate unique message ID
const generateMessageId = () => `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Mock initial conversations data
const mockConversations: Conversation[] = [
  {
    id: 3,
    name: "Ali Gaber",
    preview: "Sounds great",
    time: "04:32 PM",
    timestamp: Date.now() - 18 * 60 * 1000,
    starred: false,
  },
  {
    id: 4,
    name: "Ayman Ashraf",
    preview: "Great Details",
    time: "10:42 PM",
    timestamp: Date.now() - 24 * 60 * 60 * 1000,
    starred: false,
  },
  {
    id: 5,
    name: "Mohamed Elshazly",
    preview: "I don't know what to say",
    time: "10:05 PM",
    timestamp: Date.now() - 24 * 60 * 60 * 1000 - 37 * 60 * 1000,
    starred: false,
  },
  
];

// Mock initial messages for conversation 1
const mockMessages: Record<number, Message[]> = {
  1: [
    {
      id: "msg_1",
      conversationId: 1,
      sender: "other",
      type: "text",
      content: "Oh, hello! All perfectly.\nI will check it and get back to you soon",
      time: "04:40 PM",
      timestamp: Date.now() - 10 * 60 * 1000,
    },
    {
      id: "msg_2",
      conversationId: 1,
      sender: "me",
      type: "text",
      content: "Thank you! Looking forward to your feedback",
      time: "04:42 PM",
      timestamp: Date.now() - 8 * 60 * 1000,
    },
    {
      id: "msg_3",
      conversationId: 1,
      sender: "other",
      type: "audio",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      duration: "01:24",
      time: "04:43 PM",
      timestamp: Date.now() - 7 * 60 * 1000,
    },
    {
      id: "msg_4",
      conversationId: 1,
      sender: "me",
      type: "text",
      content: "Got it, thanks for the voice note!",
      time: "04:45 PM",
      timestamp: Date.now() - 5 * 60 * 1000,
    },
  ],
  2: [
    {
      id: "msg_5",
      conversationId: 2,
      sender: "other",
      type: "text",
      content: "Hey! How are you doing?",
      time: "04:30 PM",
      timestamp: Date.now() - 20 * 60 * 1000,
    },
    {
      id: "msg_6",
      conversationId: 2,
      sender: "me",
      type: "text",
      content: "I'm doing great, thanks! How about you?",
      time: "04:35 PM",
      timestamp: Date.now() - 15 * 60 * 1000,
    },
  ],
  3: [
    {
      id: "msg_7",
      conversationId: 3,
      sender: "other",
      type: "text",
      content: "Sounds great!",
      time: "04:32 PM",
      timestamp: Date.now() - 18 * 60 * 1000,
    },
  ],
};

// Messages API
export const messagesApi = {
  // Get all conversations
  getConversations: async (): Promise<ConversationsResponse> => {
    await delay(300);
    return {
      success: true,
      conversations: mockConversations,
    };
  },

  // Get messages for a specific conversation
  getMessages: async (conversationId: number): Promise<MessagesResponse> => {
    await delay(300);
    return {
      success: true,
      messages: mockMessages[conversationId] || [],
    };
  },

  // Send a message
  sendMessage: async (data: SendMessageData): Promise<MessageResponse> => {
    await delay(500);

    const timestamp = Date.now();
    const time = new Date(timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });

    let newMessage: Message;

    switch (data.type) {
      case 'text':
        newMessage = {
          id: generateMessageId(),
          conversationId: data.conversationId,
          sender: 'me',
          type: 'text',
          content: data.content || '',
          time,
          timestamp,
        };
        break;

      case 'audio':
        newMessage = {
          id: generateMessageId(),
          conversationId: data.conversationId,
          sender: 'me',
          type: 'audio',
          audioUrl: data.audioBlob ? URL.createObjectURL(data.audioBlob) : '',
          duration: data.duration || '00:00',
          time,
          timestamp,
          blob: data.audioBlob,
        };
        break;

      case 'image':
      case 'video':
        const fileUrl = data.mediaFile ? URL.createObjectURL(data.mediaFile) : '';
        newMessage = {
          id: generateMessageId(),
          conversationId: data.conversationId,
          sender: 'me',
          type: data.type,
          mediaUrl: fileUrl,
          fileName: data.mediaFile?.name || 'file',
          fileSize: data.mediaFile?.size || 0,
          thumbnail: data.type === 'video' ? fileUrl : undefined,
          time,
          timestamp,
        };
        break;

      case 'document':
        const docUrl = data.mediaFile ? URL.createObjectURL(data.mediaFile) : '';
        const fileName = data.mediaFile?.name || 'document';
        const fileExtension = fileName.substring(fileName.lastIndexOf('.'));
        newMessage = {
          id: generateMessageId(),
          conversationId: data.conversationId,
          sender: 'me',
          type: 'document',
          documentUrl: docUrl,
          fileName,
          fileSize: data.mediaFile?.size || 0,
          fileExtension,
          time,
          timestamp,
        };
        break;

      default:
        throw new Error('Invalid message type');
    }

    return {
      success: true,
      message: newMessage,
    };
  },

  // Upload media file
  uploadMedia: async (file: File): Promise<UploadMediaResponse> => {
    await delay(1000);

    const url = URL.createObjectURL(file);
    const isVideo = file.type.startsWith('video/');

    return {
      success: true,
      url,
      fileName: file.name,
      fileSize: file.size,
      thumbnail: isVideo ? url : undefined,
    };
  },

  // Upload audio blob
  uploadAudio: async (blob: Blob, duration: string): Promise<UploadMediaResponse> => {
    await delay(800);

    const url = URL.createObjectURL(blob);

    return {
      success: true,
      url,
      fileName: `audio_${Date.now()}.webm`,
      fileSize: blob.size,
    };
  },

  // Toggle star on conversation
  toggleStar: async (conversationId: number): Promise<{ success: boolean; starred: boolean }> => {
    await delay(200);

    const conversation = mockConversations.find(c => c.id === conversationId);
    if (conversation) {
      conversation.starred = !conversation.starred;
      return {
        success: true,
        starred: conversation.starred,
      };
    }

    return {
      success: false,
      starred: false,
    };
  },
};

