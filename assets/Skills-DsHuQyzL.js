import{t as e}from"./skills-B7RDNOm2.js";import{a as t,i as n}from"./index-moEJhUBi.js";var r=t();function i({logoURI:e,altText:t,width:n,height:i}){return(0,r.jsx)(`img`,{src:e,width:n,height:i,className:`
            p-6 
            w-auto 
            object-contain 
            transition-shadow 
            duration-600 
            ease-in-out 
            hover:drop-shadow-[0_0_2em_rgba(100,108,255,0.6)]`,alt:t,loading:`lazy`,decoding:`async`})}var a=e;function o(){let{getLogoURI:e}=n();return(0,r.jsx)(`div`,{className:`
            flex
            justify-center
            flex-wrap
            items-center`,children:a.map(t=>(0,r.jsx)(i,{logoURI:e(t.key),altText:t.key,width:t.width,height:t.height},t.key))})}export{o as default};