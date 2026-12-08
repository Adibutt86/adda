// Technical line drawings for the product pages.
export default function DetailDrawing({ name }: { name: string }) {
  if (name === "wall") {
    return (
      <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square" aria-hidden="true">
        <g stroke="#DCE1E8" strokeWidth="2.5">
          <rect className="draw" x="20" y="20" width="280" height="150" />
          <path className="draw" d="M20 27h280M20 163h280" />
          <path className="draw" d="M58 27v136M96 27v136M134 27v136M266 27v136" />
          <path
            className="draw"
            d="M150 27v136M250 27v136M150 46h100M150 52h100M175 27v19M200 27v19M225 27v19M150 128h100M175 128v35M200 128v35M225 128v35"
          />
        </g>
        <rect className="draw" x="156" y="58" width="88" height="64" stroke="#FF0095" strokeWidth="3" />
        <g stroke="#FFD000" strokeWidth="1.5">
          <path className="draw" d="M20 186h280M20 180v12M300 180v12" />
        </g>
      </svg>
    );
  }
  if (name === "truss") {
    return (
      <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
        <g stroke="#DCE1E8" strokeWidth="2.5">
          <path className="draw" d="M8 166 160 52 312 166" />
          <path className="draw" d="M24 154h272" />
        </g>
        <path className="draw" d="M86 107l27 47 47-102 47 102 27-47" stroke="#FF0095" strokeWidth="3" />
        <g stroke="#FFD000" strokeWidth="1.5">
          <path className="draw" d="M24 186h272M24 180v12M296 180v12" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 200" fill="none" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
      <g stroke="#DCE1E8" strokeWidth="2.5">
        <rect className="draw" x="14" y="58" width="292" height="14" />
        <rect className="draw" x="14" y="128" width="292" height="14" />
      </g>
      <path
        className="draw"
        d="M24 72 46 128 68 72 90 128 112 72 134 128 156 72 178 128 200 72 222 128 244 72 266 128 288 72"
        stroke="#FF0095"
        strokeWidth="3"
      />
      <g stroke="#FFD000" strokeWidth="1.5">
        <path className="draw" d="M14 172h292M14 166v12M306 166v12" />
      </g>
    </svg>
  );
}
