let makers = ["VW","BMW","Benz","Audi","Ford","Toyota"];
let currentCar = "";
let correctCount = 0;
let totalCount = 0;

let cars=[{
   name:"Beetle",
    type:"Classic",
    make:"VW",
    img:"VW SEDAN.jpeg"
    },
    {
        name:"Mustang",
        type:"Muscle",
        make:"Ford",
        img:"MUSTANG.jpeg"
    },
    {
        name:"Corolla",
        type:"Sedan",
        make:"Toyota",
        img:"CORROLLA.jpeg"
    },
    {
        name:"A4",
        type:"Sedan",
        make:"Audi",
        img:"AUDI.jpeg"
    },
    {
        name:"C-Class",
       type:"Luxury",
       make:"Benz",
        img:"C-CLASS.jpeg"
    },
    {
       name:"Supra",
        type:"Sports",
        make:"Toyota",
        img:"TOYOTA SPORTS.jpeg"
    },

    // 225044535
    {
         name:"Golf GTI",
        type:"Hatchback",
        make:"VW",
        img:"GTI.jpeg"
    },
    {
         name:"3 Series",
        type:"Sedan",
        make:"BMW",
        img:"BMW SEDAN.jpeg"
    }
];
function RandomCar() {

    let randomIndex = Math.floor(Math.random() * cars.length);
    currentCar = cars[randomIndex];

    document.getElementById("car-name").textContent = currentCar.name;
      document.getElementById("car-type").textContent = currentCar.type;

    let img = document.getElementById("car-img");
      img.src = currentCar.img;

    document.getElementById("guess-btn").classList.remove("disabled");
      img.classList.remove("hidden")
}

window.onload = function () {
let make_List = document.getElementById("make-list");
    makers.forEach(function(make, index) {
        let options = document.createElement("option");
        options.value = make; 
        options.textContent = make;
        make_List.appendChild(options);
    })
RandomCar();
    document.getElementById("guess-btn").classList.remove("disabled");
};

let button=document.getElementById("guess-btn");
button.onclick=function(){
        button.classList.add("disabled")

    let selectedCar = document.getElementById("make-list").value;
    if (selectedCar === currentCar.make) {
        document.getElementById("correct").textContent="" + correctCount;
         correctCount++;
    };
    document.getElementById("total").textContent="" + totalCount;
      totalCount++;

RandomCar();
}