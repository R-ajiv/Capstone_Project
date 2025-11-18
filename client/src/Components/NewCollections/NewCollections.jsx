import {useEffect, useState} from 'react';
import Item from '../Item/Item';
import './NewCollections.css';
import axios from 'axios';
import { FaFilter, FaTimes, FaSearch, FaLeaf, FaTh, FaList } from 'react-icons/fa';

const NewCollections = () => {
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [collections, setCollections] = useState([]);
    const [allCollections, setAllCollections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid');
    
    const [filters, setFilters] = useState({
        medicinalUse: '',
        region: '',
        type: '',
        ayushSystem: ''
    });
    
    const [activeFilters, setActiveFilters] = useState([]);

    useEffect(() => {
        fetchAllPlants();
    }, []);

    const fetchAllPlants = async () => {
        try {
            const response = await axios.get('/plant/all');
            setCollections(response.data.plants);
            setAllCollections(response.data.plants);
            setLoading(false);
        } catch (e) {
            console.error("Error fetching data:", e);
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        if (!query.trim()) {
            setCollections(allCollections);
            return;
        }
        
        try {
            const response = await axios.get(`/plant/search`, {params: {query}});
            setCollections(response.data.plants);
        } catch (error) {
            console.error('Error searching plants:', error);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const handleFilterChange = (filterName, value) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const applyFilters = async () => {
        const appliedFilters = Object.entries(filters)
            .filter(([_, value]) => value !== '')
            .map(([key, value]) => ({ key, value }));
        
        setActiveFilters(appliedFilters);

        if (appliedFilters.length === 0) {
            setCollections(allCollections);
            setIsFilterOpen(false);
            return;
        }

        try {
            const response = await axios.get(`/plant/filter`, { params: filters });
            setCollections(response.data.plants);
            setIsFilterOpen(false);
        } catch (error) {
            console.error('Error applying filters:', error);
        }
    };

    const clearFilters = () => {
        setFilters({
            medicinalUse: '',
            region: '',
            type: '',
            ayushSystem: ''
        });
        setActiveFilters([]);
        setCollections(allCollections);
        setQuery('');
    };

    const removeFilter = (filterKey) => {
        const newFilters = { ...filters, [filterKey]: '' };
        setFilters(newFilters);
        
        const newActiveFilters = activeFilters.filter(f => f.key !== filterKey);
        setActiveFilters(newActiveFilters);
        
        if (newActiveFilters.length === 0) {
            setCollections(allCollections);
        } else {
            applyFiltersWithValues(newFilters);
        }
    };

    const applyFiltersWithValues = async (filterValues) => {
        try {
            const response = await axios.get(`/plant/filter`, { params: filterValues });
            setCollections(response.data.plants);
        } catch (error) {
            console.error('Error applying filters:', error);
        }
    };

    const getFilterDisplayName = (key, value) => {
        const names = {
            medicinalUse: 'Use',
            region: 'Region',
            type: 'Type',
            ayushSystem: 'System'
        };
        return `${names[key]}: ${value}`;
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl">Loading plants...</div>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-gray-50 py-8'>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <FaLeaf className="text-green-600 text-4xl" />
                        <h1 className="text-5xl font-bold text-gray-900">Plant Collections</h1>
                    </div>
                    <p className="text-gray-600 text-lg">Explore {collections.length} medicinal plants from AYUSH systems</p>
                </div>

                {/* Search and Filter Bar */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex gap-4 mb-4">
                        <div className="flex-1 relative">
                            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input 
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Search by common or botanical name..."
                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                        <button 
                            onClick={handleSearch}
                            className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition duration-200 flex items-center gap-2"
                        >
                            <FaSearch />
                            Search
                        </button>
                        <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className={`px-8 py-3 rounded-lg font-semibold transition duration-200 flex items-center gap-2 ${
                                isFilterOpen 
                                    ? 'bg-green-600 text-white' 
                                    : 'bg-white text-green-600 border-2 border-green-600 hover:bg-green-50'
                            }`}
                        >
                            <FaFilter />
                            {isFilterOpen ? 'Close' : 'Filter'}
                        </button>
                    </div>

                    {/* Active Filters Display */}
                    {activeFilters.length > 0 && (
                        <div className="flex flex-wrap gap-2 items-center">
                            <span className="text-sm text-gray-600 font-semibold">Active Filters:</span>
                            {activeFilters.map((filter) => (
                                <span 
                                    key={filter.key}
                                    className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                                >
                                    {getFilterDisplayName(filter.key, filter.value)}
                                    <button 
                                        onClick={() => removeFilter(filter.key)}
                                        className="hover:text-green-900"
                                    >
                                        <FaTimes />
                                    </button>
                                </span>
                            ))}
                            <button 
                                onClick={clearFilters}
                                className="text-sm text-red-600 hover:text-red-700 font-semibold"
                            >
                                Clear All
                            </button>
                        </div>
                    )}
                </div>

                {/* Filter Panel */}
                {isFilterOpen && (
                    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                        <h3 className="text-xl font-bold mb-4 text-gray-900">Filter Plants</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    AYUSH System
                                </label>
                                <select
                                    value={filters.ayushSystem}
                                    onChange={(e) => handleFilterChange('ayushSystem', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                >
                                    <option value="">All Systems</option>
                                    <option value="Ayurveda">Ayurveda</option>
                                    <option value="Siddha">Siddha</option>
                                    <option value="Unani">Unani</option>
                                    <option value="Homeopathy">Homeopathy</option>
                                    <option value="Yoga & Naturopathy">Yoga & Naturopathy</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Plant Type
                                </label>
                                <select
                                    value={filters.type}
                                    onChange={(e) => handleFilterChange('type', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                >
                                    <option value="">All Types</option>
                                    <option value="Herb">Herb</option>
                                    <option value="Shrub">Shrub</option>
                                    <option value="Tree">Tree</option>
                                    <option value="Climber">Climber</option>
                                    <option value="Creeper">Creeper</option>
                                    <option value="Aquatic">Aquatic</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Climate Region
                                </label>
                                <select
                                    value={filters.region}
                                    onChange={(e) => handleFilterChange('region', e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                >
                                    <option value="">All Regions</option>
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
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Medicinal Use
                                </label>
                                <input
                                    type="text"
                                    value={filters.medicinalUse}
                                    onChange={(e) => handleFilterChange('medicinalUse', e.target.value)}
                                    placeholder="e.g., digestive, immunity"
                                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={applyFilters}
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-semibold transition duration-200"
                            >
                                Apply Filters
                            </button>
                            <button
                                onClick={clearFilters}
                                className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md font-semibold transition duration-200"
                            >
                                Reset
                            </button>
                        </div>
                    </div>
                )}

                {/* Results Header */}
                <div className="flex justify-between items-center mb-6">
                    <div className="text-gray-700">
                        <span className="font-semibold">{collections.length}</span> plants found
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded ${viewMode === 'grid' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                        >
                            <FaTh />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded ${viewMode === 'list' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                        >
                            <FaList />
                        </button>
                    </div>
                </div>

                {/* Plants Grid */}
                {collections.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-lg shadow">
                        <FaLeaf className="mx-auto text-6xl text-gray-300 mb-4" />
                        <p className="text-gray-500 text-xl">No plants found matching your criteria</p>
                        <button 
                            onClick={clearFilters}
                            className="mt-4 text-green-600 hover:text-green-700 font-semibold"
                        >
                            Clear filters and view all plants
                        </button>
                    </div>
                ) : (
                    <div className={`grid gap-6 ${
                        viewMode === 'grid' 
                            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                            : 'grid-cols-1'
                    }`}>
                        {collections.map((item) => (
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
                )}
            </div>
        </div>
    );
};

export default NewCollections;