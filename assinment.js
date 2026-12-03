let name1= 'Rahul';
let m1=80;
let m2=85;
let m3=90;
let total=m1+m2+m3;
let percentage= total/3;
console.log('Student name:'+''+name1);
console.log('Total mark:'+''+total);
console.log('Percentage:'+''+percentage);
if (percentage >= 75) {
    console.log("Grade: A");
}
else if (percentage >= 60) {
    console.log("Grade: B");
}
else if (percentage >= 40) {
    console.log("Grade: C");
}
else {
    console.log("Fail");
}
if (percentage > 80 && m1 > 60 && m2 > 60 && m3 > 60) {
    console.log("Eligible for scholarship");
}
else {
    console.log("Not eligible for scholarship");
}
let sum = 0;

for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i);
        sum = sum + i;
    }
}

console.log("Sum of even numbers: "+''+ sum);