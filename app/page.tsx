"use client";

import { gsap } from "gsap";
import { ScrambleTextPlugin } from "gsap/all";

import { useEffect, useRef, useState } from "react";

type Data = {
  data: string[];
};

type Error = {
  message: string;
};

const Home = () => {
  gsap.registerPlugin(ScrambleTextPlugin);
  const textRef = useRef(null);

  const [refetch, setRefetch] = useState(false);
  const [data, setData] = useState<Data>();
  const [isLoading, setIsloading] = useState(true);
  const [error, setError] = useState<Error>();

  useEffect(() => {
    const fetchFacts = async () => {
      try {
        const res = await fetch("https://meowfacts.herokuapp.com/ ");
        if (!res.ok) throw new Error("failed to fetch");
        const data = await res.json();
        setData(data);
      } catch (err) {
        setError(err as undefined);
      } finally {
        setIsloading(false);
      }
    };

    fetchFacts();
  }, [refetch]);

  if (error) return <p>Error : {error.message}</p>;

  gsap.to(textRef.current, {
    duration: 1,
    scrambleText: {
      text: `${data?.data}`,
      chars: "01",
      speed: 3,
      revealDelay: 0.5,
    },
  });

  return (
    <div className=" h-dvh flex items-center justify-center overflow-hidden">
      <div className="text-center">
        <button
          className="px-8 cursor-pointer mb-20 py-4 bg-neutral-500 text-white rounded-2xl"
          onClick={() => setRefetch((prev) => !prev)}
          disabled={isLoading}
        >
          {isLoading ? "Fetching ..." : "Fetch"}
        </button>
        <div className="min-w-20 w-200 min-h-30 border rounded-2xl px-5 py-5 bg-neutral-700 border-neutral-800 text-white">
          <p ref={textRef}>{data?.data}</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
