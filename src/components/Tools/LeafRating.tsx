import { useState } from 'react';
import Rating from 'react-rating';

function LeafRating() {
  const [rating, setRating] = useState(0);

  return (
    <div>
      <Rating
        initialRating={rating}
        onChange={(rate) => setRating(rate)}
        emptySymbol={
          <svg
            width="30"
            height="30"
            viewBox="0 0 57 82"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M47 1V1.5L41.5 9L37 16L33 24L28.5 32.5L26 39L22.5 49.5L20.5 56L16.5 69L15.5 73L15 75V77V81H18.5V77.5V75.5L19 73.5L19.5 70.5M47 1H45.5L44.5 2L41 4L37 6.5L32.5 9L26 12.5L20.5 15.5L15 19L10 23L7 26L5 29.5L2.5 34.5L1.5 38.5L1 44.5V49L2 53.5L4 58L5.5 60.5L7.5 63L10.5 65.5L15.6949 69L19.5 70.5M47 1H47.5L48 2.5V3.5L47.5 5.5L48 8L49 11L50 14L51 17L52.5 20L53.5 22.5L54.5 26L55.5 29.5L56 34.5V38.5L55.5 44L55 47L53.5 52.5L50 58L47 61.5L43.5 65L39.5 67L34.5 69L30 70.5L25 71L19.5 70.5"
              stroke="#D9D59A"
              stroke-width="3"
            />
          </svg>
        }
        fullSymbol={
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90">
            <title>leaf</title>
            <g>
              <path
                fill="#7ba60d"
                d="M38.25,64.69c-1.73.59-7.67,10.16-6.74,20.31h3.63S33.78,73.19,41,65.41Z"
              />
              <path
                fill="#7ba60d"
                d="M62.1,5.27C55.23,9.66,48.26,13.6,41,17.44c-6.53,3.46-13,7.46-17.63,13.34-8.6,10.8-8.12,30.21,3.81,38.39a22,22,0,0,0,6.59,4C40.14,49.09,48.31,24,63.93,5.25A1.76,1.76,0,0,0,62.1,5.27Z"
              />
              <path
                fill="#9cc925"
                d="M66.71,18.14A38,38,0,0,1,64.4,9.9a6.15,6.15,0,0,1,.2-2.51,1.74,1.74,0,0,0-.67-2.15C48.31,24,40.14,49.09,33.78,73.19A19.82,19.82,0,0,0,44.5,74.62c8.91-1.47,17.74-6.38,22.75-13.8C72.53,53,73.34,43,71.81,33.88,70.9,28.46,68.54,23.28,66.71,18.14Z"
              />
            </g>
          </svg>
        }
        fractions={1} // supporte les demi-feuilles
      />
    </div>
  );
}

export default LeafRating;
