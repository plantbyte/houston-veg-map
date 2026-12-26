---
draft: true                   # delete this line to publish the page
name: Chain name
cuisine: [Mexican]            # one or more, spelled the same way every time
price: $                      # optional; what a vegetarian main costs: $ under $15, $$ to $25, $$$ above
intro: One or two sentences for the list on the home page.
fullyVegetarian: false        # true only if the whole menu is vegetarian
# noAlliums: true             # only if no dish at all has onion, garlic, or the like (五辛)
# restaurantWeeks: 2026       # optional; the last year it took part in Houston Restaurant Weeks
lastChecked: 2026-12-25       # the day you opened every source below
dishes:
  - name: Dish name
    course: main              # main | starter | side | dessert | drink
    diet: vegetarian          # vegetarian | vegan, when you order it the way "ask" says
    confirmed: true           # false while a question is open, or if only some locations sell it; see the README
    # choices: [tofu, beans]  # only for a dish you put together yourself: what you can build it around
    ask: No cheese, please    # optional; what to say to the staff
    recommended: true         # optional; shown first, as "My pick"
watchOutFor:                  # optional
  - Hidden ingredient to watch for
sources:                      # one or more; visitors see these links
  - title: Vegetarian menu
    url: https://example.com/vegetarian
---

Your write-up goes here, in your own words.
