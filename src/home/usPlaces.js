// Names only, roughly largest first: instant first-keystroke suggestions.
// No coordinates are stored here; a chosen city is geocoded when selected.
const CITIES = `New York NY;Los Angeles CA;Chicago IL;Houston TX;Phoenix AZ;Philadelphia PA;San Antonio TX;San Diego CA;Dallas TX;Jacksonville FL;
Austin TX;Fort Worth TX;San Jose CA;Columbus OH;Charlotte NC;Indianapolis IN;San Francisco CA;Seattle WA;Denver CO;Oklahoma City OK;
Nashville TN;Washington DC;El Paso TX;Las Vegas NV;Boston MA;Detroit MI;Portland OR;Louisville KY;Memphis TN;Baltimore MD;
Milwaukee WI;Albuquerque NM;Tucson AZ;Fresno CA;Sacramento CA;Mesa AZ;Atlanta GA;Kansas City MO;Colorado Springs CO;Omaha NE;
Raleigh NC;Miami FL;Virginia Beach VA;Long Beach CA;Oakland CA;Minneapolis MN;Bakersfield CA;Tulsa OK;Tampa FL;Arlington TX;
Aurora CO;Wichita KS;Cleveland OH;New Orleans LA;Henderson NV;Honolulu HI;Anaheim CA;Orlando FL;Lexington KY;Stockton CA;
Riverside CA;Irvine CA;Corpus Christi TX;Newark NJ;Santa Ana CA;Cincinnati OH;San Juan PR;Pittsburgh PA;Saint Paul MN;Greensboro NC;
Durham NC;Lincoln NE;Jersey City NJ;Plano TX;Anchorage AK;North Las Vegas NV;St. Louis MO;Madison WI;Chandler AZ;Gilbert AZ;
Reno NV;Buffalo NY;Chula Vista CA;Fort Wayne IN;Lubbock TX;Toledo OH;St. Petersburg FL;Laredo TX;Irving TX;Chesapeake VA;
Glendale AZ;Winston-Salem NC;Port St. Lucie FL;Scottsdale AZ;Garland TX;Boise ID;Norfolk VA;Spokane WA;Richmond VA;Fremont CA;
Huntsville AL;Frisco TX;Cape Coral FL;Santa Clarita CA;San Bernardino CA;Tacoma WA;Hialeah FL;Baton Rouge LA;Modesto CA;Fontana CA;
McKinney TX;Moreno Valley CA;Des Moines IA;Fayetteville NC;Salt Lake City UT;Yonkers NY;Worcester MA;Rochester NY;Sioux Falls SD;Little Rock AR;
Amarillo TX;Tallahassee FL;Grand Prairie TX;Columbus GA;Augusta GA;Peoria AZ;Oxnard CA;Knoxville TN;Overland Park KS;Birmingham AL;
Grand Rapids MI;Vancouver WA;Montgomery AL;Huntington Beach CA;Providence RI;Brownsville TX;Tempe AZ;Akron OH;Glendale CA;Chattanooga TN;
Fort Lauderdale FL;Newport News VA;Mobile AL;Ontario CA;Clarksville TN;Cary NC;Elk Grove CA;Shreveport LA;Eugene OR;Aurora IL;
Salem OR;Santa Rosa CA;Rancho Cucamonga CA;Pembroke Pines FL;Fort Collins CO;Springfield MO;Oceanside CA;Garden Grove CA;Lancaster CA;Murfreesboro TN;
Palmdale CA;Corona CA;Killeen TX;Salinas CA;Roseville CA;Denton TX;Surprise AZ;Macon GA;Paterson NJ;Lakewood CO;
Hayward CA;Charleston SC;Alexandria VA;Hollywood FL;Springfield MA;Kansas City KS;Sunnyvale CA;Bellevue WA;Joliet IL;Naperville IL;
Escondido CA;Bridgeport CT;Savannah GA;Olathe KS;Mesquite TX;Pasadena TX;McAllen TX;Rockford IL;Gainesville FL;Syracuse NY;
Pomona CA;Visalia CA;Thornton CO;Waco TX;Jackson MS;Columbia SC;Lakewood NJ;Fullerton CA;Torrance CA;Victorville CA;
Midland TX;Orange CA;Miramar FL;Hampton VA;Warren MI;Stamford CT;Cedar Rapids IA;Elizabeth NJ;Palm Bay FL;Dayton OH;
New Haven CT;Coral Springs FL;Meridian ID;West Valley City UT;Pasadena CA;Lewisville TX;Kent WA;Sterling Heights MI;Fargo ND;Carrollton TX;
Santa Clara CA;Round Rock TX;Norman OK;Columbia MO;Abilene TX;Athens GA;Pearland TX;Clovis CA;Topeka KS;College Station TX;
Simi Valley CA;Allentown PA;West Palm Beach FL;Thousand Oaks CA;Vallejo CA;Wilmington NC;Rochester MN;Concord CA;Lakeland FL;North Charleston SC;
Lafayette LA;Arvada CO;Independence MO;Billings MT;Fairfield CA;Hartford CT;Ann Arbor MI;Broken Arrow OK;Berkeley CA;Cambridge MA;
Richardson TX;Antioch CA;High Point NC;Clearwater FL;League City TX;Odessa TX;Manchester NH;Evansville IN;Waterbury CT;West Jordan UT;
Las Cruces NM;Westminster CO;Lowell MA;Nampa ID;Richmond CA;Pompano Beach FL;Carlsbad CA;Menifee CA;Provo UT;Elgin IL;
Greeley CO;Springfield IL;Beaumont TX;Lansing MI;Murrieta CA;Goodyear AZ;Allen TX;Tuscaloosa AL;Everett WA;Pueblo CO;
New Braunfels TX;South Fulton GA;Miami Gardens FL;Gresham OR;Temecula CA;Rio Rancho NM;Peoria IL;Tyler TX;Sparks NV;Concord NC;
Santa Maria CA;Ventura CA;Buckeye AZ;Downey CA;Sugar Land TX;Costa Mesa CA;Conroe TX;Spokane Valley WA;Davenport IA;Hillsboro OR;
Jurupa Valley CA;Edison NJ;Dearborn MI;Burbank CA;Inglewood CA;Green Bay WI;Rialto CA;El Monte CA;South Bend IN;Erie PA;
Kenosha WI;Racine WI;Gary IN;Flint MI;Saginaw MI;Kalamazoo MI;Toledo OH;Youngstown OH;Canton OH;Scranton PA;
Harrisburg PA;Reading PA;Lancaster PA;Trenton NJ;Camden NJ;Wilmington DE;Dover DE;Albany NY;Schenectady NY;Utica NY;
Binghamton NY;Portland ME;Burlington VT;Concord NH;Charleston WV;Huntington WV;Bowling Green KY;Owensboro KY;Fort Smith AR;Jonesboro AR;
Joplin MO;St. Joseph MO;Sioux City IA;Waterloo IA;Dubuque IA;Bismarck ND;Rapid City SD;Casper WY;Cheyenne WY;Missoula MT;
Bozeman MT;Great Falls MT;Idaho Falls ID;Pocatello ID;Twin Falls ID;Ogden UT;St. George UT;Flagstaff AZ;Yuma AZ;Prescott AZ;
Santa Fe NM;Roswell NM;Lawton OK;Enid OK;Wichita Falls TX;San Angelo TX;Longview TX;Texarkana TX;Victoria TX;Harlingen TX;
Bryan TX;Temple TX;Lake Charles LA;Monroe LA;Alexandria LA;Gulfport MS;Biloxi MS;Hattiesburg MS;Tupelo MS;Dothan AL;
Auburn AL;Albany GA;Valdosta GA;Warner Robins GA;Rome GA;Pensacola FL;Panama City FL;Ocala FL;Daytona Beach FL;Sarasota FL;
Fort Myers FL;Naples FL;Boca Raton FL;Kissimmee FL;Greenville SC;Spartanburg SC;Myrtle Beach SC;Rock Hill SC;Asheville NC;Gastonia NC;
Hickory NC;Jacksonville NC;Greenville NC;Rocky Mount NC;Roanoke VA;Lynchburg VA;Charlottesville VA;Harrisonburg VA;Fredericksburg VA;Frederick MD;
Hagerstown MD;Annapolis MD;Salisbury MD;Altoona PA;State College PA;York PA;Johnstown PA;Bethlehem PA;Wilkes-Barre PA;Elmira NY;
Ithaca NY;Poughkeepsie NY;Newburgh NY;White Plains NY;New Rochelle NY;Hempstead NY;Brockton MA;Quincy MA;Lynn MA;New Bedford MA;
Fall River MA;Lawrence MA;Nashua NH;Bangor ME;Lewiston ME;Danbury CT;Norwalk CT;Warwick RI;Cranston RI;Pawtucket RI;
Chico CA;Chino CA;Chino Hills CA;Chicopee MA;Chillicothe OH;Chickasha OK;Chicago Heights IL;Cheektowaga NY;Chesterfield MO;Chester PA;
Cicero IL;Schaumburg IL;Evanston IL;Arlington Heights IL;Bolingbrook IL;Palatine IL;Skokie IL;Des Plaines IL;Orland Park IL;Oak Lawn IL;
Berwyn IL;Mount Prospect IL;Wheaton IL;Downers Grove IL;Hoffman Estates IL;Oak Park IL;Tinley Park IL;Elk Grove Village IL;Bloomington IL;Champaign IL;
Decatur IL;Waukegan IL;Romeoville IL;Carol Stream IL;Bensenville IL;Franklin Park IL;Melrose Park IL;Northlake IL;Itasca IL;Wood Dale IL;
Livonia MI;Troy MI;Westland MI;Farmington Hills MI;Southfield MI;Pontiac MI;Novi MI;Taylor MI;Romulus MI;Wyoming MI;
Hammond IN;Merrillville IN;Valparaiso IN;Lafayette IN;Bloomington IN;Muncie IN;Anderson IN;Terre Haute IN;Elkhart IN;Carmel IN;
Fishers IN;Noblesville IN;Plainfield IN;Whitestown IN;Greenwood IN;Waukesha WI;West Allis WI;Appleton WI;Oshkosh WI;Eau Claire WI;
Janesville WI;La Crosse WI;Wausau WI;Bloomington MN;Duluth MN;St. Cloud MN;Brooklyn Park MN;Plymouth MN;Eagan MN;Mankato MN;
Hamilton OH;Springfield OH;Mansfield OH;Lima OH;Lorain OH;Elyria OH;Mentor OH;Parma OH;Grove City OH;Groveport OH;
Memphis TN;Jackson TN;Johnson City TN;Kingsport TN;Cleveland TN;Lebanon TN;Smyrna TN;Franklin TN;Lexington SC;Florence SC;
Ontario CA;Perris CA;Redlands CA;Colton CA;Stockton CA;Tracy CA;Manteca CA;Merced CA;Redding CA;San Leandro CA;
Commerce CA;Carson CA;Compton CA;Gardena CA;City of Industry CA;Santa Fe Springs CA;Vernon CA;Torrance CA;Hawthorne CA;El Segundo CA;
Edison NJ;Secaucus NJ;Kearny NJ;Carteret NJ;Linden NJ;Woodbridge NJ;Cranbury NJ;Mahwah NJ;Piscataway NJ;Hackensack NJ;
Doral FL;Medley FL;Opa-locka FL;Homestead FL;Kendall FL;Sanford FL;Deltona FL;Lake City FL;Fort Pierce FL;Melbourne FL;
Laredo TX;Eagle Pass TX;Del Rio TX;Edinburg TX;Mission TX;Pharr TX;Haltom City TX;Grapevine TX;Coppell TX;Lancaster TX;
Forest Park GA;McDonough GA;Marietta GA;Smyrna GA;Alpharetta GA;Roswell GA;Duluth GA;Norcross GA;Gainesville GA;Dalton GA;
Romulus MI;Joliet IL;Elwood IL;Channahon IL;Minooka IL;Monee IL;University Park IL;Kankakee IL;Rockdale IL;DeKalb IL`;

export const STATES = {
  Alabama: 'AL', Alaska: 'AK', Arizona: 'AZ', Arkansas: 'AR', California: 'CA', Colorado: 'CO', Connecticut: 'CT',
  Delaware: 'DE', 'District of Columbia': 'DC', Florida: 'FL', Georgia: 'GA', Hawaii: 'HI', Idaho: 'ID', Illinois: 'IL',
  Indiana: 'IN', Iowa: 'IA', Kansas: 'KS', Kentucky: 'KY', Louisiana: 'LA', Maine: 'ME', Maryland: 'MD',
  Massachusetts: 'MA', Michigan: 'MI', Minnesota: 'MN', Mississippi: 'MS', Missouri: 'MO', Montana: 'MT', Nebraska: 'NE',
  Nevada: 'NV', 'New Hampshire': 'NH', 'New Jersey': 'NJ', 'New Mexico': 'NM', 'New York': 'NY', 'North Carolina': 'NC',
  'North Dakota': 'ND', Ohio: 'OH', Oklahoma: 'OK', Oregon: 'OR', Pennsylvania: 'PA', 'Puerto Rico': 'PR', 'Rhode Island': 'RI',
  'South Carolina': 'SC', 'South Dakota': 'SD', Tennessee: 'TN', Texas: 'TX', Utah: 'UT', Vermont: 'VT', Virginia: 'VA',
  Washington: 'WA', 'West Virginia': 'WV', Wisconsin: 'WI', Wyoming: 'WY',
};
export const STATE_CODES = new Set(Object.values(STATES));

const seen = new Set();
export const US_CITIES = CITIES.split(';').map(entry => entry.trim()).filter(Boolean).flatMap((entry, rank) => {
  const name = entry.slice(0, -3), state = entry.slice(-2);
  const key = name + '|' + state;
  if (seen.has(key)) return [];
  seen.add(key);
  return [{ name, state, rank, search: name.toLowerCase().replace(/\./g, '') }];
});
