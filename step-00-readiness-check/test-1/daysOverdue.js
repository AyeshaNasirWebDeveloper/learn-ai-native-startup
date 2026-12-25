// MS_PER_DAY` calculates the number of milliseconds in a single day: 24 × 60 × 60 × 1000. This constant is used to convert a timestamp into days.
const MS_PER_DAY = 24 * 60 * 60 * 1000;

// We are creating a function called `utcDayNumber`. It takes a value as input, which is a date.
function utcDayNumber(value) {

  // `new Date()` converts the input date into a JavaScript Date object. We can extract the year, month, and day from the date.
  const date = new Date(value);

  // The function returns a result. `Math.floor()` converts a decimal number to the nearest whole number below it.
  return Math.floor(

    // date.getUTCFullYear() — Retrieves the UTC year from the date.
    // date.getUTCMonth() — Retrieves the UTC month. In JavaScript, 0 represents January and 11 represents December.
    // date.getUTCDate() — Retrieves the day of the month (e.g., 20 or 25).
    // Date.UTC(...) — Converts the provided values ​​into milliseconds relative to UTC midnight.
    // MS_PER_DAY Used to convert milliseconds into days.
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / MS_PER_DAY
  );
}

function daysOverdue(dueDate, today) {

  // // late represents the number of days overdue; we subtract the due date from today's date to get positive days when the due date has passed.
  const late = utcDayNumber(today) - utcDayNumber(dueDate);

  // Math.max compares two numbers, 0 and late, and returns the larger one.
  return Math.max(0, late);
}

// Exports the function, allowing another JavaScript file—such as a test file—to import and use it via `require()`
module.exports = { daysOverdue };