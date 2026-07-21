import { useState, useEffect, useMemo } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Table from '../../../components/ui/Table';
import { useManageMovies } from '../hooks/useManageData';
import { getMovieColumns } from '../data/manageColumns';

export const ManageMoviesTab = () => {
  const { movies, loading, fetchMovies, createMovie, deleteMovie } = useManageMovies();
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  const filteredData = useMemo(() => {
    return movies.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));
  }, [movies, search]);

  const columns = useMemo(() => getMovieColumns({ deleteMovie }), [deleteMovie]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <Input 
          placeholder="Search movies..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs w-full"
          inputClasses="text-white"
        />
        <Button variant="primary" className="text-base" onClick={createMovie}>+ Create Movie</Button>
      </div>
      {loading ? <p>Loading...</p> : <Table columns={columns} data={filteredData} />}
    </div>
  );
};
