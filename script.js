
let student = prompt("Enter the Name:")
let rollNo = +prompt("Enter RollNo:");

function Global() {
    console.log("Global Student Name:", student);
    console.log("Global Roll No:", rollNo);
}

function Local() {
    let student = "Ahmed";
    let rollNo = 202;

    console.log("Local Student Name:", student);
    console.log("Local Roll No:", rollNo);
}


Global();  
Local();   
