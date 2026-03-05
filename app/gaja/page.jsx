'use client';
import {useState, useEffect} from 'react';
import { Navbar } from '@/components/Navbar';
export default function Gaja() {
    const [name,setname] = useState('');
    const [location,setlocation] = useState('');    
    const [contact,setcontact] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [dealers, setDealers] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [pageSize, setPageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [nextUrl, setNextUrl] = useState(null);
    const [prevUrl, setPrevUrl] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                // Update existing dealer using PATCH
                const response = await fetch(`/api/v1/gaja-dealers/${editingId}/`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ name:name, location:location, contact_info:contact }),
                });
                if (response.ok) {
                    fetchDealers();
                    setEditingId(null);
                    setname('');
                    setlocation('');
                    setcontact('');
                }
            } else {
                // Create new dealer
                const response = await fetch('/api/v1/gaja-dealers/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ name:name, location:location, contact_info:contact }),
                });
                console.log(response);
                if (response.ok) {
                    fetchDealers(1); // Refresh from first page after creation
                    setname('');
                    setlocation('');
                    setcontact('');
                }
            }
        } catch (error) {
            console.error('Error with Gaja Dealer:', error);
        }
    };
    
    const handleEdit = (dealer) => {
        setEditingId(dealer.id);
        setname(dealer.name);
        setlocation(dealer.location);
        setcontact(dealer.contact_info);
    };
    
    const handleDelete = async (dealerId) => {
        if (confirm('Are you sure you want to delete this dealer?')) {
            try {
                const response = await fetch(`/api/v1/gaja-dealers/${dealerId}/`, {
                    method: 'DELETE',
                });
                if (response.ok) {
                    fetchDealers(currentPage);
                }
            } catch (error) {
                console.error('Error deleting Gaja Dealer:', error);
            }
        }
    };
    
    const handleCancel = () => {
        setEditingId(null);
        setname('');
        setlocation('');
        setcontact('');
    };
    const fetchDealers = async (page = 1) => {
        setIsLoading(true);
        try {
            const response = await fetch(`/api/v1/gaja-dealers/?page=${page}&page_size=${pageSize}`);
            if (response.ok) {
                const data = await response.json();
                setDealers(data.results || []);
                setTotalCount(data.count || 0);
                setNextUrl(data.next);
                setPrevUrl(data.previous);
                setCurrentPage(page);
                setTotalPages(Math.ceil((data.count || 0) / pageSize));
            } else {
                console.error('Failed to fetch Gaja Dealers');
            }
        } catch (error) {
            console.error('Error fetching Gaja Dealers:', error);
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        fetchDealers(1);
    }, [pageSize]);
    
    const handlePageChange = (page) => {
        if (page > 0 && page <= totalPages) {
            fetchDealers(page);
        }
    };
    
    const handlePageSizeChange = (size) => {
        setPageSize(size);
        setCurrentPage(1);
    };

    return (
        <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 md:p-12">
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">Gaja Dealers</h1>
                    <p className="text-lg text-slate-600">Manage and track all Gaja dealers in your network</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-6">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6">{editingId ? 'Edit Dealer' : 'Add New Dealer'}</h2>
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                                        Dealer Name
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        id="name"
                                        placeholder="Enter dealer name"
                                        value={name}
                                        onChange={(e) => setname(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="location" className="block text-sm font-semibold text-slate-700 mb-2">
                                        Location
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"    
                                        id="location"
                                        placeholder="Enter location"
                                        value={location}
                                        onChange={(e) => setlocation(e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contact" className="block text-sm font-semibold text-slate-700 mb-2">
                                        Contact Information
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                        id="contact"
                                        placeholder="Enter contact details"
                                        value={contact}
                                        onChange={(e) => setcontact(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="flex gap-3">
                                    <button 
                                        type="submit" 
                                        className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition transform hover:scale-105 active:scale-95"
                                    >
                                        {editingId ? '✓ Update' : '+ Add Dealer'}
                                    </button>
                                    {editingId && (
                                        <button 
                                            type="button" 
                                            onClick={handleCancel}
                                            className="flex-1 bg-gray-400 text-white font-semibold py-3 rounded-lg hover:bg-gray-500 transition"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>
                    
                    {/* Dealers List Section */}
                    <div className="lg:col-span-2">
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-slate-900">All Dealers</h2>
                                <div className="flex items-center gap-2">
                                    <label className="text-sm font-semibold text-slate-700">Per page:</label>
                                    <select 
                                        value={pageSize}
                                        onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                                        className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value={2}>2</option>
                                        <option value={5}>5</option>
                                        <option value={10}>10</option>
                                        <option value={20}>20</option>
                                        <option value={50}>50</option>
                                    </select>
                                </div>
                            </div>
                            
                            {isLoading ? (
                                <div className="bg-white rounded-xl shadow-md border border-slate-200 p-12 text-center">
                                    <p className="text-slate-500 text-lg">Loading dealers...</p>
                                </div>
                            ) : dealers && dealers.length > 0 ? (
                                <>
                                    <div className="grid gap-4">
                                        {dealers.map((dealer) => (
                                        <div 
                                            key={dealer.id} 
                                            className="bg-white rounded-xl shadow-md hover:shadow-lg transition border border-slate-200 p-6 hover:border-blue-300"
                                        >
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex-1">
                                                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                                                        {dealer.name}
                                                    </h3>
                                                    <div className="space-y-2">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-slate-600 font-semibold">📍 Location:</span>
                                                            <span className="text-slate-700">{dealer.location}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-slate-600 font-semibold">📞 Contact:</span>
                                                            <span className="text-slate-700">{dealer.contact_info}</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-2 mt-4">
                                                        <button
                                                            onClick={() => handleEdit(dealer)}
                                                            className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold text-sm"
                                                        >
                                                            ✏️ Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(dealer.id)}
                                                            className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition font-semibold text-sm"
                                                        >
                                                            🗑️ Delete
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="flex-shrink-0 bg-blue-100 rounded-lg p-3">
                                                    <span className="text-2xl">🏪</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    </div>
                                    
                                    {/* Pagination Controls */}
                                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-xl shadow-md border border-slate-200 p-6">
                                        <div className="text-sm text-slate-600">
                                            Showing <span className="font-semibold">{(currentPage - 1) * pageSize + 1}</span> to <span className="font-semibold">{Math.min(currentPage * pageSize, totalCount)}</span> of <span className="font-semibold">{totalCount}</span> dealers
                                        </div>
                                        
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => handlePageChange(currentPage - 1)}
                                                disabled={currentPage === 1 || isLoading}
                                                className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold"
                                            >
                                                ← Previous
                                            </button>
                                            
                                            <div className="flex gap-1">
                                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                                    <button
                                                        key={page}
                                                        onClick={() => handlePageChange(page)}
                                                        disabled={isLoading}
                                                        className={`px-3 py-2 rounded-lg font-semibold transition ${currentPage === page ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'} disabled:opacity-50`}
                                                    >
                                                        {page}
                                                    </button>
                                                ))}
                                            </div>
                                            
                                            <button
                                                onClick={() => handlePageChange(currentPage + 1)}
                                                disabled={currentPage === totalPages || isLoading}
                                                className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold"
                                            >
                                                Next →
                                            </button>
                                        </div>
                                        
                                        <div className="text-sm text-slate-600">
                                            Page <span className="font-semibold">{currentPage}</span> of <span className="font-semibold">{totalPages}</span>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="bg-white rounded-xl shadow-md border border-slate-200 p-12 text-center">
                                    <p className="text-slate-500 text-lg">No dealers added yet. Create one to get started!</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>      
        
        </>
    );
}