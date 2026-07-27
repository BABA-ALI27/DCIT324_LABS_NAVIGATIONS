import React, { createContext, useState } from 'react';

export const ProfileContext = createContext(null);

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState({
    name: 'Derrick',
    indexNumber: '22019381',
    programme: 'Computer Science',
    level: '300',
    bio: 'UG student working on a project in mobile apps and navigation.',
  });

  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};
