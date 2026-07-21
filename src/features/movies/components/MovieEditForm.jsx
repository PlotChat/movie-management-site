import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Badge from '../../../components/ui/Badge';

export const MovieEditForm = ({ formData, setFormData, allCategories, handleRemoveCategory, handleAddCategory }) => {
  return (
    <div className="flex flex-col gap-4">
      <Input inputClasses="text-white" placeholder="Title" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="text-xl font-bold" />
      <div className="flex gap-4">
        <Input inputClasses="text-white" type="date" placeholder="Release Date" value={formData.releaseDate || ''} onChange={e => setFormData({...formData, releaseDate: e.target.value})} />
        <Input inputClasses="text-white" type="number" placeholder="Runtime (mins)" value={formData.runtimeMinutes || ''} onChange={e => setFormData({...formData, runtimeMinutes: Number(e.target.value)})} />
        <Input inputClasses="text-white" placeholder="Content Rating" value={formData.contentRating || ''} onChange={e => setFormData({...formData, contentRating: e.target.value})} />
      </div>
      <Input inputClasses="text-white" placeholder="Description" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} />
      <Input inputClasses="text-white" placeholder="Director" value={formData.director || ''} onChange={e => setFormData({...formData, director: e.target.value})} />
      <Input inputClasses="text-white" placeholder="Poster URL" value={formData.posterUrl || ''} onChange={e => setFormData({...formData, posterUrl: e.target.value})} />
      <Input inputClasses="text-white" placeholder="Trailer URL (embed)" value={formData.trailerUrl || ''} onChange={e => setFormData({...formData, trailerUrl: e.target.value})} />
      
      <div className="border border-origin-subtle p-4 rounded-xl mt-4">
        <h3 className="font-bold mb-2 text-white">Categories</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {formData.categoryIds?.map(catId => {
            const cat = allCategories.find(c => c.id === catId);
            return cat ? (
              <Badge key={catId} variant="primary" className="flex items-center gap-2">
                {cat.name}
                <span className="cursor-pointer font-bold ml-1" onClick={() => handleRemoveCategory(catId)}>x</span>
              </Badge>
            ) : null;
          })}
        </div>
        <Select 
          onChange={handleAddCategory} 
          options={[
            { label: 'Add a category...', value: '' },
            ...allCategories.filter(c => !formData.categoryIds?.includes(c.id)).map(c => ({ label: c.name, value: c.id }))
          ]} 
        />
      </div>
    </div>
  );
};
