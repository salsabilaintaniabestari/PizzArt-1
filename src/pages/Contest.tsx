import { useState, useEffect } from 'react';
import { Trophy, ThumbsUp, Calendar } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuth } from '../contexts/AuthContext';
import {
  getActiveContests,
  getContestEntries,
  voteContestEntry,
  Contest,
  ContestEntry
} from '../services/firestoreService';
import { PizzaCanvas } from '../components/PizzaCanvas';

export const ContestPage = () => {
  const { userData } = useAuth();
  const [contests, setContests] = useState<Contest[]>([]);
  const [selectedContest, setSelectedContest] = useState<Contest | null>(null);
  const [entries, setEntries] = useState<ContestEntry[]>([]);

  useEffect(() => {
    loadContests();
  }, []);

  useEffect(() => {
    if (selectedContest) {
      loadEntries(selectedContest.id!);
    }
  }, [selectedContest]);

  const loadContests = async () => {
    const data = await getActiveContests();
    setContests(data);
    if (data.length > 0 && !selectedContest) {
      setSelectedContest(data[0]);
    }
  };

  const loadEntries = async (contestId: string) => {
    const data = await getContestEntries(contestId);
    setEntries(data);
  };

  const handleVote = async (entryId: string) => {
    await voteContestEntry(entryId);
    if (selectedContest) {
      loadEntries(selectedContest.id!);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-yellow-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="text-center mb-12">
          <Trophy className="w-20 h-20 text-amber-500 mx-auto mb-4" />
          <h1 className="text-5xl font-bold text-red-800 mb-4">Pizza Contest</h1>
          <p className="text-gray-600 text-lg">
            Vote for the best pizza creations and win amazing prizes!
          </p>
        </div>

        {contests.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-xl">No active contests at the moment</p>
          </div>
        ) : (
          <>
            <div className="bg-gradient-to-r from-amber-500 to-red-600 text-white rounded-xl p-8 mb-8 shadow-lg">
              <h2 className="text-3xl font-bold mb-4">{selectedContest?.title}</h2>
              <p className="text-amber-100 mb-4">{selectedContest?.description}</p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>
                    Start: {new Date(selectedContest?.startDate!).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>
                    End: {new Date(selectedContest?.endDate!).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {entries.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl shadow-lg">
                <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-xl">No entries yet. Be the first to participate!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {entries.map((entry, idx) => (
                  <div key={entry.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all">
                    {idx < 3 && (
                      <div className={`text-center py-2 font-bold text-white ${
                        idx === 0 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                        idx === 1 ? 'bg-gradient-to-r from-gray-300 to-gray-500' :
                        'bg-gradient-to-r from-amber-600 to-amber-800'
                      }`}>
                        {idx === 0 ? '🥇 1st Place' : idx === 1 ? '🥈 2nd Place' : '🥉 3rd Place'}
                      </div>
                    )}

                    <div className="p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold">
                          {entry.userName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-bold">{entry.userName}</h3>
                          <p className="text-gray-500 text-sm">
                            {new Date(entry.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <h4 className="text-xl font-bold text-red-800 mb-4 text-center">
                        {entry.pizza.name}
                      </h4>

                      <div className="max-w-xs mx-auto mb-4">
                        <PizzaCanvas
                          dough={entry.pizza.dough}
                          sauce={entry.pizza.sauce}
                          cheese={entry.pizza.cheese}
                          toppings={entry.pizza.toppings}
                          extras={entry.pizza.extras}
                        />
                      </div>

                      <button
                        onClick={() => handleVote(entry.id!)}
                        className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-800 transition-all flex items-center justify-center space-x-2"
                      >
                        <ThumbsUp className="w-5 h-5" />
                        <span>{entry.votes} Votes</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};
