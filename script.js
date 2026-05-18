function analyzeResume(){

    let fileInput = document.getElementById("resumeFile");

    if(fileInput.files.length === 0){
        alert("Please upload your resume");
        return;
    }

    let randomScore = Math.floor(Math.random() * 21) + 75;

    document.getElementById("score").innerText = randomScore + "%";

    document.querySelector(".skills").style.width =
        Math.floor(Math.random() * 20 + 75) + "%";

    document.querySelector(".experience").style.width =
        Math.floor(Math.random() * 20 + 65) + "%";

    document.querySelector(".projects").style.width =
        Math.floor(Math.random() * 15 + 80) + "%";

    document.querySelector(".ats").style.width =
        Math.floor(Math.random() * 20 + 70) + "%";
}