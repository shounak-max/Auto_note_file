import React, { useState } from 'react';
import { Signature } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, Plus, GripVertical } from 'lucide-react';

interface SignatureManagerProps {
    signatures: Signature[];
    onChange: (signatures: Signature[]) => void;
}

const SignatureManager: React.FC<SignatureManagerProps> = ({ signatures, onChange }) => {
    const [newName, setNewName] = useState('');
    const [newDesignation, setNewDesignation] = useState('');

    const addSignature = () => {
        if (newName.trim() && newDesignation.trim()) {
            onChange([
                ...signatures,
                {
                    id: Math.random().toString(36).substr(2, 9),
                    name: newName,
                    designation: newDesignation,
                },
            ]);
            setNewName('');
            setNewDesignation('');
        }
    };

    const removeSignature = (id: string) => {
        onChange(signatures.filter((s) => s.id !== id));
    };

    return (
        <div className="space-y-4">
            <Label>Signatures</Label>
            <div className="space-y-2">
                {signatures.map((sig, index) => (
                    <div key={sig.id} className="flex items-center space-x-2 bg-gray-50 p-2 rounded border border-gray-200">
                        <div className="text-gray-400 cursor-move">
                            <GripVertical size={16} />
                        </div>
                        <div className="flex-1">
                            <div className="font-semibold text-sm">{sig.name}</div>
                            <div className="text-xs text-gray-500">{sig.designation}</div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeSignature(sig.id)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                            <Trash2 size={16} />
                        </Button>
                    </div>
                ))}
            </div>

            <div className="flex gap-2 items-end border p-3 rounded-md bg-gray-50/50">
                <div className="space-y-1 flex-1">
                    <Label htmlFor="sig-name" className="text-xs">Name</Label>
                    <Input
                        id="sig-name"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Name"
                        className="h-8 text-sm"
                    />
                </div>
                <div className="space-y-1 flex-1">
                    <Label htmlFor="sig-desg" className="text-xs">Designation</Label>
                    <Input
                        id="sig-desg"
                        value={newDesignation}
                        onChange={(e) => setNewDesignation(e.target.value)}
                        placeholder="Designation"
                        className="h-8 text-sm"
                    />
                </div>
                <Button onClick={addSignature} size="sm" className="h-8" disabled={!newName || !newDesignation}>
                    <Plus size={16} className="mr-1" /> Add
                </Button>
            </div>
        </div>
    );
};

export default SignatureManager;
