import { useState, useEffect, useMemo } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Table from '../../../components/ui/Table';
import ModalButton from '../../../components/ui/ModalButton';
import { useManageCategories } from '../hooks/useManageData';
import { getCategoryColumns } from '../data/manageColumns';

export const ManageCategoriesTab = () => {
  const { categories, loading, fetchCategories, createCategory, updateCategory, deleteCategory } = useManageCategories();
  const [search, setSearch] = useState('');
  const [formData, setFormData] = useState({ name: '' });

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const filteredData = useMemo(() => {
    return categories.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
  }, [categories, search]);

  const columns = useMemo(() => getCategoryColumns({ updateCategory, deleteCategory }), [updateCategory, deleteCategory]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <Input 
          placeholder="Search categories..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs w-full"
        />
        <ModalButton
          buttonLabel="+ Create Category"
          buttonClasses="bg-origin px-4 py-2 text-text-origin hover:border-white border-origin-subtle border-2 rounded-xl inline-flex cursor-pointer items-center justify-center gap-2 font-medium transition-colors"
          modalTitle="Create New Category"
        >
          {({ close }) => (
            <form onSubmit={(e) => {
              e.preventDefault();
              createCategory(formData);
              setFormData({ name: '' });
              close();
            }} className="flex flex-col gap-4 mt-4">
              <div>
                <label className="block text-sm mb-1">Name</label>
                <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full" required />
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
