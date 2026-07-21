import { useState } from 'react';
import { Container } from '../components/global/Container';
import Button from '../components/ui/Button';
import { ManageMoviesTab } from '../features/manage/components/ManageMoviesTab';
import { ManageUsersTab } from '../features/manage/components/ManageUsersTab';
import { ManageCastTab } from '../features/manage/components/ManageCastTab';
import { ManageCategoriesTab } from '../features/manage/components/ManageCategoriesTab';

const ManagePage = () => {
  const [activeTab, setActiveTab] = useState('movies');

  return (
    <Container className="py-8 min-h-screen">
      <h1 className="text-3xl font-bold text-text-origin mb-6">Management Dashboard</h1>
      
      <div className="flex flex-wrap gap-4 mb-8 border-b border-origin-subtle pb-4">
        {['movies', 'users', 'cast', 'categories'].map(tab => (
          <Button 
            key={tab}
            variant="underlink"
            active={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className="capitalize text-base"
          >
            {tab}
          </Button>
        ))}
      </div>

      <div>
        {activeTab === 'movies' && <ManageMoviesTab />}
        {activeTab === 'users' && <ManageUsersTab />}
        {activeTab === 'cast' && <ManageCastTab />}
        {activeTab === 'categories' && <ManageCategoriesTab />}
      </div>
    </Container>
  );
};

export default ManagePage;
