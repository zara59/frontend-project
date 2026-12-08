customerAge = 25;


function cinemaApp(customerName,customersAge,location,movieName,viewingTime,genreType){
    if(customersAge >= 21 == movieName("Jagun jagun")){
        console.log("you are old enough to watch Jagunjagun")
    } 
    else if(customersAge >= 18 &&  customersAge < 21 == movieName("Jumanji")){
        console.log("you are not old enough for jagunjagun try Jumanji")
    }
    else if(customersAge>14 && customersAge<18 == movieName("superman")){
        console.log("you are not old enough for Jumanji try Superman")
    }
    else if(customersAge > 12 && customersAge <= 14 == movieName("Spiderman into the spiderverse")){
        console.log("You are not old enough for superman try into the spiderverse")
    }
    else {
        console.log("you are too young for spidermaninto the spiderverse try cartoon")
    }
}