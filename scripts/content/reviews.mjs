// Client reviews shown on the home page (ES + EN), between "Nosotros" and "Hablemos".
//
// Only real words from real clients, added with their OK to publish their name.
// Never invent or reword a review. While this list is empty, the section is not
// rendered at all, so nothing shows on the live site.
//
// Each entry:
// {
//   name: 'Full name',                  // as the client wants it shown
//   role: { es: 'Cargo', en: 'Role' },  // optional
//   company: 'Company',
//   project: 'nantipa',                 // optional: links to /nantipa (or /vrtx, /blue-zones)
//   quote: { es: 'Texto original…', en: 'Faithful translation…' },
//   lang: 'es'                          // language the client wrote it in
// }
//
// No Review / AggregateRating schema on purpose: Google ignores reviews a
// business publishes about itself on its own site (self-serving reviews).

export const reviews = [];
