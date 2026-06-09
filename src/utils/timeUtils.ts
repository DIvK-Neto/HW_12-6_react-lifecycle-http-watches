export function getTimeForTimezone(utcOffset: number): Date {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utc + utcOffset * 3600000);
}
