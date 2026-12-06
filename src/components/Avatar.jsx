import { useState } from "react";

export default function Avatar() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative mx-auto size-52 shrink-0 rounded-full bg-gradient-to-br from-glow via-violet to-lilac p-[3px] shadow-[0_0_34px_rgba(168,85,247,.55)] md:size-72">
      {failed ? (
        <div className="flex size-full items-center justify-center rounded-full bg-panel font-display text-7xl text-lilac">
          S
        </div>
      ) : (
        <img
          src="./foto.jpg"
          alt="Stella"
          onError={() => setFailed(true)}
          className="size-full rounded-full bg-panel object-cover"
        />
      )}
    </div>
  );
}
