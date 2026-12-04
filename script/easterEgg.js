const lang = document.documentElement.lang || "es";

const ascii = `
     ▄▄▄██▀▀▀██▓███   ▄████▄  
       ▒██  ▓██░  ██▒▒██▀ ▀█  
       ░██  ▓██░ ██▓▒▒▓█    ▄ 
    ▓██▄██▓ ▒██▄█▓▒ ▒▒▓▓▄ ▄██▒
     ▓███▒  ▒██▒ ░  ░▒ ▓███▀ ░
     ▒▓▒▒░  ▒▓▒░ ░  ░░ ░▒ ▒  ░
     ▒ ░▒░  ░▒ ░       ░  ▒   
     ░ ░ ░  ░░       ░        
     ░   ░           ░ ░      
                     ░        
`;

const styleHeader = "color: #ffffff; font-family: 'Geist Mono', ui-monospace, monospace; font-size: 12px;";
const styleAccent = "color: #ededed; font-weight: 600; font-family: 'Geist Mono', ui-monospace, monospace;";
const styleMuted = "color: #707070; font-family: 'Geist Mono', ui-monospace, monospace; font-size: 11px;";

if (lang === "en") {
  console.log("%c" + ascii, styleHeader);
  console.log("%cjpc.dev — Clean code for real ideas.", styleAccent);
  console.log("%c// You opened the console. You're one of us.", styleMuted);
  console.log("%c// Need a site that actually works?", styleMuted);
  console.log("%c→ joaquin.perez.coria@gmail.com", styleAccent);
  console.log("%c→ instagram.com/jpc.dev", styleAccent);
} else {
  console.log("%c" + ascii, styleHeader);
  console.log("%cjpc.dev — Código claro para ideas concretas.", styleAccent);
  console.log("%c// Abriste la consola. Sos de los míos.", styleMuted);
  console.log("%c// ¿Necesitás una web que funcione de verdad?", styleMuted);
  console.log("%c→ joaquin.perez.coria@gmail.com", styleAccent);
  console.log("%c→ instagram.com/jpc.dev", styleAccent);
}
