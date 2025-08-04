let pt = Array.from(document.getElementsByClassName("pt"));
let en = Array.from(document.getElementsByClassName("en"));
let it = Array.from(document.getElementsByClassName("it"));
let ko = Array.from(document.getElementsByClassName("ko"));
let sections = Array.from(document.getElementsByTagName("section"));
let lang = pt;


function trocarlingua(lan) {
    lang.forEach(element => {
        element.style.display = "none";
    });
    switch(lan){
        case "pt": lang = pt; break;
        case "en": lang = en; break;
        case "it": lang = it; break;
        case "ko": lang = ko; break;
    }
    lang.forEach(element => {
        element.style.display = "inline";
    });
    sections.forEach(element => {
        if (element.className.slice(-2) === " ") {
            element.className = element.className.slice(0, -2);
            element.className += " " + lan;
        }
    });
}