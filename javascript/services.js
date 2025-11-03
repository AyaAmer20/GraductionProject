let a= document.getElementsByClassName('btn');
let pragraph = document.getElementsByClassName('parph');
for(let i=0; i<a.length; i++){
    a[i].onclick= function(){
        if(a[i].textContent=="See More"){
            pragraph[i].style= "height:100px;";
            a[i].textContent="See Less";
        }
        else {
            pragraph[i].style= "height:0;";
            a[i].textContent="See More";
        }
    }
};

