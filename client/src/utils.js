import moment from 'moment';

// Distance in km between two coordinates (Haversine formula).
export function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Booking hours available in the dropdowns (8 AM to 11 PM).
export const HOURS = Array.from({ length: 16 }, (_, i) => i + 8);

export const fmtHour = (h) => moment({ hour: h }).format('hh:00 A');
<<<<<<< Updated upstream
// The server saves dates at midnight UTC, so they are read as UTC to keep the same day.
export const fmtDate = (iso) => moment.utc(iso).format('DD MMM YYYY');
export const toDay = (iso) => moment.utc(iso).format('YYYY-MM-DD');
export const todayIso = () => moment().format('YYYY-MM-DD');
=======
export const fmtDate = (iso) => moment(iso).format('DD MMM YYYY');
export const todayIso = () => moment().format('YYYY-MM-DD');

// Average star rating of one venue (null when it has no reviews).
export function avgRating(reviews, venueId) {
  const list = reviews.filter((r) => r.venueId === venueId);
  if (list.length === 0) return null;
  return list.reduce((sum, r) => sum + r.stars, 0) / list.length;
}

// Status of a booking: cancelled flag first, then the date.
export function bookingStatus(b) {
  if (b.cancelled) return 'Cancelled';
  return moment(b.date).isBefore(moment(), 'day') ? 'Completed' : 'Upcoming';
}
>>>>>>> Stashed changes
