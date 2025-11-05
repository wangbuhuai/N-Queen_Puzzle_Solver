// Created by Dayu Wang (dwang@stchas.edu) on 2025-11-05

// Last updated by Dayu Wang (dwang@stchas.edu) on 2025-11-05


const AUTHOR = 'Dayu Wang';
const CELL_SIZE = 60;  // The size of the chessboard cells in px

/** Sets the author of the application. */
const setAuthor = () => {
    document.getElementById('author').innerHTML = `<strong>${AUTHOR}</strong>`;
};

/** Sets the cells in the chessboard. */
const setCells = () => {
    const cells = document.getElementsByClassName('cell');
    for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        Object.assign(cell.style, {
            'background-color': 'transparent',
            border: '1px solid black',
            height: `${CELL_SIZE}px`,
            margin: '0',
            padding: '0',
            width: `${CELL_SIZE}px`
        });
    }
};

/** Sets the chessboard for the puzzle.
    @param dimension {number}: The dimension of the chessboard
*/
const setChessboard = (dimension) => {
    const chessboard = document.getElementById('chessboard');
    Object.assign(chessboard.style, {
        'line-height': '0',
        'text-align': 'center',
        'vertical-align': 'middle'
    });
    chessboard.innerHTML += `<button class="cell">&nbsp;</button>`;
    for (let i = 0; i < dimension; i++) {
        chessboard.innerHTML += `<button class="cell">${i}</button>`;
    }
    chessboard.innerHTML += String.raw`<br>`;
    for (let i = 0; i < dimension; i++) {
        chessboard.innerHTML += `<button class="cell">${i}</button>`;
        for (let j = 0; j < dimension; j++) {
            chessboard.innerHTML += `<button class='cell'>&nbsp;</button>`;
        }
        chessboard.innerHTML += String.raw`<br>`;
    }
    setCells();
};

document.addEventListener('DOMContentLoaded', () => {
    setAuthor();
    setChessboard(8);
});