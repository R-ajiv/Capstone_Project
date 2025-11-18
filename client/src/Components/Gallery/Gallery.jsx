import image1 from '../../../public/assets/image1.png'
import image2 from '../../../public/assets/image2.png'
import image3 from '../../../public/assets/image3.png'
import image4 from '../../../public/assets/image4.png'
import image5 from '../../../public/assets/image5.png'
import image6 from '../../../public/assets/image6.png'

const Gallery = () => {
return (
    <section className="text-gray-600 body-font -mt-28">
        <div className="container px-5 py-24 mx-auto flex flex-col items-center">
            <h1 className="sm:text-4xl text-3xl font-medium title-font text-gray-900 mb-8 mt-2 text-center">Gallery</h1>
            <div className="flex flex-wrap md:-m-2 -m-1 justify-center">
                <div className="flex flex-wrap w-1/3 justify-center">
                    <div className="md:p-2 p-1 w-1/2">
                        <img alt="gallery" className="w-full object-cover h-full object-center block transform transition duration-500 hover:scale-105 rounded-lg" src={image1} />
                    </div>
                    <div className="md:p-2 p-1 w-1/2">
                        <img alt="gallery" className="w-full object-cover h-full object-center block transform transition duration-500 hover:scale-105 rounded-lg" src={image2} />
                    </div>
                    <div className="md:p-2 p-1 w-full">
                        <img alt="gallery" className="w-full h-full object-cover object-center block transform transition duration-500 hover:scale-105 rounded-lg" src={image3} />
                    </div>
                </div>
                <div className="flex flex-wrap w-1/3 justify-center">
                    <div className="md:p-2 p-1 w-full">
                        <img alt="gallery" className="w-full h-full object-cover object-center block transform transition duration-500 hover:scale-105 rounded-lg" src={image4} />
                    </div>
                    <div className="md:p-2 p-1 w-1/2">
                        <img alt="gallery" className="w-full object-cover h-full object-center block transform transition duration-500 hover:scale-105 rounded-lg" src={image5} />
                    </div>
                    <div className="md:p-2 p-1 w-1/2">
                        <img alt="gallery" className="w-full object-cover h-full object-center block transform transition duration-500 hover:scale-105 rounded-lg" src={image6} />
                    </div>
                </div>
            </div>
        </div>
    </section>
)
}

export default Gallery