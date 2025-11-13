const moment = require("moment");
console.log("Current date:", moment().format("MMMM Do YYYY"));
const birthDate = moment("1976-11-26");
console.log("Years since 1976-11-26:", moment().diff(birthDate, "years"));