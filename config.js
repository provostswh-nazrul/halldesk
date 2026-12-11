// HallDesk / OfficeDesk: the halls and each hall's server.
// When a hall office sends its web app link (from its Google Sheet: Deploy > Web app, ends in /exec),
// paste it between the quotes after api: for that hall, raise the version in sw.js, and upload both files.
// A hall with an empty api shows as "not set up yet" in the apps.
// code = the prefix of the hall's Requisition IDs (must match HALLDESK_HALLS_ in HallSetup.gs).
window.HALLDESK_HALLS = [
  { code: 'MARH', name: 'Dr. M. A. Rashid Hall',   api: '' },
  { code: 'SBH',  name: 'Sher-e-Bangla Hall',      api: '' },
  { code: 'TMH',  name: 'Titumir Hall',            api: '' },
  { code: 'AUH',  name: 'Ahsan Ullah Hall',        api: '' },
  { code: 'KNIH', name: 'Kazi Nazrul Islam Hall',  api: '' },
  { code: 'SWH',  name: 'Suhrawardy Hall',         api: 'https://script.google.com/macros/s/AKfycbxzML9Vgkl9uwH7bVSvr5cnnvYedEzcwSTC8BZqmWM9n2L0k-QMTQYSZCeLK0hHqbQWEg/exec' },   // the real SWH server (same data as swh.dsw.buet.ac.bd)
  { code: 'SNSH', name: 'Sabekun Nahar Sony Hall', api: '' },
  { code: 'SDH',  name: 'Swadhinata Hall',         api: '' },
  { code: 'SSH',  name: 'Shahid Smrity Hall',      api: '' }
];
