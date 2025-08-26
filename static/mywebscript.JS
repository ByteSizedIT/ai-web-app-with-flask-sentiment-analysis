// Define a function (assigned to a variable) that will run the sentiment analysis call
let RunSentimentAnalysis = () => {
  // Read the user's input from the element with id="textToAnalyze"
  // NOTE: In your original code this was implicitly global; adding 'let' keeps it local.
  let textToAnalyze = document.getElementById("textToAnalyze").value;

  // Create a new XMLHttpRequest object to make an HTTP request
  let xhttp = new XMLHttpRequest();

  // Set a callback that fires every time the readyState changes
  xhttp.onreadystatechange = function () {
    // Proceed only when the request is finished (readyState 4) AND succeeded (HTTP 200)
    if (this.readyState == 4 && this.status == 200) {
      // Insert the raw response text into the element with id="system_response"
      // WARNING: Using innerHTML with untrusted content can allow XSS if the server returns HTML.
      document.getElementById("system_response").innerHTML = xhttp.responseText;
    }
  };

  // Initialize a GET request to the 'sentimentAnalyzer' endpoint with a query parameter
  // NOTE: Consider encoding the value with encodeURIComponent to handle spaces/special chars.
  xhttp.open(
    "GET",
    "sentimentAnalyzer?textToAnalyze" + "=" + textToAnalyze,
    true
  );

  // Send the request (no body for GET)
  xhttp.send();
};
