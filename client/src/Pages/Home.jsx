import React from 'react' ;
import Hero from '../Components/Hero/Hero';
import Popular from '../Components/Popular/Popular';
import Veda from '../Components/veda/veda';
import NewCollections from '../Components/NewCollections/NewCollections';
import NewsLetter from '../Components/NewsLetter/NewsLetter';
import Gallery from '../Components/Gallery/Gallery';

const Home = () => {
    return(
        <div >
            <Hero/>
            <Popular/>
            <Veda/>
            {/* <NewCollections/> */}
            {/* <NewsLetter/> */}
            <Gallery/>
            {/* <ModelViewer modelPath={'/plant.glb'}></ModelViewer> */}
        </div>
    );
}

export default Home;