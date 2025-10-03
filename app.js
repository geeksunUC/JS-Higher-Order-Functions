compagnies=[
    {name: "Company One", category: "Finance", start: 1981, end: 2003},
    {name: "Company Two", category: "Retail", start: 1992, end: 2008},
    {name: "Company Three", category: "Auto", start: 1999, end: 2007},
    {name: "Company Four", category: "Retail", start: 1989, end: 2010},
    {name: "Company Five", category: "Technology", start: 2009, end: 2014},
    {name: "Company Six", category: "Finance", start: 1987, end: 2010},
    {name: "Company Seven", category: "Auto", start: 1986, end: 1996},
    {name: "Company Eight", category: "Technology", start: 2011, end: 2016},
    {name: "Company Nine", category: "Retail", start: 1981, end: 1989}
];

const ages =[33, 12, 20, 16, 5, 54, 21, 44, 61, 13, 15, 45, 25, 64, 32];

// for(let i=0; i < compagnies.length; i++){
//     console.log(compagnies[i]);
// } 

// forEach simple and beautiful ;)
// compagnies.forEach(function(comapny) {
//     console.log(comapny);
// });

// filter

// let canDrink = [];
// for(let i=0;i< ages.length; i++){
//     if(ages[i]>=21){
//         canDrink.push(ages[i]);
//     }
// }

// const canDrink = ages.filter(function(age){
//     if(age>=21){
//         return true;
//     }
// });

const canDrink = ages.filter(age => age>=21); 

console.log(canDrink)

/// Filter Retail compagnies
// const retailCompanies = compagnies.filter(function(company){
//     if(company.category === 'Retail'){
//         return true;
//     }
// });

// let retailCpg = compagnies.filter( company =>  company.category === "Retail");
// console.log(retailCpg);

// Get 80's compagnies

// const eighteesCompanies = compagnies.filter( company => company.start >= 1980 && company.start<1990);
// console.log(eighteesCompanies)

// Get companies that lasted 10 years

// const lastedTenYears = compagnies.filter( company => company.end - company.start >= 10);
// console.log(lastedTenYears);

/// map 

// create array of company names
// const testMap = compagnies.map(company =>
//      `${company.name} [${company.start} - ${company.end}]`);
// console.log(testMap)

// const agesSquare = ages.map(age => Math.sqrt(age));
// const agesTimesTwo = ages.map(age => (age * 2));
// console.log(agesSquare);
// console.log(agesTimesTwo);

// const agesMap = ages.map(age => Math.sqrt(age)).map(age => (age * 2))
// console.log(agesMap);

// Sort

// const sortedCompanies = compagnies.sort(function(c1, c2){
//     if(c1.start > c2.start){
//         return 1;
//     }else{
//         return -1;
//     }
// });

// const sortedCompanies = compagnies.sort((c1, c2) => (c1.start > c2.start) ? 1 : -1);
// console.log(sortedCompanies);

/// sort ages
// const sortedAges = ages.sort( (a, b) => b-a)
// console.log(sortedAges);


// / reduce //////
// let ageSum = 0;
// for (let i=0; i < ages.length; i++){
//     ageSum += ages[i];
// }


// const ageSum = ages.reduce(function (total , age){
//     return total+age;
// }, 0);

const ageSum = ages.reduce( (total, age) => age+total , 0)
console.log(ageSum);

/// Get total years for all companies //////

const totalYears = compagnies.reduce((total , company) => total +(company.end - company.start), 0);
console.log(totalYears);

///// Combine methods /////////

const combined = ages
    .map(age => (age * 2))
    .sort((a, b) => a-b)
    .filter( age => age >= 40)
    .reduce((a, b)=> a+b , 0);

console.log(combined);