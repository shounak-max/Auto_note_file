'use client';

import React, { useState } from 'react';
import { HeaderFormat, NoteData } from '@/lib/types';
import NoteHeader from '@/components/NoteHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import NoteForm from '@/components/NoteForm';
import { Loader2, Download, LogIn, LogOut } from 'lucide-react';
import { api } from '@/lib/api';
import { useSession, signIn, signOut } from "next-auth/react";

export default function Home() {
  const [headerFormat, setHeaderFormat] = useState<HeaderFormat>('iiit');
  const [customInstituteName, setCustomInstituteName] = useState('');
  const [customInstituteAddress, setCustomInstituteAddress] = useState('');
  const [isAIEnhanced, setIsAIEnhanced] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');

  const [noteData, setNoteData] = useState<NoteData>({
    to: 'Director',
    date: new Date().toISOString().split('T')[0],
    subject: '',
    eventName: '',
    eventDates: '',
    participants: '',
    purpose: '',
    budgetSource: '',
    meals: { breakfast: false, lunch: false, dinner: false },
    description: '',
    signatures: [],
    headerFormat: 'iiit'
  });

  const generateNote = async () => {
    setIsGenerating(true);
    setGeneratedContent('');
    try {
      const content = await api.generateNote(noteData, isAIEnhanced);
      setGeneratedContent(content);
    } catch (error) {
      console.error(error);
      alert('Failed to generate note. Ensure backend is running.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportPDF = async () => {
    if (!noteData || !generatedContent) {
      alert('Please generate the note content first.');
      return;
    }
    setIsExporting(true);
    try {
      // Ensure format and custom details are passed correctly if they were not in noteData state
      const completeData = {
        ...noteData,
        headerFormat,
        instituteName: customInstituteName,
        instituteAddress: customInstituteAddress
      };
      await api.exportPDF(completeData, generatedContent);
    } catch (error) {
      console.error(error);
      alert('Failed to export PDF.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      {/* App Bar */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold text-blue-900">UDBHAV</span>
          <span className="text-gray-500 text-sm border-l pl-2 border-gray-300">AI Note Generator</span>
        </div>
        <div className="flex items-center space-x-4">
          {session ? (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600 hidden md:inline">Welcome, {session.user?.name}</span>
              <Button variant="ghost" size="sm" onClick={() => signOut()}>
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            </div>
          ) : (
            <Button variant="default" size="sm" onClick={() => signIn('google')}>
              <LogIn className="mr-2 h-4 w-4" /> Login
            </Button>
          )}
          <Button variant="outline" size="sm">Help</Button>
        </div>
      </header>

      <main className="flex-1 container mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Panel: Configuration & Form */}
        <div className="lg:col-span-5 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800">Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="header-format">Header Format</Label>
                <Select value={headerFormat} onValueChange={(val) => setHeaderFormat(val as HeaderFormat)}>
                  <SelectTrigger id="header-format">
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="iiit">IIIT Official Format</SelectItem>
                    <SelectItem value="custom">Custom Institute Header</SelectItem>
                    <SelectItem value="minimal">Minimal Format</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {headerFormat === 'custom' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="inst-name">Institute Name</Label>
                    <Input
                      id="inst-name"
                      placeholder="Enter Institute Name"
                      value={customInstituteName}
                      onChange={(e) => setCustomInstituteName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inst-address">Institute Address</Label>
                    <Input
                      id="inst-address"
                      placeholder="Enter Address"
                      value={customInstituteAddress}
                      onChange={(e) => setCustomInstituteAddress(e.target.value)}
                    />
                  </div>
                </>
              )}

              <Separator />

              <div className="flex items-center justify-between space-x-2">
                <Label htmlFor="ai-mode" className="flex flex-col space-y-1">
                  <span>Enhance with AI</span>
                  <span className="font-normal text-xs text-muted-foreground">Uses LLM to write formal content</span>
                </Label>
                <Switch id="ai-mode" checked={isAIEnhanced} onCheckedChange={setIsAIEnhanced} />
              </div>
            </CardContent>
          </Card>

          <NoteForm data={noteData} onChange={setNoteData} />

          <div className="flex gap-4">
            <Button className="flex-1" size="lg" onClick={generateNote} disabled={isGenerating}>
              {isGenerating ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : `Generate ${isAIEnhanced ? 'AI ' : ''}Draft`}
            </Button>
            <Button variant="outline" size="lg" onClick={handleExportPDF} disabled={isExporting || !generatedContent}>
              {isExporting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
              Export PDF
            </Button>
          </div>
        </div>

        {/* Right Panel: Live Preview */}
        <div className="lg:col-span-7">
          <div className="bg-gray-200 p-4 rounded-lg shadow-inner min-h-[800px] flex justify-center overflow-auto">
            <div className="bg-white w-[210mm] min-h-[297mm] p-[25mm] shadow-lg text-black text-sm leading-relaxed" id="preview-container">
              {/* A4 Size Preview: 210mm x 297mm */}
              <NoteHeader
                format={headerFormat}
                instituteName={customInstituteName}
                instituteAddress={customInstituteAddress}
              />

              <Separator className="my-4 bg-black h-[1px]" />

              <div className="space-y-4">
                <div className="flex justify-between font-bold">
                  <span>Note Submitted to the {noteData.to || 'Director'} :</span>
                  <span>Date: {noteData.date ? new Date(noteData.date).toLocaleDateString('en-IN') : new Date().toLocaleDateString('en-IN')}</span>
                </div>

                <div className="font-bold">
                  Subject: {noteData.subject || '[Subject]'}
                </div>

                <div className="min-h-[200px] text-justify space-y-4 whitespace-pre-wrap font-serif text-base">
                  {generatedContent ? (
                    generatedContent
                  ) : (
                    <p className="text-gray-400 italic">
                      [Fill form and click Generate to see the note content]
                    </p>
                  )}
                </div>

                {/* Signature Block */}
                <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-12">
                  {noteData.signatures.map((sig, index) => (
                    <div key={sig.id} className="min-w-[150px]">
                      <div className="font-bold relative">
                        <span className="hidden">Signature Placeholder</span>
                        <div className="h-16"></div>
                      </div>
                      <div className="font-bold text-base uppercase">{sig.name}</div>
                      <div className="text-sm font-medium">{sig.designation}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
