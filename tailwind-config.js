tailwind.config={theme:{extend:{
  fontFamily:{sans:['"Bricolage Grotesque"','system-ui','-apple-system','"Segoe UI"','sans-serif']},
  colors:{bg:'var(--bg)',panel:'var(--panel)',key:'var(--key)',edge:'var(--key-edge)',ink:'var(--ink)',muted:'var(--muted)',touched:'var(--touched)',down:'var(--down)',accent:'var(--accent)',warn:'var(--warn)'},
  keyframes:{
    rise:{'0%':{opacity:'0',transform:'translateY(14px)'},'100%':{opacity:'1',transform:'none'}},
    float:{'0%':{transform:'translateY(0) translateX(0)',opacity:'0'},'15%':{opacity:'.7'},'100%':{transform:'translateY(-110vh) translateX(var(--sway,20px))',opacity:'0'}},
    ripple:{'0%':{transform:'scale(.2)',opacity:'.8'},'100%':{transform:'scale(2.6)',opacity:'0'}},
    ring:{'0%':{boxShadow:'0 0 0 0 var(--down)'},'100%':{boxShadow:'0 0 0 10px transparent'}},
    shimmer:{'0%':{backgroundPosition:'200% 0'},'100%':{backgroundPosition:'-200% 0'}},
    pop:{'0%':{transform:'scale(.6)',opacity:'0'},'60%':{transform:'scale(1.08)'},'100%':{transform:'scale(1)',opacity:'1'}},
    burst:{'0%':{transform:'translate(0,0) scale(1)',opacity:'1'},'100%':{transform:'translate(var(--dx),var(--dy)) scale(.2)',opacity:'0'}}
  },
  animation:{
    rise:'rise .6s cubic-bezier(.2,.8,.2,1) both',
    float:'float var(--dur,14s) linear var(--delay,0s) infinite',
    ripple:'ripple .55s ease-out forwards',
    ring:'ring 1.4s ease-out infinite',
    shimmer:'shimmer 2.2s linear infinite',
    pop:'pop .5s cubic-bezier(.2,1.3,.4,1) both',
    burst:'burst .9s ease-out forwards'
  }
}}};
