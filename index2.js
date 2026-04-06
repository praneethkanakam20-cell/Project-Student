function checksum(){
    let n1=document.getElementById("num1").value;
    let n2=document.getElementById("num2").value;
    let n3=document.getElementById("num3").value;
    let n4=document.getElementById("num4").value;
    let n5=document.getElementById("num5").value;
    if (n1 ==="" || n2 ==="" || n3 ==="" || n4 ==="" || n5 ===""){
        alert("Please enter the details");
        return;
    }
    let sum = Number(n1)+Number(n2)+Number(n3)+Number(n4)+Number(n5);
    if (sum>=86){
        window.location.href="index3.html";
    }
    else{
        window.location.href="index4.html";
    }
}