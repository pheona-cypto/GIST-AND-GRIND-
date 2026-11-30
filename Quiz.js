function getMonthName(monthNumber){
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    if (monthNumber >= 1 && monthNumber <= 12) {
        return months[monthNumber - 1];
    } else {
        return "Invalid Month";
    }
}
console.log(getMonthName(1)); // January
console.log(getMonthName(5)); // May
console.log(getMonthName(12)); // December
console.log(getMonthName(13)); // Invalid Month 
 module.exports = getMonthName;