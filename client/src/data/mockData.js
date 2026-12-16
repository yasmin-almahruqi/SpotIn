// Temporary sample data. It will be replaced by API calls to the Express + MongoDB backend.

export const FACILITIES = ['Parking', 'Wi-Fi', 'Catering', 'Air conditioning'];
export const EVENT_TYPES = ['Wedding', 'Meeting', 'Conference', 'Competition', 'Birthday'];

export const seedVenues = [
  { id: 1, name: 'Al Bustan Grand Hall', area: 'Muscat', address: 'Al Bustan, Muscat', description: 'A spacious, elegant hall with a stage, modern lighting and a catering area. Ideal for weddings and large events.', pricePerHour: 120, maxGuests: 500, lat: 23.5287, lng: 58.6439, facilities: ['Parking', 'Wi-Fi', 'Catering', 'Air conditioning'] },
  { id: 2, name: 'Seeb Conference Center', area: 'Seeb', address: 'Al Seeb, Muscat', description: 'A modern conference center with a projector, fast internet and comfortable seats for meetings and talks.', pricePerHour: 80, maxGuests: 300, lat: 23.6703, lng: 58.1891, facilities: ['Parking', 'Wi-Fi', 'Air conditioning'] },
  { id: 3, name: 'Qurum Meeting Suite', area: 'Qurum', address: 'Qurum, Muscat', description: 'A small and quiet meeting room for teams and interviews.', pricePerHour: 25, maxGuests: 40, lat: 23.6089, lng: 58.47, facilities: ['Wi-Fi', 'Air conditioning'] },
  { id: 4, name: 'Mawaleh Event Arena', area: 'Mawaleh', address: 'Al Mawaleh, Muscat', description: 'A very large hall for competitions, exhibitions and big events.', pricePerHour: 150, maxGuests: 800, lat: 23.61, lng: 58.24, facilities: ['Parking', 'Catering', 'Air conditioning'] },
  { id: 5, name: 'Azaiba Banquet Hall', area: 'Azaiba', address: 'Al Azaiba, Muscat', description: 'A bright banquet hall with a kitchen. Good for family parties and birthdays.', pricePerHour: 95, maxGuests: 350, lat: 23.615, lng: 58.3, facilities: ['Parking', 'Catering'] },
  { id: 6, name: 'Muttrah Business Hub', area: 'Muttrah', address: 'Muttrah, Muscat', description: 'A business hall close to the corniche for workshops and small conferences.', pricePerHour: 40, maxGuests: 120, lat: 23.6169, lng: 58.5667, facilities: ['Wi-Fi', 'Air conditioning'] },
];

export const seedReviews = [
  { id: 1, venueId: 1, name: 'Fatma Al-Harthy', stars: 5, text: 'Beautiful hall and very professional staff. Our wedding went perfectly.' },
  { id: 2, venueId: 1, name: 'Khalid Al-Saadi', stars: 4, text: 'Good value for the price. Parking was easy for all our guests.' },
  { id: 3, venueId: 2, name: 'Salim Al-Rashdi', stars: 5, text: 'Great place for our company meeting. The internet was fast.' },
  { id: 4, venueId: 2, name: 'Aisha Al-Lawati', stars: 4, text: 'Clean and comfortable.' },
  { id: 5, venueId: 3, name: 'Hamad Al-Busaidi', stars: 4, text: 'Quiet room, good for interviews.' },
  { id: 6, venueId: 3, name: 'Mona Al-Kindi', stars: 5, text: 'Small but perfect for our team.' },
  { id: 7, venueId: 4, name: 'Yousuf Al-Hinai', stars: 5, text: 'Huge hall. Easy to organize our competition.' },
  { id: 8, venueId: 4, name: 'Noor Al-Balushi', stars: 4, text: 'Very big, so bring enough guests.' },
  { id: 9, venueId: 5, name: 'Rashid Al-Siyabi', stars: 4, text: 'Nice hall for a birthday party.' },
  { id: 10, venueId: 5, name: 'Zainab Al-Farsi', stars: 5, text: 'The food area was very helpful.' },
  { id: 11, venueId: 6, name: 'Said Al-Jabri', stars: 4, text: 'Good location near the corniche.' },
  { id: 12, venueId: 6, name: 'Huda Al-Mamari', stars: 4, text: 'Good for a workshop.' },
];

// cancelled: true/false. The status (Upcoming / Completed / Cancelled) is worked out from the date and this flag.
export const seedBookings = [
  { id: 1, venueId: 1, eventType: 'Wedding', date: '2026-12-20', startHour: 16, endHour: 20, guests: 350, total: 480, cancelled: false },
  { id: 2, venueId: 2, eventType: 'Meeting', date: '2027-01-05', startHour: 9, endHour: 15, guests: 200, total: 480, cancelled: false },
  { id: 3, venueId: 3, eventType: 'Meeting', date: '2026-09-20', startHour: 10, endHour: 12, guests: 25, total: 50, cancelled: false },
];
