let audioAvailable = true;
let definitionAvailable = true;
let audioElement = document.querySelector(".container").lastChild.previousSibling;
let customAudio = document.createElement("audio");
let customAudioSource = document.createElement("source");
customAudioSource.src = "./assets/awkward-silence-crickets-chirping-meme.mp3";
customAudioSource.type = "audio/mp3";
customAudio.setAttribute('controls', '');
customAudio.appendChild(customAudioSource);

document.querySelector("#search-bar").addEventListener('keydown', (event) => {
    let word = document.getElementById("search-bar").value
    if(event.key === 'Enter') {
        LoadingText(word);
        getAudioAndDefinition(word);
    }
});

async function getAudioAndDefinition(searchWord) {
    try{
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchWord}`);
        const data = await response.json();
        if(!data[0].meanings[0].definitions[0].definition) definitionAvailable = false;
        const newAudioElement = document.createElement("audio");
        newAudioElement.setAttribute('controls', '');
        const audioSourceElement = document.createElement("source");
        if(data[0].phonetics[0].audio) {
            audioSourceElement.src = `${data[0].phonetics[0].audio}`;
            audioAvailable = true;
        }
        else audioAvailable = false;
        audioSourceElement.type = `audio/mp3`;
        

        if(audioAvailable) {
            newAudioElement.appendChild(audioSourceElement);
            removeAudio(audioElement);
            displayAudio(newAudioElement);
            audioElement = newAudioElement;

        }
        else {
            removeAudio(audioElement);
            displayAudio(customAudio);
            audioElement = customAudio;
        }

        if(definitionAvailable) {
            displayDefinition(data[0].meanings[0].definitions[0].definition);
        }

    } catch(error) {
        console.log(error);
    }
}

function LoadingText(queryWord) {
    document.querySelector(".state").innerHTML = `searching for the word <q>${queryWord}</q>`;
}

async function displayAudio(newAudio) {
    try {
        const promise1 = new Promise((resolve) => {
            setTimeout(() => {
                resolve(newAudio);
            }, 1000);
        });
        document.querySelector(".container").appendChild(await promise1);
        

    } catch(error) {
        console.log(error);
    }
}

function removeAudio(oldAudio) {
    document.querySelector(".container").removeChild(oldAudio);
}

async function displayDefinition(definition) {
    try {
        const promise2 = new Promise((resolve) => {
            setTimeout(() => {
                resolve(definition);
            }, 1000);
        });
        document.querySelector(".state").innerHTML = `${await promise2}`;

    } catch(error) {
        console.log(error);
    }
}
