/** The recruits who come up once the first ones are used, four for each of the twelve places of a club. A saved career finds a man by his rank here: never move a name, replace it where it stands. */
export const NAMES: readonly (readonly string[])[] = [
  // New Sheffield: the mills and the furnaces of the north of England.
  [
    'Ackroyd Barraclough Clegg Dewhirst', 'Earnshaw Entwistle Greenhalgh Hebblethwaite', 'Holroyd Illingworth Jowett Kershaw', 'Lumb Micklethwaite Murgatroyd Naylor',
    'Ormerod Openshaw Pickles Pogson', 'Rawnsley Rothwell Roebuck Satterthwaite', 'Schofield Sidebottom Slater Sowerby', 'Stansfield Tattersall Threlfall Tunnicliffe',
    'Turton Uttley Varley Wadsworth', 'Walmsley Whiteley Widdop Womersley', 'Wolstenholme Worsnop Yardley Armitage', 'Birtwistle Bottomley Crabtree Crowther',
  ],
  // Krasnometal: Russia.
  [
    'Akulov Burlakov Vershinin Gorshkov', 'Demidov Zharkov Zubarev Ignatov', 'Kalugin Karpukhin Kirsanov Kozyrev', 'Korchagin Kotelnikov Krasilnikov Kudryashov',
    'Lapshin Loginov Lukashin Maltsev', 'Markelov Melnikov Mishin Molotkov', 'Nazarov Nikonov Ovchinnikov Okunev', 'Pankratov Pakhomov Platonov Polozov',
    'Ponomarev Prokudin Rogozhin Rodionov', 'Rybakov Savelyev Samsonov Seleznev', 'Sibiryakov Sidorov Stolyarov Sukhanov', 'Terekhov Timofeyev Trofimov Uvarov',
  ],
  // Ironport: the shipyards of Scotland, and a few men from Cornwall.
  [
    'Anstruther Arbuthnot Auchterlonie Ballantyne', 'Bannerman Brodie Buchanan Cargill', 'Carmichael Carrick Cathcart Chisholm', 'Colquhoun Cowie Craigie Crichton',
    'Cruickshank Curnow Dalgleish Dalrymple', 'Dalziel Dinwoodie Duguid Farquhar', 'Farquharson Fairbairn Finlayson Forsyth', 'Galloway Gilchrist Glendinning Gourlay',
    'Guthrie Heriot Imrie Innes', 'Jardine Keir Killigrew Kincaid', 'Lamont Leckie Lochhead Menzies', 'Moncrieff Nancarrow Pengelly Polglase',
  ],
  // Vespera: America, from every side.
  [
    'Abbott Alvarado Ashby Bancroft', 'Beauregard Bellamy Blackwood Boudreaux', 'Braddock Brannigan Calhoun Cantrell', 'Carver Castellano Chandler Colson',
    'Cordova Crenshaw Cutler Dalton', 'Daugherty Delaney Dempsey Devereaux', 'Donovan Duquesne Easton Ellsworth', 'Farrell Galindo Garrity Gentry',
    'Guidry Hadley Halloran Hawkins', 'Hendricks Holbrook Jessup Kincannon', 'Landry Langley Lockwood Lombardo', 'Malone Mancuso Merrick Montrose',
  ],
  // Valkyrion: Norway, Sweden, Denmark and Finland.
  [
    'Aagaard Aasen Ahlgren Almqvist', 'Arnesen Askeland Backlund Bakken', 'Bergstrom Bjerke Bjornstad Bolstad', 'Borgen Bruun Dalgaard Edvardsen',
    'Eidsvik Eklund Engstrom Eriksen', 'Fagerberg Falk Fjeld Forsberg', 'Fossum Frandsen Gulbrandsen Grahn', 'Haugen Hagberg Hedlund Helland',
    'Henriksen Hjelm Hogberg Isaksen', 'Jorgensen Kjeldsen Kallio Karlsen', 'Knudsen Korhonen Kvist Langeland', 'Lovgren Lehtonen Myhre Nordstrom',
  ],
  // Tarragona: Spain, Catalonia first.
  [
    'Abellan Alarcon Albiol Aranda', 'Arroyo Balaguer Ballester Barrera', 'Benavent Bermejo Borrell Burgos', 'Cabanes Calvet Camps Capdevila',
    'Cardona Carbonell Castells Cervera', 'Cisneros Climent Cortada Dalmau', 'Domenech Escribano Espinosa Estrada', 'Fabregat Figueras Fontanet Fuster',
    'Galiano Garriga Gisbert Grau', 'Guardia Herrero Iborra Jover', 'Lozano Llopis Maestre Mascaro', 'Miralles Moliner Montaner Morell',
  ],
].map((c) => c.flatMap((l) => l.split(' ')));
/** The first name of the son of each of the first twelve, by the place of his father. */
export const SONS: readonly (readonly string[])[] = [
  'George Joe Alf Harry Danny Frank Wilf Lenny Jack Stan Ned Ray', 'Oleg Pavel Yuri Zakhar Gleb Roman Ilya Stepan Kirill Maxim Timur Fedor', 'Fergus Hamish Angus Magnus Jago Rory Ewan Lachlan Struan Murdo Blair Gregor',
  'Cassius Remy Dexter Declan Luc Rafael Jules Nico Wyatt Andre Mateo Clay', 'Sindre Eirik Jonas Aksel Viktor Leif Sondre Emil Nils Mikko Rasmus Steen', 'Pau Ruben Iker Dario Hugo Biel Unai Aitor Lautaro Arnau Nil Tomas',
].map((l) => l.split(' '));
