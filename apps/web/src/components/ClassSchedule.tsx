'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

interface Class {
  id: string;
  rrule?: string | null;
  kapazitaet: number;
  location: {
    name: string;
  };
  discipline: {
    name: string;
  };
  level?: {
    name: string;
  } | null;
  classType: {
    name: string;
    konsumTyp: string;
  };
}

export function ClassSchedule() {
  const { data: session } = useSession();
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/classes', {
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Fehler beim Laden der Kurse');
      }

      const data = await response.json();
      setClasses(data);
    } catch (err) {
      console.error('Fehler beim Laden:', err);
    } finally {
      setLoading(false);
    }
  };

  const getDayFromRRULE = (rrule?: string | null): string => {
    if (!rrule) return 'Unbekannt';
    
    const dayMatch = rrule.match(/BYDAY=([A-Z,]+)/);
    if (dayMatch) {
      const days = dayMatch[1].split(',');
      const dayNames: Record<string, string> = {
        MO: 'Montag',
        TU: 'Dienstag',
        WE: 'Mittwoch',
        TH: 'Donnerstag',
        FR: 'Freitag',
        SA: 'Samstag',
        SU: 'Sonntag',
      };
      return days.map(d => dayNames[d] || d).join(', ');
    }
    return 'Unbekannt';
  };

  const getTimeFromRRULE = (rrule?: string | null): string => {
    if (!rrule) return '';
    
    const hourMatch = rrule.match(/BYHOUR=(\d+)/);
    const minuteMatch = rrule.match(/BYMINUTE=(\d+)/);
    
    if (hourMatch) {
      const hour = hourMatch[1];
      const minute = minuteMatch ? minuteMatch[1] : '00';
      return `${hour}:${minute.padStart(2, '0')} Uhr`;
    }
    return '';
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Lade Kurse...</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Kursplan - Wochenansicht</h3>
        <p className="text-sm text-gray-500 mt-1">
          {classes.length} {classes.length === 1 ? 'Kurs' : 'Kurse'} gefunden
        </p>
      </div>
      
      <div className="divide-y divide-gray-200">
        {classes.length === 0 ? (
          <div className="px-4 py-12 text-center text-gray-500">
            Keine Kurse gefunden. Erstelle einen neuen Kurs im Dashboard.
          </div>
        ) : (
          classes.map((classItem) => (
            <div key={classItem.id} className="px-4 py-4 hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-lg font-medium text-gray-900">
                      {classItem.discipline.name}
                    </h4>
                    {classItem.level && (
                      <span className="text-sm text-gray-500">
                        ({classItem.level.name})
                      </span>
                    )}
                  </div>
                  <div className="mt-1 space-y-1">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Standort:</span> {classItem.location.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Tag:</span> {getDayFromRRULE(classItem.rrule)}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Uhrzeit:</span> {getTimeFromRRULE(classItem.rrule) || 'Nicht angegeben'}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Kursart:</span> {classItem.classType.name} ({classItem.classType.konsumTyp})
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Kapazität:</span> {classItem.kapazitaet} Plätze
                    </p>
                  </div>
                </div>
                <div className="ml-4 flex space-x-2">
                  <button className="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                    Bearbeiten
                  </button>
                  <button className="text-red-600 hover:text-red-900 text-sm font-medium">
                    Löschen
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="px-4 py-4 bg-gray-50 border-t border-gray-200">
        <button className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700">
          + Neuer Kurs
        </button>
      </div>
    </div>
  );
}

