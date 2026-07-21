import { useState } from 'react';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';
import ModalButton from '../../../components/ui/ModalButton';
import Input from '../../../components/ui/Input';

const DeleteAction = ({ itemName, onDelete }) => (
  <ModalButton
    buttonLabel="Delete"
    buttonVariant="danger"
    modalTitle="Confirm Deletion"
  >
    {({ close }) => (
      <div className="flex flex-col gap-3 text-white">
        <p>Are you sure you want to delete {itemName}? This cannot be undone.</p>
        <div className="flex justify-end gap-5">
          <Button variant="primary" onClick={close} className="text-base border border-white">No, Cancel</Button>
          <Button variant="danger" className="text-base" onClick={() => { onDelete(); close(); }} >Yes, Delete</Button>
        </div>
      </div>
    )}
  </ModalButton>
);

const EditUserModal = ({ user, onUpdate }) => {
  const [role, setRole] = useState(user.role);
  return (
    <ModalButton buttonLabel="Edit" buttonVariant="success" modalTitle="Edit User">
      {({ close }) => (
        <form onSubmit={(e) => {
          e.preventDefault();
          onUpdate(user.id, { ...user, role });
          close();
        }} className="flex flex-col gap-4 mt-4 text-white">
          <div>
            <label className="block text-sm mb-1">Role</label>
            <select 
              value={role} 
              onChange={e => setRole(e.target.value)} 
              className="w-full bg-stone-800 border border-stone-600 rounded-lg px-4 py-2 text-white"
            >
              <option value="USER">USER</option>
              <option value="MANAGER">MANAGER</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="none" onClick={close} className="border border-white">Cancel</Button>
            <Button type="submit" variant="primary">Save Changes</Button>
          </div>
        </form>
      )}
    </ModalButton>
  );
};

const EditCastModal = ({ cast, onUpdate }) => {
  const [formData, setFormData] = useState({ name: cast.name, photoUrl: cast.photoUrl });
  return (
    <ModalButton buttonLabel="Edit" buttonVariant="success" modalTitle="Edit Cast Member">
      {({ close }) => (
        <form onSubmit={(e) => {
          e.preventDefault();
          onUpdate(cast.id, { ...cast, ...formData });
          close();
        }} className="flex flex-col gap-4 mt-4 text-white">
          <div>
            <label className="block text-sm mb-1">Name</label>
            <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full" inputClasses="text-white bg-stone-800" required />
          </div>
          <div>
            <label className="block text-sm mb-1">Photo URL</label>
            <Input value={formData.photoUrl} onChange={e => setFormData({...formData, photoUrl: e.target.value})} className="w-full" inputClasses="text-white bg-stone-800" required />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="none" onClick={close} className="border border-white">Cancel</Button>
            <Button type="submit" variant="primary">Save Changes</Button>
          </div>
        </form>
      )}
    </ModalButton>
  );
};

const EditCategoryModal = ({ cat, onUpdate }) => {
  const [name, setName] = useState(cat.name);
  return (
    <ModalButton buttonLabel="Edit" buttonVariant="success" modalTitle="Edit Category">
      {({ close }) => (
        <form onSubmit={(e) => {
          e.preventDefault();
          onUpdate(cat.id, { ...cat, name });
          close();
        }} className="flex flex-col gap-4 mt-4 text-white">
          <div>
            <label className="block text-sm mb-1">Name</label>
            <Input value={name} onChange={e => setName(e.target.value)} className="w-full" inputClasses="text-white bg-stone-800" required />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="none" onClick={close} className="border border-white">Cancel</Button>
            <Button type="submit" variant="primary">Save Changes</Button>
          </div>
        </form>
      )}
    </ModalButton>
  );
};

export const getMovieColumns = ({ deleteMovie }) => [
  { label: 'Title', key: 'title' },
  { label: 'Release Date', key: 'releaseDate' },
  { label: 'Status', key: 'status', render: (movie) => (
    <Badge className={"border-0 font-bold text-sm"} variant={movie.status === 'published' ? 'success' : movie.status === 'drafted' ? 'warning' : 'none'}>
      {movie.status}
    </Badge>
  )},
  { label: 'Actions', key: 'actions', render: (movie) => (
    <div className="flex gap-2">
      <Button variant="success" to={`/movies/${movie.id}`} className="px-3 py-1 text-sm">
        Edit
      </Button>
      <DeleteAction itemName={movie.title} onDelete={() => deleteMovie(movie.id)} />
    </div>
  )}
];

export const getUserColumns = ({ updateUser, deleteUser }) => [
  { label: 'ID', key: 'id' },
  { label: 'Username', key: 'username' },
  { label: 'Role', key: 'role', render: (u) => (
    <Badge variant={u.role === 'MANAGER' ? 'primary' : 'none'}>{u.role}</Badge>
  )},
  { label: 'Actions', key: 'actions', render: (user) => (
    <div className="flex gap-2">
      <EditUserModal user={user} onUpdate={updateUser} />
      <DeleteAction itemName={user.username} onDelete={() => deleteUser(user.id)} />
    </div>
  )}
];

export const getCastColumns = ({ updateCastMember, deleteCastMember }) => [
  { label: 'Name', key: 'name' },
  { label: 'Photo', key: 'photoUrl', render: (c) => (
    <img src={c.photoUrl} alt={c.name} className="w-10 h-10 rounded-full object-cover bg-stone-200" />
  )},
  { label: 'Actions', key: 'actions', render: (cast) => (
    <div className="flex gap-2">
      <EditCastModal cast={cast} onUpdate={updateCastMember} />
      <DeleteAction itemName={cast.name} onDelete={() => deleteCastMember(cast.id)} />
    </div>
  )}
];

export const getCategoryColumns = ({ updateCategory, deleteCategory }) => [
  { label: 'Name', key: 'name' },
  { label: 'Actions', key: 'actions', render: (cat) => (
    <div className="flex gap-2">
      <EditCategoryModal cat={cat} onUpdate={updateCategory} />
      <DeleteAction itemName={cat.name} onDelete={() => deleteCategory(cat.id)} />
    </div>
  )}
];
