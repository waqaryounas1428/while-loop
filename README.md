# JS Form Validation

A lightweight client-side form validation system with no dependencies.

## Features

- Required field checks
- Email format validation
- Minimum password length (8 characters)
- Inline error messages with live feedback
- Visual valid/invalid field states

## Files

- `index.html` — form markup
- `styles.css` — styling and field state indicators
- `validate.js` — validation logic

## Usage

Just open `index.html` in any browser. No build step or server needed.

## Validation Rules

| Field    | Rule                              |
|----------|-----------------------------------|
| Name     | Required                          |
| Email    | Required, valid email format      |
| Password | Required, minimum 8 characters    |

## Extending

To add a new field, register a rule in the `rules` object in `validate.js`:

```js
fieldName: (v) => v.trim() === '' ? 'Field is required.' : '',
```

Then add the corresponding input and error span in `index.html`.
