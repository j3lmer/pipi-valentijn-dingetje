"use client";
import { useState } from "react";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "nej",
      "weet je het zeker?",
      "wat nou als ik zeg dat je maar een heel klein beetje stinky bent",
      "alsjeblieeefje",
      "oke nou ja zeg dan niet hoor...",
      "wat nou als ik je een kusje geef?",
      "of we samen een serie kijken zometeen?",
      "m-mmaar..",
      "ik ga nog veel meer stinken anders",
      "oke jij krijgt billenkoek",
      "pipi straks wordt ik nog verdrietig!!",
      "*pruillipt*",
      ":((((",
      "OMG PIPI KOM OP",
      "nouja zeg",
      "nee >:(",
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="-mt-16 flex h-screen flex-col items-center justify-center">
      {yesPressed ? (
        <>
          <img src="https://media.tenor.com/unLRYz7D3iMAAAAj/yippee.gif" />
          <div className="my-4 text-4xl font-bold">OWYEAAAA BACK IN THE GAMEEE..... !! wooooohoohohoohooo</div>
        </>
      ) : (
        <>
          <img
            className="h-[200px]"
            src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fgifdb.com%2Fimages%2Fhigh%2Fstinky-498-x-278-gif-iifvyms506sith65.gif&f=1&nofb=1&ipt=41989fe14938a674d19d600bdee199f2332d56915bb1ff89aacfa4df26f1234f"
          />

          <div className="flex items-center">
            <h1 className="my-4 text-3xl">wil de lieve stinkymevrouw wel mijn valentijn zijn pweaaaseeee!???!!!?!</h1>
          </div>
          <div className="flex items-center">
            <button
              className={`mr-4 rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-700`}
              style={{ fontSize: yesButtonSize }}
              onClick={() => setYesPressed(true)}
            >
              jaaaaa :3
            </button>
            <button
              onClick={handleNoClick}
              className=" rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
            >
              {noCount === 0 ? "nee jij stinkt ew" : getNoButtonText()}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
