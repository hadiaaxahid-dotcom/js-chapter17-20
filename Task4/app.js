var num=prompt("Enter a number for table:","5")||5;
var len=prompt("Enter length of table:","10")||10;
for(var i=1;i<=len;i++){
    var result=num*i;
    document.write(num+" x "+i+" = "+result+"<br>");
}