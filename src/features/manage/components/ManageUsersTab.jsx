import { useState, useEffect, useMemo } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Table from '../../../components/ui/Table';
import ModalButton from '../../../components/ui/ModalButton';
import Badge from '../../../components/ui/Badge';
import { useManageUsers } from '../hooks/useManageData';
import { getUserColumns } from '../data/manageColumns';

export const ManageUsersTab = () => {
  const { users, loading, fetchUsers, createUser, updateUser, deleteUser } = useManageUsers();
  const [search, setSearch] = useState('');
  
  const [formData, setFormData] = useState({ username: '', password: '', role: 'CUSTOMER' });

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredData = useMemo(() => {
    return users.filter(u => u.username.toLowerCase().includes(search.toLowerCase()));
  }, [users, search]);

  const columns = useMemo(() => getUserColumns({ updateUser, deleteUser }), [updateUser, deleteUser]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <Input 
          placeholder="Search users..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs w-full"
        />
        <ModalButton
          buttonLabel="+ Create User"
          buttonClasses="bg-origin px-4 py-2 text-text-origin hover:border-white border-origin-subtle border-2 rounded-xl inline-flex cursor-pointer items-center justify-center gap-2 font-medium transition-colors"
          modalTitle="Create New User"
        >
          {({ close }) => (
            <form onSubmit={(e) => {
              e.preventDefault();
              createUser(formData);
              setFormData({ username: '', password: '', role: 'CUSTOMER' });
              close();
            }} className="flex flex-col gap-4 mt-4">
              <div>
                <label className="block text-sm mb-1">Username</label>
                <Input value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} className="w-full" required />
              </div>
              <div>
                <label className="block text-sm mb-1">Password</label>
                <Input type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full" required />
              </div>
              <div>
                <label className="block text-sm mb-1">Role</label>
                <select 
                  className="w-full bg-white text-stone-800 px-4 py-2 rounded-lg border border-origin-subtle outline-none focus:ring-2 focus:ring-stone-200 transition-shadow"
                  value={formData.role} 
                  onChange={e => setFormData({...formData, role: e.target.value})}
                >
                  <option value="CUSTOMER">Customer</option>
                  <option value="MANAGER">Manager</option>
                </select>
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
