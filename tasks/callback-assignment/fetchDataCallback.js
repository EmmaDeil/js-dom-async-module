function fetchDataWithCallback(callback) {
  setTimeout(function () {
    let error = Math.random(true) < 0.5; 

    try {
      if (error) {
        throw new Error("Fetch failed");
      } else {
        callback("Data fetched");
      }
    } catch (err) {
      console.error("Error: " + err.message);
    }
  }, 2000);
}

// fetchDataWithCallback(function (message) {
//   console.log(message);
// });

fetchDataWithCallback(function (message) {
  console.log(message);
});
