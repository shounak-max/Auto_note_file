import React from 'react';
import { NoteData } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SignatureManager from './SignatureManager';

interface NoteFormProps {
    data: NoteData;
    onChange: (data: NoteData) => void;
}

const NoteForm: React.FC<NoteFormProps> = ({ data, onChange }) => {
    const handleChange = (field: keyof NoteData, value: any) => {
        onChange({ ...data, [field]: value });
    };

    const handleMealChange = (meal: keyof NoteData['meals'], checked: boolean) => {
        onChange({
            ...data,
            meals: { ...data.meals, [meal]: checked }
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-800">Note Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="to">To</Label>
                        <Input
                            id="to"
                            value={data.to}
                            onChange={(e) => handleChange('to', e.target.value)}
                            placeholder="e.g. Director"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="date">Date</Label>
                        <Input
                            id="date"
                            type="date"
                            value={data.date}
                            onChange={(e) => handleChange('date', e.target.value)}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                        id="subject"
                        value={data.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        placeholder="Subject of the note"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="eventName">Event Name</Label>
                    <Input
                        id="eventName"
                        value={data.eventName}
                        onChange={(e) => handleChange('eventName', e.target.value)}
                        placeholder="Name of the event"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="eventDates">Event Dates</Label>
                        <Input
                            id="eventDates"
                            value={data.eventDates}
                            onChange={(e) => handleChange('eventDates', e.target.value)}
                            placeholder="e.g. 12-14 March 2024"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="participants">No. of Participants</Label>
                        <Input
                            id="participants"
                            value={data.participants}
                            onChange={(e) => handleChange('participants', e.target.value)}
                            placeholder="e.g. 50"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="purpose">Purpose of Request</Label>
                    <Textarea
                        id="purpose"
                        value={data.purpose}
                        onChange={(e) => handleChange('purpose', e.target.value)}
                        placeholder="Briefly describe the purpose..."
                        className="h-20"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="budgetSource">Budget Source (if any)</Label>
                    <Input
                        id="budgetSource"
                        value={data.budgetSource}
                        onChange={(e) => handleChange('budgetSource', e.target.value)}
                        placeholder="e.g. Institute Funds / Student Gymkhana"
                    />
                </div>

                <div className="space-y-2">
                    <Label>Meals Required</Label>
                    <div className="flex space-x-6">
                        <div className="flex items-center space-x-2">
                            <Checkbox id="breakfast" checked={data.meals.breakfast} onCheckedChange={(c) => handleMealChange('breakfast', c as boolean)} />
                            <Label htmlFor="breakfast">Breakfast</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="lunch" checked={data.meals.lunch} onCheckedChange={(c) => handleMealChange('lunch', c as boolean)} />
                            <Label htmlFor="lunch">Lunch</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="dinner" checked={data.meals.dinner} onCheckedChange={(c) => handleMealChange('dinner', c as boolean)} />
                            <Label htmlFor="dinner">Dinner</Label>
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description">Additional Description</Label>
                    <Textarea
                        id="description"
                        value={data.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                        placeholder="Any other details..."
                        className="h-24"
                    />
                </div>

                <SignatureManager
                    signatures={data.signatures}
                    onChange={(sigs) => handleChange('signatures', sigs)}
                />

            </CardContent>
        </Card>
    );
};

export default NoteForm;
