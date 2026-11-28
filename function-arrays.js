// TASK 1:CREATING ARRAYS
let student=["Job","jackson"]
let students=["Alicia","Fredrick","Faith","Elizar","Emmanuel"]
let studentProfile=["Faith",17,true,["HTML","CSS","JS"]]
console.log("Task 1;-",students);
console.log("Task 1;-",studentProfile);
console.log("Task 1;-","total number of students",students.length)

// TASK 2: NAMED FUNCTIONS-PARAMETERS VS.ARGUMENT

function greetStudent(personName)
{
    console.log("Task 2;-","Hello",personName,"welcome to the session");
}
greetStudent("Job")

// 2B;CALL IT TWICE

function greetStudents(personName){
    console.log("Task 2;-","Hello",personName,)
}
greetStudents(students[0])

// TASK 3: DEFAULT PARAMETERS & RETURN VALUES

function calculateTotal(price,quantity=1){
    return price*quantity
    
}

{
console.log( "Task;-3","total1",(calculateTotal(500,3)))}
console.log("Task;-3","total 2",(calculateTotal(500)))

// TASK 4 ARROW FUNCTIONS

let checkpass=(marks) =>{
  if(marks>=50){
    return "pass"}
    else{return "fail"}
}
console.log("Task 4;-",checkpass(72))
console.log("Task 4;-",checkpass(35))

// TASK 5 REST PARAMETERS(...)


function sumAll(first,...numbers){
    console.log("Task 5","first Number",first,"Rest",numbers)
    return numbers.reduce((first,num)=> first +num,0)
}

console.log("Task 5",sumAll(10,20,30,40));


// TASK 6 ITERATING OVER AN ARRAY WITH A FUNCTION

function greetStudents(personName){
    console.log("Task 6","Hello",personName)
}
for(nm in students){
      greet(students[nm])
}


// TASK 7 CALLBACK FUNCTION

 const evaluateMarks=(marks,callback)=>{
    if((marks)||marks>100||typeof marks !=="number"){
        console.log("Task 7;-","Please enter your marks between 0-100")
    } else{
       let status= callback(marks)
        console.log("Task 7;-",status)
    }
}

//TASK 8 SELF-INVOKING FUNCTION
(()=>{
    console.log("Task 8;-","Functions & Arrays practice ready!")
})();

// BONUS: COMBINING ARRAYS & FUNCTIONS

 let scores=[["Alicia",85],["Manu",45],["John",62]];
 function printReport(scorelist) {
    let checkpass=(marks) =>{
  if(marks>=50){
    return "pass"}
    else{return "fail"}
}
console.log("Bonus;-","<name>",checkpass(scorelist))
 }