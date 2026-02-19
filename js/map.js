const waypoints = [
  {
    title: "Цолотлинский каньон",
    img: "images/places/avarPlace.jpg",
    pos: [42.550377, 46.720285]
  },
  {
    title: "Ущелье Каменная Чаша",
    img: "images/places/avarPlace1.jpg",
    pos: [42.604671, 46.584928]
  },
  {
    title: "озеро Мончох",
    img: "images/places/avarPlace2.jpg",
    pos: [42.628538, 46.623516]
  },
  {
    title: "Аранинская крепость",
    img: "images/places/avarPlace3.jpg",
    pos: [42.556588, 46.722235]
  },
  {
    title: "Матласские водопады",
    img: "images/places/avarPlace4.jpg",
    pos: [42.603884, 46.569380]
  },
  {
    title: "Хунзах (бывшая столица Аварского ханства)",
    img: "images/places/avarPlace6.jpeg",
    pos: [42.547570, 46.698166]
  },
  {
    title: "аул-призрак Гамсутль",
    img: "images/places/avarPlace5.jpg",
    pos: [42.303734, 46.996500]
  },
  {
    title: "Салтинский водопад",
    img: "images/avarD2.jpg",
    pos: [42.389844, 47.066456]
  },
  {
    title: "Боевая башня Бакдаб-Росо",
    img: "images/arch/avarArch2.jpg",
    pos: [42.603884, 46.569380]
  },
  {
    title: "природный парк \"Верхний Гуниб\"",
    img: "images/places/avarPlace7.jpg",
    pos: [42.402758, 46.906445]
  }
]

let map = L.map('map').setView([42.547570, 46.698166], 12);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

waypoints.forEach(point => {
  const desc = `
  <div class="popup-holder">
  <h3 class="popup-desc">${point.title}</h3>
  <img src="${point.img}" class="popup-img">
  </div>
  `;
  L.marker(point.pos).bindPopup(desc).addTo(map);
})