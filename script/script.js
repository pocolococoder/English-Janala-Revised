const createElements = (arr)=>{
    const htmlElements = arr.map((el)=>`<span class="btn">${el}</span>`);
    return (htmlElements.join(" "));
}


    const manageSpinner = (status)=>{
        if(status===true){
           document.getElementById("spinner").classList.remove("hidden"); 
           document.getElementById("word-container").classList.add("hidden")
        }
        else{
            document.getElementById("word-container").classList.remove("hidden"); 
             document.getElementById("spinner").classList.add("hidden")
        }
    }



const loadLessons = ()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res=>res.json())
    .then(data=>displayLessons(data.data))
};


const removeActive = ()=>{
    const lessonButtons = document.querySelectorAll(".lesson-btn");
    // console.log(lessonButtons)
    lessonButtons.forEach(btn=>btn.classList.remove("active"));

}


const loadLevelWord = (id)=>{
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;

    fetch(url)
    .then(res=>res.json())
    .then(data=>{

        removeActive();
        const clickBtn = document.getElementById(`lesson-btn-${id}`);


        
        clickBtn.classList.add("active");

        displayLevelWord(data.data);
    });
    
};


    const loadWordDetail=async(id)=>{
        const url = `https://openapi.programming-hero.com/api/word/${id}`;

       const res = await fetch(url);
       const details = await res.json(); 
       displayWordDetails(details.data);
    };


    const displayWordDetails=(word)=>{
        console.log(word);

        const detailsBox = document.getElementById("details-container");
        detailsBox.innerHTML = `
        <div class="">
            <h2 class="text-2xl font-bold">${word.word} (  <i class="fa-solid fa-microphone-lines"></i>   : ${word.pronunciation})</h2>
        </div>

         <div class="">
            <h2 class="text-xl font-bold">Meaning</h2>
            <p>${word.meaning}</p>
        </div>

         <div class="">
            <h2 class="text-xl font-bold">Example</h2>
            <p>${word.sentence}</p>
        </div>

        <div class="">
            <h2 class="text-xl font-bold">Example</h2>
            <p>${word.partsOfSpeech}</p>
        </div>

        <div class="">
            <h2 class="text-xl font-bold">Synonyms</h2>
            <div class="">${createElements(word.synonyms)}</div>
        </div>
        
        
        `;
         document.getElementById("word_modal").showModal();
    }






    const displayLevelWord=(words)=>{
        const wordContainer = document.getElementById("word-container");

         wordContainer.innerHTML = "";

         if(words.length===0){
           wordContainer.innerHTML = `
            <div class="text-center flex flex-col justify-center items-center bg-red-400 col-span-full rounded-md py-10 space-y-4">
           <img class="w-[100px]" src="./assets/alert-error.png" alt="">
            <p class="text-xl font-medium text-white">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="font-bold text-white text-4xl">নেক্সট Lesson এ যান</h2>
        </div>
           `;
           manageSpinner(false);
            return;
         }

       words.forEach(word=>{
        // console.log(word);
        const card = document.createElement("div");
        card.innerHTML = `
        <div class="bg-white rounded-xl shadow-sm text-center px-5 py-10 space-y-4">
        <h2 class="font-bold text-2xl">${word.word ? word.word : "No Word Found"}</h2>
        <p class="font-bangla text-xl">${word.pronunciation ? word.pronunciation : "Pronounciation Not Found"}</p>
        <h2 class="font-bold text-gray-500 text-2xl">${word.meaning ? word.meaning : "No Meaning Found"}</h2>

        <div class="flex justify-between p-2">
        <button onclick="loadWordDetail(${word.id})" class="btn bg-gray-200"><i class="fa-solid fa-circle-info"></i></button>
        <button class="btn bg-gray-200"><i class="fa-solid fa-volume-high"></i></button>
        </div>

        </div>
        `;
        wordContainer.appendChild(card);
       })
       manageSpinner(false);
    }



const displayLessons=(lessons)=>{
    console.log(lessons);
    //1. Get the container 
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";
    //2.get into every lesson
    for(const lesson of lessons){
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
                    <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-soft btn-primary lesson-btn"><i class="fa-solid fa-graduation-cap"></i> Learn - ${lesson.level_no}
                    </button>
        `;

        levelContainer.appendChild(btnDiv);
    }

}

loadLessons();