// Helpers used only by the (dormant) Workshops page.
export const inr = (n: number) => '₹' + new Intl.NumberFormat('en-IN').format(n);
export const fmtDate = (d: Date, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...opts }).format(d);
