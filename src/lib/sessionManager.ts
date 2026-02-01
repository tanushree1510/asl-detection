export function getSessionId(): string {
  let sessionId = localStorage.getItem('asl_session_id');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('asl_session_id', sessionId);
  }
  return sessionId;
}

export function clearSession(): void {
  localStorage.removeItem('asl_session_id');
}
