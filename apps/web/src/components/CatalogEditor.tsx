'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

interface Discipline {
  id: string;
  name: string;
  tags: string[];
}

interface Level {
  id: string;
  name: string;
  minAge?: number | null;
  maxAge?: number | null;
  order: number;
}

interface ClassType {
  id: string;
  name: string;
  konsumTyp: string;
}

export function CatalogEditor() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState<'disciplines' | 'levels' | 'classTypes'>('disciplines');
  
  const [disciplines, setDisciplines] = useState<Discipline[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);
  const [classTypes, setClassTypes] = useState<ClassType[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const baseUrl = 'http://localhost:3001/catalog';
      
      if (activeTab === 'disciplines') {
        const res = await fetch(`${baseUrl}/disciplines`, {
          credentials: 'include',
        });
        const data = await res.json();
        setDisciplines(data);
      } else if (activeTab === 'levels') {
        const res = await fetch(`${baseUrl}/levels`, {
          credentials: 'include',
        });
        const data = await res.json();
        setLevels(data);
      } else if (activeTab === 'classTypes') {
        const res = await fetch(`${baseUrl}/class-types`, {
          credentials: 'include',
        });
        const data = await res.json();
        setClassTypes(data);
      }
    } catch (err) {
      console.error('Fehler beim Laden:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="border-b border-gray-200">
        <nav className="flex -mb-px">
          <button
            onClick={() => setActiveTab('disciplines')}
            className={`py-4 px-6 text-sm font-medium border-b-2 ${
              activeTab === 'disciplines'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Disziplinen
          </button>
          <button
            onClick={() => setActiveTab('levels')}
            className={`py-4 px-6 text-sm font-medium border-b-2 ${
              activeTab === 'levels'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Level
          </button>
          <button
            onClick={() => setActiveTab('classTypes')}
            className={`py-4 px-6 text-sm font-medium border-b-2 ${
              activeTab === 'classTypes'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Kursarten
          </button>
        </nav>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">
            {activeTab === 'disciplines' && 'Disziplinen'}
            {activeTab === 'levels' && 'Level'}
            {activeTab === 'classTypes' && 'Kursarten'}
          </h3>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
          >
            + Hinzufügen
          </button>
        </div>

        {loading ? (
          <p className="text-gray-500">Lade...</p>
        ) : (
          <div className="space-y-2">
            {activeTab === 'disciplines' && disciplines.length === 0 && (
              <p className="text-gray-500">Keine Disziplinen vorhanden</p>
            )}
            {activeTab === 'disciplines' && disciplines.map((d) => (
              <div key={d.id} className="flex justify-between items-center p-3 border border-gray-200 rounded-md">
                <div>
                  <p className="font-medium text-gray-900">{d.name}</p>
                  {d.tags.length > 0 && (
                    <p className="text-sm text-gray-500">Tags: {d.tags.join(', ')}</p>
                  )}
                </div>
                <div className="space-x-2">
                  <button className="text-indigo-600 hover:text-indigo-900 text-sm">Bearbeiten</button>
                  <button className="text-red-600 hover:text-red-900 text-sm">Löschen</button>
                </div>
              </div>
            ))}

            {activeTab === 'levels' && levels.length === 0 && (
              <p className="text-gray-500">Keine Level vorhanden</p>
            )}
            {activeTab === 'levels' && levels.map((l) => (
              <div key={l.id} className="flex justify-between items-center p-3 border border-gray-200 rounded-md">
                <div>
                  <p className="font-medium text-gray-900">{l.name}</p>
                  <p className="text-sm text-gray-500">
                    {l.minAge || l.maxAge
                      ? `Alter: ${l.minAge || '?'} - ${l.maxAge || '?'} Jahre`
                      : 'Keine Altersbeschränkung'}
                  </p>
                </div>
                <div className="space-x-2">
                  <button className="text-indigo-600 hover:text-indigo-900 text-sm">Bearbeiten</button>
                  <button className="text-red-600 hover:text-red-900 text-sm">Löschen</button>
                </div>
              </div>
            ))}

            {activeTab === 'classTypes' && classTypes.length === 0 && (
              <p className="text-gray-500">Keine Kursarten vorhanden</p>
            )}
            {activeTab === 'classTypes' && classTypes.map((ct) => (
              <div key={ct.id} className="flex justify-between items-center p-3 border border-gray-200 rounded-md">
                <div>
                  <p className="font-medium text-gray-900">{ct.name}</p>
                  <p className="text-sm text-gray-500">Typ: {ct.konsumTyp}</p>
                </div>
                <div className="space-x-2">
                  <button className="text-indigo-600 hover:text-indigo-900 text-sm">Bearbeiten</button>
                  <button className="text-red-600 hover:text-red-900 text-sm">Löschen</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

