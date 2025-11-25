const diceDisplay = document.getElementById("diceDisplay");
const rollbutton = document.getElementById("rollbutton");
const historyList = documentFragment.getElementById("historyList");
const noHistoryMessage = document.getElementById("noHistoryMessage");

const dotPositions = {
    const dotPositions = {
        1: [{ cx: 50, cy: 50 }],
        2: [
          { cx: 25, cy: 25 },
          { cx: 75, cy: 75 },
        ],
        3: [
          { cx: 25, cy: 25 },
          { cx: 50, cy: 50 },
          { cx: 75, cy: 75 },
        ],
        4: [
          { cx: 25, cy: 25 },
          { cx: 75, cy: 25 },
          { cx: 25, cy: 75 },
          { cx: 75, cy: 75 },
        ],
        5: [
          { cx: 25, cy: 25 },
          { cx: 75, cy: 25 },
          { cx: 50, cy: 50 },
          { cx: 25, cy: 75 },
          { cx: 75, cy: 75 },
        ],
        6: [
          { cx: 25, cy: 25 },
          { cx: 75, cy: 25 },
          { cx: 25, cy: 50 },
          { cx: 75, cy: 50 },
          { cx: 25, cy: 75 },
          { cx: 75, cy: 75 },
        ],
      }
}

// 1 , 2 , 3 , 4 , 5 , 6

function createDiceSVG(value) {
    const dots = dotPositions[value] || dotPositions[1];
    const circle = dots
    .map(
        (d) =>
            `<circle> cx="${d.cx}" cy="${d.cy}" r="10" fill="#4ADE80" </circle>`
)
    .join("");

    return`
    <svg viewbox="0 0 100 100" class="w-full h-full">
    <rect width="100" height="100" rx="15" ry="15" fill="#333"></rect>
    ${circles}
    </svg>
    `;
}