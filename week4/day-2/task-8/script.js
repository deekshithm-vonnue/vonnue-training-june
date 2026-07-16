// const getCount = (target) => {
//   return parseFloat(target.dataset.countTo);
// };

// const UpdateText = (target, text) => {
//   target.textContent = text;
// };

// const animate = (counter, countTarget, current, animationType, factor) => {
//   start = parseFloat(current);
//   const step = () => {
//     switch (animationType) {
//       case "linear":
//         start += factor;
//         break;
//       case "ease-out":
//         factor += 0.5;
//         start += 1 / factor;
//         break;
//       case "ease-in":
//         console.log("hello");
//         factor += 1;
//         start += Math.pow(2, factor);
//         break;
//     }
//     if (start >= countTarget) {
//       counter.textContent = countTarget;
//       observer.unobserve(counter);
//       return;
//     }
//     counter.textContent = start;
//     requestAnimationFrame(step);
//   };

//   requestAnimationFrame(step);
// };

// const counters = document.querySelectorAll(".counter");
// console.log(counters);
// let options = {
//   root: null,
//   rootMargin: "0px",
//   threshold: 0.2,
// };

// let counting = (entries, observer) => {
//   entries.forEach((entry) => {
//     if (entry.isIntersecting) {
//       console.log(entry);
//       const count = getCount(entry.target);
//       let start = entry.target.textContent;
//       console.log(start);
//       animate(entry.target, count, start, "linear", 2);
//     }
//   });
// };

// let observer = new IntersectionObserver(counting, options);

// counters.forEach((counter) => observer.observe(counter));


function progress(target,factor){
  let currentWidth =0;
    const step=()=>{
         currentWidth +=factor
        //target.offsetWidth+=factor+"px";
        target.style.transform = `scaleX(${currentWidth /100})`;
        // if(target.style.width==='100%'){
        //     return;
        // }
        if(currentWidth>=100){
            return;
        }
        requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
}

progress(document.getElementById("progress-bar"),1)