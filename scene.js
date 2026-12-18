(function () {
  var W = 0, H = 0, L = [], SP = null, flash = 0, clack = 0;
  function init(S) {
    W = S.W; H = S.H; SP = AK.glow('rgba(255,214,160,1)', 32);
    L = [];
    for (var i = 0; i < 26; i++) L.push({ x: Math.random() * W, y: H * (.18 + Math.random() * .6), w: 30 + Math.random() * 190, h: 1 + Math.random() * 2.4, v: 40 + Math.random() * 260, a: .1 + Math.random() * .5 });
  }
  function resize(w, h) { W = w; H = h; }
  function frame(c, S) {
    var dt = S.dt / 1000, p = S.p;
    var speed = .5 + p * 3.4;
    clack += dt * (1 + p * 3);
    if (clack > .62) { clack = 0; flash = .55; }
    flash *= Math.pow(.02, dt);
    c.globalCompositeOperation = 'lighter';
    if (flash > .01) {
      var g = c.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, 'rgba(255,206,150,0)'); g.addColorStop(.5, 'rgba(255,214,170,' + flash * .16 + ')'); g.addColorStop(1, 'rgba(255,206,150,0)');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
    }
    for (var i = 0; i < L.length; i++) {
      var q = L[i];
      q.x -= q.v * speed * dt;
      if (q.x + q.w < -40) { q.x = W + Math.random() * 200; q.y = H * (.16 + Math.random() * .64); q.w = 30 + Math.random() * 190; q.v = 40 + Math.random() * 260; q.a = .1 + Math.random() * .5; }
      var grd = c.createLinearGradient(q.x, q.y, q.x + q.w, q.y);
      grd.addColorStop(0, 'rgba(255,214,160,0)');
      grd.addColorStop(.75, 'rgba(255,220,175,' + q.a * .9 + ')');
      grd.addColorStop(1, 'rgba(255,240,210,' + q.a + ')');
      c.fillStyle = grd; c.globalAlpha = 1;
      c.fillRect(q.x, q.y, q.w, q.h);
      c.globalAlpha = q.a * .35;
      c.drawImage(SP, q.x + q.w - 26, q.y - 12, 26, 26);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  AK.start({ init: init, frame: frame, resize: resize });
  AK.sound('assets/amb.mp3');
})();
