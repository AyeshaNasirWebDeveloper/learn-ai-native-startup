
Function: daysOverdue(dueDate, today)

1. The function accepts two date values: dueDate and today.
2. Both arguments represent calendar dates.
3. The function returns the number of calendar days a bill is overdue.
4. If today is before dueDate, the function returns 0.
5. If today is the same date as dueDate, the function returns 0.
6. The bill becomes overdue starting on the calendar day after dueDate.
7. Each complete calendar date crossed counts as one overdue day.
8. The calculation must not depend on the time of day.
9. The function must handle dates consistently using UTC calendar dates.
10. Invalid date inputs are outside the scope of this specification.