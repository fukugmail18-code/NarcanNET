// Everything the site needs from outside. Leave a value as null until it is real:
// its button then says "Opening soon" and nothing can be submitted.
export const settings = {
  donateUrl: null,        // https:// page at your donation provider
  nurseFormUrl: null,     // https:// address that accepts a JSON POST: { name, email, zip, role }
  braceletFormUrl: null,  // https:// address that accepts a JSON POST: { name, email }
  amounts: [10, 25, 50],  // suggested gifts, in dollars
  siteUrl: null,          // public https:// address of this site, used when sharing
  founderName: null,      // how the founder signs their words; until then "NarcanNet's founder, Philadelphia"
  // The live site's narcannet-backend.js fills in the form and ANON addresses.
  ...(typeof window !== 'undefined' && window.NARCANNET_CONFIG || {}),
};
