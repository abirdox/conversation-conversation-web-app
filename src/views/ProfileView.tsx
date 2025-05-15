import React from 'react';
import ProfileFeature from '../features/profile/ProfileFeature';

interface ProfileViewProps {
}

const ProfileView: React.FC<ProfileViewProps> = ({ }) => {

  return (
    <>
      <ProfileFeature />
    </>
  );
};

export default ProfileView;