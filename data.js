// Oletuskategoriat ja -ainesosat. c = väri, jolla smoothien sävy lasketaan.
export const DEFAULT_CATEGORIES = [
  { id: 'hedelmat', name: 'Hedelmät' },
  { id: 'marjat', name: 'Marjat' },
  { id: 'vihannekset', name: 'Vihannekset ja yrtit' },
  { id: 'nesteet', name: 'Nesteet' },
  { id: 'lisat', name: 'Lisät' },
];

const I = (id, name, cat, c, unit, art = id) => ({ id, name, cat, c, unit, art });

export const DEFAULT_INGREDIENTS = [
  I('banaani', 'Banaani', 'hedelmat', '#F6E3A0', 'kpl'),
  I('mango', 'Mango', 'hedelmat', '#FFB000', 'dl'),
  I('ananas', 'Ananas', 'hedelmat', '#F7D54A', 'dl'),
  I('omena', 'Omena', 'hedelmat', '#F3E7B4', 'kpl'),
  I('paaryna', 'Päärynä', 'hedelmat', '#EEF0B0', 'kpl'),
  I('appelsiini', 'Appelsiini', 'hedelmat', '#FF9F1C', 'kpl'),
  I('sitruuna', 'Sitruuna', 'hedelmat', '#FFE97A', 'kpl'),
  I('lime', 'Lime', 'hedelmat', '#B8E06A', 'kpl'),
  I('kiwi', 'Kiwi', 'hedelmat', '#86C440', 'kpl'),
  I('persikka', 'Persikka', 'hedelmat', '#FFB98F', 'kpl'),
  I('vesimeloni', 'Vesimeloni', 'hedelmat', '#FF5A72', 'dl'),
  I('kirsikka', 'Kirsikka', 'hedelmat', '#B5172F', 'dl'),
  I('viinirypale', 'Viinirypäleet', 'hedelmat', '#8E44AD', 'dl'),
  I('granaattiomena', 'Granaattiomena', 'hedelmat', '#D93445', 'rkl'),
  I('avokado', 'Avokado', 'hedelmat', '#C9E07A', 'kpl'),
  I('passionhedelma', 'Passionhedelmä', 'hedelmat', '#FFC93F', 'kpl'),

  I('mansikka', 'Mansikka', 'marjat', '#F03A47', 'dl'),
  I('mustikka', 'Mustikka', 'marjat', '#4B3A8C', 'dl'),
  I('vadelma', 'Vadelma', 'marjat', '#EC3B78', 'dl'),
  I('karhunvatukka', 'Karhunvatukka', 'marjat', '#4B2366', 'dl'),
  I('mustaherukka', 'Mustaherukka', 'marjat', '#3A2350', 'dl'),
  I('puolukka', 'Puolukka', 'marjat', '#D61F3C', 'dl'),
  I('hilla', 'Hilla', 'marjat', '#FFA733', 'dl'),
  I('tyrni', 'Tyrni', 'marjat', '#FF8C1A', 'rkl'),
  I('goji', 'Gojimarja', 'marjat', '#F23C22', 'rkl'),

  I('pinaatti', 'Pinaatti', 'vihannekset', '#3FA34D', 'kourallinen'),
  I('lehtikaali', 'Lehtikaali', 'vihannekset', '#2E7D4F', 'kourallinen'),
  I('porkkana', 'Porkkana', 'vihannekset', '#FF8A1F', 'kpl'),
  I('kurkku', 'Kurkku', 'vihannekset', '#B7DE8A', 'dl'),
  I('selleri', 'Varsiselleri', 'vihannekset', '#B6DD6A', 'kpl'),
  I('punajuuri', 'Punajuuri', 'vihannekset', '#A3214F', 'kpl'),
  I('parsakaali', 'Parsakaali', 'vihannekset', '#3E8E3A', 'dl'),
  I('inkivaari', 'Inkivääri', 'vihannekset', '#E6C27A', 'cm'),
  I('minttu', 'Minttu', 'vihannekset', '#45C463', 'oksa'),

  I('maito', 'Maito', 'nesteet', '#FFFFFF', 'dl'),
  I('kaurajuoma', 'Kaurajuoma', 'nesteet', '#F3E6CC', 'dl'),
  I('jogurtti', 'Jogurtti', 'nesteet', '#FFFFFF', 'dl'),
  I('rahka', 'Rahka', 'nesteet', '#FFFFFF', 'dl'),
  I('kefiiri', 'Kefiiri', 'nesteet', '#F7F4EE', 'dl'),
  I('appelsiinimehu', 'Appelsiinimehu', 'nesteet', '#FFA21F', 'dl'),
  I('omenamehu', 'Omenamehu', 'nesteet', '#F2C14A', 'dl'),
  I('kookosmaito', 'Kookosmaito', 'nesteet', '#FBF8F0', 'dl'),
  I('vesi', 'Vesi', 'nesteet', '#E8F6FB', 'dl'),

  I('proteiinijauhe', 'Proteiinijauhe', 'lisat', '#E9DCC8', 'mitta'),
  I('hunaja', 'Hunaja', 'lisat', '#FFB627', 'tl'),
  I('chiansiemenet', 'Chiansiemenet', 'lisat', '#9A9A92', 'rkl'),
  I('pellavansiemen', 'Pellavansiemen', 'lisat', '#9C6B3E', 'rkl'),
  I('kaurahiutaleet', 'Kaurahiutaleet', 'lisat', '#EAD6AE', 'rkl'),
  I('maapahkinavoi', 'Maapähkinävoi', 'lisat', '#C07A3A', 'rkl'),
  I('kaakao', 'Kaakao', 'lisat', '#6B3A1E', 'tl'),
  I('kaneli', 'Kaneli', 'lisat', '#B5652B', 'tl'),
  I('jaatelo', 'Vaniljajäätelö', 'lisat', '#FFF4D6', 'pallo'),
];

export const UNITS = ['kpl', 'dl', 'rkl', 'tl', 'g', 'cm', 'kourallinen', 'oksa', 'mitta', 'pallo', 'ripaus'];
export const STEP = { kpl: 0.5, dl: 0.5, rkl: 1, tl: 1, g: 25, cm: 1, kourallinen: 1, oksa: 1, mitta: 0.5, pallo: 1, ripaus: 1 };
