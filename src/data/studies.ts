export const studies: Record<
  string,
  {
    problem: string;
    features: string[];
    architecture: string;
    decisions: string;
    challenge: string;
    details: string;
  }
> = {
  staynest: {
    problem:
      "A guest wants to know which cabins are free. The front desk needs the same answer when a guest calls to change dates. A booking made through either channel should immediately affect availability.",
    features: [
      "Search cabins by dates, capacity and price",
      "View cabin photos, amenities and nightly rates",
      "Book a stay and manage upcoming reservations",
      "Manage cabin listings, seasonal prices and discounts",
      "Check guests in and out and record breakfast extras",
      "Track occupancy, sales and upcoming arrivals",
      "Filter bookings by date and status",
      "Separate guest and staff access",
    ],
    architecture:
      "A public Next.js site and a staff dashboard would share one Supabase database. Both would read the same cabins, guests and reservations. Staff-only actions would require a role check at the database boundary.",
    decisions:
      "Next.js would render cabin pages for visitors. TanStack Query would refresh staff views after edits. PostgreSQL would enforce booking rules even when two requests arrive together.",
    challenge:
      "Two guests can select the last cabin before either confirms. Checking the calendar in the browser alone leaves a gap between checking and booking.",
    details:
      "The design treats checkout as the first free day. A database constraint would reject overlapping active reservations for a cabin, then the interface would reload nearby dates and preserve the search filters.",
  },
  "my-pizza": {
    problem:
      "Two people may order the same pizza with different toppings. A cart that groups everything by pizza ID can silently change both orders when one person edits theirs.",
    features: [
      "Search pizzas by name or topping",
      "Filter vegetarian and non-vegetarian options",
      "Save favourites for a shorter menu",
      "Choose size and extra toppings",
      "Adjust quantities for each combination",
      "Review the total before checkout",
    ],
    architecture:
      "The menu and cart are separate React Router views. Redux Toolkit shares the cart between them, so the header and checkout view can read the same quantities.",
    decisions:
      "React handles the menu cards and customization controls. Redux Toolkit keeps order changes together, while React Router gives the cart its own URL.",
    challenge:
      "A regular Margherita with paneer and a plain Margherita need separate quantities, even though they share a menu item.",
    details:
      "The cart keeps each size and topping combination on its own line. In the example, a customized Margherita at ₹417 and a pepperoni pizza at ₹499 give a total of ₹916. Increasing only the Margherita quantity brings the total to ₹1,333.",
  },
  trailquest: {
    problem:
      "Travel planning often means switching between flight search, hotel listings, maps and budget spreadsheets. A low-cost flight can leave little sightseeing time, and a cheap nightly hotel rate can still exceed the total budget. TrailQuest brings those decisions together before booking.",
    features: [
      "Worldwide airport autocomplete by city, country, airport name or IATA code",
      "Live outbound and return flight search and hotel rates through SerpApi",
      "Compare, sort and filter flight pairs by price, duration, airline and stops",
      "Compare stays by price, rating and amenities; open property details",
      "Select a flight or hotel without re-running the provider search",
      "Gemini-assisted recommendations with a rules-based fallback",
      "Personalized daily schedule, approximate route overview and directions links",
      "Estimated total budget with flight, hotel, food, transport and activity breakdown",
      "Curated destination and local-food guides for supported cities",
      "Account sign-in, MongoDB-backed saved trips and itinerary print / PDF export",
      "Responsive layout, loading states and clearly labelled sample-data mode",
    ],
    architecture:
      "React and Vite provide the search form, comparison cards, itinerary and saved-trip views. The Node.js / Express REST API validates trip inputs, retrieves outbound flights, return flights and optional hotels in parallel from SerpApi, and normalizes provider results. Gemini can select from the returned options; the server validates its selections, builds the schedule and computes the budget. MongoDB Atlas persists accounts, sessions, saved trip preferences, expiring search snapshots and quota counters.",
    decisions:
      "React manages interactive filters and selections; the Express backend keeps provider API keys private and separates search, recommendation, scheduling and persistence. SerpApi supplies travel search snapshots, not confirmed bookings. Gemini is optional and cannot invent the prices used in the budget. The rules-based fallback keeps the planner usable when AI is unavailable or its quota is exhausted.",
    challenge:
      "Live provider data and AI responses can be slow or incomplete. Flight and hotel selections need to remain consistent with the itinerary, and changing a selection should not consume another API request. The application must also distinguish real search results from illustrative sample data.",
    details:
      "The server validates option IDs against an expiring search snapshot, recomputes the itinerary and budget after selection changes, and retains airport-local flight times. It estimates round-trip cost from two independently searched one-way quotes and provides transparent meal, activity and transport allowances. Known landmarks use approximate coordinates and OpenStreetMap; unmapped AI suggestions use directions links rather than invented coordinates. Authentication uses salted password hashes and HTTP-only session cookies; saved trips are scoped to the signed-in account. Live SerpApi results and MongoDB persistence were verified locally. The Vercel deployment was verified with sample searches, stored search snapshots, option selection and session isolation. Gemini is optional, with quota handling and a 20-second rules-based fallback; live AI generation remains unverified due to provider unavailability. TrailQuest is a planning tool, not a booking or payment platform.",
  },
};
