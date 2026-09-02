import { useEffect, useState } from "react";

import { motion, useAnimate } from "framer-motion";

import {
  scene1,
  scene1Stagger,
  scene2,
  scene3at,
  scene3shape1TotalDuration,
  scene3shape2TotalDuration,
  scene3shape3Durations as scene3d,
} from "./constants";

const ThirdShape = () => {
  const [scope, animate] = useAnimate();
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // scene1
    animate([[".svg1", { y: -10 }, { ...scene1, delay: scene1Stagger * 2 }]]);
    // scene2
    animate([[".svg1", { x: 0 }, { ...scene2 }]]);
    // scene3: ㅂ 획순 - 좌측 세로 → 우측 세로 → 중간 가로 → 하단 가로
    animate([
      [
        ".path1",
        { x: 0 },
        {
          duration: scene3d.moveX1,
          at: scene3at,
          delay: scene3shape1TotalDuration + scene3shape2TotalDuration,
          ease: "easeOut",
          type: "spring",
        },
      ],
      [".path1", { pathLength: 1 }, { duration: scene3d.pathLength1, at: "-0.3", ease: "easeOut", type: "spring" }],
      [".path2", { pathLength: 1 }, { duration: scene3d.pathLength1, ease: "easeOut", type: "spring" }],
      [".path3", { pathLength: 1 }, { duration: scene3d.scaleUp1, ease: "easeOut", type: "spring" }],
      [".path4", { pathLength: 1 }, { duration: scene3d.scaleUp1, ease: "easeOut", type: "spring" }],
    ]).then(() => setIsDone(true));
  }, []);

  return (
    <motion.div
      ref={scope}
      style={{ width: "fit-content", zIndex: 1 }}
      whileHover={isDone ? { y: -30 } : undefined}
      whileTap={isDone ? { scale: 0.9 } : undefined}
      transition={{ duration: 0.1, type: "spring", damping: 7, bounce: 0.25 }}
    >
      <motion.svg
        className="svg1"
        width="200"
        height="200"
        viewBox="0 0 200 200"
        fill="none"
        style={{ x: -150, y: 300 }}
      >
        {/* ㅂ: 좌측 세로획 */}
        <motion.path
          className="path1"
          d="M 60 55 L 60 145"
          stroke="#40382D"
          strokeWidth="45"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={0}
          x={-50}
        />
        {/* ㅂ: 우측 세로획 */}
        <motion.path
          className="path2"
          d="M 140 55 L 140 145"
          stroke="#40382D"
          strokeWidth="45"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={0}
        />
        {/* ㅂ: 중간 가로획 */}
        <motion.path
          className="path3"
          d="M 60 100 L 140 100"
          stroke="#40382D"
          strokeWidth="45"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={0}
        />
        {/* ㅂ: 하단 가로획 */}
        <motion.path
          className="path4"
          d="M 60 145 L 140 145"
          stroke="#40382D"
          strokeWidth="45"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={0}
        />
      </motion.svg>
    </motion.div>
  );
};

export default ThirdShape;
