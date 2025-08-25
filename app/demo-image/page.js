import Image from "next/image";
import image1 from "../../public/kiril-krsteski-dw21nYHrCx4-unsplash.jpg"
import image2 from "@/public/pexels-sandro-tedeschini-694018589-18071152.jpg"

export default function Page() {
    return (
        <>
            <p>Local SVG image, image display width specified</p>
            <Image
                src="/next.svg"
                alt="Next.js logo"
                width={180}
                height={38}
                priority
            />
            <p>Local image, image display width specified</p>
            <Image
                src="/kiril-krsteski-dw21nYHrCx4-unsplash.jpg"
                alt="Picture of a mountain"
                width={400}
                height={600}
            ></Image>
           
            <p>Local image, imported as component using absolute path, image width not specified but fits size of container</p>
            <div className="w-lg">
                <Image
                src={image1}
                alt="Picture of a mountain"
            ></Image>
            </div>

            <p>Local image, imported as component using alias, image width not specified but fits size of container</p>
            <div className="w-lg">
                <Image
                src={image2}
                alt="Picture of a mountain"
            ></Image>
            </div>

            <p>Local image, imported as component, image width not specified, no container</p>
            <Image
                src={image1}
                alt="Picture of a mountain"
            ></Image>

            
        </>
    )
}

