function getMonthName(number){
    if(number < 1 || number > 12) {return "Invalid Month";
} else{
const months = [
    "January","February","March","April","May","June", "July","August","September","October","November","December"
];
 return months[ number -1];

}

}

module.exports = getMonthName;

