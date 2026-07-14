export const EVENT_STATUS = {
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  CANCELLED: 'CANCELLED',
  COMPLETED: 'COMPLETED',
};

export const CERTIFICATES = {
  U: 'U',
  UA: 'UA',
  A: 'A',
  S: 'S',
};

export const EVENT_SORT_OPTIONS = [
  { value: 'date_asc', label: 'Date (Earliest first)' },
  { value: 'date_desc', label: 'Date (Latest first)' },
  { value: 'price_asc', label: 'Price (Low to High)' },
  { value: 'price_desc', label: 'Price (High to Low)' },
  { value: 'title_asc', label: 'Title (A-Z)' },
];
