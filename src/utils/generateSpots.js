// src/utils/generateSpots.js

export function generateParkingSpots() {
  const spots = [];

  const generateBlock = (startX, startY, rows, cols, extraGapX, startId, stepId, isExtra = false, isVertical = false) => {
    const spotWidth = isVertical ? 22 : 11.5; // Inverte dimensões se a fileira for vertical
    const spotHeight = isVertical ? 11.5 : 22;
    const gapX = extraGapX ? 4.8 : 1.4; // Pequeno respiro entre as vagas
    const gapY = 0; 

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + c * (spotWidth + gapX);
        const y = startY + r * (spotHeight + gapY);

        const currentId = startId + (c * stepId);

        const polygonCoords = [
          [y, x],
          [y, x + spotWidth],
          [y + spotHeight, x + spotWidth],
          [y + spotHeight, x],
        ];

        spots.push({
          id: `vaga-${currentId}`,
          tipo: isExtra ? 'extra' : 'morador',
          coords: polygonCoords,
          status: 'livre',
          proprietario: null
        });
      }
    }
  };

  // --- POSICIONAMENTO REAL (Baseado na planta do Parque dos Ipês 2) ---

  // 0. Primeira fileira descendo
  generateBlock(1213.2, 440, 1, 1, false, 15, -1, false, true); 
  generateBlock(1213.2, 428, 1, 1, false, 14, -1, false, true); 
  generateBlock(1213.2, 416, 1, 1, false, 13, -1, false, true); 
  generateBlock(1213.2, 404, 1, 1, false, 12, -1, false, true); 
  generateBlock(1213.2, 392, 1, 1, false, 11, -1, false, true); 
  generateBlock(1213.2, 380, 1, 1, false, 10, -1, false, true); 
  generateBlock(1213.2, 368, 1, 1, false, 9, -1, false, true); 
  generateBlock(1213.2, 356, 1, 1, false, 8, -1, false, true); 
  generateBlock(1213.2, 344, 1, 1, false, 7, -1, false, true); 
  
  // 1. Fileira Superior Longa  
  generateBlock(70.2, 490, 1, 87, false, 102, -1); 
  
  // 2. Fileira Superior da superior no canto esquerdo
  generateBlock(91.2, 545, 1, 15, false, 103, 1); 
  
  // 3. Fileira Superior da superior da superior no canto esquerdo
  generateBlock(135.2, 579, 1, 12, false, 195, -1); 
  
  // 4. Fileira Superior da superior da superior da superior no canto esquerdo
  generateBlock(161.2, 635, 1, 10, false, 196, 1); 
  
  // 5. Fileira Superior da superior da superior da superior da superior no canto esquerdo
  generateBlock(206.2, 668, 1, 6, false, 206, 1); 

  // 6. Fileira Superior da superior da superior da superior da superior no meio a esquerda
  generateBlock(345.2, 668, 1, 18, false, 212, 1); 
  
  // 7. Fileira Superior da superior da superior da superior da superior no meio ao meio
  generateBlock(585.2, 668, 1, 20, false, 230, 1); 
  
  // 8. Fileira Superior da superior da superior da superior da superior no meio a direita
  generateBlock(850.2, 668, 1, 30, false, 250, 1); 

  // 9. Fileira Superior no meio a esquerda
  generateBlock(345.2, 545, 1, 8, false, 118, 1); 
  
  // 10. Fileira Superior no meio ao meio
  generateBlock(455.2, 545, 1, 20, false, 126, 1);
  
  // 11. Fileira Superior no meio a direita a esquerda
  generateBlock(721.2, 545, 1, 16, false, 146, 1);

  // 12. Fileira Superior no meio a direita ao meio
  generateBlock(935.2, 545, 1, 6, true, 162, 1);
  
  // 13. Fileira Superior no meio a direita a direita
  generateBlock(1037.2, 545, 1, 16, false, 168, 1);

  return spots;
}