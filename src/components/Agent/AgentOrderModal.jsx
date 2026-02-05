import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Truck, Clock, MapPin } from 'lucide-react';

const AgentOrderModal = ({ station, onClose }) => {
    const [step, setStep] = useState(1); // 1: Form, 2: Processing, 3: Success
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: 'Charging',
        time: 'Immediately'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep(2);
        // Simulate API Call
        setTimeout(() => setStep(3), 2000);
    };

    useEffect(() => {
        // Close modal on escape key
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!station) return null;

    return (
        <div className="modal-overlay animate-fade-in">
            <div className="modal-content glass-panel relative overflow-hidden">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-[rgba(255,255,255,0.1)] text-gray-400 hover:text-white transition-all"
                >
                    <X size={20} />
                </button>

                {step === 1 && (
                    <form onSubmit={handleSubmit} className="animate-fade-in">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-full bg-[rgba(99,102,241,0.2)] flex items-center justify-center text-[var(--color-accent)]">
                                <Truck size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Order Mobile Agent</h2>
                                <p className="text-sm text-gray-400">Dispatch to: <span className="text-gray-300">{station.name}</span></p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Your Name</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--color-glass-border)] rounded-lg p-3 text-white focus:border-[var(--color-accent)] focus:outline-none"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-gray-500 uppercase">Phone Number</label>
                                <input
                                    required
                                    type="tel"
                                    className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--color-glass-border)] rounded-lg p-3 text-white focus:border-[var(--color-accent)] focus:outline-none"
                                    placeholder="+234..."
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Service</label>
                                    <select
                                        className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--color-glass-border)] rounded-lg p-3 text-white focus:border-[var(--color-accent)] focus:outline-none [&>option]:bg-[#1e293b]"
                                        value={formData.service}
                                        onChange={e => setFormData({ ...formData, service: e.target.value })}
                                    >
                                        <option>Charging</option>
                                        <option>Repairs</option>
                                        <option>Towing</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-gray-500 uppercase">Time</label>
                                    <select
                                        className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--color-glass-border)] rounded-lg p-3 text-white focus:border-[var(--color-accent)] focus:outline-none [&>option]:bg-[#1e293b]"
                                        value={formData.time}
                                        onChange={e => setFormData({ ...formData, time: e.target.value })}
                                    >
                                        <option>Immediately</option>
                                        <option>In 1 Hour</option>
                                        <option>Scheduled</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="w-full mt-8 btn btn-primary py-3">
                            Confirm Request
                        </button>
                    </form>
                )}

                {step === 2 && (
                    <div className="flex flex-col items-center justify-center py-10 animate-fade-in text-center">
                        <div className="w-16 h-16 border-4 border-[rgba(255,255,255,0.1)] border-t-[var(--color-accent)] rounded-full animate-spin mb-6"></div>
                        <h3 className="text-xl font-bold mb-2">Locating Nearest Agent...</h3>
                        <p className="text-gray-400">Please wait while we confirm availability.</p>
                    </div>
                )}

                {step === 3 && (
                    <div className="flex flex-col items-center justify-center py-10 animate-fade-in text-center">
                        <div className="w-20 h-20 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mb-6">
                            <CheckCircle size={40} />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Agent Dispatched!</h3>
                        <p className="text-gray-400 max-w-xs mx-auto mb-8">
                            Your request has been confirmed. Agent <strong>Emmanuel</strong> is en route to {station.name}.
                        </p>
                        <button onClick={onClose} className="btn bg-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.2)] text-white px-8 py-2 rounded-lg">
                            Back to Map
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AgentOrderModal;
