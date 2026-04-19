import React from "react";
import { IKContext, IKImage } from 'imagekitio-react';

const Image = ({src,className,w,h,alt}) => {
  return (
    <div>
      <IKImage
        urlEndpoint={import.meta.env.VITE_IK_ENDPOINT_URL}
        path={src}
        className={className}
        loading="lazy"
        lqip={{ active: true, quality:20 }}
        width={w}
        height={h}
        alt={alt}
        transformation={[
          {
            height: h,
            width: w,
          },
        ]}
      />
    </div>
  );
};

export default Image;
