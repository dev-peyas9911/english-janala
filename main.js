const createElement = (arr) => {
    const htmlElement = arr.map(el => `<span class="btn">${el}</span>`);
    return htmlElement.join(' ');
}

// speak the word
function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-EN"; // English
    window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status) => {
    if (status === true) {
        document.getElementById('spinner').classList.remove('hidden');
        document.getElementById('level-word-container').classList.add('hidden');
    }
    else {
        document.getElementById('spinner').classList.add('hidden');
        document.getElementById('level-word-container').classList.remove('hidden');
    }
}


const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((json) => displayLessons(json.data))
};

// remove active class
const removeActive = () => {
    const allBtn = document.querySelectorAll('.btn-lesson');
    for (let btn of allBtn) {
        btn.classList.remove('active');
    }
}

const loadLevelWord = (id) => {
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
        .then((res) => res.json())
        .then((json) => {
            removeActive();
            const btnLevel = document.getElementById(`btn-level-${id}`);
            btnLevel.classList.add('active');
            displayLevelWord(json.data);
        })
};

// Details
const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data);

};
const displayWordDetails = (word) => {
    const detailsContainer = document.getElementById('details-container');
    detailsContainer.innerHTML = `<h2 class="font-bold">${word.word}(<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h2>
                    <div>
                        <h2 class="font-bold">Meaning</h2>
                        <p>${word.meaning}</p>
                    </div>
                    <div>
                        <h2 class="font-bold">Example</h2>
                        <p>${word.sentence}</p>
                    </div>
                    <div class="">
                        <h2 class="font-bold text-lg">সমার্থক শব্দ গুলো</h2>
                        <div class="">
                            ${createElement(word.synonyms)}
                        </div>
                    </div>
                    `;
    document.getElementById('my_modal_5').showModal();

}




function displayLevelWord(words) {
    const levelWordContainer = document.getElementById('level-word-container');
    levelWordContainer.innerHTML = '';
    if (words.length === 0) {
        levelWordContainer.innerHTML = `
        <div class="col-span-3 text-center bg-[#a8bed4] space-y-4 rounded-lg py-5">
                <img class="mx-auto" src="./assets/alert-error.png"/>
                <p class="font-siliguri text-[#79716B] text-lg">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="text-[#292524] text-4xl">নেক্সট Lesson এ যান</h2>
            </div>
        `;
        manageSpinner(false);
        return;
    }
    words.forEach((word) => {
        const card = document.createElement('div');
        card.innerHTML = `
        <div class="bg-white text-center py-10 px-5 rounded-xl shadow-sm space-y-3">
                <h2>${word.word ? word.word : "কোনো শব্দ পাওয়া যায়নি"}</h2>
                <p>Meaning /Pronounciation</p>
                <p>"${word.meaning ? word.meaning : "কোনো শব্দ পাওয়া যায়নি"}"/"${word.pronunciation ? word.pronunciation : "কোনো শব্দ পাওয়া যায়নি"}"</p>
                <div class="flex justify-between items-center">
                <button onclick="loadWordDetail(${word.id})" class="bg-[#1A91FF10] hover:bg-[#1A91FF80] p-2 rounded-xl"><i class="fa-solid fa-circle-info"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="bg-[#1A91FF10] hover:bg-[#1A91FF80] p-2 rounded-xl"><i class="fa-solid fa-volume-high"></i></button>
                </div>
            </div>
        `;
        levelWordContainer.appendChild(card);
    });
    manageSpinner(false);

}




function displayLessons(lessons) {
    // target the container 
    const lessonsContainer = document.getElementById('lessons-container');
    lessonsContainer.innerHTML = '';
    // target every lesson
    for (let lesson of lessons) {
        // create new element
        const btnDiv = document.createElement('div');
        btnDiv.innerHTML = `
        <button id="btn-level-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary btn-lesson"><i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}</button>
        `;
        // append to container
        lessonsContainer.appendChild(btnDiv);
    }
}

loadLessons();

const btnSearch = document.getElementById('btn-search');
btnSearch.addEventListener('click', () => {
    removeActive();
    const inputSearch = document.getElementById('input-search').value.trim().toLowerCase();
    fetch("https://openapi.programming-hero.com/api/words/all")
        .then((res) => res.json())
        .then((data) => {
            const allWords = data.data;
            const filterWords = allWords.filter((word) => word.word.toLowerCase().includes(inputSearch));
            displayLevelWord(filterWords);
        });

})