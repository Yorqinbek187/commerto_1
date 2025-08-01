
 let count = 0;

 let target = 1560;

 let speed = 1;

 const counter1 = document.getElementById("counter1");




 const intervall = setInterval(()=>{
    if (count < target){
        count++;
        counter1.innerText = count;
    }
    else{
      clearInterval(intervall);
    }
 },speed);


  let count1 = 0;

 let target1 = 100;

 let speed1 = 100;

 const counter2 = document.getElementById("counter");




 const intervall1 = setInterval(()=>{
    if (count1 < target1){
        count1++;
        counter2.innerText = count;
    }
    else{
      clearInterval(intervall1);
    }
 },speed);





  let count3 = 0;

 let target3 = 950;

 let speed3 = 1;

 const counter3 = document.getElementById("counter3");




 const intervall3 = setInterval(()=>{
    if (count3 < target3){
        count3++;
        counter3.innerText = count;
    }
    else{
      clearInterval(intervall3);
    }
 },speed);


  let count4 = 0;

 let target4 = 10;

 let speed4 = 100;

 const counter4 = document.getElementById("counter4");




 const intervall4 = setInterval(()=>{
    if (count4 < target4){
        count4++;
        counter4.innerText = count;
    }
    else{
      clearInterval(intervall4);
    }
 },speed);