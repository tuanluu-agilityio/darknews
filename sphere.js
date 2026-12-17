function cover(){
 const cy='#55eaff',amber='#ffb54c'
 const ring=(r,w,d,c=cy,o=.65,rot=0)=>`<circle r="${r}" stroke="${c}" opacity="${o}" stroke-width="${w}" stroke-dasharray="${d}" transform="rotate(${rot})"/>`
 const lines=rep(120,n=>`<path d="M0 -149v${n%10===0?12:n%5===0?8:4}" transform="rotate(${n*3})" opacity="${n%5===0?1:.45}"/>`)
 return `<svg class="cover" viewBox="-278 -173 556 346" fill="none" stroke="#47dfff" aria-hidden="true">
 <defs><radialGradient id="orb"><stop stop-color="#046495" stop-opacity=".18"/><stop offset=".88" stop-color="#0087be" stop-opacity=".28"/><stop offset="1" stop-color="#39ccff" stop-opacity=".72"/></radialGradient>
 <radialGradient id="haze"><stop stop-color="#1eeaff" stop-opacity=".44"/><stop offset="1" stop-color="#00caff" stop-opacity="0"/></radialGradient>
 <pattern id="dots" patternUnits="userSpaceOnUse" width="3.6" height="3.6"><circle r="1.35" cx="1.8" cy="1.8" fill="#84f8ff" stroke="none"/></pattern><clipPath id="globe"><circle r="108"/></clipPath></defs>
 <ellipse rx="257" ry="195" fill="url(#haze)" stroke="none"/>
 ${rep(2,n=>`<g transform="scale(${n?-1:1} 1)" opacity=".65"><path d="M139 -43h31l20 -20h54M134 67h39l12 12h57M155 0h32m10 0h45" stroke-width=".65"/><circle cx="191" cy="-63" r="3" fill="#ffb54c" stroke="none"/>${rep(14,k=>`<path d="M${186+k*4} 70v-5"/>`)}</g>`)}
 <g transform="rotate(-17)">${ring(162,1,'103 14 18 22',cy,.35)}${ring(157,3,'64 146 4 15',cy,.85)}${ring(155,2,'23 378',amber,1,70)}${lines}${ring(134,1,'4 4')}${ring(127,6,'80 34 9 4 7 27 102 135',cy,.5)}${ring(127,4,'32 360',amber,.95,82)}${ring(118,1,'500 10')}${ring(114,2,'100 85 16 3',cy,.8)}
 <circle r="108" fill="url(#orb)"/><g clip-path="url(#globe)"><g opacity=".32" stroke-width=".65">${rep(6,n=>`<ellipse rx="${n*18}" ry="108"/><ellipse ry="${n*18}" rx="108"/>`)}</g>
 <path stroke="#64f9ff" stroke-width=".5" fill="url(#dots)" d="M-113-33L-86-61 -64-65 -52-83 -28-76 -35-93 -16-95 -8-79 9-85 33-79 52-68 66-69 100-45 104-27 88-32 78-15 63-11 68-2 51 2 51 20 41 30 29 14 17 6 11 22 2 32 -4 12 -17-4 -29-4 -21 8 -38 15 -52-9 -76-21 -82-35 -99-22Z M-105-20L-66-12 -48 12 -29 17 -52 33 -58 62 -76 79 -109 40Z M42 54L67 46 74 37 84 57 69 86 51 80 48 68 28 72Z M20 27L40 46 60 44 35 37Z M76 17L88 25 81 31Z M90-16L86-1 74 4 85-12Z M-47 59L-39 45 -42 64Z"/>
 </g></g>
 ${[[-72,-13,50,3],[-72,-13,63,49],[50,3,16,-68],[50,3,63,49],[-21,27,50,3]].map(([x,y,u,v])=>`<path d="M${x} ${y}Q${(x+u)/2} ${Math.min(y,v)-43} ${u} ${v}" stroke="#b7faff" opacity=".85"/><g transform="translate(${u} ${v})"><circle r="8" stroke="#ffbd50" opacity=".7"/><circle r="3" fill="#ffd986" stroke="#fff"/></g>`).join('')}
 <g font-family="Consolas,monospace" font-size="10" letter-spacing="1.5" stroke="none" fill="#74dafc"><text x="-246" y="-71">UTC +07</text><text x="194" y="-71">RSS</text><text x="192" y="94">01 / 04</text></g></svg>`
}
