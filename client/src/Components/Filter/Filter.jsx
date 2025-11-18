import {useState} from 'react';

const Filter = ({handleApplyFilters}) => {
    const [medicinalUse, setMedicinalUse] = useState('');
    const [region, setRegion] = useState('');
    const [type, setType] = useState('');

    const handleFilterChange = () => {
        handleApplyFilters({medicinalUse, region, type});
    };

    return (
        <div className="w-[25%] absolute right-32 z-50 bg-slate-200 shadow p-8 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Filter Options</h2>
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Medicinal Uses</label>
                <select
                    value={medicinalUse}
                    onChange={(e) => setMedicinalUse(e.target.value)}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                >
                    <option value="">Select</option>
                    <option value="digestive">Digestive Health</option>
                    <option value="immunity">Immunity</option>
                    <option value="skin">Skin Care</option>
                    <option value="respiratory">Respiratory Health</option>
                    <option value="cardiovascular">Cardiovascular Health</option>
                    <option value="diabetes">Diabetes Management</option>
                    <option value="arthritis">Arthritis Relief</option>
                    <option value="mental-health">Mental Health</option>
                    <option value="anti-inflammatory">Anti-inflammatory</option>
                    <option value="antioxidant">Antioxidant</option>
                    <option value="pain-relief">Pain Relief</option>
                    <option value="weight-loss">Weight Loss</option>
                    <option value="detoxification">Detoxification</option>
                    <option value="sleep-aid">Sleep Aid</option>
                    <option value="energy-boost">Energy Boost</option>
                </select>
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Region</label>
                <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                >
                    <option value="">Select</option>
                    <option value="andhra-pradesh">Andhra Pradesh</option>
                    <option value="arunachal-pradesh">Arunachal Pradesh</option>
                    <option value="assam">Assam</option>
                    <option value="bihar">Bihar</option>
                    <option value="chhattisgarh">Chhattisgarh</option>
                    <option value="goa">Goa</option>
                    <option value="gujarat">Gujarat</option>
                    <option value="haryana">Haryana</option>
                    <option value="himachal-pradesh">Himachal Pradesh</option>
                    <option value="jharkhand">Jharkhand</option>
                    <option value="karnataka">Karnataka</option>
                    <option value="kerala">Kerala</option>
                    <option value="madhya-pradesh">Madhya Pradesh</option>
                    <option value="maharashtra">Maharashtra</option>
                    <option value="manipur">Manipur</option>
                    <option value="meghalaya">Meghalaya</option>
                    <option value="mizoram">Mizoram</option>
                    <option value="nagaland">Nagaland</option>
                    <option value="odisha">Odisha</option>
                    <option value="punjab">Punjab</option>
                    <option value="rajasthan">Rajasthan</option>
                    <option value="sikkim">Sikkim</option>
                    <option value="tamil-nadu">Tamil Nadu</option>
                    <option value="telangana">Telangana</option>
                    <option value="tripura">Tripura</option>
                    <option value="uttar-pradesh">Uttar Pradesh</option>
                    <option value="uttarakhand">Uttarakhand</option>
                    <option value="west-bengal">West Bengal</option>
                    <option value="andaman-nicobar">Andaman and Nicobar Islands</option>
                    <option value="chandigarh">Chandigarh</option>
                    <option value="dadra-nagar-haveli-daman-diu">Dadra and Nagar Haveli and Daman and Diu</option>
                    <option value="delhi">Delhi</option>
                    <option value="lakshadweep">Lakshadweep</option>
                    <option value="puducherry">Puducherry</option>
                </select>
            </div>
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                >
                    <option value="">Select</option>
                    <option value="ayurveda">Ayurveda</option>
                    <option value="yoga-naturopathy">Yoga & Naturopathy</option>
                    <option value="unani">Unani</option>
                    <option value="siddha">Siddha</option>
                    <option value="homeopathy">Homeopathy</option>
                    <option value="herb">Herb</option>
                    <option value="shrub">Shrub</option>
                    <option value="tree">Tree</option>
                </select>
            </div>
            <button
                onClick={handleFilterChange}
                className="mt-4 w-full py-2 px-4 bg-green-600 text-white rounded-md"
            >
                Apply Filters
            </button>
            {/*<button*/}
            {/*    onClick={removeFilter}*/}
            {/*    className="mt-4 w-full py-2 px-4 bg-red-600 text-white rounded-md"*/}
            {/*>*/}
            {/*    Apply Filters*/}
            {/*</button>*/}
        </div>
        // <div className="relative">
        //     <div className="absolute w-[85%] bg-slate-200 shadow p-8 rounded-lg mt-2">
        //         <h2 className="text-xl font-semibold mb-4">Filter Options</h2>
        //         <div className="mb-4">
        //             <label className="block text-sm font-medium text-gray-700">Medicinal Uses</label>
        //             <select
        //                 value={medicinalUse}
        //                 onChange={(e) => setMedicinalUse(e.target.value)}
        //                 className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
        //             >
        //                 <option value="">Select</option>
        //                 <option value="digestive">Digestive Health</option>
        //                 <option value="immunity">Immunity</option>
        //                 {/* Add other options here */}
        //             </select>
        //         </div>
        //         <div className="mb-4">
        //             <label className="block text-sm font-medium text-gray-700">Region</label>
        //             <select
        //                 value={region}
        //                 onChange={(e) => setRegion(e.target.value)}
        //                 className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
        //             >
        //                 <option value="">Select</option>
        //                 <option value="andhra-pradesh">Andhra Pradesh</option>
        //                 {/* Add other options here */}
        //             </select>
        //         </div>
        //         <div className="mb-4">
        //             <label className="block text-sm font-medium text-gray-700">Type</label>
        //             <select
        //                 value={type}
        //                 onChange={(e) => setType(e.target.value)}
        //                 className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
        //             >
        //                 <option value="">Select</option>
        //                 <option value="ayurveda">Ayurveda</option>
        //                 {/* Add other options here */}
        //             </select>
        //         </div>
        //         <button
        //             onClick={handleFilterChange}
        //             className="mt-4 w-full py-2 px-4 bg-green-600 text-white rounded-md"
        //         >
        //             Apply Filters
        //         </button>
        //     </div>
        // </div>
    );
};

export default Filter;