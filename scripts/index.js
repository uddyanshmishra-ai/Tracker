fetch("navbar.html")
.then(res=>res.text())//convert the data into text
.then(data=>document.getElementById("navbar").innerHTML=data)//store the data into data variable

fetch("footer.html")
.then(res=>res.text())//convert the data into text
.then(data=>document.getElementById("footer").innerHTML=data)//store the data into data variable