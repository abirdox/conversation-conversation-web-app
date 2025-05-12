import { User } from "../../context/AuthContext";

interface UserAvatarProps {
  user: User | null;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'offline' | 'away' | 'busy';
}

function UserAvatar({ user, size = 'md', status }: UserAvatarProps) {
  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length > 1) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-lg',
  };

  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500',
  };

  if (!user) {
    return (
      <div className={`${sizeClasses[size]} rounded-full bg-gray-300 flex items-center justify-center text-gray-600`}>
        ?
      </div>
    );
  }

  // Use first letter of email if no name is available
  const displayName = user.name || user.email;

  return (
    <div className="relative">
      <div 
        className={`${sizeClasses[size]} rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-medium`}
      >
        {getInitials(displayName)}
      </div>
      
      {status && (
        <span className={`absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-white ${statusColors[status]}`} />
      )}
    </div>
  );
}

export default UserAvatar;