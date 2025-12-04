//Задание 1

const concatenateStrings = (spr1, spr2) => {
    let result = (spr1.trim() + spr2.trim())
    return result;
}


//Задание 2 


const getStringLength = (str) => {
    return str.length;
}


//Задание 3

const getStringFromTemplate = (firstName, lastName) => {
    return `Hello, ${firstName} ${lastName}!`;
}


//Задание 4


const getChar = (str, index) => {
    return str[index - 1];
}

//Задание 5

const removeFirstOccurrences = (str, subStr) => {
    const index = str.indexOf(subStr);
    if (index === -1) {
        return str;
    }
    return str.slice(0, index) + str.slice(index + subStr.length);
}

//Задание 6
const getRectangleString = (width, height) => {
    const lines = [];
    
    lines.push('*'.repeat(width));
    

    if (height > 2) {
        for (let i = 0; i < height - 2; i++) {
            lines.push('*' + ' '.repeat(Math.max(0, width - 2)) + '*');
        }
    }
    
    if (height > 1) {
        lines.push('*'.repeat(width));
    }
    
    return lines.join('\n') + '\n';
}







