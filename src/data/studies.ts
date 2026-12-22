export const studies: Record<string,{problem:string;features:string[];architecture:string;decisions:string;challenge:string;details:string}> = {
  staynest: {
    problem:"A guest wants to know which cabins are free. The front desk needs the same answer when a guest calls to change dates. A booking made through either channel should immediately affect availability.",
    features:["Search cabins by dates, capacity and price","View cabin photos, amenities and nightly rates","Book a stay and manage upcoming reservations","Manage cabin listings, seasonal prices and discounts","Check guests in and out and record breakfast extras","Track occupancy, sales and upcoming arrivals","Filter bookings by date and status","Separate guest and staff access"],
    architecture:"A public Next.js site and a staff dashboard would share one Supabase database. Both would read the same cabins, guests and reservations. Staff-only actions would require a role check at the database boundary.",
    decisions:"Next.js would render cabin pages for visitors. TanStack Query would refresh staff views after edits. PostgreSQL would enforce booking rules even when two requests arrive together.",
    challenge:"Two guests can select the last cabin before either confirms. Checking the calendar in the browser alone leaves a gap between checking and booking.",
    details:"The design treats checkout as the first free day. A database constraint would reject overlapping active reservations for a cabin, then the interface would reload nearby dates and preserve the search filters."
  },
  "my-pizza": {
    problem:"Two people may order the same pizza with different toppings. A cart that groups everything by pizza ID can silently change both orders when one person edits theirs.",
    features:["Search pizzas by name or topping","Filter vegetarian and non-vegetarian options","Save favourites for a shorter menu","Choose size and extra toppings","Adjust quantities for each combination","Review the total before checkout"],
    architecture:"The menu and cart are separate React Router views. Redux Toolkit shares the cart between them, so the header and checkout view can read the same quantities.",
    decisions:"React handles the menu cards and customization controls. Redux Toolkit keeps order changes together, while React Router gives the cart its own URL.",
    challenge:"A regular Margherita with paneer and a plain Margherita need separate quantities, even though they share a menu item.",
    details:"The cart keeps each size and topping combination on its own line. In the example, a customized Margherita at ₹417 and a pepperoni pizza at ₹499 give a total of ₹916. Increasing only the Margherita quantity brings the total to ₹1,333."
  },
  trailquest: {
    problem:"A cheap flight can arrive too late for the first activity. A hotel that looks affordable per night can push the whole trip over budget. Travellers need to see how these decisions fit together.",
    features:["Enter origin, destination, dates, group size and budget","Compare flight prices and journey times","Choose hotels by location and nightly cost","Generate an AI-assisted day-by-day itinerary","Swap activities and review daily travel time","Compare estimated spending against the trip budget","Browse guided tours and review booking details","Save trip drafts for later"],
    architecture:"An Express API would gather flight, hotel and tour options. A language model would arrange those choices into daily plans. MongoDB would store each traveller’s saved itineraries.",
    decisions:"Node.js would coordinate the travel APIs. The language model would suggest activities from the supplied options, while application code would calculate totals from provider prices.",
    challenge:"A generated itinerary can reference an unavailable room or schedule an activity before the flight lands. Even valid quotes can expire before booking.",
    details:"Each suggestion would reference a known option ID. The server would check the dates and travel windows, flag missing prices and refresh quotes before confirmation. The summary would separate flights, nights, activities and local transport."
  }
};
