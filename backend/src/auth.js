export const DEMO_USER_ID = "user-demo-001";

export function safeUser(user) {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
}
