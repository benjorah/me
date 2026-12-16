const system = {
  name: 'system',
  area: { x: 830, y: 50, width: 530, height: 262 },
  strokes: [
    {
      color: 'blue',
      path:
        'M875 112a13 13 0 1 0-26 0a13 13 0 1 0 26 0M862 125v36M844 140h36M862 161l-14 24M862 161l14 24' +
        'M896 145h64M950 137l11 8-11 8M968 112h74v68h-74z' +
        'M1042 132l62-50M1042 146h62M1042 160l62 50' +
        'M1108 58h92v44h-92zM1108 124h92v44h-92zM1108 190h92v44h-92z' +
        'M1200 80l62 46M1200 146h60M1200 212l62-46' +
        'M1268 118c0-20 80-20 80 0s-80 20-80 0v64c0 20 80 20 80 0v-64',
    },
    {
      color: 'red',
      path:
        'M1226 254c38-18 98-14 102 14s-82 36-106 16c-12-12-6-24 10-32' +
        'M1284 240c4-12 10-18 18-24M1292 214l11 1-2 11',
    },
  ],
  words: [
    { color: 'blue', x: 836, y: 212, size: 28, text: 'people' },
    { color: 'blue', x: 984, y: 154, size: 28, text: 'LB' },
    { color: 'blue', x: 1124, y: 88, size: 28, text: 'app 1' },
    { color: 'blue', x: 1124, y: 154, size: 28, text: 'app 2' },
    { color: 'blue', x: 1124, y: 220, size: 28, text: 'app 3' },
    { color: 'blue', x: 1290, y: 166, size: 28, text: 'DB' },
    { color: 'red', x: 1238, y: 280, size: 30, text: 'cache?' },
  ],
};

const graph = {
  name: 'graph',
  area: { x: 846, y: 274, width: 500, height: 192 },
  strokes: [
    { color: 'black', path: 'M860 300v130h210M860 300l-6 10M860 300l6 10M1070 430l-10-6M1070 430l-10 6' },
    { color: 'red', path: 'M866 424c70-4 120-14 150-46 20-22 28-46 34-74' },
  ],
  words: [
    { color: 'red', x: 1002, y: 302, size: 28, text: 'p99 :(' },
    { color: 'black', x: 900, y: 456, size: 28, text: 'requests / sec' },
    { color: 'black', x: 1124, y: 350, size: 40, text: 'L = λW' },
    { color: 'black', x: 1124, y: 384, size: 28, text: '(Little was right)' },
  ],
};

const tree = {
  name: 'tree',
  area: { x: 410, y: 552, width: 84, height: 172 },
  strokes: [
    {
      color: 'black',
      path:
        'M444 586l-14 34M456 586l14 34M420 646l-4 30M434 646l6 30M476 646l4 30' +
        'M464 572a14 14 0 1 0-28 0a14 14 0 1 0 28 0' +
        'M440 633a13 13 0 1 0-26 0a13 13 0 1 0 26 0' +
        'M486 633a13 13 0 1 0-26 0a13 13 0 1 0 26 0',
    },
  ],
  words: [{ color: 'blue', x: 416, y: 714, size: 24, text: 'O(log n)' }],
};

const conversation = {
  name: 'conversation',
  area: { x: 838, y: 554, width: 70, height: 342 },
  strokes: [
    {
      color: 'black',
      path:
        'M844 560v330M900 560v330M844 600h52M888 593l9 7-9 7M898 660h-50M856 653l-9 7 9 7' +
        'M844 724h52M888 717l9 7-9 7M898 790h-10M880 790h-10M862 790h-12M856 783l-9 7 9 7',
    },
  ],
  words: [
    { color: 'black', x: 862, y: 590, size: 28, text: 'hi' },
    { color: 'black', x: 858, y: 714, size: 28, text: 'hi?' },
    { color: 'black', x: 862, y: 780, size: 28, text: 'ok' },
  ],
};

const bugs = {
  name: 'bugs',
  area: { x: 1288, y: 564, width: 64, height: 84 },
  strokes: [{ color: 'black', path: 'M1306 572v34M1316 570v36M1326 572v34M1336 570v36M1298 600l46-24' }],
  words: [{ color: 'black', x: 1294, y: 640, size: 28, text: 'bugs' }],
};

const gear = {
  name: 'gear',
  area: { x: 1256, y: 716, width: 100, height: 104 },
  strokes: [
    {
      color: 'blue',
      path:
        'M1336 768a30 30 0 1 0-60 0a30 30 0 1 0 60 0M1316 769a10 10 0 1 0-20 0a10 10 0 1 0 20 0' +
        'M1306 726v12M1306 798v14M1264 768h12M1336 768h14' +
        'M1276 738l9 10M1327 789l9 10M1336 738l-9 10M1285 789l-9 10',
    },
  ],
  words: [],
};

const truss = {
  name: 'truss',
  area: { x: 680, y: 938, width: 340, height: 148 },
  strokes: [
    {
      color: 'black',
      path:
        'M700 1060l50-56h200l50 56zM750 1004l50 56 50-56 50 56 50-56M800 1060v-56M900 1060v-56' +
        'M700 1062l-13 16h26zM1000 1062l-13 16h26z',
    },
    { color: 'red', path: 'M850 944v48M842 982l8 11 8-11' },
  ],
  words: [{ color: 'red', x: 866, y: 972, size: 30, text: 'load' }],
};

const warning = {
  name: 'warning',
  area: { x: 1068, y: 976, width: 284, height: 86 },
  strokes: [{ color: 'red', path: 'M1076 984h268v68h-268zM1084 992h252v52h-252z' }],
  words: [{ color: 'red', x: 1102, y: 1031, size: 42, text: 'DO NOT ERASE' }],
};

const ticTacToe = {
  name: 'tic-tac-toe',
  area: { x: 386, y: 1164, width: 106, height: 144 },
  strokes: [
    { color: 'black', path: 'M436 1170v132M392 1214h92M392 1258h92' },
    { color: 'red', path: 'M400 1182l24 26M424 1182l-24 26M446 1226l24 26M470 1226l-24 26' },
    {
      color: 'green',
      path:
        'M425 1238a13 13 0 1 0-26 0a13 13 0 1 0 26 0' +
        'M471 1194a13 13 0 1 0-26 0a13 13 0 1 0 26 0' +
        'M471 1280a13 13 0 1 0-26 0a13 13 0 1 0 26 0',
    },
  ],
  words: [],
};

const states = {
  name: 'states',
  area: { x: 778, y: 1156, width: 70, height: 208 },
  strokes: [
    {
      color: 'green',
      path:
        'M839 1190a27 27 0 1 0-54 0a27 27 0 1 0 54 0M839 1330a27 27 0 1 0-54 0a27 27 0 1 0 54 0' +
        'M800 1220c-14 24-14 54-2 80M790 1291l9 11 5-13M826 1300c14-26 14-52 2-78M820 1234l7-13 10 11',
    },
  ],
  words: [
    { color: 'green', x: 796, y: 1198, size: 25, text: 'idle' },
    { color: 'green', x: 792, y: 1338, size: 25, text: 'busy' },
  ],
};

const todo = {
  name: 'todo',
  area: { x: 1154, y: 1086, width: 226, height: 118 },
  strokes: [
    {
      color: 'green',
      path:
        'M1160 1104h18v18h-18zM1160 1140h18v18h-18zM1160 1176h18v18h-18z' +
        'M1163 1112l6 7 14-20M1163 1148l6 7 14-20',
    },
  ],
  words: [
    { color: 'green', x: 1192, y: 1122, size: 30, text: 'fix the build' },
    { color: 'green', x: 1192, y: 1158, size: 30, text: 'write the tests' },
    { color: 'green', x: 1192, y: 1194, size: 30, text: 'name things' },
  ],
};

const loop = {
  name: 'loop',
  area: { x: 414, y: 1456, width: 350, height: 42 },
  strokes: [],
  words: [{ color: 'blue', x: 420, y: 1486, size: 32, text: 'while (!works) { try(again); }' }],
};

export const drawings = {
  intro: [system],
  work: [graph, warning, bugs, gear, tree, conversation, truss],
  personal: [todo, states, ticTacToe, loop],
};
