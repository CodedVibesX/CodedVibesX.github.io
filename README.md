# codedvibesx.github.io

My site. It reads like the handoff an EMT gives at the hospital door: Situation, Background, Assessment, Recommendation. The first screen says who I am, what job I want, and shows the numbers behind four demos you can open. The newest is a field test of when a coding agent calls Exa's search.

Near the end, "Open the map" shows New York with a dot for every place to eat that filed for a food permit and has not had its first city inspection. Type a street, a neighborhood or a ZIP, or tap "Near me". It is the same city list [Preopen](https://github.com/CodedVibesX/preopen) works from.

Plain HTML, CSS and two scripts. No trackers, no cookies, no phone numbers. Your location never leaves your browser. The typeface is Geist, loaded from Google Fonts. The tool logos belong to their owners; they only name the tools I use.

Data: [NYC Open Data, restaurant inspections](https://data.cityofnewyork.us/Health/DOHMH-New-York-City-Restaurant-Inspection-Results/43nn-pn8j), cleaned by Preopen and pulled on December 9, 2026. `scripts/build_data.mjs` turns a Preopen run into `data/food.json`. Filings under a person's own name are left out.
