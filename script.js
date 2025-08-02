let myint
function mydata(){
    document.getElementById('demo').innerHTML+=' aman tyagi don'

}
function start(){
    myint=setInterval(mydata,2000)
}

function stop()
{
    clearInterval(myint)
}

let mytext
function mycount(){
    let mynum=Number(document.getElementById('demo1').innerHTML)
    mynum++
    document.getElementById('demo1').innerHTML=mynum
}
function startnow(){
    mytext=setInterval(mycount,1000)
}
function stopnow(){
    clearInterval(mytext)
}
function clr(){

}




