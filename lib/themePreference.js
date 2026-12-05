export function withThemePreference(user, theme) {
  if (!user) return user;
  return {
    ...user,
    preferences: { ...(user.preferences || {}), theme },
  };
}
