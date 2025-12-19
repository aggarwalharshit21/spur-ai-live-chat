export function isValidMessage(message: string) {
  return message && message.trim().length > 0 && message.length <= 1000;
}
