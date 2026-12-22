// Five illustrations share the same two inks and paper as their chapter.
(()=>{
const section=document.querySelector('#about'), art=section.querySelector('.year-art');
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const gear=(n,r)=>'<path d="M'+repeat(n,i=>[0,.18,.32,.68,.82].map((v,j)=>{
 const a=(i+v)*Math.PI*2/n,R=r*(j===2||j===3?1:.81);
 return (R*Math.cos(a)).toFixed(2)+' '+(R*Math.sin(a)).toFixed(2);
}).join(' ')+' ')+'Z"/><circle r="'+r*.51+'" class="paper"/><circle r="'+r*.27+'" class="ink"/>';
const star='<path d="M0 -13Q1 0 11 0Q0 1 0 13Q-1 1 -11 0Q-1 -1 0 -13Z"/>';
const drawings=[
 ['2026',`<g transform="rotate(28 100 100)">
  <path class="wash" d="M72 166Q94 173 138 144Q124 175 99 191Q80 192 72 166Z"/>
  <path class="ink" d="M65 53V18Q100 7 135 18V53Z"/>
  <path class="paper" d="M68 65L46 117L100 190L154 117L132 65Z"/>
  <path class="foil" d="M100 66H131L153 117L100 189Z"/>
  <path d="M68 65L46 117L100 190L154 117L132 65Z M100 189V114" fill="none"/>
  <circle class="ink" cx="100" cy="105" r="9"/>
  <rect x="56" y="47" width="88" height="21" class="foil" rx="6"/>
  <path d="M67 54H110M57 117L72 84M76 26L76 42" stroke="white" fill="none" stroke-width="4"/>
 </g><g class="ink shine" transform="translate(39 52)">${star}</g><g class="foil" transform="translate(154 150) scale(.72)">${star}</g>`],
 ['2025',`<g class="paper"><path d="M100 18L174 60V141L100 184L26 141V60Z"/>
 <path class="foil" d="M26 60L100 103V184L26 141Z"/><path class="ink" d="M100 103L174 60V141L100 184Z"/>
 <path d="M26 60L100 103L174 60M63 39L136 81V163M137 39L63 81V163M26 100L100 144L174 100" fill="none" stroke="white" opacity=".67"/>
 <path d="M26 60L100 103L174 60M100 103V184" fill="none"/></g>
 <g transform="rotate(-22 100 100)"><path d="M27 80C-25 102 9 130 100 130C194 130 228 99 175 80" fill="none"/>
 <circle class="foil" cx="68" cy="129" r="7"/></g><g class="ink shine" transform="translate(160 27)">${star}</g>`],
 ['2024',`<g transform="rotate(-9 100 100)">
 <rect x="43" y="39" width="132" height="121" rx="13" class="ink"/>
 <rect x="29" y="28" width="132" height="121" rx="13" class="paper"/>
 <path d="M29 55H161"/><g class="ink" stroke="none">${repeat(3,i=>'<circle cx="'+(44+i*11)+'" cy="42" r="3.5"/>')}</g>
 <rect x="45" y="69" width="46" height="43" class="wash" rx="4"/>
 <path class="ink" d="M46 105L63 87L72 97L80 90L90 101V111H46Z"/>
 <path d="M104 76H145M104 87H130M46 126H83" stroke-width="5"/>
 <path class="foil" d="M104 98L108 173L127 155L142 185L158 177L143 148L169 144Z"/>
 </g><g class="ink shine" transform="translate(176 33)">${star}</g>`],
 ['2023',`<g transform="translate(75 115)"><g class="foil spin">${gear(12,64)}</g></g>
 <g transform="translate(149 54)"><g class="ink spin reverse">${gear(8,41)}</g></g>
 <path d="M5 115H147M75 40V192M149 5V99M100 54H199" stroke-dasharray="9 5 2 5" fill="none" stroke-width="1.4"/>
 <path d="M122 176H189M122 169V183M189 169V183" fill="none" stroke-width="2"/>`],
 ['2019',`<path fill="none" stroke-dasharray="5 8" class="flight" d="M6 173C70 220 93 147 44 148C8 150 53 213 96 105"/>
 <path class="paper" d="M12 73L190 19L133 174L84 119L58 146L62 99Z"/>
 <path class="ink" d="M62 99L190 19L84 119L58 146Z"/>
 <path class="foil" d="M78 111L190 19L133 174Z"/>
 <path d="M131 162L151 108" stroke="white" stroke-width="3"/>
 <g transform="translate(46 37)" class="ink shine">${star}</g>`]
];
art.innerHTML=drawings.map(([y,body])=>'<svg class="y'+y+'" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><g class="drift">'+body+'</g></svg>').join('');
const patterns=[
 repeat(24,i=>'<path d="M-20 '+(100+i*9)+' C145 '+(20+i*6)+' 164 '+(420-i*7)+' 380 '+(140+i*4)+' S680 180 740 90"/>'),
 repeat(11,i=>'<path d="M0 '+(i*35)+'l700 -380M0 '+(i*35-280)+'l700 380M'+i*61+' 0v360"/>'),
 repeat(13,i=>'<rect x="'+(i*13-45)+'" y="'+(i*11-20)+'" width="375" height="180" rx="30" transform="rotate(-22 200 150)"/>'),
 '<g transform="translate(190 260)">'+repeat(6,i=>'<circle r="'+(i*35+28)+'"/>')+repeat(36,i=>'<path transform="rotate('+i*10+')" d="M0 -85V-250"/>')+'</g>',
 repeat(16,i=>'<path d="M0 '+i*22+'H620"/>')+'<path d="M82 0V360M90 0V360"/><path d="M0 197Q170 342 218 167T350 185Q392 298 590 57" stroke-dasharray="6 7" stroke-width="3"/>'
];
const scenery=document.createElement('div');
scenery.className='time-print';scenery.ariaHidden='true';
scenery.innerHTML=patterns.map((p,i)=>'<svg class="y'+drawings[i][0]+'" viewBox="0 0 620 340" stroke="currentColor" stroke-width="1.3" fill="none">'+p+'</svg>').join('');
section.querySelector('.dial').prepend(scenery);
new IntersectionObserver(([entry])=>section.classList.toggle('in-view',entry.isIntersecting)).observe(section);
})();
