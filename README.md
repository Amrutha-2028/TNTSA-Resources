# Tennessee TSA Competitive Events (2026–27)

A static site covering all 42 Technology Student Association (TSA) high school
competitive events for the 2026–27 season. For each event it shows the official
theme or problem, national eligibility, official rule updates, Tennessee Regional
and State adjustments, a timeline built for that event, and the event's rules from
the 2027 & 2028 guide (time limits, round format, key regulations and page limits,
rating-form points, GenAI policy, related careers).

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Season overview, key dates, searchable and filterable event list, missing-info list, sources |
| `event.html` | Event detail page (`event.html?event=<slug>`) |
| `data.js` | All event data, key dates, and source links. **Edit this file to update content.** |
| `guide.js` | Per-event rules from the 2027 & 2028 HS Competitive Events Guide (time limits, rounds, key rules, scoring, GenAI) |
| `images.js` | Photo credits (photographer, license, original page) for every event image |
| `app.js` | Rendering, search, filters, and per-event timelines |
| `style.css` | Styles (blueprint sheet design in TSA blue, red, and white) |
| `images/` | Event photos (1024px and 480px versions) |

## Sources (all 2026–27)

Last checked: **November 19, 2026**.

- TSA High School Competitions, 2027 & 2028 guide: https://tsaweb.org/competitions/high-school
- TSA Themes and Problems 2026–2027: https://tsaweb.org/competitions/themes-and-problems
- 2027 & 2028 HS Eligibility Chart: https://tsaweb.org/docs/default-source/competitions/hs-events-eligibility-charts.pdf
- TSA Competition Updates: https://tsaweb.org/competitions/competition-updates
- 2027 problem PDFs: Architectural Design, Drone Challenge (UAV), Robotics, Structural Design & Engineering (linked on each event page)
- 2027 National TSA Conference dates and deadlines (June 23–27, 2027, Orlando): https://tsaweb.org/conferences/2027-national-tsa-conference/dates-and-deadlines_2027
- Tennessee TSA Regional Leadership Conference (Jan. 15, 2027, virtual): https://www.tntsa.org/rlc
- Tennessee TSA State Leadership Conference (Mar. 3–6, 2027, Chattanooga): https://tntsa.org/slc
- TNTSA 2027 Regional and State "Competitive Events Eligibility and Adjustments" documents (linked from the pages above)
- Per-event pages of the High School Competitive Events Guide for the 2027 & 2028 National TSA Conferences, posted as PDFs by a TSA chapter at https://www.pca-tsa.org/HS/ (read December 18, 2026). That folder also holds Coding, Geospatial Technology, Senior Solar Sprint, and System Control Technology, but those four files are from the 2025 & 2026 guide and are not 2027 events.

Official event descriptions are quoted word for word from tsaweb.org, including
TSA's own spelling (for example, "folly sound effects" and "Unmanned Arial Vehicle").

## What isn't covered

See the "What we couldn't confirm" section on the home page. In short:

- Time limits, page limits, and rating-form points are included (see `guide.js`), but the full rating-form criteria, General Rules, and Forms Appendix are not reproduced.
- The guide lists two different under-time penalties for Audio Podcasting.
- Cybersecurity is not on TNTSA's 2027 State event list.
- TNTSA's State list gives no per-chapter number for Hybrid Racer XL.
- Engineering Design eligibility differs between TSA's State Advisor Approval page ("three or more") and the eligibility chart and event guide ("2–4").
- TNTSA's State pre-submission instructions come out February 8, 2027.

## Updating for a new season

1. Update `SEASON`, `KEY_DATES`, and each event's `theme`, `updates`, and `tn` fields in `data.js`.
2. Change `lastChecked` in `SEASON`.
3. Don't carry over themes from an earlier season. If a source isn't out yet, leave the field empty and add a `gaps` note.

## Photo credits

Event photos are openly licensed Flickr images (CC BY, CC BY-SA, CC0, or public
domain) found through [Openverse](https://openverse.org). They illustrate the kind of work involved; they are not TSA competition
entries. Each event page credits its photographer and license, and the full list
is in `images.js`.
