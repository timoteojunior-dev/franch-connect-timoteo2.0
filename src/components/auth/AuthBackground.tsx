const floatingWords = [
  ["Bonjour", "word-1"],
  ["Salut", "word-2"],
  ["Merci", "word-3"],
  ["Bienvenue", "word-4"],
  ["S'il vous plaît", "word-5"],
  ["À bientôt", "word-6"],
  ["Au revoir", "word-7"],
  ["Enchanté(e)", "word-8"],
  ["Comment ça va ?", "word-9"],
  ["Bon appétit", "word-10"],
];

export function AuthBackground() {
  return (
    <div className="fc-auth-background" aria-hidden="true">
      <div className="fc-auth-french-words">
        {floatingWords.map(([word, position]) => (
          <span className={`fc-auth-word ${position}`} key={word}>
            {word}
          </span>
        ))}
        {["é", "è", "ê", "ç", "à", "ù", "ô"].map((letter, index) => (
          <span className={`fc-auth-letter letter-${index + 1}`} key={`${letter}-${index}`}>
            {letter}
          </span>
        ))}
      </div>
      <span className="fc-auth-bubble bubble-one">Bonjour !</span>
      <span className="fc-auth-bubble bubble-two">Olá !</span>
      <svg className="fc-auth-paris" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax meet">
        <path d="M0 278h1200v22H0zM0 244h72v34H0zm80-24h42v58H80zm54 13h68v45h-68zm78-29h45v74h-45zm56 14h80v60h-80zm92-35h33v95h-33zm45 22h58v73h-58zm72-27h37v100h-37zm48 24h34v76h-34zm210-8h54v84h-54zm65-34h32v118h-32zm44 18h76v100h-76zm86-26h42v126h-42zm54 27h70v99h-70zm80 7h64v92h-64zm73-19h46v111h-46zm60 24h81v87h-81zm90-13h58v100h-58zm72 18h67v82h-67z" />
        <path
          d="M600 278h-64l17-16-16-9 24-15 5-28 11-27 8-35-5-42 9-27-6-25 16-39 16 39-6 25 9 27-5 42 8 35 11 27 5 28 24 15-16 9 17 16h-62zm-39-105h78m-91 35h104m-119 31h134m-141 21h148"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="6"
        />
        <path d="M104 237h44v8h-44zm346-26h42v8h-42zm671 0h44v8h-44z" />
      </svg>
    </div>
  );
}
