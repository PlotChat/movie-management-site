import { RxCross1 } from "react-icons/rx";
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

export const MovieCastSection = ({ 
  cast, 
  isManager, 
  editMode, 
  removeCastMember, 
  allCastMembers, 
  selectedCast, 
  setSelectedCast, 
  selectedRole, 
  setSelectedRole, 
  handleAddCast 
}) => {
  return (
    <div className="mt-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-black text-white">Cast & Crew</h2>
      </div>
      
      <div className="w-full flex-nowrap flex gap-10 overflow-x-auto sm:grid-cols-3 md:grid-cols-4">
        {cast.map(c => (
          <div key={c.id} className="w-40 rounded-xl flex flex-col shrink-0 p-4 items-center text-center relative">
            {isManager && editMode && (
              <button onClick={() => removeCastMember(c.id)} className="absolute top-2 right-2 bg-red-100 text-red-600 rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-200">
                <RxCross1 />
              </button>
            )}
            <img src={c.castMember?.photoUrl} alt={c.castMember?.name} className="aspect-square w-25 rounded-full object-cover mb-4 shadow-md bg-stone-200" />
            <div className="overflow-hidden w-full">
              <h4 className="font-bold text-white text-base truncate whitespace-nowrap overflow-hidden">{c.castMember?.name}</h4>
              <p className="text-sm text-stone-300">{c.role}</p>
            </div>
          </div>
        ))}
      </div>

      {isManager && editMode && (
        <div className="mt-8 p-6 rounded-xl shadow-sm border border-stone-200 flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <Select 
              label="Select Cast Member"
              value={selectedCast}
              onChange={(e) => setSelectedCast(e.target.value)}
              options={[
                { label: 'Choose...', value: '' },
                ...allCastMembers.map(c => ({ label: c.name, value: c.id }))
              ]}
            />
          </div>
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-stone-800 mb-1.5 opacity-0">Role</label>
            <Input placeholder="Role (e.g. Actor, Director)" value={selectedRole} onChange={e => setSelectedRole(e.target.value)} className="w-full" />
          </div>
          <Button variant="primary" onClick={handleAddCast} disabled={!selectedCast || !selectedRole}>Add to Movie</Button>
        </div>
      )}
    </div>
  );
};
