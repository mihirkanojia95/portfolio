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
      "Choosing from a large menu can be difficult when diners have different tastes, dietary preferences and budgets. MyPizza brings menu discovery, AI-assisted recommendations, customization and demo ordering together.",
    features: [
      "Browse 40 pizzas from PostgreSQL by category, ingredients and dietary preference",
      "Save favourites and search by pizza name or topping",
      "Ask Gemini for recommendations with taste, budget and spice preferences",
      "Stream validated recommendations and render actionable pizza cards progressively",
      "Customize sizes and protein-specific toppings with live price calculation",
      "Manage distinct cart combinations and quantities with Redux Toolkit",
      "Place demo orders, retrieve persistent order history and reorder",
      "Keep menu-based recommendations available when Gemini is unavailable",
    ],
    architecture:
      "React and Vite render the menu, assistant, cart and checkout, with React Router for views and Redux Toolkit for cart state. The Node.js / Express REST API deployed on Vercel reads menu and order data from PostgreSQL on Supabase. The recommendation endpoint sends eligible menu items to Gemini, reads its streamed response, validates returned pizza IDs and streams structured NDJSON events to the browser. PostgreSQL stores the menu, orders, order lines and daily AI usage counters.",
    decisions:
      "React renders interactive cards as recommendation events arrive instead of waiting for the entire response. Redux Toolkit preserves distinct pizza configurations between views. Express keeps credentials server-side and recalculates authoritative prices. PostgreSQL provides durable orders and transactional writes, while Gemini provides optional natural-language recommendations with a bounded daily quota and menu-based fallback.",
    challenge:
      "AI output arrives in chunks and can reference unavailable items or invent prices. The cart must also distinguish two orders of the same pizza with different sizes or toppings, without allowing incompatible meat toppings.",
    details:
      "The backend checks eligible menu IDs against dietary, budget and spice filters, and resolves recommendation cards from the actual database menu. Validated items are streamed incrementally, with a deadline and fallback when Gemini cannot complete. A cart line combines the pizza ID, size and sorted topping IDs; the server independently validates ingredients and pricing and saves orders and their line snapshots in one transaction. Eleven automated tests cover the SQL schema, pricing, topping compatibility, stream parsing, early card delivery and API routing. MyPizza is a demo ordering application, not a real payment or delivery service.",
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
