import { useState, useEffect, useMemo } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Table from '../../../components/ui/Table';
import ModalButton from '../../../components/ui/ModalButton';
import { useManageCastMembers } from '../hooks/useManageData';
import { getCastColumns } from '../data/manageColumns';

export const ManageCastTab = () => {
  const { castMembers, loading, fetchCastMembers, createCastMember, updateCastMember, deleteCastMember } = useManageCastMembers();
  const [search, setSearch] = useState('');
  const [formData, setFormData] = useState({ name: '', photoUrl: '' });

  useEffect(() => {
    fetchCastMembers();
  }, [fetchCastMembers]);

  const filteredData = useMemo(() => {
    return castMembers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
  }, [castMembers, search]);

  const columns = useMemo(() => getCastColumns({ updateCastMember, deleteCastMember }), [updateCastMember, deleteCastMember]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <Input 
          placeholder="Search cast members..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs w-full"
        />
        <ModalButton
          buttonLabel="+ Create Cast Member"
          buttonClasses="bg-origin px-4 py-2 text-text-origin hover:border-white border-origin-subtle border-2 rounded-xl inline-flex cursor-pointer items-center justify-center gap-2 font-medium transition-colors"
          modalTitle="Create New Cast Member"
        >
          {({ close }) => (
            <form onSubmit={(e) => {
              e.preventDefault();
              createCastMember(formData);
              setFormData({ name: '', photoUrl: '' });
              close();
            }} className="flex flex-col gap-4 mt-4">
              <div>
                <label className="block text-sm mb-1">Name</label>
                <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full" required />
              </div>
              <div>
                <label className="block text-sm mb-1">Photo URL</label>
                <Input value={formData.photoUrl} onChange={e => setFormData({...formData, photoUrl: e.target.value})} className="w-full" />
              </div>
              <Button type="submit" variant="primary" className="mt-2">Create</Button>
            </form>
          )}
        </ModalButton>
      </div>
      {loading ? <p>Loading...</p> : <Table columns={columns} data={filteredData} />}
    </div>
  );
};
