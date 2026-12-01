// Money rails. Every value here is a placeholder until you sign up — paste your
// own IDs and links, run `node build.js`, push. Nothing else needs editing.
//
// Disclosure rule: the site only calls something a commission when a program
// actually pays for it. If a link has no ID, it still works, it just earns nothing.

export const CONFIG = {
  brand: 'Landrush',
  // Absolute base for canonical URLs and sitemap. Change when a domain is live.
  origin: 'https://fuccsacc.github.io/landrush',
  contactEmail: 'selliott2004@icloud.com',

  // Registrar affiliate IDs. Enrol: Namecheap -> Impact, Sav -> in-dashboard
  // affiliate, Porkbun -> no public program, plain link.
  affiliates: {
    // Namecheap pays 20% of a new customer's first domain order through Impact.
    // Replace NAMECHEAP_AFF_ID with your Impact tracking id.
    namecheap: 'https://www.namecheap.com/domains/registration/results/?domain={name}&affid=NAMECHEAP_AFF_ID',
    // Sav runs its own affiliate programme; replace SAV_AFF_ID.
    sav: 'https://www.sav.com/?domain={name}&ref=SAV_AFF_ID',
    // Porkbun at-cost registrar, no public programme.
    porkbun: 'https://porkbun.com/checkout/search?q={name}',
  },

  // 35% on hosting and SSL through the same Impact account. Shown only after a
  // live hit, where the buyer has already decided to register something.
  hosting: 'https://www.namecheap.com/hosting/shared/?affid=NAMECHEAP_AFF_ID',
  ssl: 'https://www.namecheap.com/security/ssl-certificates/?affid=NAMECHEAP_AFF_ID',

  // Stripe Payment Links (or Gumroad URLs). Create in the dashboard, paste here.
  packs: {
    // $19 — 60 checked names in one industry, delivered as a page you keep.
    coffee: '',
    bakeries: '',
    gyms: '',
    default: '',
  },
  // Done-for-you naming. A Payment Link for the deposit, plus a mailto lead form.
  namingJobPrice: 95,
  namingJobLink: '',
};

export const money = (s) => s; // no formatting needed yet, prices are integers
