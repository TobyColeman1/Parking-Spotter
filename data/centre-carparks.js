// Shopping centre car parks outside the city centre, with the prices the centres publish.
// None of these centres publish live free-space counts, so there are no live numbers here.
// Prices were copied by hand from each centre's own website (or a news report, where the
// centre doesn't publish them) on 2 December 2026. They change, so re-check them now and then.
//
// Each car park:
//   id, name, lat, lng (the centre itself, from OpenStreetMap), area, spaces, open (text),
//   source (where the prices came from), and one of:
//   tariff: { bands: [[up to minutes, price], ...], thenPerHour, windows: [{ from, to, price, label }] }
//     bands: price by length of stay. A stay longer than the last band adds `thenPerHour` per started hour.
//     windows: a flat price (or free) when your whole stay falls inside these clock times
//              (minutes after midnight; `to` can be after midnight, e.g. 18:00 to 08:00).
//   perHour + paidHours: an hourly charge during paid hours, like a street meter.
//   tariff: null: price not published, shown as "Check price at the car park".
window.CENTRE_CARPARKS = [
  {
    id: "dundrum", name: "Dundrum Town Centre car parks", lat: 53.28703, lng: -6.24219, area: "Dundrum",
    spaces: "3,135 spaces (Red 2,371, Green 454, Tesco 310)", open: "6am to 1am, every day",
    source: "dundrum.ie, Getting here page",
    tariff: {
      bands: [[180, 3.7], [240, 6.7], [Infinity, 9.7]],
      windows: [
        { from: 23 * 60, to: 32 * 60, price: 0, label: "11pm to 8am free" },
        { from: 18 * 60, to: 32 * 60, price: 3.7, label: "6pm to 11pm €3.70" }
      ]
    },
    priceText: "Up to 3 hours €3.70, 3 to 4 hours €6.70, over 4 hours €9.70. Evenings (6pm to 11pm) €3.70, 11pm to 8am free.",
    extra: "Tesco car park: 3 hours free when you spend €30 or more in Tesco."
  },
  {
    id: "liffeyvalley", name: "Liffey Valley Shopping Centre car parks", lat: 53.35307, lng: -6.39045, area: "Liffey Valley",
    spaces: "Over 3,350 spaces", open: "24 hours, every day",
    source: "liffeyvalley.ie, Car Park page",
    tariff: {
      bands: [[180, 2.5], [240, 5], [300, 7.5], [360, 10], [420, 12.5]],
      thenPerHour: 2.5, // not published past 7 hours; assumed to carry on at €2.50 an hour
      windows: [{ from: 18 * 60, to: 32 * 60, price: 2.5, label: "6pm to 8am €2.50" }]
    },
    priceText: "8am to 6pm: up to 3 hours €2.50, then €2.50 for each extra hour (7 hours €12.50). Evenings and overnight (6pm to 8am) €2.50 flat.",
    extra: "Ticketless and cashless (Park Easy number plate system)."
  },
  {
    id: "pavilions", name: "Pavilions Swords car parks", lat: 53.4545, lng: -6.2195, area: "Swords",
    spaces: "2,000 spaces in 6 car parks", open: "24 hours, every day",
    source: "pavilions.ie, Getting here page",
    tariff: {
      bands: [[120, 0], [180, 1], [240, 2.5], [300, 6], [360, 7.5]],
      thenPerHour: 7.5
    },
    priceText: "First 2 hours free, 2 to 3 hours €1, 3 to 4 hours €2.50, 4 to 5 hours €6, 5 to 6 hours €7.50, then €7.50 for each extra hour.",
    extra: "Lost ticket: €30."
  },
  {
    id: "stillorgan", name: "Stillorgan Village Shopping Centre car park", lat: 53.28982, lng: -6.20002, area: "Stillorgan",
    spaces: "Main and overflow car parks", open: "Pay and display",
    source: "Irish Times, 18 November 2025 (charges from 19 November 2025)",
    perHour: 1.2,
    paidHours: { label: "Mon–Sat 9am–6pm, Sun and bank holidays 12pm–6pm", days: [[720, 1080], [540, 1080], [540, 1080], [540, 1080], [540, 1080], [540, 1080], [540, 1080]] },
    priceText: "€1.20 per hour, Monday to Saturday 9am to 6pm and Sundays 12pm to 6pm. Free outside those hours.",
    extra: "Clamping in operation."
  },
  {
    id: "blanchardstown", name: "Blanchardstown Centre car parks", lat: 53.39328, lng: -6.39204, area: "Blanchardstown",
    spaces: "Multi-storey and surface car parks", open: "Check at the centre",
    source: "No published tariff. The centre has applied to bring in barriers and parking charges (2025–26).",
    tariff: null,
    priceText: "Not published. Parking has been free, but paid parking has been planned, so check the signs."
  },
  {
    id: "thesquare", name: "The Square Tallaght car parks", lat: 53.28681, lng: -6.37228, area: "Tallaght",
    spaces: "Multi-storey and surface car parks", open: "Check at the centre",
    source: "thesquare.ie doesn't publish its tariff",
    tariff: null,
    priceText: "Paid parking, but the centre doesn't publish its prices. Check at the entrance."
  }
];
