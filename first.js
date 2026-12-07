




function cinmeaApp(jefreyAge, movieName) {
    if (jefreyAge > 21) {
        console.log("You can watch rated 21")
    } else if (jefreyAge >= 18 && jefreyAge < 21) {
        console.log("Go and watch crated 18 rated 21 is not for you")
    } else if (jefreyAge >= 12 && jefreyAge < 18) {
        console.log("You can go and watch a teen movie")
    } else {
        console.log("Go and watch mickey mouse")
    }


    switch (movieName) {
    case "spiderman":
        console.log("The movie spiderman is worth 50K")
        break;
    case "jagunjagun":
        console.log("The movie is 20K")
        break;
    case "jumanji":
        console.log("The movie is 90K")
        break;

    default:
        break;
}

}




cinmeaApp(25, "jumanji")



// Improve this app with this logic: When a user who is 19 wants to watch a film that is rated 21 console.log("You cannot wacth ${movieName} because it is rated 21")
// Add 8 more parameters just like a real cinema application
//Add 5 more movies to increase complexities