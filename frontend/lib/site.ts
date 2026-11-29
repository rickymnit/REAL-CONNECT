/**
 * Single source of truth for church details shown across the site.
 * Update here and every page (hero, footer, contact, service info) follows.
 */
const venueQuery =
  "Hotel Shree Residency, 122, Dhuleshwar Mahadev Mandir Ln, C-Scheme, Jaipur, Rajasthan 302001";

export const site = {
  name: "Real Connect Church",
  /** How the church describes itself — leadership asked not to use "Christian church" */
  tagline: "Multicultural gospel-centred church",
  /** Parent organisation; shown in the footer */
  parentOrg: "A Unit of Vastavik Samudayik Sewa",
  email: "realconnectjaipur@gmail.com",
  service: {
    day: "Sunday",
    time: "10:00 AM",
  },
  connectGroups: "Wednesday 7:00 PM",
  address: {
    venue: "Rooftop, Hotel Shree Residency",
    lines: [
      "122, Dhuleshwar Mahadev Mandir Ln,",
      "near MI Road, C-Scheme",
      "Jaipur, Rajasthan 302001",
    ],
    short: "Rooftop, Hotel Shree Residency, C-Scheme, Jaipur",
  },
  /** Instagram is the church's primary channel for connecting with people */
  instagram: {
    handle: "@real_connect_church",
    url: "https://www.instagram.com/real_connect_church/",
    dm: "https://ig.me/m/real_connect_church",
  },
  facebook: {
    // TODO: confirm this is the church's actual Facebook page
    url: "https://www.facebook.com/realconnectchurch",
  },
  maps: {
    embed: `https://maps.google.com/maps?q=${encodeURIComponent(venueQuery)}&z=16&output=embed`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venueQuery)}`,
  },
} as const;
