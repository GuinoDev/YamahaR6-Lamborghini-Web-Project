
// Onload
window.onload = function() {
  // Añadir la clase 'show-text' para activar la transición
  document.querySelector('.main-page-img-container > div').style.opacity = '1';
};
/*
Slider mes senzill
let slider_selector = document.querySelector('.slider');
const n = 3;
let index = 0;
setInterval(function() {
  index += 1;
  if (index < n) {
    slider_selector.style.transform = "translateX(" + -index*(100/3) + "%)";
  } else {
    index = 0;
    slider_selector.style.transform = "translateX(" + -index*(100/3) + "%)";
  }
},3000); */


const slide_right_button = document.querySelector('.slide-right-button');
const slide_left_button = document.querySelector('.slide-left-button');
let index = 0;
let leftBox = 0, middleBox = 1, rightBox = 2; // 0 1 2 respectivament  // middleBox % 3
let isTransitioning = false;
slide_right_button.addEventListener('click', () => {
  if(isTransitioning) return;
  isTransitioning = true;
  setTimeout (() => {
    isTransitioning = false;
  }, 700);
  if (--leftBox < 0) leftBox = 2;
  if (--middleBox < 0) middleBox = 2;
  if (--rightBox < 0) rightBox = 2;
  //console.log("Left: " + leftBox + " Center: " + middleBox + " Right: " + rightBox);
  document.querySelectorAll('.slider-inner > div').forEach (box => {
    if (box === document.querySelector('.box' + leftBox)) {
      box.style.opacity = '1';
      const speed = box.style.transition;
      box.style.transform = "translateX(" + ((2-leftBox)*100 + 150) + "%)";
      setTimeout(() => {
        box.style.opacity = "0";
      }, 400);

      setTimeout(() => {
        box.style.transition = "transform 1ms ease-in-out";
      }, 400);

      setTimeout(() => {
        box.style.transform = "translateX(" + (leftBox*-100 - 150) + "%)";
      }, 400);
      
      setTimeout(() => {
        box.style.transition = "transform 0.4s ease-in-out";
      }, 500);

      setTimeout (() => {
        box.style.opacity = "1";
      }, 500);

      setTimeout (() => {
        box.style.transform = "translateX(" + (leftBox*-100) + "%)";
      },500);
      
      setTimeout (() => {
        box.style.transition = speed;
      },600);
      

    } else if (box === document.querySelector('.box' + rightBox)) {
      box.style.transform = "translateX(" + ((2-rightBox)*100) + "%)";
    } else {
      // Middle box
      box.style.transform = "translateX(" + (1-middleBox)*100 + "%)";
    }
  });
  // Middle box
  let midSelector = document.querySelector('.box' + middleBox);
  let midInSelector = document.querySelector('.box' + middleBox + ' > div');
  midSelector.classList.replace("lateral-box", "middle-box");
  midInSelector.classList.toggle("middle-inner-box");
  // Right box
  console.log(rightBox);
  let rightSelector = document.querySelector('.box' + rightBox);
  let rightInSelector = document.querySelector('.box' + rightBox + ' > div');
  console.log(rightSelector);
  console.log(rightInSelector);
  rightSelector.classList.replace("middle-box", "lateral-box");
  rightInSelector.classList.toggle("middle-inner-box");
});

slide_left_button.addEventListener('click', () => {
  if(isTransitioning) return;
  isTransitioning = true;
  setTimeout (() => {
    isTransitioning = false;
  }, 700);
  leftBox = (leftBox + 1) % 3;
  middleBox = (middleBox + 1) % 3;
  rightBox = (rightBox + 1) % 3;
  //console.log("Left: " + leftBox + " Center: " + middleBox + " Right: " + rightBox);
  document.querySelectorAll('.slider-inner > div').forEach (box => {
    if (box === document.querySelector('.box' + leftBox)) {
      box.style.transform = "translateX(" + leftBox*-100 + "%)";
    } else if (box === document.querySelector('.box' + rightBox)) {
      box.style.opacity = '1';
      const speed = box.style.transition;
      box.style.transform = "translateX(" + (rightBox*-100 - 150) + "%)";
      setTimeout(() => {
        box.style.opacity = "0";
      }, 400);

      setTimeout(() => {
        box.style.transition = "transform 1ms ease-in-out";
      }, 400);

      setTimeout(() => {
        box.style.transform = "translateX(" + ((2-rightBox)*100 + 150) + "%)";
      }, 400);
      
      setTimeout(() => {
        box.style.transition = "transform 0.4s ease-in-out";
      }, 500);

      setTimeout (() => {
        box.style.opacity = "1";
      }, 500);

      setTimeout (() => {
        box.style.transform = "translateX(" + ((2-rightBox)*100) + "%)";
      },500);
      
      setTimeout (() => {
        box.style.transition = speed;
      },600);
    } else {
      // Middle box
      box.style.transform = "translateX(" + (1-middleBox)*100 + "%)";
    }
  });
  // Middle box
  let midSelector = document.querySelector('.box' + middleBox);
  let midInSelector = document.querySelector('.box' + middleBox + ' > div');
  midSelector.classList.replace("lateral-box", "middle-box");
  midInSelector.classList.toggle("middle-inner-box");
  // Left box
  let leftSelector = document.querySelector('.box' + leftBox);
  let leftInSelector = document.querySelector('.box' + leftBox + ' > div');
  leftSelector.classList.replace("middle-box", "lateral-box");
  leftInSelector.classList.toggle("middle-inner-box");
});

/* Menu*/

const menu_open = document.querySelector('.ulist-elem1');
const menu_close = document.querySelector('.close-menu-hidden');
console.log(menu_close);
let trans = false;
let isMenuOpened = 0;

menu_open.addEventListener("click", () => {
  isMenuOpened--;
  if (isMenuOpened == -1) {
    console.log("open");
    document.querySelector('.hover-content').classList.replace('hover-content-before', 'hover-content-after');
    menu_close.classList.replace('close-menu-hidden', 'close-menu');
    document.querySelectorAll('.hover-box').forEach(box => {
      box.classList.remove('hide-all');
    });
  }
});


menu_close.addEventListener("click", () => {
  console.log("close");
  isMenuOpened = 1;
  let close_elem =  document.querySelector('.hover-content');
  console.log(close_elem);
  close_elem.classList.replace('hover-content-after', 'hover-content-before');
  console.log(document.querySelector('.hover-content').classList);
  document.querySelectorAll('.hover-box').forEach(box => {
    box.classList.add('hide-all');
  });
});

/*Fi menu */

// -----------------------------------------------------------
const goto_abbr_section = document.querySelector('.main-page-img-container button');
const abbr_section = document.querySelector('.abbr-container');
goto_abbr_section.addEventListener('click', () => {
  window.scrollTo({
    top: abbr_section.offsetTop,
    behavior: 'smooth'
  });
});

// Slider 


