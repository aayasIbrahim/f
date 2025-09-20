import React from 'react';
import Image from 'next/image';

interface ServiceProps {
  imgSrc: string;
  heading: string;
  paragraph: string;
}

const Service: React.FC<ServiceProps> = ({ imgSrc, heading, paragraph }) => {
  return (
    <div className="flex flex-col shadow-md space-y-2 p-2 max-w-xl">
      {/* Top Row: Image + Heading */}
      <div className="flex items-center space-x-4 mb-2">
        <div className="flex-shrink-0 bg-yellow-400 p-2">
          <Image
            src={imgSrc}
            alt={heading}
            width={80}
            height={80}
            className=" object-cover"
          />
        </div>
        <h2 className="text-[28px] leading-[36px] font-semibold text-gray-900">
          {heading}
        </h2>
      </div>

      {/* Paragraph */}
      <p className="text-gray-700 text-base text-[18px] py-12">{paragraph}</p>
    </div>
  );
};

export default Service;
