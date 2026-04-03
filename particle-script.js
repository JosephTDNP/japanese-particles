//An array of Japanese particles.
const particles = ["は", "が", "を", "の", "で", "に", "から", "と", "や", "も", "へ", "まで"];
//A matching array of definitions for each particles (some particles have more than one definition).
const marker = ["topic", "subject", "object", "possession", ["location", "means"], ["time", "destination"], "origin", "absolute list", "loose list", "also/too", "directional", "limit"]; //"absolute list" was originally "co-participant" and was used for "と". Was changed when "や" was added as they have the same meaning, but different use cases.
//Initialising 2 global variables that get redefined in the first function call (particlePut).
let randNum, tempArray, cStreak = 0, bStreak = 0;
let buffer = false;
//Create a variable that assures the particle won't immediately repeat itself.
let currentNum = particles.length + 1;
//Grabs the location of the current streak location from the document.
const currStreak = document.getElementById("currStreak");
//Grabs the location of the best streak location from the document.
const bestStreak = document.getElementById("bestStreak");
//Grabs the location of the particle from the document.
let prtcl = document.getElementById("particle");
//Grabs the selection box from the document.
let denotation = document.getElementById("denotation");
//Grabs the submit button from the document.
let submit = document.getElementById("submit");
//Grabs the location of the validation text from the document.
let validation = document.getElementById("validation");

//Generate a random a number in accordance with the length of the particles array, grab the matching denotation for the maker array, and place the proper particle in the associated h1 tag on the page.
function particlePut() {
    //Generate a random number within the length of the particles array.
    do {
        randNum = Math.floor(Math.random() * particles.length);
    } while (randNum == currentNum);
    currentNum = randNum;
    //randNum = Math.floor(Math.random() * particles.length);
    //Place the particle from the particles array that matches the randomly generated number onto the webpage.
    prtcl.innerHTML = particles[randNum];
    //Clear the validation text box.
    validation.innerHTML = "";
    //Create a copy of the markers associated with the random number index markers array.
    //This is used for particles that have more than one definition.
    tempArray = marker[randNum].slice();
}

//When the submit button is clicked, check to see if the value in the selection box matches the marker. Display correct if it matches. Incorrect otherwise.
submit.onclick = function() {
    submit.disabled = true;
    //Get the value of the selection box.
    let value = denotation.value;
    //Create a variable to check if the answer is wrong.
    let wrong = true;
    //Create a variable to see if the particle should be swapped.
    let again = true;
    //Create a variable for the correct colour (green).
    let corColour = "green";
    //Create a variable that displays the text "Correct" when the value matches the denotation of the particle.
    let corHTML = "Correct";
    //If there is more than one value for a particle (the marker is an array).
    if (Array.isArray(marker[randNum])) {
        //If the array has more than one value.
        if (tempArray.length > 1) {
            //For every marker in the array, check to see if the value is equal to one of the markers.
            for (let i = 0; i < tempArray.length; i++) {
                //If the value is equal to the currently looped marker index, display the text "and?" in orange in the location of the validation text, remove the value from the array, apply the corresponding animation to the validation text, and doesn't change the current particle.
                if (tempArray[i] == value) {
                    validation.style.color = "orange";
                    validation.innerHTML = "and?";
                    validation.classList.add("and");
                    validation.style.paddingBottom = "2.85em";
                    tempArray.splice(i, 1);
                    again = false;
                    submit.disabled = false;
                }
            }
        //If the array only has one value left.
        } else {
            //If the value of the array is equal to the value of the selection box, display the "Correct" message in green, apply the corresponding animation to the validation text, and change the particle.
            if (tempArray[0] == value) {
                validation.style.color = corColour;
                validation.innerHTML = corHTML;
                validation.classList.remove("and");
                validation.classList.add("correct");
                validation.style.paddingBottom = "2.85em";
                tempArray.splice(0, 1);
                cStreak++;
                again = true;
                wrong = false;
            }
        }
    //If the value of the selection box is equal to the particle's marker, display the "Correct" text in green in the location of the validation text, apply the corresponding animation to the validation text, and change the particle.
    //This is meant for single-value particles.
    } else if (marker[randNum] == value) {
        validation.style.color = corColour;
        validation.innerHTML = corHTML;
        validation.classList.add("correct");
        validation.style.paddingBottom = "2.85em";
        cStreak++;
        wrong = false;
    }

    //If the "again" variable hasn't been swapped to false due to multiple particle values, change the particle after displaying the validation text, and apply the corresponding animation to the validation text,.
    if(again) {
        //If the "wrong" variable hasn't been changed by matching the correct marker to the particle, display the "Incorrect" text in red, and apply the corresponding animation to the validation text,.
        if (wrong) {
            validation.style.color = "red";
            validation.innerHTML = "Incorrect";
            validation.classList.remove("and");
            validation.classList.add("incorrect");
            validation.style.paddingBottom = "2.85em";
            cStreak = 0;
        }

        //Update the streaks.
        currStreak.innerHTML = cStreak;
        if (bStreak < cStreak) {
            bStreak = cStreak;
            bestStreak.innerHTML = bStreak;
        }

        //Set a Timeout before calling the "particlePut" function, changing the current particle, after a few seconds displaying the validation text.
        setTimeout(function(){
            particlePut();
            submit.disabled = false;
            validation.classList.remove("correct", "incorrect", "and");
            validation.style.paddingBottom = "4em";
        }, 2000);
    }
}

/*MAKE THE FUNCTION ADD SPECIFIC CLASSES TO THE VALIDATION TEXT THAT HAS ANIMATION ASSOCIATED TO IT IN CSS */

//Initiate the "particlePut" function to start the loop.
particlePut();