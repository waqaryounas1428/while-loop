const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

const rules = {
  name: (v) => v.trim() === '' ? 'Name is required.' : '',
  email: (v) => {
    if (v.trim() === '') return 'Email is required.';
    if (!EMAIL_REGEX.test(v.trim())) return 'Enter a valid email address.';
    return '';
  },
  password: (v) => {
    if (v === '') return 'Password is required.';
    if (v.length < MIN_PASSWORD_LENGTH) return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
    return '';
  },
};

function validateField(name, value) {
  return rules[name] ? rules[name](value) : '';
}

function setFieldState(input, errorEl, message) {
  input.classList.toggle('invalid', !!message);
  input.classList.toggle('valid', !message);
  errorEl.textContent = message;
}

// Live validation on blur
Object.keys(rules).forEach((name) => {
  const input = document.getElementById(name);
  const errorEl = document.getElementById(`${name}-error`);

  input.addEventListener('blur', () => {
    const msg = validateField(name, input.value);
    setFieldState(input, errorEl, msg);
  });

  // Clear error while typing after first blur
  input.addEventListener('input', () => {
    if (input.classList.contains('invalid')) {
      const msg = validateField(name, input.value);
      setFieldState(input, errorEl, msg);
    }
  });
});

// Submit validation
document.getElementById('signup-form').addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;

  Object.keys(rules).forEach((name) => {
    const input = document.getElementById(name);
    const errorEl = document.getElementById(`${name}-error`);
    const msg = validateField(name, input.value);
    setFieldState(input, errorEl, msg);
    if (msg) isValid = false;
  });

  if (isValid) {
    alert('Form submitted successfully!');
    e.target.reset();
    Object.keys(rules).forEach((name) => {
      const input = document.getElementById(name);
      input.classList.remove('valid', 'invalid');
    });
  }
});
