export const validateForm = (values) => {
  const errors = {};

  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!/^\d{10}$/.test(values.phone.trim())) errors.phone = "Enter a valid 10-digit phone number.";
  if (!values.vehicle.trim()) errors.vehicle = "Select a preferred vehicle.";
  if (values.message.trim().length < 10) errors.message = "Message should be at least 10 characters.";

  return errors;
};
