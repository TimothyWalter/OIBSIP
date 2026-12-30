# Temperature Converter

## Objective

Build an interactive web tool that converts a temperature between Celsius, Fahrenheit, and Kelvin, with real-time input validation and clear error messages.

## Tech stack

- HTML5 (semantic form, fieldset, and output elements)
- CSS3 (custom properties, Grid, Flexbox, responsive media queries)
- Vanilla JavaScript (ES6) for validation, conversion, and result updates
- No frameworks, libraries, or internet-loaded assets

## Features

- Numeric input field with validation for empty and non-numeric values
- Radio-button unit selector for the input unit (°C, °F, K)
- All three output units shown simultaneously after conversion
- Convert button plus a Reset button and three quick example chips
- Absolute-zero protection with a user-friendly error message for impossible values
- Live result summary using an ARIA live region, a Celsius-to-Kelvin scale marker, and mobile-ready layouts

## Conversion formulas

| From | To | Formula |
| --- | --- | --- |
| Celsius | Fahrenheit | `°F = (°C × 9/5) + 32` |
| Fahrenheit | Celsius | `°C = (°F − 32) × 5/9` |
| Celsius | Kelvin | `K = °C + 273.15` |

Every input is first converted to Celsius, then converted into the three output units. Values below −273.15 °C, −459.67 °F, or 0 K are rejected.

## How to run

1. Keep `index.html`, `style.css`, and `script.js` together in the same folder.
2. Open `index.html` directly in any modern web browser.
3. Enter a value, select its unit, press **Convert temperature**, or click one of the example chips.

## Submission folder

`C:\Users\user\Desktop\INTERN\OIBSIP\Level 1\OIBSIP\WebDev-L1-TemperatureConverter`
