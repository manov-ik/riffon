import React, { useEffect, useState } from "react";
import Feed from "../components/Feed";

const Home = () => {
  const arr = localStorage.getItem("interest");
  const data = arr.split(",").map((item) => item.trim().replace(/^"|"$/g, ""));
  const [riffs, setRiffs] = useState(["Loading"]);

  function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  const [select, setSelect] = useState("");

  function shuffle(array) {
    let currentIndex = array.length;

    // While there remain elements to shuffle...
    while (currentIndex != 0) {
      // Pick a remaining element...
      let randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;

      // And swap it with the current element.
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex],
      ];
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      setSelect(getRandomItem(data));
      console.log(select);
      try {
        const res = await fetch(
          `https://itunes.apple.com/search?term=${select}&entity=song&limit=50`,
        ).then((res) => res.json());
        const riffs = res.results;
        console.log("before ", riffs);
        shuffle(riffs);
        console.log("after ", riffs);

        setRiffs(riffs);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [select]);

  return (
    <div>
      <Feed data={riffs} feed={select} />
    </div>
  );
};

export default Home;
