import React from 'react';
import { createRoot } from 'react-dom/client';
import ProductList from './ProductList';
import { FiPackage } from 'react-icons/fi';

function App() {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">
            {/* Header */}
            <header className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-8 py-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-white border-2 border-gray-900 p-2 rounded-lg">
                            <FiPackage className="text-gray-900 text-2xl" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Product Inventory Management</h1>
                            <p className="text-gray-500 text-sm mt-0.5">Track and manage your products</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-8 py-8">
                <ProductList />
            </main>
        </div>
    );
}

export default App;

const container = document.getElementById('app');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}
