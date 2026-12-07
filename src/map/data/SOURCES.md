# Map data sources

Both files here are built by `npm run map:data` (`scripts/build-map-data.mjs`) from raw downloads kept in
`vendor-src/map/`, which is not committed. Download these four files there to rebuild.

| File | Source | Licence |
|------|--------|---------|
| `ne_50m_land.geojson` | Natural Earth 1:50m land, https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_land.geojson | Public domain |
| `ne_50m_admin_1_states_provinces_lines.geojson` | Natural Earth 1:50m admin-1 lines, same folder | Public domain |
| `ne_10m_populated_places_simple.geojson` | Natural Earth 1:10m populated places (simple), same folder | Public domain |
| `2024_Gaz_place_national.zip` (unzip it) | US Census Bureau 2024 Gazetteer, places, https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_Gaz_place_national.zip | Public domain (US government work) |

- `americas.json`: land as dots on a 0.6° grid, coastlines and US, Canada and Mexico state lines simplified
  to 0.05°, and Natural Earth cities in the map's bounds with their `scalerank` as `rank` (0 is the biggest).
- `places-us.json`: `[name, lon, lat]` for every incorporated US city, town, borough and village.

Made with Natural Earth. Free vector and raster map data @ naturalearthdata.com.
