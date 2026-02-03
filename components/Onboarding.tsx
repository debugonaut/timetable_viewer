'use client';

import { useState, useEffect } from 'react';
import timetableIndex from '@/data/timetable_index.json';

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [branch, setBranch] = useState('');
  const [semester, setSemester] = useState('');
  const [division, setDivision] = useState('');
  const [batch, setBatch] = useState('');

  // Derived state options
  const selectedBranch = timetableIndex.branches.find(b => b.id === branch);
  const semesters = selectedBranch ? selectedBranch.semesters : [];

  const handleSave = () => {
    if (branch && semester && division && batch) {
      localStorage.setItem('studentProfile', JSON.stringify({ branch, semester, division, batch }));
      onComplete();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white p-6">
      <h1 className="text-3xl font-bold mb-8 text-blue-400">Setup Timetable</h1>
      
      <div className="w-full max-w-sm space-y-4">
        {/* Branch Selection */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Select Branch</label>
          <select 
            className="w-full p-3 rounded bg-gray-900 border border-gray-800 focus:border-blue-500 outline-none"
            value={branch}
            onChange={(e) => { setBranch(e.target.value); setSemester(''); }}
          >
            <option value="">-- Select Branch --</option>
            {timetableIndex.branches.map(b => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>

        {/* Semester Selection */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Select Semester</label>
          <select 
            className="w-full p-3 rounded bg-gray-900 border border-gray-800 focus:border-blue-500 outline-none"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            disabled={!branch}
          >
            <option value="">-- Select Semester --</option>
            {semesters.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>

        {/* Division Selection */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Select Division</label>
          <select 
            className="w-full p-3 rounded bg-gray-900 border border-gray-800 focus:border-blue-500 outline-none"
            value={division}
            onChange={(e) => setDivision(e.target.value)}
            disabled={!semester}
          >
            <option value="">-- Select Division --</option>
            {timetableIndex.divisions.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Batch Selection */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Select Batch (for Practicals)</label>
          <select 
            className="w-full p-3 rounded bg-gray-900 border border-gray-800 focus:border-blue-500 outline-none"
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            disabled={!division}
          >
            <option value="">-- Select Batch --</option>
            {timetableIndex.batches.map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        <button 
          onClick={handleSave}
          disabled={!batch}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Save & Continue
        </button>
      </div>
    </div>
  );
}
