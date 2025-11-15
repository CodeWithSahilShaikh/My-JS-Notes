/*
Teach:
Fetch API: GET, POST basics
Headers, status codes, JSON parsing
Form submission via fetch
Error handling with response.ok and try-catch
Basic REST principles.

*/

fetch('https://jsonplaceholder.typicode.com/posts')
    .then((rawdata) => {
        return rawdata.json(); // here we are converting raw data to json.
    })
    .then((data) => {      // here actually we are log the data in json formate
        console.log(data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });