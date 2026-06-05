import { createContext, useContext, useState } from 'react'

const translations = {
  de: {
    // Nav
    nav_motorcycles: 'Motorräder',
    nav_campervans: 'Wohnmobile',
    nav_inventory: 'Bestand',
    nav_about: 'Über uns',
    nav_cta: 'Jetzt entdecken',

    // Hero
    hero_tag: 'Berlin, Deutschland',
    hero_line1: 'DIE',
    hero_line2: 'ZUKUNFT',
    hero_line3: 'FÄHRT',
    hero_line4: 'ELEKTRISCH',
    hero_sub: 'Premium E-Motorräder und solar-betriebene Wohnmobile. Null Emissionen, maximaler Fahrspaß — direkt aus unserem Berliner Showroom.',
    hero_btn_all: 'Alle Fahrzeuge',
    hero_btn_moto: 'Motorräder',

    // Stats
    stat_available: 'Verfügbar',
    stat_range: 'Reichweite bis',
    stat_solar: 'Ø Solar',
    stat_clients: 'Kunden',

    // Category section
    cat_label: 'Unser Sortiment',
    cat_heading: 'Zwei Welten. Eine Vision.',
    cat_moto_title: 'Elektrische Motorräder',
    cat_moto_sub: 'Instant-Drehmoment. Kein Lärm. Pure Dynamik.',
    cat_camp_title: 'Solar-Wohnmobile',
    cat_camp_sub: 'Off-grid leben. Klimaneutral reisen.',

    // Featured
    feat_label: 'Empfehlungen',
    feat_heading: 'Ausgewählte Fahrzeuge',
    feat_all: 'Alle anzeigen',

    // Why section
    why_label: 'Warum VoltHaus',
    why_heading: 'Mehr als ein Händler. Ihr Partner für die Mobilitätswende.',
    why_1_title: 'Kuratierter Bestand',
    why_1_desc: 'Jedes Fahrzeug wird handverlesen — wir führen nur, was wir selbst fahren würden.',
    why_2_title: 'Klimaneutral',
    why_2_desc: 'Kompensierter Betrieb, Ökostrom-Showroom, plastikfreie Abwicklung.',
    why_3_title: 'Solar-Expertise',
    why_3_desc: 'Als Spezialisten für Solar-Wohnmobile begleiten wir Sie von der Auswahl bis zur Wartung.',
    why_4_title: 'Garantie & Service',
    why_4_desc: '24 Monate VoltHaus-Garantie auf alle Fahrzeuge, inkl. Batteriegarantie.',
    why_5_title: 'Probefahrten',
    why_5_desc: 'Keine Entscheidung ohne Testride — auch mehrtägige Probefahrten möglich.',
    why_6_title: 'Finanzierung',
    why_6_desc: 'Flexible Lösungen ab 0% Zinsen. E-Förderung-Beratung inklusive.',

    // CTA section
    cta_heading: 'Bereit für die elektrische Revolution?',
    cta_sub: 'Besuchen Sie unseren Showroom in Berlin oder stöbern Sie jetzt durch unseren Bestand.',
    cta_btn: 'Jetzt entdecken',

    // Inventory
    inv_title_all: 'Alle Fahrzeuge',
    inv_title_moto: 'Motorräder',
    inv_title_camp: 'Wohnmobile',
    inv_search: 'Marke, Modell, Farbe...',
    inv_all: 'Alle',
    inv_moto: 'Moto',
    inv_camp: 'Camper',
    inv_filter: 'Filter',
    inv_loading: 'Lade Fahrzeuge...',
    inv_empty_title: 'Keine Fahrzeuge gefunden',
    inv_empty_sub: 'Passen Sie Ihre Filter an oder setzen Sie sie zurück.',
    inv_reset: 'Filter zurücksetzen',
    inv_vehicles: 'Fahrzeuge',
    inv_vehicle: 'Fahrzeug',

    // Filter labels
    filter_title: 'Filter',
    filter_reset: 'Reset',
    filter_type: 'Fahrzeugtyp',
    filter_status: 'Verfügbarkeit',
    filter_price: 'Preisbereich (€)',
    filter_year: 'Baujahr',
    filter_brand: 'Marke',
    filter_sort: 'Sortierung',
    filter_from: 'Von',
    filter_to: 'Bis',
    filter_available: 'Verfügbar',
    filter_reserved: 'Reserviert',
    filter_sort_newest: 'Neueste zuerst',
    filter_sort_price: 'Preis',
    filter_sort_year: 'Baujahr',
    filter_sort_km: 'Kilometerstand',
    filter_sort_brand: 'Marke',
    filter_asc: '↑ Aufsteigend',
    filter_desc: '↓ Absteigend',

    // Vehicle card / detail
    vehicle_new: 'NEU',
    vehicle_motorcycle: 'Motorrad',
    vehicle_campervan: 'Wohnmobil',
    vehicle_range: 'Reichweite',
    vehicle_speed: 'Höchstgeschw.',
    vehicle_solar: 'Solar',
    vehicle_back: 'Zurück zum Bestand',
    vehicle_specs: 'Technische Daten',
    vehicle_features: 'Ausstattung',
    vehicle_desc: 'Beschreibung',
    vehicle_power: 'Motorleistung',
    vehicle_torque: 'Drehmoment',
    vehicle_battery: 'Batterie',
    vehicle_charging: 'Ladegeschw.',
    vehicle_weight: 'Gewicht',
    vehicle_seat: 'Sitzhöhe',
    vehicle_abs: 'ABS',
    vehicle_year: 'Baujahr',
    vehicle_berths: 'Schlafplätze',
    vehicle_water: 'Frischwasser',
    vehicle_length: 'Länge',
    vehicle_vat: 'inkl. MwSt · zzgl. Überführungskosten',
    vehicle_dealer: 'VoltHaus Berlin',
    vehicle_hours: 'Mo–Sa',

    // Inquiry form
    inq_title: 'Anfrage stellen',
    inq_sub: 'Kostenlos & unverbindlich · Antwort in 24h',
    inq_name: 'Ihr Name',
    inq_email: 'E-Mail Adresse',
    inq_phone: 'Telefon (optional)',
    inq_message: 'Ihre Nachricht',
    inq_send: 'Anfrage senden',
    inq_sending: 'Sende...',
    inq_success_title: 'Anfrage gesendet!',
    inq_success_sub: 'Wir melden uns binnen 24 Stunden bei Ihnen.',
    inq_footer: 'Kostenlos & unverbindlich · Antwort in 24h',
    inq_error: 'Fehler beim Senden. Bitte versuchen Sie es erneut.',

    // Status / format
    status_available: 'Verfügbar',
    status_reserved: 'Reserviert',
    status_sold: 'Verkauft',
    mileage_new: 'Neu',

    // Footer
    footer_vehicles: 'Fahrzeuge',
    footer_all_moto: 'Alle Motorräder',
    footer_all_camp: 'Alle Wohnmobile',
    footer_new: 'Neu im Bestand',
    footer_deals: 'Sonderangebote',
    footer_contact: 'Kontakt',
    footer_tagline: 'Made with',
    footer_tagline2: 'for a cleaner future',
    footer_rights: 'Alle Rechte vorbehalten.',
    footer_desc: 'Deutschlands führender Händler für elektrische Motorräder und solar-betriebene Wohnmobile. Nachhaltiger Fahrspaß ohne Kompromisse.',

    // About
    about_label: 'Über uns',
    about_h1a: 'Wir glauben an eine',
    about_h1b: 'saubere Zukunft.',
    about_intro: 'VoltHaus wurde 2021 in Berlin gegründet — aus der Überzeugung, dass elektrische Mobilität nicht langweilig sein muss. Wir haben uns auf zwei Fahrzeugsegmente spezialisiert, die wir selbst leidenschaftlich lieben: Hochleistungs-E-Motorräder und solar-betriebene Wohnmobile.',
    about_v1_title: 'Leidenschaft',
    about_v1_desc: 'Jedes Fahrzeug bei VoltHaus wurde von unserem Team selbst getestet. Wir kennen unsere Produkte in- und auswendig.',
    about_v2_title: 'Nachhaltigkeit',
    about_v2_desc: 'Klimaneutraler Betrieb, Ökostrom, plastikfreie Verpackung. Wir leben, was wir verkaufen.',
    about_v3_title: 'Exzellenz',
    about_v3_desc: 'Erstklassiger Service vor und nach dem Kauf. Unsere Kunden kommen wieder — und bringen ihre Freunde mit.',
    about_showroom_label: 'Showroom',
    about_showroom_h2: 'Besuchen Sie uns in Berlin',
    about_hours: 'Mo–Fr: 09:00–18:00 Uhr, Sa: 10:00–16:00 Uhr',
    about_cta: 'Zum Bestand',

    // 404
    not_found: 'Seite nicht gefunden',
    not_found_sub: 'Diese Seite existiert leider nicht.',
    not_found_home: 'Zur Startseite',
  },

  en: {
    nav_motorcycles: 'Motorcycles',
    nav_campervans: 'Campervans',
    nav_inventory: 'Inventory',
    nav_about: 'About',
    nav_cta: 'Explore now',

    hero_tag: 'Berlin, Germany',
    hero_line1: 'THE',
    hero_line2: 'FUTURE',
    hero_line3: 'DRIVES',
    hero_line4: 'ELECTRIC',
    hero_sub: 'Premium electric motorcycles and solar-powered campervans. Zero emissions, maximum thrills — from our Berlin showroom.',
    hero_btn_all: 'All Vehicles',
    hero_btn_moto: 'Motorcycles',

    stat_available: 'In Stock',
    stat_range: 'Range up to',
    stat_solar: 'Avg Solar',
    stat_clients: 'Clients',

    cat_label: 'Our Range',
    cat_heading: 'Two worlds. One vision.',
    cat_moto_title: 'Electric Motorcycles',
    cat_moto_sub: 'Instant torque. Zero noise. Pure dynamics.',
    cat_camp_title: 'Solar Campervans',
    cat_camp_sub: 'Live off-grid. Travel carbon-neutral.',

    feat_label: 'Highlights',
    feat_heading: 'Featured Vehicles',
    feat_all: 'View all',

    why_label: 'Why VoltHaus',
    why_heading: 'More than a dealer. Your partner in the mobility transition.',
    why_1_title: 'Curated Stock',
    why_1_desc: 'Every vehicle is hand-picked — we only carry what we would drive ourselves.',
    why_2_title: 'Carbon Neutral',
    why_2_desc: 'Offset operations, green electricity showroom, plastic-free processing.',
    why_3_title: 'Solar Expertise',
    why_3_desc: 'As solar campervan specialists, we guide you from selection through maintenance.',
    why_4_title: 'Warranty & Service',
    why_4_desc: '24-month VoltHaus warranty on all vehicles, including battery warranty.',
    why_5_title: 'Test Rides',
    why_5_desc: 'No decision without a test ride — multi-day loans available.',
    why_6_title: 'Financing',
    why_6_desc: 'Flexible plans from 0% interest. EV subsidy advice included.',

    cta_heading: 'Ready for the electric revolution?',
    cta_sub: 'Visit our showroom in Berlin or browse our inventory right now.',
    cta_btn: 'Explore now',

    inv_title_all: 'All Vehicles',
    inv_title_moto: '🏍 Motorcycles',
    inv_title_camp: '🚐 Campervans',
    inv_search: 'Brand, model, colour...',
    inv_all: 'All',
    inv_moto: '🏍 Moto',
    inv_camp: '🚐 Camper',
    inv_filter: 'Filter',
    inv_loading: 'Loading vehicles...',
    inv_empty_title: 'No vehicles found',
    inv_empty_sub: 'Adjust your filters or reset them.',
    inv_reset: 'Reset filters',
    inv_vehicles: 'vehicles',
    inv_vehicle: 'vehicle',

    filter_title: 'Filters',
    filter_reset: 'Reset',
    filter_type: 'Vehicle type',
    filter_status: 'Availability',
    filter_price: 'Price range (€)',
    filter_year: 'Build year',
    filter_brand: 'Brand',
    filter_sort: 'Sort by',
    filter_from: 'From',
    filter_to: 'To',
    filter_available: 'Available',
    filter_reserved: 'Reserved',
    filter_sort_newest: 'Newest first',
    filter_sort_price: 'Price',
    filter_sort_year: 'Year',
    filter_sort_km: 'Mileage',
    filter_sort_brand: 'Brand',
    filter_asc: '↑ Ascending',
    filter_desc: '↓ Descending',

    vehicle_new: 'NEW',
    vehicle_motorcycle: 'Motorcycle',
    vehicle_campervan: 'Campervan',
    vehicle_range: 'Range',
    vehicle_speed: 'Top speed',
    vehicle_solar: 'Solar',
    vehicle_back: 'Back to inventory',
    vehicle_specs: 'Specifications',
    vehicle_features: 'Features',
    vehicle_desc: 'Description',
    vehicle_power: 'Motor power',
    vehicle_torque: 'Torque',
    vehicle_battery: 'Battery',
    vehicle_charging: 'Charge speed',
    vehicle_weight: 'Weight',
    vehicle_seat: 'Seat height',
    vehicle_abs: 'ABS',
    vehicle_year: 'Year',
    vehicle_berths: 'Berths',
    vehicle_water: 'Fresh water',
    vehicle_length: 'Length',
    vehicle_vat: 'incl. VAT · excl. delivery',
    vehicle_dealer: 'VoltHaus Berlin',
    vehicle_hours: 'Mon–Sat',

    inq_title: 'Send enquiry',
    inq_sub: 'Free & non-binding · Reply within 24h',
    inq_name: 'Your name',
    inq_email: 'Email address',
    inq_phone: 'Phone (optional)',
    inq_message: 'Your message',
    inq_send: 'Send enquiry',
    inq_sending: 'Sending...',
    inq_success_title: 'Enquiry sent!',
    inq_success_sub: 'We will get back to you within 24 hours.',
    inq_footer: 'Free & non-binding · Reply within 24h',
    inq_error: 'Failed to send. Please try again.',

    status_available: 'Available',
    status_reserved: 'Reserved',
    status_sold: 'Sold',
    mileage_new: 'New',

    footer_vehicles: 'Vehicles',
    footer_all_moto: 'All Motorcycles',
    footer_all_camp: 'All Campervans',
    footer_new: 'New arrivals',
    footer_deals: 'Special offers',
    footer_contact: 'Contact',
    footer_tagline: 'Made with',
    footer_tagline2: 'for a cleaner future',
    footer_rights: 'All rights reserved.',
    footer_desc: "Germany's leading dealer for electric motorcycles and solar-powered campervans. Sustainable driving pleasure without compromise.",

    about_label: 'About us',
    about_h1a: 'We believe in a',
    about_h1b: 'cleaner future.',
    about_intro: 'VoltHaus was founded in 2021 in Berlin — from the conviction that electric mobility doesn\'t have to be boring. We specialise in two vehicle segments we are passionate about ourselves: high-performance electric motorcycles and solar-powered campervans.',
    about_v1_title: 'Passion',
    about_v1_desc: 'Every VoltHaus vehicle has been personally tested by our team. We know our products inside and out.',
    about_v2_title: 'Sustainability',
    about_v2_desc: 'Carbon-neutral operations, green electricity, plastic-free packaging. We live what we sell.',
    about_v3_title: 'Excellence',
    about_v3_desc: 'First-class service before and after purchase. Our clients come back — and bring their friends.',
    about_showroom_label: 'Showroom',
    about_showroom_h2: 'Visit us in Berlin',
    about_hours: 'Mon–Fri: 09:00–18:00, Sat: 10:00–16:00',
    about_cta: 'View inventory',

    not_found: 'Page not found',
    not_found_sub: 'This page does not exist.',
    not_found_home: 'Go home',
  },
}

const LangContext = createContext({ lang: 'de', t: (k) => k, setLang: () => {} })

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('vh_lang') || 'de')

  const t = (key) => translations[lang]?.[key] ?? translations['de']?.[key] ?? key

  const handleSetLang = (l) => {
    setLang(l)
    localStorage.setItem('vh_lang', l)
  }

  return (
    <LangContext.Provider value={{ lang, t, setLang: handleSetLang }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
export default LangContext
