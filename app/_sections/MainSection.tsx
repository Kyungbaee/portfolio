"use client";

import Image from "next/image";

import FirstShape from "@/_components/MotionShapes/FirstShape";
import SecondShape from "@/_components/MotionShapes/SecondShape";
import ThirdShape from "@/_components/MotionShapes/ThirdShape";

const MainSection = () => {
  return (
    <div id="main" className="w-full pb-28 flex flex-col items-center">
      <div className="z-40 mt-6 md:mt-8 mb-2">
        <Image
          src="/assets/company/hyundaiAutoEver.png"
          alt="현대오토에버"
          width={640}
          height={360}
          className="w-80 md:w-[28rem] h-auto object-contain"
          priority
        />
      </div>

      <div className="w-full relative flex justify-center scale-[32%] sm:scale-[40%] origin-bottom">
        <FirstShape />
        <SecondShape />
        <ThirdShape />
      </div>

      <h1 className="w-full p-6 md:p-8 bg-sand z-40">
        안녕하세요,
        <br />
        흐름을 최적화하는
        <br />
        백엔드 개발자 <em>김경배</em>입니다.
      </h1>

      <p className="text-center text-base md:text-lg font-normal text-gray-400 break-keep mb-6 md:mb-8">
        데이터의 흐름을 읽어 병목을 분석하고 해결합니다.
        <br />
        C++의 성능, Java의 안정성, Python의 유연함으로 서비스 트래픽에 맞춰
        <br />
        시스템 성능을 최적화하는 백엔드 개발자입니다.
      </p>
    </div>
  );
};

export default MainSection;
