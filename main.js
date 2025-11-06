/* New Concepts and Important Info:
-The $(document).ready() is to tell JavaScript, WAIT until the HTML document is fully loaded, then run this function
-The $.getJSON is a JQuery method which will essentially load all the San Diego Top Spots from data.json, then, I will able get each spot
-Each spot is basically just an object inside of an array so i can do a for of loop
*/


$(document).ready(function () {
$.getJSON('data.json', (data) => {
    
    //This loops through the array of data from the data file
    for (const obj of data) {
        //A blank row
        const newRow = $('<tr>');
        //Grabs the objects name and assigns it to a table data element
        const name = $('<td>').text(obj.name);
        //Grabs the objects description
        const desc = $('<td>').text(obj.description)
        /*Grabs the objects location by creating an anchor(the <a> tag) then adding .attr(attribute) and assigns the attribute an hypertext 
        reference which is the map link*/
        const link =  $('<a>').attr('href', `https://www.google.com/maps?q=` + obj.location[0] + `,` + obj.location[1]).text('Link Via Maps');
        //after the anchor with link is created we can append that to table data
        const location = $('<td>').append(link);
        //grabs image and makes it into an image element
        const imageData = $('<img>').attr('src', obj.image).attr('alt', obj.name);
        //appends image to a td
        const image = $('<td>').append(imageData)
        //append the newly found name, desc, and location to a row
        $('tbody').append(newRow.append(name, desc, location, image))

    }
});

//This will specfically targets any element with the fav-card class, and waits for a click
$(document).on('click', '.fav-card', function () {

    //Creates a new <div> elemment, gives it claases overlay and active, and appends it to body
    const overlay = $('<div>').addClass('overlay active').appendTo('body'); 

    //Adds zoomed class to clicked card
    //JQuery uses "this" for the HTML element that triggered the event
    $(this).addClass('zoomed');

    // Listen for a click on the overlay which is the blurred dark background
    overlay.on('click', () => {
      $(this).removeClass('zoomed');
      overlay.remove();
    });
  });
});