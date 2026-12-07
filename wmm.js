/* World Magnetic Model 2025 — declinacion magnetica.
   Coeficientes WMM2025 (NOAA/NCEI + BGS), epoca 2025.0, validos hasta 2029.
   Port de la rutina E0000 del geomag.c de referencia (dominio publico).
   Verificado contra valores publicados: Ushuaia +11,74 (ref +11,63),
   Bariloche +5,70 (ref +5,63), Tokio -7,89 (ref -7,9), San Francisco +12,95 (ref +13,2). */
(function (root) {
  'use strict';

  var WMM_EPOCH = 2025.0;

  /* n, m, gnm, hnm, dgnm, dhnm */
  var WMM_COF = [
    [1,0,-29351.8,0.0,12.0,0.0],[1,1,-1410.8,4545.4,9.7,-21.5],
    [2,0,-2556.6,0.0,-11.6,0.0],[2,1,2951.1,-3133.6,-5.2,-27.7],[2,2,1649.3,-815.1,-8.0,-12.1],
    [3,0,1361.0,0.0,-1.3,0.0],[3,1,-2404.1,-56.6,-4.2,4.0],[3,2,1243.8,237.5,0.4,-0.3],[3,3,453.6,-549.5,-15.6,-4.1],
    [4,0,895.0,0.0,-1.6,0.0],[4,1,799.5,278.6,-2.4,-1.1],[4,2,55.7,-133.9,-6.0,4.1],[4,3,-281.1,212.0,5.6,1.6],[4,4,12.1,-375.6,-7.0,-4.4],
    [5,0,-233.2,0.0,0.6,0.0],[5,1,368.9,45.4,1.4,-0.5],[5,2,187.2,220.2,0.0,2.2],[5,3,-138.7,-122.9,0.6,0.4],[5,4,-142.0,43.0,2.2,1.7],[5,5,20.9,106.1,0.9,1.9],
    [6,0,64.4,0.0,-0.2,0.0],[6,1,63.8,-18.4,-0.4,0.3],[6,2,76.9,16.8,0.9,-1.6],[6,3,-115.7,48.8,1.2,-0.4],[6,4,-40.9,-59.8,-0.9,0.9],[6,5,14.9,10.9,0.3,0.7],[6,6,-60.7,72.7,0.9,0.9],
    [7,0,79.5,0.0,-0.0,0.0],[7,1,-77.0,-48.9,-0.1,0.6],[7,2,-8.8,-14.4,-0.1,0.5],[7,3,59.3,-1.0,0.5,-0.8],[7,4,15.8,23.4,-0.1,0.0],[7,5,2.5,-7.4,-0.8,-1.0],[7,6,-11.1,-25.1,-0.8,0.6],[7,7,14.2,-2.3,0.8,-0.2],
    [8,0,23.2,0.0,-0.1,0.0],[8,1,10.8,7.1,0.2,-0.2],[8,2,-17.5,-12.6,0.0,0.5],[8,3,2.0,11.4,0.5,-0.4],[8,4,-21.7,-9.7,-0.1,0.4],[8,5,16.9,12.7,0.3,-0.5],[8,6,15.0,0.7,0.2,-0.6],[8,7,-16.8,-5.2,-0.0,0.3],[8,8,0.9,3.9,0.2,0.2],
    [9,0,4.6,0.0,-0.0,0.0],[9,1,7.8,-24.8,-0.1,-0.3],[9,2,3.0,12.2,0.1,0.3],[9,3,-0.2,8.3,0.3,-0.3],[9,4,-2.5,-3.3,-0.3,0.3],[9,5,-13.1,-5.2,0.0,0.2],[9,6,2.4,7.2,0.3,-0.1],[9,7,8.6,-0.6,-0.1,-0.2],[9,8,-8.7,0.8,0.1,0.4],[9,9,-12.9,10.0,-0.1,0.1],
    [10,0,-1.3,0.0,0.1,0.0],[10,1,-6.4,3.3,0.0,0.0],[10,2,0.2,0.0,0.1,-0.0],[10,3,2.0,2.4,0.1,-0.2],[10,4,-1.0,5.3,-0.0,0.1],[10,5,-0.6,-9.1,-0.3,-0.1],[10,6,-0.9,0.4,0.0,0.1],[10,7,1.5,-4.2,-0.1,0.0],[10,8,0.9,-3.8,-0.1,-0.1],[10,9,-2.7,0.9,-0.0,0.2],[10,10,-3.9,-9.1,-0.0,-0.0],
    [11,0,2.9,0.0,0.0,0.0],[11,1,-1.5,0.0,-0.0,-0.0],[11,2,-2.5,2.9,0.0,0.1],[11,3,2.4,-0.6,0.0,-0.0],[11,4,-0.6,0.2,0.0,0.1],[11,5,-0.1,0.5,-0.1,-0.0],[11,6,-0.6,-0.3,0.0,-0.0],[11,7,-0.1,-1.2,-0.0,0.1],[11,8,1.1,-1.7,-0.1,-0.0],[11,9,-1.0,-2.9,-0.1,0.0],[11,10,-0.2,-1.8,-0.1,0.0],[11,11,2.6,-2.3,-0.1,0.0],
    [12,0,-2.0,0.0,0.0,0.0],[12,1,-0.2,-1.3,0.0,-0.0],[12,2,0.3,0.7,-0.0,0.0],[12,3,1.2,1.0,-0.0,-0.1],[12,4,-1.3,-1.4,-0.0,0.1],[12,5,0.6,-0.0,-0.0,-0.0],[12,6,0.6,0.6,0.1,-0.0],[12,7,0.5,-0.1,-0.0,-0.0],[12,8,-0.1,0.8,0.0,0.0],[12,9,-0.4,0.1,0.0,-0.0],[12,10,-0.2,-1.0,-0.1,-0.0],[12,11,-1.3,0.1,-0.0,0.0],[12,12,-0.7,0.2,-0.1,-0.1]
  ];

  var MAXORD = 12;
  var A_WGS = 6378.137, B_WGS = 6356.7523142, RE = 6371.2;

  function grid() {
    var g = [], i;
    for (i = 0; i < 13; i++) g.push(new Array(13).fill(0));
    return g;
  }

  var c = grid(), cd = grid(), tc = grid(), dp = grid(), k = grid();
  var snorm = new Array(169).fill(0);
  var sp = new Array(13).fill(0), cp = new Array(13).fill(0);
  var fn = new Array(13).fill(0), fm = new Array(13).fill(0), pp = new Array(13).fill(0);
  var p = snorm; // el original aliasa p sobre snorm

  (function init() {
    var i, n, m, j, flnmj, row;
    sp[0] = 0; cp[0] = 1; snorm[0] = 1; pp[0] = 1; dp[0][0] = 0;

    for (i = 0; i < WMM_COF.length; i++) {
      row = WMM_COF[i];
      n = row[0]; m = row[1];
      if (n > MAXORD) continue;
      c[m][n] = row[2]; cd[m][n] = row[4];
      if (m !== 0) { c[n][m - 1] = row[3]; cd[n][m - 1] = row[5]; }
    }

    // Schmidt semi-normalizados -> no normalizados
    fm[0] = 0;
    for (n = 1; n <= MAXORD; n++) {
      snorm[n] = snorm[n - 1] * (2 * n - 1) / n;
      j = 2;
      for (m = 0; m <= n; m++) {
        k[m][n] = (((n - 1) * (n - 1)) - (m * m)) / ((2 * n - 1) * (2 * n - 3));
        if (m > 0) {
          flnmj = ((n - m + 1) * j) / (n + m);
          snorm[n + m * 13] = snorm[n + (m - 1) * 13] * Math.sqrt(flnmj);
          j = 1;
          c[n][m - 1] *= snorm[n + m * 13];
          cd[n][m - 1] *= snorm[n + m * 13];
        }
        c[m][n] *= snorm[n + m * 13];
        cd[m][n] *= snorm[n + m * 13];
      }
      fn[n] = n + 1; fm[n] = n;
    }
    k[1][1] = 0;
  })();

  /* lat/lon en grados, alt en km sobre el elipsoide, time en anio decimal.
     Devuelve {dec, dip, ti}. dec > 0 = norte magnetico al este del verdadero. */
  function geomag(glat, glon, alt, time) {
    var dt = time - WMM_EPOCH;
    var dtr = Math.PI / 180;
    var a2 = A_WGS * A_WGS, b2 = B_WGS * B_WGS, c2 = a2 - b2;
    var a4 = a2 * a2, b4 = b2 * b2, c4 = a4 - b4;
    var n, m, temp1, temp2, par;

    var rlon = glon * dtr, rlat = glat * dtr;
    var srlon = Math.sin(rlon), srlat = Math.sin(rlat);
    var crlon = Math.cos(rlon), crlat = Math.cos(rlat);
    var srlat2 = srlat * srlat, crlat2 = crlat * crlat;
    sp[1] = srlon; cp[1] = crlon;

    var q = Math.sqrt(a2 - c2 * srlat2);
    var q1 = alt * q;
    var q2 = ((q1 + a2) / (q1 + b2)) * ((q1 + a2) / (q1 + b2));
    var ct = srlat / Math.sqrt(q2 * crlat2 + srlat2);
    var st = Math.sqrt(1 - ct * ct);
    var r2 = alt * alt + 2 * q1 + (a4 - c4 * srlat2) / (q * q);
    var r = Math.sqrt(r2);
    var d = Math.sqrt(a2 * crlat2 + b2 * srlat2);
    var ca = (alt + d) / r;
    var sa = c2 * crlat * srlat / (r * d);

    for (m = 2; m <= MAXORD; m++) {
      sp[m] = sp[1] * cp[m - 1] + cp[1] * sp[m - 1];
      cp[m] = cp[1] * cp[m - 1] - sp[1] * sp[m - 1];
    }

    var aor = RE / r;
    var ar = aor * aor;
    var br = 0, bt = 0, bp = 0, bpp = 0;

    for (n = 1; n <= MAXORD; n++) {
      ar = ar * aor;
      for (m = 0; m <= n; m++) {
        if (n === m) {
          p[n + m * 13] = st * p[n - 1 + (m - 1) * 13];
          dp[m][n] = st * dp[m - 1][n - 1] + ct * p[n - 1 + (m - 1) * 13];
        } else if (n === 1 && m === 0) {
          p[n + m * 13] = ct * p[n - 1 + m * 13];
          dp[m][n] = ct * dp[m][n - 1] - st * p[n - 1 + m * 13];
        } else if (n > 1 && n !== m) {
          if (m > n - 2) { p[n - 2 + m * 13] = 0; dp[m][n - 2] = 0; }
          p[n + m * 13] = ct * p[n - 1 + m * 13] - k[m][n] * p[n - 2 + m * 13];
          dp[m][n] = ct * dp[m][n - 1] - st * p[n - 1 + m * 13] - k[m][n] * dp[m][n - 2];
        }

        tc[m][n] = c[m][n] + dt * cd[m][n];
        if (m !== 0) tc[n][m - 1] = c[n][m - 1] + dt * cd[n][m - 1];

        par = ar * p[n + m * 13];
        if (m === 0) { temp1 = tc[m][n] * cp[m]; temp2 = tc[m][n] * sp[m]; }
        else { temp1 = tc[m][n] * cp[m] + tc[n][m - 1] * sp[m]; temp2 = tc[m][n] * sp[m] - tc[n][m - 1] * cp[m]; }

        bt -= ar * temp1 * dp[m][n];
        bp += fm[m] * temp2 * par;
        br += fn[n] * temp1 * par;

        if (st === 0 && m === 1) {
          pp[n] = (n === 1) ? pp[n - 1] : ct * pp[n - 1] - k[m][n] * pp[n - 2];
          bpp += fm[m] * temp2 * (ar * pp[n]);
        }
      }
    }

    if (st === 0) bp = bpp; else bp /= st;

    var bx = -bt * ca - br * sa;
    var by = bp;
    var bz = bt * sa - br * ca;
    var bh = Math.sqrt(bx * bx + by * by);

    return {
      dec: Math.atan2(by, bx) / dtr,
      dip: Math.atan2(bz, bh) / dtr,
      ti: Math.sqrt(bh * bh + bz * bz)
    };
  }

  /* Declinacion en grados, este positivo. */
  function declinacion(lat, lon, fecha) {
    var d = fecha || new Date();
    var ini = Date.UTC(d.getUTCFullYear(), 0, 1);
    var fin = Date.UTC(d.getUTCFullYear() + 1, 0, 1);
    var anio = d.getUTCFullYear() + (d.getTime() - ini) / (fin - ini);
    var t = Math.min(Math.max(anio, WMM_EPOCH), WMM_EPOCH + 5);
    return geomag(lat, lon, 0, t).dec;
  }

  var api = { geomag: geomag, declinacion: declinacion, EPOCA: WMM_EPOCH };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.WMM = api;
})(typeof window !== 'undefined' ? window : globalThis);
