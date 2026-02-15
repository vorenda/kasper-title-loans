// Data utilities for Kasper Title Loans

export const businessInfo = {
  name: "Kasper Title Loans",
  phone: "(888) 555-LOAN",
  email: "info@kaspertitleloans.com",
  nmls: "XXXXXX",
};

export const services = [
  { name: "Car Title Loans", slug: "car-title-loans", icon: "car", category: "primary" },
  { name: "Auto Title Loans", slug: "auto-title-loans", icon: "auto", category: "primary" },
  { name: "Online Title Loans", slug: "online-title-loans", icon: "online", category: "digital" },
  { name: "Same Day Title Loans", slug: "same-day-title-loans", icon: "fast", category: "emergency" },
  { name: "Title Loan Refinancing", slug: "title-loan-refinancing", icon: "refinance", category: "refinance" },
  { name: "Motorcycle Title Loans", slug: "motorcycle-title-loans", icon: "motorcycle", category: "vehicle-specific" },
  { name: "Bad Credit Title Loans", slug: "bad-credit-title-loans", icon: "credit", category: "credit-flexible" },
  { name: "Title Pawns", slug: "title-pawns", icon: "pawn", category: "pawn" },
];

export const states = [
  { name: "California", slug: "california", code: "CA", cityCount: 2, cities: ["Los Angeles", "San Francisco"] },
  { name: "Texas", slug: "texas", code: "TX", cityCount: 2, cities: ["Houston", "Dallas"] },
  { name: "Washington", slug: "washington", code: "WA", cityCount: 2, cities: ["Seattle", "Spokane"] },
  { name: "Florida", slug: "florida", code: "FL", cityCount: 2, cities: ["Miami", "Tampa"] },
];

export function getStateBySlug(slug: string) {
  return states.find(s => s.slug === slug);
}

export function getCitiesByState(stateSlug: string): string[] {
  const state = getStateBySlug(stateSlug);
  return state?.cities || [];
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}
