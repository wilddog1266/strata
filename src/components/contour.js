/* SGX component/contourfield/default · 51bce72e808a003d3bff04765a7e00b67bb672a493549e86918580850bcdaae3 */
export function mountField(cv) {
  const CFG = {
    count: matchMedia('(max-width:700px)').matches ? 36000 : 90000, // particles
    size: 1.5, // point size in CSS px
    levels: 4, // contour density
    alpha: 0.36, // overall brightness (keep low for readable content)
    calm: 0.85, // how much particles fade under the content zone (0..1)
    loop: 36, // seconds per seamless loop
  }
  const host = cv.parentElement
  const controller = new AbortController()
  const listen = (type, fn) => host.addEventListener(type, fn, { signal: controller.signal })
  const gl = cv.getContext('webgl', {
    antialias: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false,
  })
  if (!gl) return
  const VS = `
attribute vec3 a; // x,y seed in -1..1, z random
uniform float uT;uniform vec2 uRes;uniform vec3 uTr[6];uniform vec4 uRip[3];uniform float uSize;uniform float uLev;uniform float uDpr;
varying float vA;
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 perm(vec4 x){return mod289(((x*34.)+1.)*x);}vec4 tis(vec4 r){return 1.79284291400159-.85373472095314*r;}
float sn(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
 vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
 vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
 vec4 p=perm(perm(perm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
 float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
 vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
 vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
 vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
 vec4 nm=tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=nm.x;p1*=nm.y;p2*=nm.z;p3*=nm.w;
 vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
 return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
float F(vec2 p){float an=uT*6.2831853;
 return sn(vec3(p*.62,0.)+vec3(cos(an),sin(an),0.)*.22)+.3*sn(vec3(p*1.3,4.)+vec3(-sin(an),cos(an),0.)*.14);}
float Mk(vec2 p){float an=uT*6.2831853;return smoothstep(-.45,.3,sn(vec3(p*.5,9.)+vec3(sin(an),cos(an),0.)*.12));}
void main(){
 float asp=uRes.x/uRes.y;
 vec2 p=a.xy*vec2(asp,1.)*1.08;
 // snap onto the nearest contour line (two Newton steps)
 for(int k=0;k<2;k++){
  float e=.004;float f=F(p)*uLev;
  vec2 gr=vec2(F(p+vec2(e,0.))-F(p-vec2(e,0.)),F(p+vec2(0.,e))-F(p-vec2(0.,e)))/(2.*e)*uLev;
  float d=f-floor(f+.5);
  float gl2=max(dot(gr,gr),2.2);
  p-=gr*d/gl2;
 }
 // soft spread across the line so it reads as a band, not a wire
 vec2 grd=vec2(F(p+vec2(.004,0.))-F(p-vec2(.004,0.)),F(p+vec2(0.,.004))-F(p-vec2(0.,.004)));
 vec2 nrm=normalize(grd+1e-5);
 float gm=length(grd)/.008*uLev;float sad=smoothstep(.6,1.8,gm);
 float j=(a.z-.5);j=j*j*j*8.;
 p+=nrm*j*.022+vec2(fract(a.z*91.7)-.5,fract(a.z*53.3)-.5)*.004;
 // pointer push
 // pointer wake: continuous push (no flip under the cursor) from a fading trail of positions
 vec2 off=vec2(0.);float push=0.;
 for(int i=0;i<6;i++){vec3 tr=uTr[i];if(tr.z<=0.)continue;vec2 dm=p-tr.xy*vec2(asp,1.);float e=exp(-dot(dm,dm)/.05);off+=dm*e*tr.z;push+=e*tr.z;}
 p+=off*.9;push=min(push,1.)*.08;
 // ripples
 float glow=0.;
 for(int i=0;i<3;i++){vec4 r=uRip[i];if(r.w<=0.)continue;
  vec2 c=r.xy*vec2(asp,1.);vec2 dr=p-c;float l=length(dr);float R=r.z;
  float w=exp(-(l-R)*(l-R)/.004)*r.w;p+=dr/max(l,1e-3)*w*.035;glow+=w*.7;}
 float pres=Mk(p);
 gl_Position=vec4(p/vec2(asp,1.)/1.0,0.,1.);
 vA=pres*sad*(.75+.25*a.z)*(1.+push*4.+glow*1.2);
 gl_PointSize=uSize*uDpr*(1.+push*1.5);
}`
  const FS = `precision highp float;varying float vA;uniform float uAlpha;uniform vec2 uRes;uniform vec4 uCalm;uniform float uCalmK;
void main(){vec2 c=gl_PointCoord-.5;float r=dot(c,c);if(r>.25)discard;
 vec2 fc=gl_FragCoord.xy/uRes; // content zone fade (x0,y0,x1,y1 in 0..1, bottom-left origin)
 vec2 q=max(vec2(0.),max(uCalm.xy-fc,fc-uCalm.zw));float z=1.-smoothstep(0.,.3,length(q));
 float a=uAlpha*vA*(1.-uCalmK*z)*(1.-r*3.);
 gl_FragColor=vec4(vec3(.34,.98,.73)*a,a);}`
  function sh(t, s) {
    const o = gl.createShader(t)
    gl.shaderSource(o, s)
    gl.compileShader(o)
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o)
    return o
  }
  const pr = gl.createProgram()
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS))
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS))
  gl.linkProgram(pr)
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw gl.getProgramInfoLog(pr)
  gl.useProgram(pr)
  // seeds
  let sd = 1234567
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647
  const N = CFG.count,
    arr = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) {
    arr[i * 3] = rnd() * 2 - 1
    arr[i * 3 + 1] = rnd() * 2 - 1
    arr[i * 3 + 2] = rnd()
  }
  const bf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, bf)
  gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW)
  const la = gl.getAttribLocation(pr, 'a')
  gl.enableVertexAttribArray(la)
  gl.vertexAttribPointer(la, 3, gl.FLOAT, false, 0, 0)
  const U = (n) => gl.getUniformLocation(pr, n)
  const uT = U('uT'),
    uRes = U('uRes'),
    uTr = U('uTr'),
    uRip = U('uRip'),
    uSize = U('uSize'),
    uLev = U('uLev'),
    uDpr = U('uDpr'),
    uAlpha = U('uAlpha'),
    uCalm = U('uCalm'),
    uCalmK = U('uCalmK')
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE)
  let W = 0,
    H = 0,
    DPR = 1
  let frame = 0
  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1)
    W = Math.round(cv.clientWidth * DPR)
    H = Math.round(cv.clientHeight * DPR)
    cv.width = W
    cv.height = H
    gl.viewport(0, 0, W, H)
    if (!frame) frame = requestAnimationFrame(loop)
  }
  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(host)
  resize()
  // content zone (where text sits): bottom-left block + header strip, in 0..1, bottom-left origin
  function calmZone() {
    return [0.29, 0.26, 0.71, 0.73]
  }
  function draw(tSec, trail, rips) {
    gl.clearColor(0.02, 0.035, 0.03, 1)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(uT, (tSec / CFG.loop) % 1)
    gl.uniform2f(uRes, W, H)
    gl.uniform3fv(uTr, trail)
    const rp = new Float32Array(12)
    rips.slice(0, 3).forEach((r, i) => {
      rp.set(r, i * 4)
    })
    gl.uniform4fv(uRip, rp)
    gl.uniform1f(uSize, CFG.size)
    gl.uniform1f(uLev, CFG.levels)
    gl.uniform1f(uDpr, DPR)
    gl.uniform1f(uAlpha, CFG.alpha)
    const z = calmZone()
    gl.uniform4f(uCalm, ...z)
    gl.uniform1f(uCalmK, CFG.calm)
    gl.drawArrays(gl.POINTS, 0, N)
  }

  /* ----- live mode: real pointer ----- */
  let mx = 0,
    my = 0,
    tx = 0,
    ty = 0,
    ma = 0,
    tma = 0
  const rips = []
  const hist = []
  const AGES = [0, 0.1, 0.22, 0.36, 0.52, 0.72],
    WTS = [0.42, 0.26, 0.16, 0.09, 0.05, 0.02]
  function trailFrom(sample) {
    const a = new Float32Array(18)
    AGES.forEach((g, i) => {
      const s = sample(g)
      a[i * 3] = s[0]
      a[i * 3 + 1] = s[1]
      a[i * 3 + 2] = s[2] * WTS[i]
    })
    return a
  }
  listen('pointermove', (e) => {
    tx = (e.clientX / cv.clientWidth) * 2 - 1
    ty = -(((e.clientY - cv.getBoundingClientRect().top) / cv.clientHeight) * 2 - 1)
    tma = 1
  })
  listen('pointerleave', () => (tma = 0))
  listen('pointerdown', (e) => {
    rips.unshift({
      x: (e.clientX / cv.clientWidth) * 2 - 1,
      y: -(((e.clientY - cv.getBoundingClientRect().top) / cv.clientHeight) * 2 - 1),
      t: performance.now(),
    })
    rips.length = Math.min(rips.length, 3)
  })

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  let t0 = performance.now(),
    last = t0
  function loop(n) {
    const dt = Math.min(0.05, (n - last) / 1000)
    last = n
    const k = 1 - Math.exp(-dt * 4)
    mx += (tx - mx) * k
    my += (ty - my) * k
    ma += (tma - ma) * k
    const R = rips
      .map((r) => {
        const s = (n - r.t) / 1000
        return [r.x, r.y, s * 0.9, Math.max(0, 1 - s / 1.6)]
      })
      .filter((r) => r[3] > 0)
    hist.unshift([n, mx, my, ma])
    while (hist.length > 2 && n - hist[hist.length - 1][0] > 900) hist.pop()
    const sample = (age) => {
      const tt = n - age * 1000
      for (let i = 0; i < hist.length - 1; i++) {
        if (hist[i + 1][0] <= tt) {
          const a = hist[i + 1],
            b = hist[i]
          const u = (tt - a[0]) / Math.max(1, b[0] - a[0])
          return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u]
        }
      }
      const l = hist[hist.length - 1]
      return [l[1], l[2], l[3]]
    }
    draw(reduce ? 0 : (n - t0) / 1000, trailFrom(sample), R)
    if (!reduce) frame = requestAnimationFrame(loop)
  }

  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    frame = entry.isIntersecting ? requestAnimationFrame(loop) : 0
  })
  observer.observe(host)
  return () => {
    controller.abort()
    resizeObserver.disconnect()
    observer.disconnect()
    cancelAnimationFrame(frame)
    gl.deleteProgram(pr)
    gl.deleteBuffer(bf)
  }
}
