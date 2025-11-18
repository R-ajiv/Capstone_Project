import React, { useState, useEffect } from 'react';
import Item from '../Item/Item';
import axios from 'axios';
import { FaLeaf } from 'react-icons/fa';

const Popular = () => {
    const [popularPlants, setPopularPlants] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPopularPlants = async () => {
            try {
                const response = await axios.get('/plant/all');
                setPopularPlants(response.data.plants.slice(0, 4));
                setLoading(false);
            } catch (error) {
                console.error('Error fetching popular plants:', error);
                setLoading(false);
            }
        };
        fetchPopularPlants();
    }, []);

    if (loading) {
        return <div className="text-center py-12">Loading...</div>;
    }

    return (
        <div className='py-16 bg-white'>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <FaLeaf className="text-green-600 text-3xl" />
                        <h2 className="text-4xl font-bold text-gray-900">Featured Medicinal Plants</h2>
                    </div>
                    <p className="text-gray-600 text-lg">Discover powerful natural remedies for better health</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {popularPlants.map((item) => (
                        <Item
                            key={item._id}
                            id={item._id}
                            image={item.plantImage}
                            common_name={item.common_names}
                            scientific_name={item.botanical_name}
                            medicinal_uses={item.medicinal_uses}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Popular;