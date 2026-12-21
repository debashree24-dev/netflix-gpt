export const validateForm = (email, password,name) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password);
  const nameRegex = /^[A-Za-z\s]+$/.test(name);

  if(!emailRegex) return "Email is not valid";
  if(!passwordRegex) return "Password must be at least 8 characters long and contain at least one letter and one number";
  if(!nameRegex) return "Name is not valid";

  return null;
}