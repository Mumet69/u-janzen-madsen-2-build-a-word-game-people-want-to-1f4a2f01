// words.js — the wordbook of Rhyme Relay.
// One job: the words the game knows, grouped by rhyme family.
// A rhyme family is a set of words that share an ending sound, spelled
// the same way, so a player can see the rhyme at a glance. Every word is
// a common English word; every family holds words of several lengths so
// a chain can climb. Families are ordered by their rhyme key.
export const WORD_FAMILIES = [
  { key: 'ab', words: ['cab', 'lab', 'tab', 'grab', 'slab'] },
  { key: 'ack', words: ['back', 'sack', 'lack', 'pack', 'tack', 'black', 'crack', 'track', 'snack'] },
  { key: 'ad', words: ['bad', 'dad', 'mad', 'sad', 'glad'] },
  { key: 'ag', words: ['bag', 'tag', 'rag', 'lag', 'brag', 'drag', 'flag'] },
  { key: 'ail', words: ['ail', 'fail', 'hail', 'mail', 'nail', 'sail', 'trail'] },
  { key: 'air', words: ['air', 'hair', 'fair', 'pair', 'stair', 'chair', 'flair'] },
  { key: 'ake', words: ['bake', 'cake', 'lake', 'make', 'take', 'fake', 'snake', 'shake'] },
  { key: 'all', words: ['ball', 'call', 'fall', 'hall', 'wall', 'tall', 'small', 'stall', 'crawl'] },
  { key: 'am', words: ['ham', 'jam', 'dam', 'ram', 'clam', 'slam', 'gram', 'swam'] },
  { key: 'ame', words: ['game', 'name', 'came', 'tame', 'flame'] },
  { key: 'an', words: ['an', 'can', 'man', 'pan', 'ran', 'tan', 'plan', 'scan'] },
  { key: 'and', words: ['and', 'band', 'hand', 'land', 'sand', 'grand', 'stand', 'strand'] },
  { key: 'ap', words: ['cap', 'map', 'tap', 'gap', 'clap', 'snap', 'trap'] },
  { key: 'ar', words: ['car', 'bar', 'far', 'tar', 'jar', 'mar', 'par', 'star', 'scar', 'guitar'] },
  { key: 'arn', words: ['barn', 'yarn', 'darn', 'warn', 'charm', 'farm', 'harm'] },
  { key: 'ash', words: ['ash', 'bash', 'cash', 'dash', 'mash', 'flash', 'crash', 'smash'] },
  { key: 'at', words: ['cat', 'bat', 'hat', 'mat', 'rat', 'sat', 'tat', 'flat', 'chat', 'brat', 'spat', 'scat', 'slat', 'that', 'gnat', 'plat', 'splat'] },
  { key: 'aw', words: ['saw', 'law', 'paw', 'raw', 'draw', 'straw', 'flaw'] },
  { key: 'ay', words: ['day', 'say', 'way', 'play', 'stay', 'gray', 'pray', 'tray', 'clay', 'spray', 'delay', 'relay'] },
  { key: 'eak', words: ['beak', 'leak', 'weak', 'speak', 'squeak'] },
  { key: 'eam', words: ['beam', 'seam', 'team', 'dream', 'cream', 'steam'] },
  { key: 'ear', words: ['ear', 'fear', 'near', 'dear', 'hear', 'clear', 'spear'] },
  { key: 'eat', words: ['eat', 'beat', 'heat', 'meat', 'neat', 'seat', 'treat', 'wheat'] },
  { key: 'ed', words: ['bed', 'red', 'fed', 'led', 'dead', 'head', 'bread', 'dread'] },
  { key: 'ee', words: ['bee', 'see', 'fee', 'tree', 'free', 'three', 'knee', 'flee', 'glee', 'agree', 'degree'] },
  { key: 'eel', words: ['eel', 'feel', 'heel', 'peel', 'reel', 'steel', 'wheel'] },
  { key: 'eep', words: ['deep', 'keep', 'peep', 'weep', 'sheep', 'sleep', 'steep', 'creep'] },
  { key: 'eg', words: ['egg', 'leg', 'beg', 'peg'] },
  { key: 'ell', words: ['bell', 'tell', 'sell', 'well', 'fell', 'yell', 'shell', 'smell', 'spell'] },
  { key: 'end', words: ['end', 'bend', 'lend', 'send', 'trend', 'friend'] },
  { key: 'est', words: ['best', 'nest', 'rest', 'test', 'west', 'chest', 'guest', 'quest', 'jest'] },
  { key: 'et', words: ['pet', 'wet', 'jet', 'set', 'bet', 'net', 'fret'] },
  { key: 'ew', words: ['new', 'few', 'dew', 'pew', 'chew', 'blew', 'grew'] },
  { key: 'ick', words: ['kick', 'lick', 'pick', 'sick', 'tick', 'brick', 'trick', 'stick'] },
  { key: 'ice', words: ['ice', 'dice', 'mice', 'nice', 'rice', 'price', 'twice', 'slice'] },
  { key: 'ight', words: ['light', 'night', 'right', 'sight', 'fight', 'bright', 'flight', 'tight', 'slight', 'might', 'delight'] },
  { key: 'ill', words: ['ill', 'bill', 'fill', 'hill', 'pill', 'will', 'chill', 'skill', 'drill'] },
  { key: 'im', words: ['dim', 'him', 'rim', 'swim', 'trim'] },
  { key: 'ime', words: ['time', 'dime', 'lime', 'chime', 'rhyme'] },
  { key: 'in', words: ['pin', 'win', 'sin', 'bin', 'chin', 'grin', 'spin', 'twin', 'skin', 'thin', 'begin'] },
  { key: 'ine', words: ['line', 'fine', 'mine', 'nine', 'shine', 'spine'] },
  { key: 'ing', words: ['sing', 'king', 'ring', 'wing', 'bring', 'sting', 'swing', 'spring', 'string'] },
  { key: 'ip', words: ['hip', 'lip', 'sip', 'dip', 'ship', 'slip', 'trip', 'clip'] },
  { key: 'it', words: ['it', 'bit', 'hit', 'sit', 'fit', 'kit', 'quit'] },
  { key: 'ob', words: ['mob', 'job', 'rob', 'sob', 'knob'] },
  { key: 'ock', words: ['lock', 'rock', 'sock', 'dock', 'clock', 'flock', 'shock'] },
  { key: 'og', words: ['dog', 'fog', 'log', 'hog', 'jog', 'frog', 'clog', 'smog'] },
  { key: 'oil', words: ['oil', 'boil', 'coil', 'soil', 'toil', 'spoil'] },
  { key: 'old', words: ['old', 'cold', 'gold', 'hold', 'bold', 'fold'] },
  { key: 'one', words: ['tone', 'bone', 'stone', 'cone', 'lone', 'prone'] },
  { key: 'oo', words: ['zoo', 'boo', 'moo', 'too', 'shoe', 'blue', 'true', 'clue', 'glue', 'flew', 'brew'] },
  { key: 'ook', words: ['book', 'look', 'cook', 'hook', 'took', 'shook', 'brook'] },
  { key: 'ool', words: ['cool', 'pool', 'fool', 'tool', 'school', 'stool'] },
  { key: 'op', words: ['hop', 'top', 'mop', 'pop', 'shop', 'stop', 'flop', 'drop', 'crop'] },
  { key: 'ore', words: ['more', 'core', 'sore', 'bore', 'store', 'shore', 'before', 'explore'] },
  { key: 'orn', words: ['born', 'torn', 'horn', 'corn', 'worn', 'thorn'] },
  { key: 'ot', words: ['hot', 'pot', 'dot', 'lot', 'got', 'shot', 'spot', 'plot', 'trot'] },
  { key: 'ouse', words: ['house', 'mouse', 'louse', 'grouse', 'blouse'] },
  { key: 'out', words: ['out', 'shout', 'about', 'scout', 'trout', 'sprout'] },
  { key: 'ow', words: ['cow', 'how', 'now', 'bow', 'plow', 'crow'] },
  { key: 'own', words: ['own', 'down', 'town', 'brown', 'clown', 'crown', 'frown'] },
  { key: 'oy', words: ['boy', 'toy', 'joy', 'coy', 'enjoy', 'deploy'] },
  { key: 'uck', words: ['duck', 'luck', 'buck', 'suck', 'truck', 'stuck', 'cluck'] },
  { key: 'ug', words: ['bug', 'hug', 'mug', 'rug', 'plug', 'snug', 'drug', 'shrug'] },
  { key: 'um', words: ['gum', 'sum', 'hum', 'drum', 'plum'] },
  { key: 'ump', words: ['jump', 'bump', 'pump', 'dump', 'lump', 'stump', 'plump'] },
  { key: 'un', words: ['sun', 'fun', 'run', 'bun', 'gun', 'spun', 'stun', 'begun'] },
  { key: 'unk', words: ['sunk', 'bunk', 'trunk', 'drunk'] },
  { key: 'ush', words: ['bush', 'push', 'rush', 'hush', 'blush'] },
];

// How many words the book holds, across all families.
export const WORD_COUNT = WORD_FAMILIES.reduce((n, f) => n + f.words.length, 0);

// The family a word belongs to, or null when the book does not hold it.
// Lookup is by exact lowercase spelling.
export function familyOf(word) {
  const w = String(word).toLowerCase();
  for (const f of WORD_FAMILIES) {
    if (f.words.includes(w)) return f;
  }
  return null;
}

// A random short word to open a round with: any 3-letter word, so the
// chain has room to climb. Returns { word, family }.
export function randomStartWord() {
  const shorts = [];
  for (const f of WORD_FAMILIES) {
    for (const w of f.words) {
      if (w.length === 3) shorts.push({ word: w, family: f });
    }
  }
  return shorts[Math.floor(Math.random() * shorts.length)];
}
