// Make the Angry parent to yell the child's full name including their Christian name when the yell button in pressed.
// get names from user input 
// click event on yell button
// display name in the Dom
// yell names 

//tell the window to speak
const synth = window.speechSynthesis;

// click event on yell and yell Louder buttons
document.querySelector('#yell')?.addEventListener('click', run)
document.querySelector('#yellLouder')?.addEventListener('click', runLouder)
document.querySelector('#yesmom')?.addEventListener('click', clearname)

// run functions yell and yell Louder
function run() {
  //get names from user input
  let fName = document.querySelector('#firstName').value
  let fMidName = document.querySelector('#firstMiddle').value
  let lMidName = document.querySelector('#lastMiddle').value 
  let lName = document.querySelector('#lastName').value 

  //display name in the DOM
  let yellText = document.querySelector('#placeToYell').innerText = ` ${fName} ${fMidName} ${lMidName} ${lName} \n GET OVER HERE`

  //yell names at half volume
  const yellThis = new SpeechSynthesisUtterance(yellText);
  yellThis.volume= .5;
  synth.speak(yellThis)
}


function runLouder() {
  //get names from user input
  let fName = document.querySelector('#firstName').value
  let fMidName = document.querySelector('#firstMiddle').value
  let lMidName = document.querySelector('#lastMiddle').value 
  let lName = document.querySelector('#lastName').value 

  //display name in the DOM
  let yellText = document.querySelector('#placeToYell').innerText = ` ${fName} ${fMidName} ${lMidName} ${lName} \n GET OVER HERE`

  //yell names at half volume
  const yellThis = new SpeechSynthesisUtterance(yellText);
  yellThis.volume= 1;
  synth.speak(yellThis)
}

function clearname(){
   document.querySelector('#placeToYell').innerHTML = '';

}