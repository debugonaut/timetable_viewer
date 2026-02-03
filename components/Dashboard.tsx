'use client';

import { useState, useEffect } from 'react';
import { Lecture, FullTimetable } from '@/types/timetable';

interface DashboardProps {
  profile: {
    branch: string;
    semester: string;
    division: string;
    batch: string;
  };
}

export default function Dashboard({ profile }: DashboardProps) {
  const [timetable, setTimetable] = useState<FullTimetable | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loading, setLoading] = useState(true);

  // Load data based on profile
  useEffect(() => {
    async function loadData() {
      try {
        // dynamic import or fetch based on branch/sem
        // In a real app we might fetch from /data/timetables/...
        // For now we map IDs to static imports or fetch public json
        const fileName = `${profile.branch}_${profile.semester}.json`;
        console.log(`Loading data for ${fileName}`);
        
        // Simulating fetch - in Next.js public folder, we can fetch
        // Note: We need to ensure the file exists in public/data or import it. 
        // Since we put it in root 'data' folder, we can't fetch it client-side if it's not in public.
        // We should move 'data' to 'public/data' for client-side fetching OR import it if we know the path.
        // Given the scale, importing is harder if dynamic. Moving to public is better.
        // For this prototype, I will try to import dynamically if possible, or assume it is in public.
        // Let's assume we move data to public.
        
        const response = await fetch(`/data/timetables/${profile.branch}_${profile.semester}.json`);
        if (!response.ok) throw new Error("Failed to load timetable");
        const data = await response.json();
        setTimetable(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadData();

    // Clock ticker
    const timer = setInterval(() => setCurrentTime(new Date()), 1000 * 60); // Update every minute
    return () => clearInterval(timer);
  }, [profile]);

  if (loading) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading Data...</div>;
  if (!timetable) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Timetable not found</div>;

  // Logic to find current lecture
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const currentDay = days[currentTime.getDay()];
  // const currentDay = "Monday"; // For testing
  
  const daySchedule = timetable.schedule[currentDay as keyof typeof timetable.schedule];
  const divSchedule = daySchedule ? daySchedule[profile.division] : [];

  const timeString = currentTime.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });

  // Find active class
  const currentLecture = divSchedule ? divSchedule.find(lecture => {
    // Check time range
    if(timeString < lecture.startTime || timeString >= lecture.endTime) return false;
    
    // Check batch (if practical)
    if(lecture.type === 'Practical' && lecture.batch) {
      return lecture.batch === profile.batch;
    }
    // If theory, applies to all
    return true;
  }) : null;

  // Find next class
  const nextLecture = divSchedule ? divSchedule.find(lecture => {
    if(lecture.startTime <= timeString) return false;
    
     // Check batch
     if(lecture.type === 'Practical' && lecture.batch) {
        return lecture.batch === profile.batch;
      }
      return true;
  }) : null;


  return (
    <div className="min-h-screen bg-black text-white flex flex-col p-6">
       {/* Header */}
       <div className="flex justify-between items-center mb-10 text-gray-500 text-sm">
          <div>
            <p>{profile.branch} • Sem {profile.semester}</p>
            <p className="font-bold text-gray-400">Div {profile.division} • Batch {profile.batch}</p>
          </div>
          <div className="text-right">
             <p className="text-xl text-white">{timeString}</p>
             <p>{currentDay}</p>
          </div>
       </div>

       {/* Main Display */}
       <div className="flex-1 flex flex-col items-center justify-center text-center">
          {currentLecture ? (
             <div className="animate-in fade-in zoom-in duration-500">
                <p className="text-blue-500 font-bold tracking-widest uppercase mb-4 text-sm">Happening Now</p>
                
                {/* BIG ROOM NUMBER */}
                <h1 className="text-8xl font-black text-white mb-2 tracking-tighter">
                  {currentLecture.room || "Lab"}
                </h1>
                
                <h2 className="text-3xl font-bold text-gray-200 mb-6">
                  {currentLecture.subject}
                </h2>
                
                <div className="bg-gray-900 rounded-xl p-4 inline-block border border-gray-800">
                   <p className="text-gray-400 text-sm">Instructor</p>
                   <p className="text-xl font-medium text-white">{currentLecture.teacher || "Staff"}</p>
                </div>

                <p className="mt-8 text-gray-500 text-sm">
                   Ends at {currentLecture.endTime}
                </p>
             </div>
          ) : (
            <div>
               <h1 className="text-5xl font-bold text-green-500 mb-4">Free Time!</h1> 
               <p className="text-xl text-gray-400">No lecture scheduled right now.</p>
            </div>
          )}
       </div>

       {/* Footer / Next Class */}
       <div className="mt-10 border-t border-gray-900 pt-6">
          <p className="text-gray-500 uppercase text-xs font-bold mb-3">Up Next</p>
          {nextLecture ? (
             <div className="bg-gray-900/50 rounded-lg p-4 flex justify-between items-center">
                <div>
                   <p className="font-bold text-white text-lg">{nextLecture.subject}</p>
                   <p className="text-gray-400 text-sm">{nextLecture.room} • {nextLecture.teacher}</p>
                </div>
                <div className="text-right">
                   <p className="text-blue-400 font-bold">{nextLecture.startTime}</p>
                </div>
             </div>
          ) : (
            <p className="text-gray-600 italic">No more classes today.</p>
          )}
       </div>
    </div>
  );
}
