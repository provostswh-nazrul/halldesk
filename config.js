// HallDesk / OfficeDesk: the halls and each hall's server. This is the ONLY file to change to add a hall.
//
// A hall in the list below: when its office sends its web app link (from its Google Sheet: Deploy > Web app,
//   ends in /exec), paste the link between the quotes after api: and upload this file to GitHub.
// Any other hall: copy the line of a hall, put it just above the closing ]; and change the code, name and link.
//   (The hall's Sheet shows its ready-made line: menu HallDesk > How to connect the apps.)
//
// code = 2 to 6 capital letters, different for every hall, the same as in the hall's Sheet (the prefix of its
//   Requisition IDs). Do not change it once the hall is in use.
// A hall with an empty api shows as "not set up yet" in the apps. Keep the comma at the end of each line.
window.HALLDESK_HALLS = [
  { code: 'MARH', name: 'Dr. M. A. Rashid Hall',   api: '' },
  { code: 'SBH',  name: 'Sher-e-Bangla Hall',      api: '' },
  { code: 'TMH',  name: 'Titumir Hall',            api: '' },
  { code: 'AUH',  name: 'Ahsan Ullah Hall',        api: '' },
  { code: 'KNIH', name: 'Kazi Nazrul Islam Hall',  api: '' },
  { code: 'SWH',  name: 'Suhrawardy Hall',         api: 'https://script.google.com/macros/s/AKfycbxzML9Vgkl9uwH7bVSvr5cnnvYedEzcwSTC8BZqmWM9n2L0k-QMTQYSZCeLK0hHqbQWEg/exec' },   // the real SWH server (same data as swh.dsw.buet.ac.bd)
  { code: 'SNSH', name: 'Sabekun Nahar Sony Hall', api: '' },
  { code: 'SDH',  name: 'Swadhinata Hall',         api: '' },
  { code: 'SSH',  name: 'Shahid Smrity Hall',      api: '' },
];
