import React from 'react';
import Hello from '@/app/components/hello';

const Home = async () => {
  console.log('what type of a component am i?, dongcha');

  const res = await fetch('https://jsonplaceholder.typicode.com/albums');
  if (!res.ok) throw new Error('Failed to fetch data');

  const albums = await res.json();

  return (
    <main>
      <Hello />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {albums.map((album: { id: number; title: string }) => (
          <div
            key={album.id}
            className="bg-white shadow-md rounded-lg p-4 transition duration-300"
          >
            <h3 className="text-lg font-bold mb-2">{album.title}</h3>
            <p className="text-gray-600">Album ID: {album.id}</p>
          </div>
        ))}
      </div>
    </main>
  );
};
export default Home;