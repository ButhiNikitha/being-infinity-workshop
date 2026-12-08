//alert("Hello from JS");
const user=[{
    "name": "Jane Doe",
    "gender": "Female",
    "image": "jane.png"
},{
    "name": "John",
    "gender": "Male",
    "image": "john.png"
}
]
var currId=0;
function toggleUser(){
    if(currId==0) currId=1;
    else currId=0;
    const userImage = document.getElementById("user-Image");
    userImage.src=user[currId].image;


    const userName = document.getElementById("user-Name");
    userName.innerHTML=user[currId].name;

    const userGender = document.getElementById("user-gender");
    userGender.innerHTML=user[currId].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        const userImage = document.getElementById("user-Image");
    userImage.src=data.results[0].picture.medium;

    const userName = document.getElementById("user-Name");
    userName.innerHTML=data.results[0].name.first + " " + data.results[0].name.last;

    const userGender = document.getElementById("user-gender");
    userGender.innerHTML=data.results[0].gender;

    })
}
