import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { authOptions } from '@/lib/auth';
import { Navigation } from '@/components/Navigation';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Dashboard</h2>
          
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="text-sm font-medium text-gray-500 uppercase">Aktive Mitglieder</div>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="text-3xl font-bold text-gray-900">1</div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="text-sm font-medium text-gray-500 uppercase">Kurse diese Woche</div>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="text-3xl font-bold text-gray-900">3</div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="text-sm font-medium text-gray-500 uppercase">Offene Rechnungen</div>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="text-3xl font-bold text-gray-900">0</div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="text-sm font-medium text-gray-500 uppercase">MRR</div>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="text-3xl font-bold text-gray-900">€0</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Schnellzugriff</h3>
              <div className="space-y-3">
                <Link
                  href="/members"
                  className="block p-3 border border-gray-200 rounded-md hover:bg-gray-50 hover:border-indigo-500 transition"
                >
                  <div className="font-medium text-gray-900">Mitglieder verwalten</div>
                  <div className="text-sm text-gray-500">Mitglieder hinzufügen, bearbeiten oder löschen</div>
                </Link>
                <Link
                  href="/catalog"
                  className="block p-3 border border-gray-200 rounded-md hover:bg-gray-50 hover:border-indigo-500 transition"
                >
                  <div className="font-medium text-gray-900">Katalog bearbeiten</div>
                  <div className="text-sm text-gray-500">Disziplinen, Level und Kursarten verwalten</div>
                </Link>
                <Link
                  href="/classes"
                  className="block p-3 border border-gray-200 rounded-md hover:bg-gray-50 hover:border-indigo-500 transition"
                >
                  <div className="font-medium text-gray-900">Kurse verwalten</div>
                  <div className="text-sm text-gray-500">Kursplan ansehen und neue Kurse erstellen</div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}




