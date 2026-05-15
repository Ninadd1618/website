import Confetti from "react-confetti";

export default function ConfettiExplosion() {
  return (
    <Confetti
      width={window.innerWidth}
      height={window.innerHeight}
      recycle={false}
      numberOfPieces={500}
    />
  );
}