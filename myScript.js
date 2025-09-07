var arr = [
    { songName: "Arjan Valley", url: "./songs/Arjan Vailly Ne.mp3", img: "./images/animal.jpg" },
    { songName: "Jale 2", url: "./songs/Jale 2.mp3", img: "./images/jale.jpg" },
    { songName: "Pehle Bhi main", url: "./songs/Pehle Bhi Main.mp3", img: "./images/animal.jpg" },
    { songName: "Ram siya ram", url: "./songs/Ram Siya Ram.mp3", img: "./images/ram.jpg" }
]
var songList = document.querySelector("#all-songs")
var poster = document.querySelector("#left")
var playOparetor = document.querySelector("#play")
var forward = document.querySelector("#forward")
var backward = document.querySelector("#backward")
var audio = new Audio()
var isPlay = false
var selectedId 
var prevselectedId = null

function showSongsList() {
    clutter = ""
    arr.forEach((song, idx) => {
        clutter += `<div class="song-card" id=${idx}>
    <div class="part1">
        <img src=${song.img} alt="">
        <h2>${song.songName}</h2>
    </div>
    <h6><i id="music${idx}" class="ri-music-2-fill" style="color: green" hidden></i>
    3:56</h6>
    </div>`
    })

    songList.innerHTML = clutter
    poster.style.backgroundImage = `url(${arr[0].img})`
}

function playSong(selectedId) {  
    if(prevselectedId !== null && prevselectedId !== selectedId){
        document.querySelector("#music"+prevselectedId).style.display = "none"
    } 
        poster.style.backgroundImage = `url(${arr[selectedId].img})`

        audio.src = arr[selectedId].url
        audio.volume = 0.1
        audio.play()
        play.innerHTML = `<i class="ri-pause-mini-fill"></i>`
        isPlay = true
        document.querySelector("#music"+selectedId).style.display = "inline"

        prevselectedId = selectedId
}


songList.addEventListener("click",(dets)=>{
    // console.log(arr[dets.target.id])
    // console.log(typeof(dets.target.id))  //return type string so use !==
    selectedId = dets.target.id
    playSong(selectedId)
})


function play_pause(){
    playOparetor.addEventListener("click",()=>{
    if(isPlay){
        audio.pause()
        play.innerHTML = `<i class="ri-play-mini-fill"></i>`
        isPlay = false
    }
    else{
        audio.play()
        play.innerHTML = `<i class="ri-pause-mini-fill"></i>`
        isPlay = true
    }
})
}

function goForward() {
    forward.addEventListener("click",()=>{
        if(selectedId < arr.length-1){
            selectedId++
            playSong(selectedId)}
        else{
            selectedId = 0
            playSong(selectedId)
        }
    })
}

function goBackward() {
    backward.addEventListener("click",()=>{
        if(selectedId > 0){
            selectedId--
            playSong(selectedId)}
        else backward.style.opacity = 0.4
    })
}
showSongsList()
play_pause()
goForward()
goBackward()