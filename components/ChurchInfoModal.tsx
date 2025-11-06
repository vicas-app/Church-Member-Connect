import React from 'react';
import Modal from './Modal';
import { ChurchInfo } from '../types';

interface ChurchInfoModalProps {
    isOpen: boolean;
    onClose: () => void;
    churchInfo: ChurchInfo | null;
}

const ChurchInfoModal: React.FC<ChurchInfoModalProps> = ({ isOpen, onClose, churchInfo }) => {
    if (!churchInfo) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Church Information">
            <div className="flex flex-col items-center text-center space-y-4">
                <img
                    src={churchInfo.logoUrl}
                    alt={`${churchInfo.name} Logo`}
                    className="w-24 h-24 rounded-full object-cover border-4 border-brand-accent shadow-md"
                />
                <div>
                    <h2 className="text-2xl font-bold text-brand-dark">{churchInfo.name}</h2>
                    {churchInfo.abbreviation && (
                        <p className="text-brand-secondary text-sm">({churchInfo.abbreviation})</p>
                    )}
                </div>

                {churchInfo.phone && (
                     <div className="w-full pt-4 mt-2 border-t border-brand-border">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-brand-light">
                            <span className="font-semibold text-brand-secondary">Phone:</span>
                            <a href={`tel:${churchInfo.phone}`} className="text-brand-accent font-semibold hover:underline">
                                {churchInfo.phone}
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default ChurchInfoModal;