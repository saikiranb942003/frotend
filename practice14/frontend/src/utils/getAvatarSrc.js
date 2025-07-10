const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function getAvatarSrc(user, fallback = true) {
  if (!user) return '';

  if (user.profilePic) {
    if (user.profilePic.startsWith('http')) {
      return user.profilePic;
    }
    return `${API_BASE_URL}${user.profilePic}`;
  }

  if (user.email && fallback) {
    return `https://i.pravatar.cc/150?u=${user.email}`;
  }

  return '';
}
