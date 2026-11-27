/* La Pri & la Adele · zonas y precios de despacho
   ─────────────────────────────────────────────────
   Para cambiar un precio, edita el número "price" del sector.
   Las coordenadas van como [latitud, longitud].

   Cómo se calcula el envío de un punto marcado en el mapa:
   1. Si está dentro de Pucón ciudad → precio de Pucón.
   2. Si está dentro de un sector urbano de Villarrica → precio de ese sector.
   3. Si no, se busca el camino más cercano y se mide a qué kilómetro queda
      (contando desde la tienda). Si el punto está a más de 1 km del camino,
      esa distancia extra se suma a los kilómetros.
   4. Pasado el último tramo de un camino se cobra el precio de "borde".
   5. Más allá de 20 km en línea recta desde la tienda no se despacha
      (excepto Pucón y el camino Villarrica–Pucón). */

(function () {
  const SHOP = [-39.2808, -72.2278]; // Anfión Muñoz 409
  const MAX_KM = 20;
  const BORDER = { price: 9000, name: 'Borde de la zona de despacho (hasta 20 km)' };
  const OFF_ROAD_FREE_KM = 1;

  /* Sectores urbanos: se revisan en este orden */
  const AREAS = [
    {
      id: 'pucon', name: 'Pucón ciudad', price: 8000, ignoreLimit: true,
      poly: [[-39.2767, -71.9960], [-39.2660, -71.9920], [-39.2650, -71.9640], [-39.2700, -71.9530],
             [-39.2700, -71.9200], [-39.2950, -71.9200], [-39.2960, -71.9500], [-39.2893, -71.9720],
             [-39.2893, -71.9850], [-39.2800, -71.9960]],
    },
    {
      id: 'centro', name: 'Villarrica centro y costanera', price: 3000,
      // Todo lo que queda al lado del lago de la Saturnino Epulef
      // Hasta el río Toltén por el norte
      poly: [[-39.27962, -72.23849], [-39.2770, -72.2400], [-39.2737, -72.2411], [-39.2714, -72.2387],
             [-39.2729, -72.2353], [-39.2737, -72.2310], [-39.2737, -72.2258], [-39.2721, -72.2228],
             [-39.2700, -72.2150], [-39.2750, -72.2050], [-39.2880, -72.2040], [-39.29362, -72.20680],
             [-39.29456, -72.21116], [-39.29451, -72.21596], [-39.29429, -72.21671], [-39.29358, -72.21832]],
    },
    {
      id: 'epulef-rios', name: 'Entre Saturnino Epulef y Pdte. Juan Antonio Ríos', price: 3500,
      poly: [[-39.27962, -72.23849], [-39.29358, -72.21832], [-39.29429, -72.21671], [-39.29451, -72.21596],
             [-39.3063, -72.2150], [-39.3033, -72.2271], [-39.3015, -72.2340], [-39.3015, -72.2430],
             [-39.2983, -72.2450], [-39.2933, -72.2445], [-39.2900, -72.2405], [-39.2854, -72.2400],
             [-39.2790, -72.2402]],
    },
    {
      id: 'nueva-villarrica', name: 'Av. Nueva Villarrica y alrededores', price: 3800,
      poly: [[-39.3015, -72.2390], [-39.3015, -72.2340], [-39.3033, -72.2271], [-39.3055, -72.2190],
             [-39.3130, -72.2150], [-39.3135, -72.2200], [-39.3095, -72.2340], [-39.3090, -72.2390]],
    },
    {
      id: 'segunda-faja', name: 'Segunda Faja', price: 4000,
      poly: [[-39.3055, -72.2190], [-39.3063, -72.2150], [-39.3089, -72.2043], [-39.3100, -72.1990],
             [-39.3145, -72.1990], [-39.3140, -72.2100], [-39.3130, -72.2150]],
    },
  ];

  /* Caminos: recorrido real desde la tienda y precio por tramo.
     "upto" es el kilómetro (desde la tienda) hasta donde rige el precio;
     "uptoPoint" usa el kilómetro donde el camino pasa por ese lugar. */
  const ROADS = [
    {
      id: 'pucon', ignoreLimit: true,
      tiers: [
        { upto: 6, price: 4000, name: 'Camino Villarrica–Pucón hasta KM 6' },
        { upto: 15, price: 5000, name: 'Camino Villarrica–Pucón, KM 6 a KM 15' },
        { upto: 20, price: 5800, name: 'Camino Villarrica–Pucón, KM 15 a KM 20' },
        { upto: Infinity, price: 8000, name: 'Camino Villarrica–Pucón, KM 20 hasta Pucón' },
      ],
      path: [[-39.2808,-72.2278],[-39.2828,-72.2301],[-39.28816,-72.22234],[-39.2896,-72.224],[-39.29327,-72.21887],[-39.29456,-72.21574],[-39.29455,-72.21099],[-39.29358,-72.20605],[-39.29458,-72.19623],[-39.29297,-72.18413],[-39.29239,-72.17451],[-39.29351,-72.17047],[-39.29659,-72.16469],[-39.29758,-72.16033],[-39.29754,-72.15884],[-39.29588,-72.15368],[-39.29583,-72.15207],[-39.29646,-72.14982],[-39.30034,-72.14186],[-39.3004,-72.14011],[-39.29889,-72.1338],[-39.29887,-72.13005],[-39.29935,-72.12846],[-39.3011,-72.12645],[-39.3014,-72.12517],[-39.30066,-72.11894],[-39.29667,-72.10998],[-39.29645,-72.10815],[-39.29946,-72.09874],[-39.30188,-72.09246],[-39.3016,-72.08735],[-39.30367,-72.0821],[-39.30216,-72.07658],[-39.30225,-72.07137],[-39.30268,-72.0695],[-39.3062,-72.0632],[-39.30672,-72.05722],[-39.30619,-72.05426],[-39.30389,-72.04695],[-39.30276,-72.03603],[-39.30263,-72.03191],[-39.3007,-72.02377],[-39.29871,-72.01883],[-39.29474,-72.0115],[-39.29172,-72.00476],[-39.29006,-72.00073],[-39.2891,-71.99697],[-39.28726,-71.9946]],
    },
    {
      id: 'freire',
      tiers: [{ upto: 15, price: 6000, name: 'Salida a camino Freire hasta KM 15' }],
      path: [[-39.2808,-72.2278],[-39.28119,-72.22825],[-39.27831,-72.23242],[-39.27562,-72.22948],[-39.2741,-72.22931],[-39.27214,-72.23061],[-39.2633,-72.22953],[-39.2604,-72.23024],[-39.25122,-72.23521],[-39.24975,-72.23777],[-39.24454,-72.25838],[-39.23847,-72.26951],[-39.20888,-72.30478],[-39.19481,-72.31604],[-39.18222,-72.3258],[-39.17221,-72.32609],[-39.17047,-72.3269],[-39.1656,-72.33079],[-39.16202,-72.33131],[-39.13769,-72.33766],[-39.13661,-72.33867],[-39.13565,-72.34226],[-39.13412,-72.3445],[-39.12097,-72.35432]],
    },
    {
      id: 'licanray',
      tiers: [{ upto: 15, price: 6000, name: 'Camino a Licán Ray, pasado Segunda Faja hasta KM 15' }],
      path: [[-39.2808,-72.2278],[-39.2828,-72.2301],[-39.2835,-72.22908],[-39.28687,-72.23292],[-39.29541,-72.2283],[-39.29743,-72.2296],[-39.29865,-72.2313],[-39.30139,-72.23346],[-39.30593,-72.2328],[-39.31038,-72.2327],[-39.3337,-72.22086],[-39.33457,-72.22076],[-39.33755,-72.22153],[-39.3389,-72.22131],[-39.35855,-72.21303],[-39.35984,-72.2121],[-39.36116,-72.20813],[-39.36198,-72.20721],[-39.36278,-72.20692],[-39.36582,-72.20757],[-39.36964,-72.21147],[-39.37157,-72.21399],[-39.37476,-72.22149],[-39.37694,-72.22358],[-39.37985,-72.22474],[-39.38197,-72.22345],[-39.38305,-72.2234],[-39.38568,-72.22532],[-39.38847,-72.22584],[-39.39146,-72.22732],[-39.39569,-72.22836],[-39.39914,-72.22792],[-39.40082,-72.2255],[-39.40344,-72.22507],[-39.40433,-72.22454],[-39.40526,-72.22264],[-39.40846,-72.21831],[-39.41103,-72.21194],[-39.417,-72.20526],[-39.44825,-72.18277],[-39.45659,-72.17379]],
    },
    {
      id: 'huiscapi',
      tiers: [
        { uptoPoint: [-39.2816, -72.3086], price: 4500, name: 'Camino Villarrica hasta Ñancul' },
        { uptoPoint: [-39.2975, -72.4029], price: 6000, name: 'Camino Ñancul hasta Huiscapi' },
      ],
      path: [[-39.2808,-72.2278],[-39.28119,-72.22825],[-39.27831,-72.23242],[-39.27682,-72.23072],[-39.2736,-72.24006],[-39.2721,-72.24105],[-39.26892,-72.24172],[-39.26802,-72.24274],[-39.26755,-72.24432],[-39.26798,-72.24665],[-39.27307,-72.25468],[-39.2772,-72.26196],[-39.27784,-72.26444],[-39.27785,-72.26686],[-39.27579,-72.2714],[-39.27457,-72.27734],[-39.27461,-72.28773],[-39.2757,-72.2993],[-39.27633,-72.30104],[-39.27901,-72.30583],[-39.28004,-72.30978],[-39.27905,-72.31681],[-39.2798,-72.32416],[-39.27962,-72.32541],[-39.27489,-72.33213],[-39.27078,-72.34089],[-39.267,-72.34809],[-39.26552,-72.35205],[-39.26669,-72.37037],[-39.26839,-72.37901],[-39.27009,-72.39188],[-39.2718,-72.40098],[-39.27281,-72.40919],[-39.276,-72.41024],[-39.27848,-72.40978],[-39.2806,-72.41179],[-39.28776,-72.41425],[-39.2892,-72.41433],[-39.29013,-72.41387],[-39.29113,-72.41264],[-39.29388,-72.40507],[-39.29807,-72.40348],[-39.29796,-72.40277]],
    },
  ];

  /* Contorno aproximado del Lago Villarrica (OpenStreetMap). Sirve para no pintar
     el agua y para no medir distancias a un camino cruzando el lago. */
  const LAKE = [[-39.2755,-72.2294],[-39.2787,-72.2197],[-39.2847,-72.2211],[-39.2916,-72.2151],[-39.2871,-72.1998],[-39.2918,-72.1952],[-39.2877,-72.1621],[-39.295,-72.1451],[-39.2967,-72.13],[-39.3007,-72.1241],[-39.2965,-72.1111],[-39.2922,-72.1058],[-39.2949,-72.0984],[-39.3009,-72.0936],[-39.3003,-72.0874],[-39.3028,-72.082],[-39.3004,-72.0681],[-39.3058,-72.0562],[-39.2992,-72.0211],[-39.2898,-72.0074],[-39.2881,-71.9991],[-39.279,-71.9878],[-39.2796,-71.9805],[-39.2749,-71.9818],[-39.2772,-71.9893],[-39.27,-72.005],[-39.2664,-72.0078],[-39.2649,-72.0033],[-39.2721,-71.9801],[-39.2619,-71.973],[-39.2498,-71.9768],[-39.2449,-71.9676],[-39.2361,-71.9646],[-39.2315,-71.9716],[-39.2295,-71.9872],[-39.232,-71.9889],[-39.2252,-72.0082],[-39.2227,-72.0288],[-39.2159,-72.0407],[-39.215,-72.0538],[-39.2049,-72.0744],[-39.2078,-72.0889],[-39.2165,-72.105],[-39.217,-72.111],[-39.2118,-72.1371],[-39.2068,-72.1498],[-39.2088,-72.1641],[-39.2063,-72.1872],[-39.2129,-72.1907],[-39.2171,-72.1835],[-39.2239,-72.1883],[-39.2449,-72.1947],[-39.2534,-72.1923],[-39.2625,-72.2212],[-39.2657,-72.2237],[-39.269,-72.2228]];

  /* ---------- Geometría (proyección local en km) ---------- */
  const KX = 111.32 * Math.cos(SHOP[0] * Math.PI / 180);
  const KY = 110.95;
  const toXY = p => [(p[1] - SHOP[1]) * KX, (p[0] - SHOP[0]) * KY];

  function inPoly(pt, poly) {
    const [y, x] = pt;
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [yi, xi] = poly[i], [yj, xj] = poly[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  // Prepara cada camino: puntos en km y kilómetro acumulado
  ROADS.forEach(r => {
    r.xy = r.path.map(toXY);
    r.km = [0];
    for (let i = 1; i < r.xy.length; i++) {
      r.km.push(r.km[i - 1] + Math.hypot(r.xy[i][0] - r.xy[i - 1][0], r.xy[i][1] - r.xy[i - 1][1]));
    }
  });

  function project(r, P) {
    let best = { off: Infinity, along: 0 };
    for (let i = 1; i < r.xy.length; i++) {
      const A = r.xy[i - 1], B = r.xy[i];
      const dx = B[0] - A[0], dy = B[1] - A[1], l = dx * dx + dy * dy;
      let t = l ? ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / l : 0;
      t = Math.max(0, Math.min(1, t));
      const off = Math.hypot(P[0] - A[0] - t * dx, P[1] - A[1] - t * dy);
      if (off < best.off) best = { off, along: r.km[i - 1] + t * Math.sqrt(l), q: [A[0] + t * dx, A[1] + t * dy] };
    }
    return best;
  }

  // ¿El tramo recto P→Q cruza el contorno del lago?
  const LAKE_XY = LAKE.map(toXY);
  const ccw = (a, b, c) => (c[1] - a[1]) * (b[0] - a[0]) > (b[1] - a[1]) * (c[0] - a[0]);
  function crossesLake(P, Q) {
    for (let i = 0, j = LAKE_XY.length - 1; i < LAKE_XY.length; j = i++) {
      const A = LAKE_XY[j], B = LAKE_XY[i];
      if (ccw(P, A, B) !== ccw(Q, A, B) && ccw(P, Q, A) !== ccw(P, Q, B)) return true;
    }
    return false;
  }
  const inLake = (lat, lng) => inPoly([lat, lng], LAKE);

  ROADS.forEach(r => r.tiers.forEach(t => {
    if (t.uptoPoint) t.upto = project(r, toXY(t.uptoPoint)).along;
  }));

  /* ---------- Cálculo del envío ---------- */
  function shippingFor(lat, lng) {
    const pt = [lat, lng];
    const P = toXY(pt);
    const straight = Math.hypot(P[0], P[1]);

    for (const a of AREAS) {
      if (inPoly(pt, a.poly)) return { ok: true, price: a.price, name: a.name, zone: a.id };
    }

    // Camino más cercano, sin medir cruzando el lago (si queda a más de 1 km)
    const options = ROADS.map(r => ({ r, p: project(r, P) })).sort((a, b) => a.p.off - b.p.off);
    const pick = options.find(o => o.p.off <= 1 || !crossesLake(P, o.p.q));
    if (!pick) {
      // Ningún camino se alcanza sin cruzar el lago (orilla norte): se cobra como borde
      return straight > MAX_KM
        ? { ok: false, name: 'Fuera de la zona de despacho (más de 20 km)' }
        : { ok: true, price: BORDER.price, name: 'Orilla norte del lago (borde de la zona)', zone: 'borde' };
    }
    const road = pick.r, proj = pick.p;
    const km = proj.along + Math.max(0, proj.off - OFF_ROAD_FREE_KM);

    if (straight > MAX_KM && !(road.ignoreLimit && proj.off <= 1.5)) {
      return { ok: false, name: 'Fuera de la zona de despacho (más de 20 km)', km };
    }
    const tier = road.tiers.find(t => km <= t.upto);
    if (tier) return { ok: true, price: tier.price, name: tier.name, zone: road.id + '-' + tier.price, km };
    return { ok: true, price: BORDER.price, name: BORDER.name, zone: 'borde', km };
  }

  /* Lista de precios para la leyenda */
  const PRICE_LIST = [
    ['Villarrica centro y costanera (hasta Saturnino Epulef)', 3000],
    ['Saturnino Epulef a Pdte. Juan Antonio Ríos, Villa Todos los Santos, La Foresta y Los Quillayes', 3500],
    ['Av. Nueva Villarrica y alrededores', 3800],
    ['Segunda Faja', 4000],
    ['Camino Villarrica–Pucón hasta KM 6', 4000],
    ['Camino Villarrica hasta Ñancul', 4500],
    ['Camino Villarrica–Pucón, KM 6 a KM 15', 5000],
    ['Camino Villarrica–Pucón, KM 15 a KM 20', 5800],
    ['Salida a camino Freire hasta KM 15', 6000],
    ['Camino a Licán Ray, pasado Segunda Faja hasta KM 15', 6000],
    ['Camino Ñancul hasta Huiscapi', 6000],
    ['KM 20 hasta Pucón y todo Pucón', 8000],
    ['Bordes, hasta 20 km de Villarrica', 9000],
  ];

  const COLORS = { 3000: '#6fb07a', 3500: '#a9cf6a', 3800: '#e3d35a', 4000: '#f2b45a', 4500: '#ec8f4c', 5000: '#e06a6a', 5800: '#b8463f', 6000: '#c0558c', 8000: '#8657b3', 9000: '#5468ad' };

  window.ZONAS = { SHOP, MAX_KM, AREAS, ROADS, PRICE_LIST, COLORS, shippingFor, inLake };
})();
