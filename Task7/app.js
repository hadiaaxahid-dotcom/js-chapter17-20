var a=["cake","apple pie","cookie","chips","patties"];
var ab=prompt("type a bakery item to check if it is acvailable or not:");
for(var i=0;i<=ab.length;i++){
    if(ab===a[i]){
        alert(ab+" is available at index "+i+" in our bakery");
        break;
    }
    else{
        alert("we are sorry "+ab+" is not available in our bakery");
    }
}