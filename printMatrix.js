function printMatrix(matrix) {
    for (let i = 0; i < matrix.length; i++) {
        let row = "";
        for (let j = 0; j < matrix[i].length; j++) {
            row = row + "[" + i + "," + j + "]";
        }        console.log(row);
            
    }
    
}
  
printMatrix([[0,0], [1,0]]);