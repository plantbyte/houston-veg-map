---
# draft: true                 # hides the page from the published site
name: Restaurant name
street: 123 Street Name
city: Houston                 # or Cypress, Sugar Land, Katy, ...
zip: "77006"                  # keep the quotes
area: Montrose                # optional neighborhood; delete the line if not needed
cuisine: [Thai]               # one or more, spelled the same way every time
price: $                      # optional; what a vegetarian main costs: $ under $15, $$ to $25, $$$ above
intro: One or two sentences for the top of the page.
location: { lat: 29.7409, lng: -95.3913 }   # from openstreetmap.org, not Google Maps
# phone: 713-555-0100         # optional; from the website of the restaurant
# website: https://example.com
# googlePlaceId: ChIJ...      # optional; shows its photos from Google, see the README
fullyVegetarian: false        # true only if the whole menu is vegetarian
# noAlliums: true             # only if no dish at all has onion, garlic, or the like (五辛)
# restaurantWeeks: 2026       # optional; the last year it took part in Houston Restaurant Weeks
lastChecked: 2026-12-25       # the day you checked the menu
dishes:
  - name: Dish name
    course: main              # main | starter | side | dessert | drink
    diet: vegetarian          # vegetarian | vegan, when you order it the way "ask" says
    confirmed: true           # false while a question is open; "How the label works" in the README says when
    # choices: [tofu, beans]  # only for a dish you put together yourself: what you can build it around
    ask: No fish sauce, please # optional; what to say to the staff
    recommended: true         # optional; shown first, as "My pick"
watchOutFor:                  # optional
  - Hidden ingredient to watch for
sources:                      # optional; visitors see these links
  - title: Menu
    url: https://example.com/menu
---

Your write-up goes here, in your own words.
