import React, { useState, useEffect } from 'react';

interface Bookmark {
  module_num: number;
  chapter_id: number;
}

interface Progress {
  [module_num: string]: number;
}

export default function Personalization() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [progress, setProgress] = useState<Progress>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('access_token');
        if (!token) {
          setError('Not authenticated.');
          setLoading(false);
          return;
        }

        // In a real app, user_id would come from decoded token or a user profile endpoint
        // For now, let's assume a placeholder user_id=1 for demonstration
        const userId = 1; 

        // Fetch bookmarks
        const bookmarksRes = await fetch(`/api/users/${userId}/bookmarks`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (bookmarksRes.ok) {
          const bookmarksData = await bookmarksRes.json();
          setBookmarks(bookmarksData);
        } else {
          setError('Failed to fetch bookmarks.');
        }

        // Fetch progress
        const progressRes = await fetch(`/api/users/${userId}/progress`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (progressRes.ok) {
          const progressData = await progressRes.json();
          setProgress(progressData);
        } else {
          setError('Failed to fetch progress.');
        }

      } catch (err) {
        console.error('Error fetching personalization data:', err);
        setError('Failed to load personalization data.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) return <div>Loading personalization data...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>My Personalization</h1>
      
      <h2>Bookmarks</h2>
      {bookmarks.length === 0 ? (
        <p>No bookmarks yet.</p>
      ) : (
        <ul>
          {bookmarks.map((b, index) => (
            <li key={index}>Module {b.module_num}, Chapter {b.chapter_id}</li>
          ))}
        </ul>
      )}

      <h2>Progress</h2>
      {Object.keys(progress).length === 0 ? (
        <p>No progress tracked yet.</p>
      ) : (
        <ul>
          {Object.entries(progress).map(([moduleNum, chapterId]) => (
            <li key={moduleNum}>Module {moduleNum}: Last read Chapter {chapterId}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
