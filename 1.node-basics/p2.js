// array
let user = ["sam", "john", "raj"];

let i = 0;

while (i < user.length) {
    console.log(`user = ${i}`, user[i]);
    i++;
}

// object
let course = {
    id: 1,
    title: "node js",
    duration: "1.5 months"
}

console.log(`objects=`, course);

console.log(`title=`, course.title);
console.log(`duration=`, course["duration"]);
