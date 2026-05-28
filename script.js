function pageOpenclose() {
    let allCards = document.querySelectorAll(".allCards");
    let fullpage = document.querySelectorAll(".fullpage");
    let backbtn = document.querySelectorAll(".back-btn");

    allCards.forEach(function (elem) {

        elem.addEventListener("click", function () {
            fullpage[elem.id].style.display = "block";
        })
    })

    backbtn.forEach(function (back) {
        back.addEventListener("click", function () {
            fullpage[back.id].style.display = "none";
        })
    })
}
pageOpenclose();

function todopage() {
    let form = document.querySelector(".todo-fullpage .taskContainer .addtask form")
    let UserInput = document.querySelector(".addtask form input");
    let inputDetail = document.querySelector(".addtask form textarea");
    let inputSubmitbtn = document.querySelector(".addtask form button");
    let viewtask = document.querySelector(".todo-fullpage .taskContainer .viewtask");

    form.addEventListener("submit", function (elem) {
        elem.preventDefault();
        currunttask.push(
            {
                task: UserInput.value,
                detail: inputDetail.value,
            }
        )
        randerTask();

        localStorage.setItem("currunttask", JSON.stringify(currunttask));
        UserInput.value = "";
        inputDetail.value = "";
    })

    let currunttask = []

    if (localStorage.getItem("currunttask")) {
        currunttask = JSON.parse(localStorage.getItem("currunttask"));
    }
    else {
        console.log('task is empty');
    }


    function randerTask() {
        let sum = " ";
        currunttask.forEach(function (elem, idx) {
            sum = sum + `<div class="tasks">
                            <h5>${elem.task}</h5>
                            <div class="dt">
                                <details> 
                                    <summary>Task details</summary>
                                    <p>${elem.detail}</p>
                                </details>
                            </div>
                            <button id=${idx}>mark as completed</button>
                        </div>`
        });
        viewtask.innerHTML = sum;

        let markcompletedbtn = document.querySelectorAll(".viewtask .tasks button");

        markcompletedbtn.forEach(function (btn) {
            btn.addEventListener("click", function () {
                currunttask.splice(btn.id, 1);

                localStorage.setItem("currunttask", JSON.stringify(currunttask));
                randerTask();
            })
        })
    }
    randerTask();

}
todopage();

function dailyplanner() {
    let hours = Array.from({ length: 19 }, function (elem, idx) {
        return `${5 + idx}:00 - ${6 + idx}:00`
    });

    let dayplanner = document.querySelector(".dayplanner");

    let wholeDaysum = ' ';
    let dayplandata = JSON.parse(localStorage.getItem('dayplandata')) || {};

    hours.forEach(function (elem, idx) {
        let savedata = dayplandata[idx] || ' ';
        wholeDaysum = wholeDaysum + `<div class="planner-dateTime">
                                    <p>${elem}</p>
                                    <input id=${idx} type="text"placeholder ="..." value="${savedata}">
                                </div>`
    })

    dayplanner.innerHTML = wholeDaysum;


    let dayplannerInput = document.querySelectorAll(".dayplanner .planner-dateTime input");
    dayplannerInput.forEach(function (elem) {
        elem.addEventListener("input", function () {
            dayplandata[elem.id] = elem.value

            localStorage.setItem('dayplandata', JSON.stringify(dayplandata));
        })
    })

}
dailyplanner();

function motivationQuotes() {
    let quoteline = document.querySelector('.motivation-wrapper .part-2 p');
    let quoteauthor = document.querySelector('.motivation-wrapper .part-3 h4');

    async function fetchQuote() {
        let res = await fetch('https://motivational-spark-api.vercel.app/api/quotes/random')
        let data = await res.json();

        quoteline.innerHTML = data.quote;
        quoteauthor.innerHTML = data.author;
    }

    fetchQuote();
}
motivationQuotes();

function pomodoro() {
    let totaltimer = 25 * 60;
    let timeInterval = null;

    let timer = document.querySelector(".pomo-timer h1");
    let startbtn = document.querySelector(".start-timer");
    let pausebtn = document.querySelector(".pause-timer");
    let resetbtn = document.querySelector(".reset-timer");

    function updatetimer() {
        let minutes = Math.floor(totaltimer / 60);
        let seconds = totaltimer % 60;
        timer.innerHTML = `${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')}`;
    }

    function startTimer() {
        timeInterval = setInterval(function () {
            if (totaltimer > 0) {
                totaltimer--;
                updatetimer();
            }
            else {
                clearInterval(timeInterval);
            }
        }, 1000)

    }

    function pauseTimer() {
        clearInterval(timeInterval);
    }

    function resetTimer() {
        clearInterval(timeInterval);
        totaltimer = 25 * 60;
        updatetimer();
    }

    startbtn.addEventListener('click', startTimer);
    pausebtn.addEventListener('click', pauseTimer);
    resetbtn.addEventListener('click', resetTimer);
}
pomodoro();

function dailyGoals() {
    let submitbtn = document.querySelector(".goals-fullpage .container form button");
    let form = document.querySelector(".goals-fullpage .container form");
    let goalinput = document.querySelector(".goals-fullpage .container form input");
    let part2 = document.querySelector('.goals-fullpage .container .part-2');

    let curruntGoals = [];


    form.addEventListener('submit', function (elem) {
        elem.preventDefault();

        curruntGoals.push(
            {
                task: goalinput.value
            }
        )
        renderGoals();
    })



    function renderGoals() {
        let addgoal = " ";
        curruntGoals.forEach(function (elem, idx) {
            addgoal = addgoal + `<div class="viewgoals">
                            <input type="checkbox">
                            <h3>${elem.task}</h3>
                        </div>`
        });
        part2.innerHTML = addgoal;
    }

}
dailyGoals();

function weatherSection() {
    var key = "a6e31cc374624de0af772313262705";
    let city = "nagpur";


    let header1Time = document.querySelector(".header1 h1");
    let header1Date = document.querySelector(".header1 .tarikh");
    let temp = document.querySelector(".header2 .temp");
    let condition = document.querySelector(".header2 .condition");
    let heatwave = document.querySelector(".header2 .heatwave");
    let humidity = document.querySelector(".header2 .humidity");
    let wind = document.querySelector(".header2 .wind");

    async function weatherAPI() {
        let response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${key}&q=${city}`);
        let data = await response.json();
        temp.innerHTML = `${data.current.temp_c} °C`;
        condition.innerHTML = `${data.current.condition.text}`
        heatwave.innerHTML = `Heatwave: ${data.current.heatindex_c} °C`
        humidity.innerHTML = `Humidity: ${data.current.humidity}%`
        wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`

    }
    weatherAPI();


    function dateTime() {
        let date = new Date();
        const totaldaysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const totalmonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

        let hours = date.getHours();
        let minutes = date.getMinutes();
        let seconds = date.getSeconds();
        let daysofweek = totaldaysOfWeek[date.getDay()];

        let tarikh = date.getDate();
        let month = totalmonths[date.getMonth()];
        let year = date.getFullYear();

        header1Date.innerHTML = `${tarikh} ${month} ${year}`

        if (hours > 12) {
            header1Time.innerHTML = `${daysofweek}, ${String(hours - 12).padStart("2", "0")}:${String(minutes).padStart("2", "0")}:${String(seconds).padStart('2', '0')} PM`;
        }
        else {
            header1Time.innerHTML = `${daysofweek}, ${String(hours - 12).padStart("2", "0")}:${String(minutes).padStart("2", "0")}:${String(seconds).padStart('2', '0')} AM`;;
        }

    }
    setInterval(function () {
        dateTime()
    }, 1000);

}
weatherSection();