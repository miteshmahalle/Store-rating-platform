const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,16}$/;

function validateName(name) {
  return typeof name === 'string' && name.trim().length >= 20 && name.trim().length <= 60;
}

function validateAddress(address) {
  return typeof address === 'string' && address.trim().length > 0 && address.trim().length <= 400;
}

function validateEmail(email) {
  return typeof email === 'string' && emailRegex.test(email.trim());
}

function validatePassword(password) {
  return typeof password === 'string' && passwordRegex.test(password);
}

function validateRole(role) {
  return ['admin', 'user', 'owner'].includes(role);
}

function validateRating(rating) {
  const value = Number(rating);
  return Number.isInteger(value) && value >= 1 && value <= 5;
}

module.exports = {
  validateName,
  validateAddress,
  validateEmail,
  validatePassword,
  validateRole,
  validateRating
};
