let participationCount = 0;
let feedbackCount = 0;
let totalRating = 0;

let registrations = [];

function showDateTime(){

    let now = new Date();

    let dateTime = now.toLocaleString();

    let element = document.getElementById("dateTime");

    if(element){
        element.innerHTML = dateTime;
    }
}

setInterval(showDateTime,1000);

showDateTime();

let sportsForm = document.getElementById("sportsForm");

if(sportsForm){

    sportsForm.addEventListener("submit",function(e){

        e.preventDefault();

        let name = document.getElementById("studentName").value.trim();

        let regNo = document.getElementById("regNo").value.trim();

        let email = document.getElementById("email").value.trim();

        let mobile = document.getElementById("mobile").value.trim();

        let eventName = document.getElementById("eventSelect").value;

        let type = document.getElementById("type").value;

        let teamName = document.getElementById("teamName").value.trim();

        let teamMembers = document.getElementById("teamMembers").value;

        let message = document.getElementById("sportsMessage");

        let regPattern = /^[A-Z]{2}\.[A-Z]{2}\.[A-Z0-9]{2}[A-Z]{3}\d{5}$/;

        let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if(name.length < 3){

            message.innerHTML = "Enter valid student name";
            message.style.color = "red";
            return;
        }

        if(!regPattern.test(regNo)){
            // agr galat to error
            message.innerHTML = "Register number format invalid";
            message.style.color = "red";
            return;
        }

        if(!emailPattern.test(email)){

            message.innerHTML = "Invalid email format";
            message.style.color = "red";
            return;
        }

        if(mobile.length != 10 || isNaN(mobile)){   

            message.innerHTML = "Mobile number should contain 10 digits";
            message.style.color = "red";
            return;
        }

        if(eventName == ""){

            message.innerHTML = "Please select an event";
            message.style.color = "red";
            return;
        }

        if(eventName == "Chess"){

            message.innerHTML = "Chess registration is closed";
            message.style.color = "red";
            return;
        }

        let duplicate = registrations.find(function(item){

            return item.regNo == regNo && item.eventName == eventName;

        });

        if(duplicate){

            message.innerHTML = "Duplicate participation not allowed";
            message.style.color = "red";
            return;
        }

        if(type == "Team"){

            if(teamName == ""){

                message.innerHTML = "Enter team name";
                message.style.color = "red";
                return;
            }

            if(teamMembers < 2 || teamMembers > 6){

                message.innerHTML = "Team members should be between 2 and 6";
                message.style.color = "red";
                return;
            }
        }

        registrations.push({
            regNo: regNo,
            eventName: eventName
        });
        let table = document.querySelector("#registrationTable tbody");

let newRow = table.insertRow();

newRow.innerHTML = `
    <td>${name}</td>
    <td>${regNo}</td>
    <td>${document.getElementById("department").value}</td>
    <td>${eventName}</td>
    <td>${type}</td>
`;

        participationCount++;

        message.innerHTML =
        "Registration successful. Total Participants: " + participationCount;

        message.style.color = "green";

        sportsForm.reset();

    });
}

let feedbackForm = document.getElementById("feedbackForm");

if(feedbackForm){

    feedbackForm.addEventListener("submit",function(e){

        e.preventDefault();

        let reg = document.getElementById("fbReg").value.trim();

        let eventName = document.getElementById("fbEvent").value;

        let rating = document.getElementById("rating").value;

        let comments = document.getElementById("comments").value.trim();

        let message = document.getElementById("feedbackMessage");

        let summary = document.getElementById("summary");

        let regPattern = /^[A-Z]{2}\.[A-Z]{2}\.[A-Z0-9]{2}[A-Z]{3}\d{5}$/; 

        if(!regPattern.test(reg)){

            message.innerHTML = "Invalid registration number";
            message.style.color = "red";
            return;
        }

        if(eventName == ""){

            message.innerHTML = "Please select event";
            message.style.color = "red";
            return;
        }

        if(rating == ""){

            message.innerHTML = "Please select rating";
            message.style.color = "red";
            return;
        }

        if(comments.length < 20){

            message.innerHTML =
            "Comments should contain minimum 20 characters";

            message.style.color = "red";

            return;
        }

        feedbackCount++;

        totalRating += Number(rating);

        let average = (totalRating / feedbackCount).toFixed(1);

        message.innerHTML = "Feedback submitted successfully";

        message.style.color = "green";

        summary.innerHTML =
        "Total Feedbacks: " + feedbackCount +
        "<br>Average Rating: " + average;

        feedbackForm.reset();

    });
}