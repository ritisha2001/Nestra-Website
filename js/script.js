
// topbar part 
const texts = [
  "100% verified properties, no hidden cost",
  "Exclusive launch discount available",
  "RERA approved projects only",
  "Direct from builders – no brokerage"
];


setInterval(() => {
  i = (i + 1) % texts.length;
  document.getElementById("changingText").textContent = texts[i];
}, 2000)

// navbar part 
const navbartoggler = document.querySelector(".navbar-toggler");
const navlinks = document.getElementById("nav-link");

let nav = false;

function myfunction(){
if(nav == false){
navlinks.style.display = "block";
nav = true;
}
else{
    navlinks.style.display = "none";
    nav = false;
}
console.log(nav)
}
navbartoggler.addEventListener("click", myfunction);

//  banner heading part 

  const words = ["ideal", "smart", "modern"];
  let i = 0;

  setInterval(() => {
    i = (i + 1) % words.length;
    document.getElementById("word").textContent = words[i];
  }, 2000);

// swiper part 

document.addEventListener("DOMContentLoaded", () => {
  const swiper = new Swiper(".swiper", {
    loop: true,
    spaceBetween: 20,

    slidesPerView: 1,

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

     scrollbar: {
       el: ".swiper-scrollbar",
       draggable: true,
     },

    breakpoints: {
      576: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      992: {
        slidesPerView: 4,
      },
    },
  });
});
  
// line part 
document.addEventListener("DOMContentLoaded", function () {
  const btn = document.querySelector(".view-btn");
  const line = document.querySelector(".line");

  btn.addEventListener("click", function (e) {
    e.preventDefault();
    line.style.display = "block";
  });
});

// text rotating part 
const arrow = document.getElementById("toggleRotate");
  const rotatingGroup = document.getElementById("rotatingGroup");

  arrow.addEventListener("click", () => {
    rotatingGroup.classList.toggle("rotate");
  });
  

  // swiper part 
const swiper = new Swiper(".swiper", {
    slidesPerView: 3,
    spaceBetween: 30,
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
      scrollbar: {
       el: ".swiper-scrollbar",
      draggable: true,
   },

    breakpoints: {
      576: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      992: {
        slidesPerView: 4,
      },
    },
  });

 new Swiper(".propertySwiper", {
    slidesPerView: 3,
    spaceBetween: 20,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        576: { slidesPerView: 1 },
     758: { slidesPerView: 2 },
    993: { slidesPerView: 3 },
    
    }
  });



// fancy box 
// Fancybox.bind("[data-fancybox]", {
//   loop: true,
//   animationEffect: "fade",
//   transitionEffect: "slide",
// });
  
 
//  const slider = document.getElementById("slider");
//   let move = 0;

//   document.getElementById("next").onclick = () => {
//     move += 320;
//     slider.style.transform = `translateX(-${move}px)`;
//   };

//   document.getElementById("prev").onclick = () => {
//     if (move > 0) {
//       move -= 320;
//       slider.style.transform = `translateX(-${move}px)`;
//     }
//   };




