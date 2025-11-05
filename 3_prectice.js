<html>
<head>
    <body>
        <script>

const clock = document.getElementById('clock');

function updateClock(){
    const  date = new Date();
    clock.innerHTML = date.toLocaleTimeString();

}
updateClock();
setInterval(updateClock , 1000);
</script>
</body>
</head>
</html>