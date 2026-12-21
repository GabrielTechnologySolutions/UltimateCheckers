let selectedPiece = null;
let unlimitedMovement = false;
let limitedMovement = true;

const board = document.getElementById('board');

// Create the checkers board
function createBoard() {
    board.innerHTML = ''; // Clear the board before recreating
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = createSquare(row, col);
            board.appendChild(square);
        }
    }
}

// Create a square on the board
function createSquare(row, col) {
    const square = document.createElement('div');
    square.classList.add('square');
    if ((row + col) % 2 === 1) square.classList.add('black');
    square.dataset.row = row;
    square.dataset.col = col;

    // Add pieces to the initial positions
    if (row < 3 && (row + col) % 2 === 1) {
        const piece = document.createElement('div');
        piece.classList.add('piece', 'black');
        piece.dataset.row = row;
        piece.dataset.col = col;
        piece.setAttribute('draggable', 'true');
        piece.addEventListener('dragstart', handleDragStart);
        square.appendChild(piece);
    } else if (row > 4 && (row + col) % 2 === 1) {
        const piece = document.createElement('div');
        piece.classList.add('piece', 'white');
        piece.dataset.row = row;
        piece.dataset.col = col;
        piece.setAttribute('draggable', 'true');
        piece.addEventListener('dragstart', handleDragStart);
        square.appendChild(piece);
    }

    square.addEventListener('dragover', handleDragOver);
    square.addEventListener('drop', handleDrop);
    return square;
}

// Handle the dragstart event
function handleDragStart(event) {
    selectedPiece = event.target;
    selectedPiece.classList.add('selected');
}

// Handle the dragover event (allow dropping)
function handleDragOver(event) {
    event.preventDefault();
}

// Handle the drop event
function handleDrop(event) {
    event.preventDefault();
    const targetSquare = event.target;

    if (!targetSquare.classList.contains('square') || targetSquare.contains(selectedPiece)) {
        return; // If it's not a valid square or the square already contains the piece, do nothing
    }

    const targetPiece = targetSquare.querySelector('.piece');

    if (targetPiece) {
        alert('Square is occupied!');
        return; // Can't drop the piece on a square that already has a piece
    }

    movePiece(selectedPiece, targetSquare); // Move the piece to the target square
}

// Move the selected piece to the target square
function movePiece(piece, targetSquare) {
    const pieceRow = parseInt(piece.dataset.row);
    const pieceCol = parseInt(piece.dataset.col);
    const targetRow = parseInt(targetSquare.dataset.row);
    const targetCol = parseInt(targetSquare.dataset.col);

    if (unlimitedMovement || (limitedMovement && isValidMove(pieceRow, pieceCol, targetRow, targetCol))) {
        piece.dataset.row = targetRow;
        piece.dataset.col = targetCol;
        targetSquare.appendChild(piece);
        selectedPiece.classList.remove('selected');
        selectedPiece = null;
        applyMovementMode(piece); // Apply the correct visual effect after moving
    }
}

// Validate the piece's move
function isValidMove(fromRow, fromCol, toRow, toCol) {
    const rowDiff = Math.abs(fromRow - toRow);
    const colDiff = Math.abs(fromCol - toCol);

    // Valid move (diagonal move for normal pieces)
    return rowDiff === 1 && colDiff === 1;
}

// Reset the board
document.getElementById('resetBoard').addEventListener('click', () => {
    createBoard();
});

// Toggle between movement modes
document.getElementById('toggleUnlimitedMovement').addEventListener('click', () => {
    unlimitedMovement = true;
    limitedMovement = false;
    alert('Unlimited Movement Mode Activated');
    applyMovementModeOnAllPieces('unlimited'); // Apply unlimited movement mode visually to all pieces
});

document.getElementById('toggleLimitedMovement').addEventListener('click', () => {
    limitedMovement = true;
    unlimitedMovement = false;
    alert('Limited Movement Mode Activated');
    applyMovementModeOnAllPieces('limited'); // Apply limited movement mode visually to all pieces
});

// Apply the selected movement mode to all pieces
function applyMovementModeOnAllPieces(mode) {
    const pieces = document.querySelectorAll('.piece');
    pieces.forEach(piece => {
        if (mode === 'unlimited') {
            piece.classList.add('unlimited');
            piece.classList.remove('limited');
        } else if (mode === 'limited') {
            piece.classList.add('limited');
            piece.classList.remove('unlimited');
        }
    });
}

// Initialize the board
createBoard();