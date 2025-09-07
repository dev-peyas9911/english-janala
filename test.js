const createElement = (arr) => {
    const htmlElement = arr.map(el => `<span class="btn">${el}</span>`);
    console.log(htmlElement.join(' '));
}



const synonyms = ['Hi', 'hello', 'Hoo'];
createElement(synonyms);
