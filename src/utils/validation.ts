export function validateEmail(email: string) {
  if (!email.trim()) return "Email is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return "Enter a complete email address.";
  }
  return undefined; // no mistake
}

export function validatePassword(password: string) {
   if (!password) {
      return "Password is required";
    } else if (password.length < 8) {
      return "Password must be at least 8 characters";
    }
    return undefined; // no mistake
}