export interface NavItem {
  label: string;
  href: string;
}

/** Canonical website address. Set PUBLIC_SITE_URL at build time to override. */
export const siteUrl = (
  import.meta.env.PUBLIC_SITE_URL || 'https://penda.lunarcorp.site'
).replace(/\/+$/, '');

export const site = {
  name: 'Penda High Schools',
  shortName: 'Penda',
  location: 'Dyeratu, Chikwawa, Malawi',
  email: 'pendahighschools@gmail.com',
  contact: {
    location: 'Dyeratu, Chikwawa, Malawi',
    managingDirector: ['+265 993 85 66 11', '+265 888 85 66 11'],
    bursar: ['+265 888 895 274'],
  },
  description:
    'Penda High Schools is a fee-paying school in Dyeratu, Chikwawa, Malawi. It offers day care and nursery, primary education, and secondary education from Form 1 to Form 4.',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about/' },
    { label: 'Academics', href: '/academics/' },
    { label: 'Fees', href: '/fees/' },
    { label: 'Results', href: '/results/' },
    { label: 'School Updates', href: '/updates/' },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavItem[],
};

export const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Dyeratu%2C+Chikwawa%2C+Malawi';

/** Convert a display phone number into a tel: href. */
export function telHref(phone: string): string {
  return 'tel:' + phone.replace(/[^+\d]/g, '');
}

export function mailtoHref(subject?: string): string {
  const base = `mailto:${site.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}
