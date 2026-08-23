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


let closeBtn=document.getElementById("close-settings")
closeBtn.addEventListener("click",function(){
 //   closeBtn.classList.toggle("rightShift")
    settingsBtn.classList.toggle("rightShift")
     document.getElementById("settings-sidebar").classList.toggle("translate-x-full")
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

const colorBtns=document.querySelectorAll("#theme-colors-grid button")
colorBtns.forEach(function(btn){
    btn.addEventListener("click",function(){
        let primary=btn.dataset.primary
        let secondary=btn.dataset.secondary
        let accent=btn.dataset.accent
        console.log(accent,secondary,primary)
        document.documentElement.style.setProperty('--color-primary',primary)
        document.documentElement.style.setProperty('--color-secondary',secondary)
        document.documentElement.style.setProperty('--color-accent',accent)
        localStorage.setItem("primary",primary)
        localStorage.setItem("secondary",secondary)
        localStorage.setItem("accent",accent)
    colorBtns.forEach(function(b){
        b.classList.remove("active-color")
    })
    btn.classList.add("active-color")
    })
  
    
const primarySaved=localStorage.getItem("primary")
const secondarySaved=localStorage.getItem("secondary")
const accentSaved=localStorage.getItem("accent")

if(accentSaved&&secondarySaved&&primarySaved){
    document.documentElement.style.setProperty("--color-primary",primarySaved)
     document.documentElement.style.setProperty("--color-secondary",secondarySaved)
      document.documentElement.style.setProperty("--color-accent",accentSaved)
      colorBtns.forEach(function(b){
        if(b.dataset.primary==primarySaved)
        {
            b.classList.add("active-color")
        }
        else{
             b.classList.add("active-color")
        }
      })
}



})
let fontTajwal=document.getElementById("font-tajwal")

let resetBtn=document.getElementById("reset-settings")
resetBtn.addEventListener("click",function(){
    document.body.classList.remove("font-cairo","font-tajawal","font-alexandria")
    document.body.classList.add("font-tajawal")
    console.log("as")
    fontBtn.forEach(function(b){
        b.classList.remove("active")
    })
    fontTajwal.classList.add("active")
   
    localStorage.removeItem("savedFont")
    localStorage.removeItem("theme")

    
    localStorage.removeItem("primary")
    localStorage.removeItem("secondary")
    localStorage.removeItem("accent")

   
    document.documentElement.style.removeProperty('--color-primary')
    document.documentElement.style.removeProperty('--color-secondary')
    document.documentElement.style.removeProperty('--color-accent')

   
    colorBtns.forEach(function(b){
        b.classList.remove("active-color")
    })
})