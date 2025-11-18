import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [plants, setPlants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedPlant, setSelectedPlant] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        fetchPlants();
    }, []);

    const fetchPlants = async () => {
        try {
            const response = await axios.get('/plant/all');
            setPlants(response.data.plants);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching plants:', error);
            setLoading(false);
        }
    };

    const handleDelete = async (plantId) => {
        if (!window.confirm('Are you sure you want to delete this plant?')) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            await axios.delete(`/plant/delete/${plantId}`, {
                headers: { 'auth-token': token }
            });
            alert('Plant deleted successfully!');
            fetchPlants();
        } catch (error) {
            console.error('Error deleting plant:', error);
            alert(error.response?.data?.message || 'Failed to delete plant');
        }
    };

    const handleEdit = (plant) => {
        setSelectedPlant(plant);
        setShowEditModal(true);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition duration-200"
                    >
                        + Add New Plant
                    </button>
                </div>

                <div className="bg-white shadow-md rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Image
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Botanical Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Common Names
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        AYUSH System
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Type
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {plants.map((plant) => (
                                    <tr key={plant._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <img
                                                src={plant.plantImage}
                                                alt={plant.common_names}
                                                className="h-12 w-12 rounded-lg object-cover"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900 italic">
                                                {plant.botanical_name}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900">{plant.common_names}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                {plant.ayush_system || 'Ayurveda'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{plant.type || 'N/A'}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-3">
                                            <button
                                                onClick={() => handleEdit(plant)}
                                                className="text-blue-600 hover:text-blue-900"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(plant._id)}
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {showAddModal && (
                <PlantFormModal
                    isOpen={showAddModal}
                    onClose={() => setShowAddModal(false)}
                    onSuccess={fetchPlants}
                />
            )}

            {showEditModal && (
                <PlantFormModal
                    isOpen={showEditModal}
                    onClose={() => {
                        setShowEditModal(false);
                        setSelectedPlant(null);
                    }}
                    onSuccess={fetchPlants}
                    plant={selectedPlant}
                />
            )}
        </div>
    );
};

const PlantFormModal = ({ isOpen, onClose, onSuccess, plant = null }) => {
    const isEdit = Boolean(plant);
    const [formData, setFormData] = useState({
        botanical_name: plant?.botanical_name || '',
        common_names: plant?.common_names || '',
        habitat: plant?.habitat || '',
        medicinal_uses: plant?.medicinal_uses || '',
        cultivation_methods: plant?.cultivation_methods || '',
        description: plant?.description || '',
        plantImage: plant?.plantImage || '',
        category: plant?.category?.join(', ') || '',
        threeDModel: plant?.threeDModel || '',
        parts_used: plant?.parts_used?.join(', ') || '',
        benefits: plant?.benefits?.join(', ') || '',
        geographical_availability: plant?.geographical_availability?.join(', ') || '',
        ayush_system: plant?.ayush_system || 'Ayurveda',
        region: plant?.region || '',
        type: plant?.type || ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            ...formData,
            category: formData.category.split(',').map(c => c.trim()).filter(Boolean),
            parts_used: formData.parts_used ? formData.parts_used.split(',').map(p => p.trim()).filter(Boolean) : [],
            benefits: formData.benefits ? formData.benefits.split(',').map(b => b.trim()).filter(Boolean) : [],
            geographical_availability: formData.geographical_availability ? formData.geographical_availability.split(',').map(g => g.trim()).filter(Boolean) : []
        };

        try {
            const token = localStorage.getItem('token');
            const url = isEdit ? `/plant/edit/${plant._id}` : '/plant/add';
            const method = isEdit ? 'put' : 'post';

            await axios[method](url, payload, {
                headers: { 'auth-token': token }
            });

            alert(`Plant ${isEdit ? 'updated' : 'added'} successfully!`);
            onSuccess();
            onClose();
        } catch (error) {
            console.error('Error saving plant:', error);
            alert(error.response?.data?.error || `Failed to ${isEdit ? 'update' : 'add'} plant`);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
            <div className="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 my-8 max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold mb-6">{isEdit ? 'Edit' : 'Add'} Plant</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Botanical Name *
                            </label>
                            <input
                                type="text"
                                name="botanical_name"
                                value={formData.botanical_name}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Common Names *
                            </label>
                            <input
                                type="text"
                                name="common_names"
                                value={formData.common_names}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                AYUSH System *
                            </label>
                            <select
                                name="ayush_system"
                                value={formData.ayush_system}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            >
                                <option value="Ayurveda">Ayurveda</option>
                                <option value="Siddha">Siddha</option>
                                <option value="Unani">Unani</option>
                                <option value="Homeopathy">Homeopathy</option>
                                <option value="Yoga & Naturopathy">Yoga & Naturopathy</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Type
                            </label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            >
                                <option value="">Select Type</option>
                                <option value="Herb">Herb</option>
                                <option value="Shrub">Shrub</option>
                                <option value="Tree">Tree</option>
                                <option value="Climber">Climber</option>
                                <option value="Creeper">Creeper</option>
                                <option value="Aquatic">Aquatic</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Region
                            </label>
                            <select
                                name="region"
                                value={formData.region}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            >
                                <option value="">Select Region</option>
                                <option value="Tropical">Tropical</option>
                                <option value="Subtropical">Subtropical</option>
                                <option value="Temperate">Temperate</option>
                                <option value="Arid">Arid</option>
                                <option value="Alpine">Alpine</option>
                                <option value="Coastal">Coastal</option>
                                <option value="Mediterranean">Mediterranean</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Category (comma separated) *
                            </label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                                placeholder="e.g., Medicinal, Aromatic"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Habitat *
                        </label>
                        <textarea
                            name="habitat"
                            value={formData.habitat}
                            onChange={handleChange}
                            required
                            rows="2"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Medicinal Uses *
                        </label>
                        <textarea
                            name="medicinal_uses"
                            value={formData.medicinal_uses}
                            onChange={handleChange}
                            required
                            rows="2"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Benefits (comma separated)
                        </label>
                        <textarea
                            name="benefits"
                            value={formData.benefits}
                            onChange={handleChange}
                            rows="2"
                            placeholder="e.g., Anti-inflammatory, Digestive aid"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Parts Used (comma separated)
                        </label>
                        <input
                            type="text"
                            name="parts_used"
                            value={formData.parts_used}
                            onChange={handleChange}
                            placeholder="e.g., leaves, roots, flowers"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Geographical Availability (comma separated)
                        </label>
                        <input
                            type="text"
                            name="geographical_availability"
                            value={formData.geographical_availability}
                            onChange={handleChange}
                            placeholder="e.g., India, Southeast Asia"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Cultivation Methods *
                        </label>
                        <textarea
                            name="cultivation_methods"
                            value={formData.cultivation_methods}
                            onChange={handleChange}
                            required
                            rows="2"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description *
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows="3"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Plant Image URL *
                        </label>
                        <input
                            type="url"
                            name="plantImage"
                            value={formData.plantImage}
                            onChange={handleChange}
                            required
                            placeholder="https://example.com/plant.jpg"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            3D Model URL *
                        </label>
                        <input
                            type="url"
                            name="threeDModel"
                            value={formData.threeDModel}
                            onChange={handleChange}
                            required
                            placeholder="https://example.com/model.glb"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    <div className="flex justify-end space-x-4 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                        >
                            {isEdit ? 'Update' : 'Add'} Plant
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminDashboard;

