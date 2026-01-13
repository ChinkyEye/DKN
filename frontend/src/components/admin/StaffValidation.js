function Validation(values) {
  let errors = {};

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.email || values.email.trim() === "") {
    errors.email = "Email is required";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "Email format is invalid";
  }

  // Name validation (optional)
  if (!values.name || values.name.trim() === "") {
    errors.name = "Name is required";
  }

  return errors;
}

export default Validation;
