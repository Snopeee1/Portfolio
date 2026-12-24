import { screens } from "./screens";

/* Extra material for the project pages.
   closeups: parts of the real homepage capture (y and h in its 1240px width).
   flow: how the system works, step by step, for projects without a public site. */
export type Closeup = { y: number; h: number; text: string };
export type Step = { title: string; text: string };

const lights: Record<string, string> = {
  "revive-recovery-australia": "#6a4fd0", "revive-recovery-uk": "#4658cf", "petmate": "#2f8f7d", "iligan-bay": "#2b8ca3",
  "icybreeze": "#2f86bd", "rayo-electric": "#c58a1e", "motovan-shopify": "#2d5ff2",
};
export const lightOf = (slug: string) => screens[slug]?.light ?? lights[slug] ?? "#2d5ff2";

export const closeups: Record<string, Closeup[]> = {
  "cencal-motorsport": [{ y: 830, h: 1290, text: "Shoppers start with their car, not a product list." }, { y: 2230, h: 1190, text: "Best sellers, filtered by chassis." }],
  "dodo-chocolates": [{ y: 1070, h: 660, text: "Holiday deals with the old and new price side by side." }, { y: 1750, h: 440, text: "One flavour gets its own banner." }, { y: 2210, h: 690, text: "Mini pouch bundles." }],
  "iligan-cheesecake-house": [{ y: 860, h: 700, text: "The story section, with the café's own photos." }, { y: 1925, h: 760, text: "Signature cheesecakes with prices and an order link." }, { y: 1580, h: 270, text: "The offer for returning guests." }],
  "salted-seas": [{ y: 880, h: 640, text: "Most popular products, with quantity on the card." }, { y: 1550, h: 460, text: "Why customers switch." }, { y: 2240, h: 640, text: "Customer reviews with their photos." }],
  "nipnu": [{ y: 800, h: 790, text: "Colour, price and add to cart on every card." }, { y: 2245, h: 520, text: "The cover finder asks what you're wearing." }, { y: 1640, h: 590, text: "Short product videos." }],
  "marcozo": [{ y: 750, h: 410, text: "Gifts grouped by budget." }, { y: 1175, h: 460, text: "Shop by category." }, { y: 1655, h: 450, text: "Most gifted pieces." }],
  "flowpouch": [{ y: 550, h: 480, text: "Six flavours to mix for the bundle." }, { y: 1075, h: 390, text: "What the product does, in four short points." }],
  "pagulayan-cues": [{ y: 200, h: 510, text: "The featured product banner." }, { y: 870, h: 890, text: "Every category with a clear photo." }],
  "sudorcure": [{ y: 850, h: 510, text: "Buy a device, or hire one first." }, { y: 2030, h: 760, text: "How the treatment works." }],
  "two-brothers-grooming": [{ y: 1370, h: 610, text: "Customer reviews." }, { y: 2100, h: 560, text: "One product, explained properly." }],
  "bia-skin": [{ y: 795, h: 640, text: "Best sellers with price and reviews." }],
};

export const flows: Record<string, { title: string; steps: Step[] }> = {
  "revive-recovery-uk": { title: "How the UK version works", steps: [
    { title: "Branches", text: "Each gym has its own branch record, and staff see the members they're allowed to see." },
    { title: "Import", text: "Member and billing files are imported in a set structure, so every branch's data looks the same." },
    { title: "UK rules", text: "Billing cut-offs, pending payments and membership stages follow how the UK gyms work." },
    { title: "Cases", text: "Members who are behind become recovery cases that staff can follow up." },
    { title: "History", text: "Changes are recorded, so anyone can check what happened and when." },
  ] },
  "petmate": { title: "What a pet owner can do", steps: [
    { title: "Book", text: "Choose the kind of visit and a time from the clinic's calendar." },
    { title: "Profile", text: "Keep each pet's details in one place." },
    { title: "History", text: "Look back at past visits and medical records." },
    { title: "Reminders", text: "See which vaccinations are coming up." },
    { title: "Invoices", text: "Check the bill and the receipt after a visit. The prototype uses sample data." },
  ] },
  "iligan-bay": { title: "From a report to a clean shore", steps: [
    { title: "Report", text: "A field reporter sends the location and photos from their phone." },
    { title: "Check", text: "Someone reviews the report before anyone is sent out." },
    { title: "Assign", text: "The cleanup goes to one person or to a team leader." },
    { title: "Clean up", text: "The team updates the status and can message the office while they work." },
    { title: "Proof", text: "New photos show the cleanup really happened." },
  ] },
  "icybreeze": { title: "How a booking works", steps: [
    { title: "Service", text: "The customer picks a cleaning or a care plan, and how many units they have." },
    { title: "Price", text: "The exact price is worked out per unit before they continue." },
    { title: "Schedule", text: "They choose a time. The system stops two bookings from landing on the same slot." },
    { title: "Details", text: "They add their details and get a private link to view or cancel the booking." },
    { title: "Payment", text: "After the service, the admin marks the cash payment on the same record." },
  ] },
  "rayo-electric": { title: "What happens to a request", steps: [
    { title: "Visit", text: "The site explains the services. The owner can edit those pages in WordPress." },
    { title: "Request", text: "A customer sends their preferred date and time window." },
    { title: "Check", text: "The form is checked on the server and spam is filtered out." },
    { title: "Inbox", text: "The request lands in a private inbox, along with where it came from." },
    { title: "Follow up", text: "Staff move it from New to Contacted, Confirmed and Completed." },
  ] },
  "motovan-shopify": { title: "How a product gets to Shopify", steps: [
    { title: "Supplier", text: "Product data comes in from the supplier's API as JSON." },
    { title: "Map", text: "SKUs, details, prices and stock are matched to Shopify's own fields." },
    { title: "Import", text: "The mapped products are sent to Shopify." },
    { title: "Check", text: "Listings and stock are compared with the source in Shopify Admin." },
    { title: "Trace", text: "Anything that doesn't match is traced back to the field that caused it." },
  ] },
};
