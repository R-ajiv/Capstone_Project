import './Item.css';
import {useNavigate} from 'react-router-dom';

const Item = ({id, image, common_name, scientific_name, medicinal_uses}) => {
    const navigate = useNavigate();

    const itemClickHandler = () => {
        console.log(id);
        navigate(`/plant/${id}`);
    };

    return (
        <div className='w-[275px] hover:scale-105 transform transition duration-300 ease-in-out shadow-md rounded-lg overflow-hidden' onClick={itemClickHandler}>
            {/*{console.log(image)}*/}
            <img src={image} alt={common_name}
                 className='item-image w-full h-52 object-cover'/>

            <div className='p-4 bg-white'>
                <div className='mb-2'>
                    <h6 className='text-lg font-semibold text-gray-800'>{common_name}</h6>
                </div>
                <div>
                    <h6 className='text-sm italic text-gray-600'>{scientific_name}</h6>
                </div>
                <p className="text-sm mt-3">{medicinal_uses}</p>
            </div>

        </div>
    );
}

export default Item;