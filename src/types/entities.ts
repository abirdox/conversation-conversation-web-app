
export enum MessageType {
  text = 'text',
  image = 'image',
  video = 'video',
  audio = 'audio',
  call = 'call',
}

export interface Message {
  connectionId: string;
  id: string;
  content: string;
  messageType: MessageType;
  sender: 'me' | 'other';
  createdAt: string;
  status: 'sent' | 'delivered' | 'read';
  isEdited?: boolean;
  senderId?: string;
}