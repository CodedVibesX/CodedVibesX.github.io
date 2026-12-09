# codedvibesx.github.io

My site. It reads like the handoff an EMT gives at the hospital door: Situation, Background, Assessment, Recommendation. The first screen says who I am, what job I want, and shows three live demos you can open.

At the end there is a map of New York with a dot for every place to eat that filed for a food permit and has not had its first city inspection. Type a street, a neighborhood or a ZIP, or tap "Near me". It is the same city list [Preopen](https://github.com/CodedVibesX/preopen) works from.

Plain HTML, CSS and two scripts. No trackers, no cookies, no phone numbers. Your location never leaves your browser.

Data: [NYC Open Data, restaurant inspections](https://data.cityofnewyork.us/Health/DOHMH-New-York-City-Restaurant-Inspection-Results/43nn-pn8j), cleaned by Preopen and pulled on December 9, 2026. `scripts/build_data.mjs` turns a Preopen run into `data/food.json`. Filings under a person's own name are left out.
