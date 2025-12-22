'use client';

import { useState } from 'react';

interface Machine {
    id: string;
    machineId: string;
    ipAddress: string;
    shelterId: string;
    shelterName: string;
    assignedClientId?: string;
    assignedClientName?: string;
    status: 'active' | 'inactive' | 'maintenance';
}

const initialMachines: Machine[] = [
    {
        id: '1',
        machineId: 'MACH-001',
        ipAddress: '192.168.1.100',
        shelterId: '1',
        shelterName: 'Downtown Shelter',
        assignedClientId: '1',
        assignedClientName: 'James Wilson',
        status: 'active',
    },
    {
        id: '2',
        machineId: 'MACH-002',
        ipAddress: '192.168.1.101',
        shelterId: '1',
        shelterName: 'Downtown Shelter',
        status: 'active',
    },
    {
        id: '3',
        machineId: 'MACH-003',
        ipAddress: '192.168.1.102',
        shelterId: '2',
        shelterName: 'Eastside Haven',
        assignedClientId: '2',
        assignedClientName: 'Maria Garcia',
        status: 'active',
    },
];

const shelters = [
    { id: '1', name: 'Downtown Shelter', machineLimit: 5 },
    { id: '2', name: 'Eastside Haven', machineLimit: 3 },
    { id: '3', name: 'Community Care Center', machineLimit: 4 },
];

export default function MachinesPage() {
    const [machines, setMachines] = useState<Machine[]>(initialMachines);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        machineId: '',
        ipAddress: '',
        shelterId: '',
        status: 'active' as 'active' | 'inactive' | 'maintenance',
    });

    const handleOpenModal = () => {
        setFormData({
            machineId: '',
            ipAddress: '',
            shelterId: '',
            status: 'active',
        });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setFormData({
            machineId: '',
            ipAddress: '',
            shelterId: '',
            status: 'active',
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const selectedShelter = shelters.find(s => s.id === formData.shelterId);
        if (!selectedShelter) return;

        const shelterMachines = machines.filter(m => m.shelterId === formData.shelterId);
        if (shelterMachines.length >= selectedShelter.machineLimit) {
            alert(`Machine limit reached for ${selectedShelter.name}. Maximum ${selectedShelter.machineLimit} machines allowed.`);
            return;
        }

        const newMachine: Machine = {
            id: Date.now().toString(),
            machineId: formData.machineId,
            ipAddress: formData.ipAddress,
            shelterId: formData.shelterId,
            shelterName: selectedShelter.name,
            status: formData.status,
        };

        setMachines([...machines, newMachine]);
        handleCloseModal();
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this machine?')) {
            setMachines(machines.filter(m => m.id !== id));
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active':
                return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
            case 'inactive':
                return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
            case 'maintenance':
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
        }
    };

    const getShelterMachineCount = (shelterId: string) => {
        return machines.filter(m => m.shelterId === shelterId).length;
    };

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Machines</h1>
                <p className="text-gray-600 dark:text-gray-400">Manage machines and their assignments</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1" />
                    <button
                        onClick={handleOpenModal}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Machine
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 dark:bg-gray-900">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Machine ID
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    IP Address
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Shelter
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Assigned Client
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {machines.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                                        No machines found
                                    </td>
                                </tr>
                            ) : (
                                machines.map((machine) => (
                                    <tr key={machine.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                                            {machine.machineId}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                                            {machine.ipAddress}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                                            {machine.shelterName}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                                            {machine.assignedClientName || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span
                                                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                                                    machine.status
                                                )}`}
                                            >
                                                {machine.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button
                                                onClick={() => handleDelete(machine.id)}
                                                className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-600"
                                                title="Delete"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                    />
                                                </svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Machine Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                        <div
                            className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
                            onClick={handleCloseModal}
                        ></div>
                        <div className="relative inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full z-[101]">
                            <div className="bg-white dark:bg-gray-800 px-6 pt-6 pb-4">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Add New Machine</h3>
                                    <button
                                        onClick={handleCloseModal}
                                        className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Machine ID
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.machineId}
                                            onChange={(e) => setFormData({ ...formData, machineId: e.target.value })}
                                            placeholder="e.g., MACH-001"
                                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            IP Address
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.ipAddress}
                                            onChange={(e) => setFormData({ ...formData, ipAddress: e.target.value })}
                                            placeholder="e.g., 192.168.1.100"
                                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Shelter *
                                        </label>
                                        <select
                                            required
                                            value={formData.shelterId}
                                            onChange={(e) => setFormData({ ...formData, shelterId: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                        >
                                            <option value="">Select a shelter</option>
                                            {shelters.map((shelter) => {
                                                const currentCount = getShelterMachineCount(shelter.id);
                                                const isLimitReached = currentCount >= shelter.machineLimit;
                                                return (
                                                    <option
                                                        key={shelter.id}
                                                        value={shelter.id}
                                                        disabled={isLimitReached}
                                                    >
                                                        {shelter.name} ({currentCount}/{shelter.machineLimit} machines)
                                                        {isLimitReached ? ' - Limit Reached' : ''}
                                                    </option>
                                                );
                                            })}
                                        </select>
                                        {formData.shelterId && (
                                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                {getShelterMachineCount(formData.shelterId)} / {shelters.find(s => s.id === formData.shelterId)?.machineLimit} machines used
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Status
                                        </label>
                                        <select
                                            value={formData.status}
                                            onChange={(e) =>
                                                setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' | 'maintenance' })
                                            }
                                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                        >
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                            <option value="maintenance">Maintenance</option>
                                        </select>
                                    </div>

                                    <div className="flex justify-end gap-3 pt-4">
                                        <button
                                            type="button"
                                            onClick={handleCloseModal}
                                            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
                                        >
                                            Add Machine
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

