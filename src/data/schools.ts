export interface SchoolLocation {
  name: string;
  district: string | null;
  type: string;
  lat: number;
  lng: number;
}

/**
 * Partner locations for the 2026–2027 school year. Sourced from the
 * organization's internal program roster. Only name/district/type/coords are
 * public — exact street addresses, headcounts, and staff coordinators are
 * intentionally omitted from this public dataset.
 */
export const schools: SchoolLocation[] = [
  { name: "West Broad", district: "Columbus City Schools", type: "Elementary School", lat: 39.955053, lng: -83.07364 },
  { name: "Highland", district: "Columbus City Schools", type: "Elementary School", lat: 39.954494, lng: -83.0607068 },
  { name: "Columbus Global", district: "Columbus City Schools", type: "High School", lat: 40.0506544, lng: -82.9822516 },
  { name: "Liberty", district: "Columbus City Schools", type: "Elementary School", lat: 39.918067, lng: -82.85188 },
  { name: "Champion", district: "Columbus City Schools", type: "Middle School", lat: 39.9717777, lng: -82.9709134 },
  { name: "Livingston", district: "Columbus City Schools", type: "Elementary School", lat: 39.949879, lng: -82.975447 },
  { name: "East Columbus", district: "Columbus City Schools", type: "Elementary School", lat: 39.9865511, lng: -82.9241489 },
  { name: "Forest Park", district: "Columbus City Schools", type: "Elementary School", lat: 40.079766, lng: -82.9814416 },
  { name: "West Mound", district: "Columbus City Schools", type: "Elementary School", lat: 39.94122, lng: -83.05231 },
  { name: "Beatty Park", district: "Columbus City Schools", type: "Elementary School", lat: 39.976581, lng: -82.9706064 },
  { name: "Innis", district: "Columbus City Schools", type: "Elementary & Middle School", lat: 40.0378909, lng: -82.9474377 },
  { name: "Huy / A.G. Bell", district: "Columbus City Schools", type: "Elementary School", lat: 40.0345995, lng: -82.9736021 },
  { name: "North Linden", district: "Columbus City Schools", type: "Elementary School", lat: 40.0457704, lng: -82.9705202 },
  { name: "Sullivant", district: "Columbus City Schools", type: "Elementary School", lat: 39.9443452, lng: -83.0183549 },
  { name: "Ohio Ave", district: "Columbus City Schools", type: "Elementary School", lat: 39.954462, lng: -82.971231 },
  { name: "Parsons", district: "Columbus City Schools", type: "Elementary School", lat: 39.8967611, lng: -82.9894282 },
  { name: "Avondale", district: "Columbus City Schools", type: "Elementary School", lat: 39.955832, lng: -83.025262 },
  { name: "GEMS", district: "Charter School", type: "Elementary & Middle School", lat: 40.0008553, lng: -83.0077943 },
  { name: "The Charles School", district: "Charter School", type: "High School", lat: 39.9948367, lng: -82.9495662 },
  { name: "Dublin Scioto", district: "Dublin City Schools", type: "High School", lat: 40.1200189, lng: -83.1004412 },
  { name: "Old Sawmill", district: "Dublin City Schools", type: "Elementary School", lat: 40.106396, lng: -83.152817 },
  { name: "Albert Chapman", district: "Dublin City Schools", type: "Elementary School", lat: 40.1540495, lng: -83.0886182 },
  { name: "Daniel Wright", district: "Dublin City Schools", type: "Elementary School", lat: 40.071084, lng: -83.0800614 },
  { name: "Griffith Thomas", district: "Dublin City Schools", type: "Elementary School", lat: 40.0774373, lng: -83.1226061 },
  { name: "Hopewell", district: "Dublin City Schools", type: "Elementary School", lat: 40.114192, lng: -83.103304 },
  { name: "Riverside", district: "Dublin City Schools", type: "Elementary School", lat: 40.0877337, lng: -83.1022509 },
  { name: "John Sells", district: "Dublin City Schools", type: "Middle School", lat: 40.099144, lng: -83.117961 },
  { name: "Davis", district: "Dublin City Schools", type: "Middle School", lat: 40.110444, lng: -83.158089 },
  { name: "Asbury", district: "Groveport Madison Schools", type: "Elementary School", lat: 39.923008, lng: -82.85758 },
  { name: "Dunloe", district: "Groveport Madison Schools", type: "Elementary School", lat: 39.920544, lng: -82.860281 },
  { name: "Glendening", district: "Groveport Madison Schools", type: "Elementary School", lat: 39.858414, lng: -82.895427 },
  { name: "Groveport", district: "Groveport Madison Schools", type: "Elementary School", lat: 39.8509481, lng: -82.8809721 },
  { name: "Madison", district: "Groveport Madison Schools", type: "Elementary School", lat: 39.923936, lng: -82.854697 },
  { name: "Groveport Madison Middle School North", district: "Groveport Madison Schools", type: "Middle School", lat: 39.918944, lng: -82.859341 },
  { name: "Groveport Madison Middle School South", district: "Groveport Madison Schools", type: "Middle School", lat: 39.850419, lng: -82.906135 },
  { name: "Sedalia", district: "Groveport Madison Schools", type: "Elementary School", lat: 39.924356, lng: -82.853348 },
  { name: "J. Ashburn Boys & Girls Club", district: null, type: "Community Partner", lat: 39.9538436, lng: -83.0591415 },
  { name: "Milo-Grogan Boys and Girls Club", district: null, type: "Community Partner", lat: 39.9846934, lng: -82.9889483 },
  { name: "South Side Boys & Girls Club", district: null, type: "Community Partner", lat: 39.9251888, lng: -82.987318 },
  { name: "Douglas Community Center", district: null, type: "Community Partner", lat: 39.9971281, lng: -82.9744807 },
  { name: "Milo Grogan Community Center", district: null, type: "Community Partner", lat: 39.9815527, lng: -82.9820195 },
  { name: "William H. Adams Community Center", district: null, type: "Community Partner", lat: 39.988396, lng: -82.9266315 },
  { name: "Harambee Christian", district: "Private School", type: "Elementary & Middle School", lat: 39.9928323, lng: -82.9805321 },
  { name: "Stiles", district: "South-Western City Schools", type: "Elementary School", lat: 39.960491, lng: -83.135451 },
  { name: "Alton Hall", district: "South-Western City Schools", type: "Elementary School", lat: 39.943118, lng: -83.201675 },
  { name: "Lil' Cruisers Campus", district: "South-Western City Schools", type: "Preschool", lat: 39.885417, lng: -82.889801 },
  { name: "Prairie Lincoln", district: "South-Western City Schools", type: "Elementary School", lat: 39.958139, lng: -83.136575 },
  { name: "Holt Crossing", district: "South-Western City Schools", type: "Middle School", lat: 39.8966859, lng: -83.1194045 },
  { name: "OneDublin", district: null, type: "Community Partner", lat: 40.0996097, lng: -83.1646495 },
  { name: "Dublin Food Pantry", district: null, type: "Community Partner", lat: 40.102933, lng: -83.0931871 },
];
