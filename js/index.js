// ^ Write your JavaScript code here


let sections=document.querySelectorAll("section")
let navLinks=document.querySelectorAll(".nav-links a")
let navbarHeight=90
let themeButton=document.getElementById("theme-toggle-button")

window.addEventListener("scroll",function(){
addActiveClass()
})
addActiveClass()

function addActiveClass(){
    let currentSection;

    for(let i=0;i<sections.length;i++){
        
        if( scrollY>=sections[i].offsetTop-navbarHeight){
currentSection=sections[i].getAttribute('id')
        }
    }
    for(let j=0;j<navLinks.length;j++){
        if(navLinks[j].getAttribute("href")==`#${currentSection}`){
            navLinks[j].classList.add("active")
        }
        else{
             navLinks[j].classList.remove("active")
        }
    }    
}
if(localStorage.getItem("theme")){
if(localStorage.getItem("theme")=="dark"){
    document.documentElement.classList.add("dark")
}
else{
    
    document.documentElement.classList.remove("dark")
}
}

themeButton.addEventListener("click",function(){
    //documentElement or <html> tag to select root element
    document.documentElement.classList.toggle("dark")
    if(document.documentElement.classList.contains("dark")){
        localStorage.setItem("theme","dark")
    }
    else{
        localStorage.setItem("theme","light")
    }

})
let settingsBtn=document.getElementById("settings-toggle")
settingsBtn.addEventListener("click",function(){
    document.getElementById("settings-sidebar").classList.toggle("translate-x-full")
    settingsBtn.classList.toggle("rightShift")
})

const fontBtn=document.querySelectorAll(".font-option")

fontBtn.forEach(function(btn){
btn.addEventListener("click",function(){
    let font=btn.dataset.font;
    document.body.classList.remove("font-cairo","font-tajawal","font-alexandria")
    document.body.classList.add(`font-${font}`)
    localStorage.setItem("savedFont",font)
    fontBtn.forEach(function(b){
        b.classList.remove("active")
    })
    btn.classList.add("active")
})

})

let savedFont=localStorage.getItem("savedFont")
if(savedFont){
    document.body.classList.remove("font-cairo","font-tajawal","font-alexandria")
document.body.classList.add(`font-${savedFont}`)
  fontBtn.forEach(function(b){
        b.classList.remove("active")
        if(b.dataset.font==savedFont){
            b.classList.add("active")
        }
    })
   
}

document.getElementById("scroll-to-top").addEventListener("click",function(){
    window.scroll({
        top:0,
        behavior:"smooth"
    })
})

window.addEventListener("scroll",function(){
showBtnUp()    
})

showBtnUp()

function showBtnUp(){
    if(window.scrollY>200){
document.getElementById("scroll-to-top").style.display="block"
    }
    else{
      document.getElementById("scroll-to-top").style.display="none"  
    }
}