export function validateUserInput({ name, email, password, address }, includePassword = true) {
  if (!name || name.trim().length < 20 || name.trim().length > 60) {
    return 'Name must be 20 to 60 characters.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) {
    return 'Enter a valid email address.';
  }
  if (includePassword && !/^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,16}$/.test(password || '')) {
    return 'Password must be 8-16 characters with one uppercase and one special character.';
  }
  if (!address || address.trim().length > 400) {
    return 'Address is required and must be less than 400 characters.';
  }
  return '';
}

export function roleHome(role) {
  if (role === 'admin') return '/admin';
  if (role === 'owner') return '/owner';
  return '/user';
}
