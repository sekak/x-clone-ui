import React from 'react'
import { Image } from '@imagekit/next'

type Props = {
    width?: number;
    height?: number;
    src: string;
    alt: string;
    className?: string;
}

function ImageKit(props: Props) {
  return (
    <div>
      <Image
        className={props.className}
        urlEndpoint="https://ik.imagekit.io/hwuzsstfe"
        src={props.src}
        alt={props.alt}
        width={props.width}
        height={props.height}
        transformation={[{ width: 400, height: 400 }]}
      />
    </div>
  )
}

export default ImageKit
