let arr=JSON.parse(localStorage.getItem('localStorage')) || [];
display();

function add(){
    const name=document.querySelector('.input');
    const date=document.querySelector('.dt');
    if(name.value!='' && date.value!=''){
        arr.push({name: name.value, dt: date.value});
        name.value='';
        date.value='';
        display();
    }
}
function display(){
    let list='';
    let i=0;
    while(i<arr.length){
        list+=`<div class='par'>${i+1}. ${arr[i].name}</div><div class='date'>${arr[i].dt}</div><div class='cross' onclick="arr.splice(${i},1); display();"></div>`;
        i++;
    }
    document.querySelector('.items').innerHTML=list;
    localStorage.setItem("localStorage", JSON.stringify(arr));
}

const addSubHeading = document.querySelector(".add");
addSubHeading.addEventListener("click", function (){
    add();
    document.querySelector(".subHeading").innerHTML = 
        `<div class="subHeadingName">Tasks</div>
        <div class="subHeadingDate">Date</div>
        <button class="sortButton"><i class="fa-solid fa-sort fa-lg"></i></button>`;
})

document.querySelector(".clr").addEventListener("click", (event) =>{
    arr=[];
    document.querySelector('.items').innerHTML= "";
    addSubHeading = document.querySelector(".subHeading").innerHTML = "";
})

document.body.addEventListener("click", (event) =>{
    if(event.target.closest(".sortButton")){
        arr.sort((a, b) => new Date(a.dt) - new Date(b.dt));
        event.target.classList.toggle("sortButtonGreen");
        display();
    }
    else if(event.target.classList.contains("cross")) {
        const index = event.target.dataset.index;
        arr.splice(index, 1);
        display();
    }
});
display();