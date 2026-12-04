export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
};

export const validatePincode = (pincode) => {
  const pincodeRegex = /^[0-9]{6}$/;
  return pincodeRegex.test(pincode);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateRequired = (value) => {
  return value && value.trim().length > 0;
};

export const validateAddress = (address) => {
  return address && address.trim().length >= 5;
};

export const validateForm = (formData, requiredFields) => {
  const errors = {};

  for (const field of requiredFields) {
    if (!formData[field] || !formData[field].toString().trim()) {
      errors[field] = `${field} is required`;
    }
  }

  if (formData.email && !validateEmail(formData.email)) {
    errors.email = 'Invalid email address';
  }

  if (formData.phone && !validatePhone(formData.phone)) {
    errors.phone = 'Invalid phone number';
  }

  if (formData.pincode && !validatePincode(formData.pincode)) {
    errors.pincode = 'Invalid pincode';
  }

  return errors;
};
