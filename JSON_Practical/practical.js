
const student = {
    "name": "Priya",
    "age": 22,
    "city": "Bangalore"
};

console.log("Name:", student.name);
console.log("City:", student.city);

let studentData = '{"name":"Ravi","age":24}';

let studentObject = JSON.parse(studentData);

console.log("Student Name:", studentObject.name);

let person = {
    name: "Anu",
    age: 23,
    city: "Kochi"
};

let jsonData = JSON.stringify(person);

console.log(jsonData);

fetch("https://jsonplaceholder.typicode.com/users/3")

    .then(response => response.json())

    .then(user => {
        console.log("Phone Number:", user.phone);
    })

    .catch(error => {
        console.log("Error:", error);
    });

fetch("https://jsonplaceholder.typicode.com/users")

    .then(response => response.json())

    .then(users => {
        users.forEach(user => {
            console.log(user.name);
        });
    })

    .catch(error => {
        console.log("Error:", error);
    });

fetch("https://jsonplaceholder.typicode.com/users/4")

    .then(response => response.json())

    .then(user => {
        console.log("Company Name:", user.company.name);
        console.log("Website:", user.website);
    })

    .catch(error => {
        console.log("Error:", error);
    });

fetch("https://jsonplaceholder.typicode.com/users/1")

    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to retrieve user details");
        }
        return response.json();
    })

    .then(user => {
        console.log("Name:", user.name);
        console.log("Email:", user.email);
    })

    .catch(error => {
        console.log("Error:", error.message);
    });

