function convertTemp() {

  let degrees = document.getElementById("degrees").value;
  let type = document.getElementById("type").value;
  let output = document.getElementById("output");

  if(degrees === ""){
    output.innerHTML = "Please enter value";
    return;
  }

  let result;

  if(type === "celsius"){

    result = (degrees * 9/5) + 32;
    output.innerHTML = result.toFixed(2) + " °F";

  } else {

    result = (degrees - 32) * 5/9;
    output.innerHTML = result.toFixed(2) + " °C";
  }

}