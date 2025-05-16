export type NavType = 'messages' | 'group' | 'friends' | 'call' | 'contacts' | 'saved' | 'archived'

export enum ConnectionStatus {
  pending = 'pending',
  accepted = 'accepted',
  rejected = 'rejected',
  blocked = 'blocked',
}

export enum ConnectionType {
  friend = 'friend',
  block = 'block',
  mute = 'mute',
  follow = 'follow',
}
