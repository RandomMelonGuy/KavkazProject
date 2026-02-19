const callback = (entries, observer) => {
    entries.forEach(element => {
        if (element.isIntersecting){
            console.log("Hey?");
            element.target.classList.add("show");
            observer.unobserve(element.target);
        }
    });
}

const options = {
    intersectionRatio: 1
}

const showElements = Array.from(document.getElementsByClassName("popup"));
/*
const leftElements = Array.from(document.getElementsByClassName("aleft"));
const rightElements = Array.from(document.getElementsByClassName("aright"));
*/
const observer = new IntersectionObserver(callback, options);
showElements.forEach(el => observer.observe(el));

const swiper = new Swiper('.swiper', {
  speed: 400,
  spaceBetween: 100,
  loop: true,
  autoplay: true,
  delay: 3
});