// Message type definitions for the messaging system

export type MessageType = 'text' | 'audio' | 'image' | 'video' | 'document';
export type SenderType = 'me' | 'other';

// Base message interface with common properties
export interface BaseMessage {
  id: string;
  conversationId: number;
  sender: SenderType;
  time: string;
  timestamp: number;
}

// Text message
export interface TextMessage extends BaseMessage {
  type: 'text';
  content: string;
}

// Audio message
export interface AudioMessage extends BaseMessage {
  type: 'audio';
  audioUrl: string;
  duration: string;
  blob?: Blob;
}

// Media message (image or video)
export interface MediaMessage extends BaseMessage {
  type: 'image' | 'video';
  mediaUrl: string;
  fileName: string;
  fileSize: number;
  thumbnail?: string;
}

// Document message (PDF, DOCX, XLSX)
export interface DocumentMessage extends BaseMessage {
  type: 'document';
  documentUrl: string;
  fileName: string;
  fileSize: number;
  fileExtension: string;
}

// Union type for all message types
export type Message = TextMessage | AudioMessage | MediaMessage | DocumentMessage;

// Conversation interface
export interface Conversation {
  id: number;
  name: string;
  avatar?: string;
  preview: string;
  time: string;
  timestamp: number;
  starred: boolean;
  unreadCount?: number;
}

// API request/response types
export interface SendMessageData {
  conversationId: number;
  type: MessageType;
  content?: string;
  audioBlob?: Blob;
  duration?: string;
  mediaFile?: File;
}

export interface MessageResponse {
  success: boolean;
  message: Message;
}

export interface UploadMediaResponse {
  success: boolean;
  url: string;
  fileName: string;
  fileSize: number;
  thumbnail?: string;
}

export interface ConversationsResponse {
  success: boolean;
  conversations: Conversation[];
}

export interface MessagesResponse {
  success: boolean;
  messages: Message[];
}

