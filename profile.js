// profile.js - my profile card
const firstName = "ნინო";
let age = 19;
let sessionsDone = 1;
let activeStatus = true;
// add your variables here
console.log(`გამარჯობა , ჩემი სახელია ${firstName}.`);


//უცვლელი ინფორმაცია 
const city="თბილისი";
//სტუდენტის სტატუსი
let isStudent= true;

//ლექციების რაოდენობა იზრდება +1-ით,რადგან let გვაქვს შეგვიძლია ცვლილება.
sessionsDone=sessionsDone+1;


//ინფორმაციის გამოტანა

console.log(`ჩემი ასაკია ${age} წელი.`);
console.log(`მე მაქვს ${sessionsDone}.`);
console.log(`ვცხოვრობ ქალაქ ${city}.`);
console.log(`სტუდენტის სტატუსი ${isStudent}`);
console.log(`გავლილი ლექციების რაოდენობა ${sessionsDone}.`);


// მონაცემთა ტიპების შემოწმება 
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent)
console.log(typeof activeStatus);
console.log(typeof city);
